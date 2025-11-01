// Invoice Parser PWA - API Integration via Vercel Serverless Proxy

// Send image and sheets ID to N8N via proxy endpoint
async function sendToN8N(imageBase64, sheetsId) {
  try {
    // Prepare payload
    const payload = {
      image: imageBase64,
      sheetsId: sheetsId
    };

    // Send POST request to Vercel serverless function (proxy)
    const response = await fetch(CONFIG.API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // Check if request was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse response
    const data = await response.json();

    // Check if processing was successful
    if (data.success === false) {
      throw new Error(data.error || 'Processing failed');
    }

    // Return response data
    return {
      success: true,
      message: data.message || 'Invoice processed successfully',
      sheetsUrl: data.sheetsUrl || null,
      data: data
    };

  } catch (error) {
    console.error('API error:', error);

    // Provide user-friendly error messages
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Network connection failed. Please check your internet and try again.');
    } else if (error.message.includes('HTTP error')) {
      throw new Error('Server error. Please try again later.');
    } else {
      throw new Error(error.message || 'Processing failed. Please try again.');
    }
  }
}

// Simulate N8N response (for demo/testing)
function simulateN8NResponse() {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Invoice processed successfully (Demo Mode)',
        sheetsUrl: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit',
        data: {
          invoiceNumber: 'INV-2024-' + Math.floor(Math.random() * 1000),
          amount: '$' + (Math.random() * 10000).toFixed(2),
          date: new Date().toLocaleDateString(),
          vendor: 'Demo Vendor Inc.'
        }
      });
    }, 2000); // 2 second delay
  });
}

// Alternative: Send as FormData (if N8N expects multipart/form-data)
async function sendToN8NFormData(imageBase64, sheetsId) {
  try {
    // Convert base64 to blob
    const blob = base64ToBlob(imageBase64);

    // Create FormData
    const formData = new FormData();
    formData.append('image', blob, 'invoice.jpg');
    formData.append('sheetsId', sheetsId);

    // Send POST request
    const response = await fetch(CONFIG.N8N_WEBHOOK_URL, {
      method: 'POST',
      body: formData, // No Content-Type header needed for FormData
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.success === false) {
      throw new Error(data.error || 'Processing failed');
    }

    return {
      success: true,
      message: data.message || 'Invoice processed successfully',
      sheetsUrl: data.sheetsUrl || null,
      data: data
    };

  } catch (error) {
    console.error('N8N API error:', error);
    throw new Error(error.message || 'Processing failed. Please try again.');
  }
}

// Convert base64 to Blob
function base64ToBlob(base64) {
  // Remove data URL prefix if present
  const base64Data = base64.split(',')[1] || base64;

  // Decode base64
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);

  // Create blob
  return new Blob([byteArray], { type: 'image/jpeg' });
}

// Test N8N webhook connection
async function testN8NConnection() {
  try {
    const response = await fetch(CONFIG.N8N_WEBHOOK_URL, {
      method: 'GET',
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}
