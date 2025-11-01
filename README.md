# Invoice Parser PWA

A Progressive Web App that captures invoice photos, processes them with AI through N8N, and automatically populates data into Google Sheets.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- 📸 **Camera Capture** - Take photos directly from your mobile device
- 📤 **File Upload** - Upload invoice images from your device
- 🤖 **AI Processing** - Automatic data extraction via N8N and AI
- 📊 **Google Sheets Integration** - Direct integration with Google Sheets
- 📱 **PWA Installable** - Install as a native app on mobile devices
- 🔄 **Offline Detection** - Alerts when internet connection is lost
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS

## Demo

🎯 **Live Demo**: [Coming Soon]

## Requirements

- Modern web browser (Chrome, Safari, Firefox, Edge)
- HTTPS hosting (required for camera access and PWA features)
- N8N workflow with webhook endpoint
- Google Sheets account

## Quick Start

### 1. Download/Clone the Repository

```bash
git clone https://github.com/yourusername/invoice-parser-pwa.git
cd invoice-parser-pwa
```

### 2. Generate App Icons

Open `icons/generate-icons.html` in your browser and download all icon sizes. Save them in the `icons/` folder.

Alternatively, use the icon generator tools mentioned in `icons/README.md`.

### 3. Configure N8N Webhook

Edit `js/app.js` and update the N8N webhook URL:

```javascript
const CONFIG = {
  N8N_WEBHOOK_URL: 'https://your-n8n-instance.com/webhook/invoice-parser',
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png']
};
```

### 4. Serve the App

The app requires HTTPS to work properly (for camera access and PWA features).

**Local Development with HTTPS:**

```bash
# Option 1: Using Python
python3 -m http.server 8000

# Option 2: Using Node.js http-server
npx http-server -p 8000

# Option 3: Using serve
npx serve .
```

For HTTPS in development, use [ngrok](https://ngrok.com/):

```bash
ngrok http 8000
```

### 5. Access the App

Open the HTTPS URL in your browser and start scanning invoices!

## Setting Up N8N Workflow

### N8N Webhook Configuration

1. Create a new workflow in N8N
2. Add a **Webhook** node (trigger)
   - Method: POST
   - Path: `/invoice-parser`
   - Response Mode: `When Last Node Finishes`
3. Add your AI processing node (e.g., OpenAI GPT-4 Vision)
4. Add a **Google Sheets** node to write data
5. Add a **Respond to Webhook** node with this format:

```json
{
  "success": true,
  "message": "Invoice processed successfully",
  "sheetsUrl": "{{ $json.sheetsUrl }}"
}
```

### Expected Request Format

The app sends this JSON payload to your N8N webhook:

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
  "sheetsId": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
}
```

### Expected Response Format

Your N8N workflow should respond with:

```json
{
  "success": true,
  "message": "Invoice processed successfully",
  "sheetsUrl": "https://docs.google.com/spreadsheets/d/SHEET_ID/edit"
}
```

For errors:

```json
{
  "success": false,
  "error": "Error message here"
}
```

## How to Use the App

### 1. Enter Google Sheets ID

- Open the app
- Enter your Google Sheets ID
- Click "Connect to Sheets"

**Finding Your Sheets ID:**

Your Google Sheets ID is in the URL:

```
https://docs.google.com/spreadsheets/d/YOUR_SHEETS_ID_HERE/edit
```

Copy the `YOUR_SHEETS_ID_HERE` part.

### 2. Capture/Upload Invoice

Choose one of two methods:

- **Take Photo**: Use your device camera (mobile)
- **Upload Image**: Select an image file (desktop/mobile)

Supported formats: JPG, PNG (max 5MB)

### 3. Preview and Confirm

- Review the captured image
- Click "Process Invoice" to continue
- Or "Retake / Choose Again" to try again

### 4. Processing

The app will:
1. Upload your image
2. Extract data using AI
3. Write to Google Sheets

This typically takes 5-10 seconds.

### 5. Success!

- View confirmation message
- Click "View in Google Sheets" to see results
- Or "Process Another Invoice" to continue

## Installing as PWA

### iOS (iPhone/iPad)

1. Open the app in Safari
2. Tap the Share button (square with arrow)
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

### Android

1. Open the app in Chrome
2. Tap the menu (three dots)
3. Tap "Add to Home Screen" or "Install App"
4. Tap "Install"

### Desktop

1. Open the app in Chrome/Edge
2. Look for the install icon in the address bar
3. Click "Install"

## Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to Settings → Pages
3. Select branch and folder
4. Enable HTTPS
5. Your app will be live at `https://username.github.io/repo-name/`

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## Project Structure

```
invoice-parser-pwa/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker
├── js/
│   ├── app.js             # Main application logic
│   ├── camera.js          # Camera handling
│   └── api.js             # N8N API integration
├── icons/                 # App icons (various sizes)
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   ├── icon-512x512.png
│   ├── generate-icons.html
│   └── README.md
├── README.md              # This file
├── REQUIREMENTS.md        # Detailed requirements
├── TAILWIND-UI-COMPONENTS.md  # UI component library
└── CLAUDE.md              # Development guide
```

## Configuration

### Customizing Settings

Edit `js/app.js` to customize:

```javascript
const CONFIG = {
  N8N_WEBHOOK_URL: 'your-webhook-url',
  MAX_FILE_SIZE: 5 * 1024 * 1024,  // Change max file size
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png']  // Add more types
};
```

### Customizing Colors

The app uses Tailwind CSS with a custom color scheme. Edit the config in `index.html`:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',  // Change primary color
      }
    }
  }
}
```

## Troubleshooting

### Camera Not Working

- **Issue**: Camera button doesn't work
- **Solution**: Ensure you're using HTTPS. Camera API requires secure context.

### App Not Installing

- **Issue**: PWA install prompt doesn't appear
- **Solution**:
  - Ensure you're using HTTPS
  - Check that all icons are present
  - Open browser DevTools → Application → Manifest to check for errors

### N8N Connection Failed

- **Issue**: "Processing failed" error
- **Solution**:
  - Verify N8N webhook URL is correct
  - Check N8N workflow is active
  - Test webhook with curl or Postman

### Offline Alert Keeps Showing

- **Issue**: "You're offline" message appears
- **Solution**: Check your internet connection. The app requires online access to process invoices.

### File Upload Fails

- **Issue**: "File too large" or "Invalid file type"
- **Solution**:
  - Ensure file is under 5MB
  - Use JPG or PNG format only
  - Try compressing the image

## Browser Compatibility

| Browser | Version | Camera | Upload | PWA Install |
|---------|---------|--------|--------|-------------|
| Chrome  | 90+     | ✅     | ✅     | ✅          |
| Safari  | 14+     | ✅     | ✅     | ✅          |
| Firefox | 88+     | ✅     | ✅     | ✅          |
| Edge    | 90+     | ✅     | ✅     | ✅          |

## Security Considerations

- **HTTPS Required**: The app must be served over HTTPS
- **No Data Persistence**: Sheets ID is stored in memory only (not saved locally)
- **Image Data**: Images are sent as base64 to your N8N instance
- **No Authentication**: MVP v1 does not include user authentication

## Roadmap

Future enhancements (post-MVP):

- [ ] Data review/editing before submission
- [ ] History of processed invoices
- [ ] Batch processing
- [ ] Offline queue/sync
- [ ] Column mapping configuration
- [ ] Image preprocessing (crop, rotate)
- [ ] User authentication
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:

- 📧 Email: support@yourcompany.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/invoice-parser-pwa/issues)
- 📖 Documentation: [Wiki](https://github.com/yourusername/invoice-parser-pwa/wiki)

## Acknowledgments

- Built with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [N8N](https://n8n.io/)
- Icons designed with [Heroicons](https://heroicons.com/)

---

Made with ❤️ for invoice automation
