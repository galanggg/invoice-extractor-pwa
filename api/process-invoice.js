// Vercel Serverless Function - N8N Proxy
// This keeps the N8N webhook URL secret on the server side

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed. Use POST.'
    });
  }

  // Get N8N webhook URL from environment variable
  const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

  if (!N8N_WEBHOOK_URL) {
    console.error('N8N_WEBHOOK_URL environment variable is not set');
    return res.status(500).json({
      success: false,
      error: 'Server configuration error. Please contact support.'
    });
  }

  try {
    // Get the payload from the request
    const { image, sheetsId } = req.body;

    // Validate required fields
    if (!image || !sheetsId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: image and sheetsId'
      });
    }

    // Forward request to N8N webhook
    const n8nResponse = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image,
        sheetsId
      }),
    });

    // Check if N8N request was successful
    if (!n8nResponse.ok) {
      throw new Error(`N8N webhook returned status: ${n8nResponse.status}`);
    }

    // Parse N8N response
    const data = await n8nResponse.json();

    // Return N8N response to client
    return res.status(200).json(data);

  } catch (error) {
    console.error('N8N Proxy Error:', error);

    // Return user-friendly error
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to process invoice. Please try again.'
    });
  }
}
