# Invoice Parser PWA - MVP v1 Requirements

## 🎯 Project Overview
A simple Progressive Web App (PWA) that allows users to capture/upload invoice photos, send them to N8N for AI processing, and automatically populate data into Google Sheets.

**Priority:** Keep it SIMPLE for MVP v1

---

## 📋 Core Features (MVP Only)

### 1. Google Sheets ID Input
- Single input field for Google Sheets ID
- Basic validation (check if not empty)
- "Connect" button to proceed
- Store the Sheets ID in memory for the current session only

### 2. Image Capture/Upload
- Show after valid Sheets ID is entered
- Two buttons:
  - "Take Photo" - opens device camera
  - "Upload Image" - opens file picker
- Accept: JPG, JPEG, PNG
- Image preview after capture/upload
- "Confirm" and "Retake/Choose Again" buttons

### 3. Send to N8N
- Send image + Sheets ID to N8N webhook
- Show simple loading spinner during processing
- Display success or error message

### 4. Basic PWA Setup
- Installable as app
- Works offline (show message if offline)
- Responsive design (mobile-first)

---

## 🚫 What to EXCLUDE from MVP v1

❌ Column mapping configuration  
❌ Data review/editing before submission  
❌ Offline queue/sync  
❌ Batch processing  
❌ History view  
❌ Templates  
❌ Image preprocessing (crop, rotate, enhance)  
❌ IndexedDB storage  
❌ Authentication  
❌ Progress percentage tracking  
❌ Analytics  

---

## 🎨 UI/UX Requirements

### Design System (Tailwind-based)

**Color Palette:**
- Primary: `blue-600` (#2563eb)
- Primary Hover: `blue-700` (#1d4ed8)
- Success: `green-600` (#16a34a)
- Error: `red-600` (#dc2626)
- Background: `gray-50` (#f9fafb)
- Card Background: `white`
- Text Primary: `gray-900` (#111827)
- Text Secondary: `gray-600` (#4b5563)
- Border: `gray-200` (#e5e7eb)

### Screen 1: Setup Screen

```html
<!-- Full page container -->
<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
  <div class="w-full max-w-md">
    
    <!-- Header -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
        <svg class="w-8 h-8 text-blue-600"><!-- Invoice icon --></svg>
      </div>
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Invoice Parser</h1>
      <p class="text-gray-600">Scan invoices to Google Sheets</p>
    </div>

    <!-- Card -->
    <div class="bg-white rounded-lg shadow-lg p-6">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Google Sheets ID
      </label>
      <input 
        type="text" 
        placeholder="Enter your Sheets ID"
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
      />
      <p class="text-xs text-gray-500 mt-2">
        Find this in your Sheet URL
      </p>
      
      <button class="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg">
        Connect to Sheets
      </button>
    </div>

    <!-- Help text -->
    <div class="mt-6 text-center">
      <a href="#" class="text-sm text-blue-600 hover:text-blue-700">
        How to find Sheets ID?
      </a>
    </div>

  </div>
</div>
```

### Screen 2: Capture Screen

```html
<div class="min-h-screen bg-gray-50">
  
  <!-- Header with back button -->
  <div class="bg-white border-b border-gray-200 px-4 py-3 flex items-center">
    <button class="text-gray-600 hover:text-gray-900">
      <svg class="w-6 h-6"><!-- Back arrow --></svg>
    </button>
    <h2 class="ml-3 text-lg font-semibold text-gray-900">Scan Invoice</h2>
  </div>

  <!-- Content -->
  <div class="p-4 max-w-md mx-auto pt-12">
    
    <!-- Icon -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-4">
        <svg class="w-12 h-12 text-blue-600"><!-- Camera icon --></svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">Choose Method</h3>
      <p class="text-gray-600">Take a photo or upload from gallery</p>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-4">
      
      <!-- Take Photo Button -->
      <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-3">
        <svg class="w-6 h-6"><!-- Camera icon --></svg>
        <span>Take Photo</span>
      </button>

      <!-- Upload Button -->
      <button class="w-full bg-white hover:bg-gray-50 text-gray-900 font-semibold py-4 px-6 rounded-lg border-2 border-gray-300 transition duration-200 flex items-center justify-center space-x-3">
        <svg class="w-6 h-6 text-gray-600"><!-- Upload icon --></svg>
        <span>Upload Image</span>
      </button>

    </div>

    <!-- Info card -->
    <div class="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
      <p class="text-sm text-blue-800">
        <span class="font-semibold">Tip:</span> Make sure the invoice is clear and well-lit for best results
      </p>
    </div>

  </div>
</div>
```

### Screen 3: Preview & Confirm

```html
<div class="min-h-screen bg-gray-50">
  
  <!-- Header -->
  <div class="bg-white border-b border-gray-200 px-4 py-3 flex items-center">
    <button class="text-gray-600 hover:text-gray-900">
      <svg class="w-6 h-6"><!-- Back arrow --></svg>
    </button>
    <h2 class="ml-3 text-lg font-semibold text-gray-900">Preview Invoice</h2>
  </div>

  <div class="p-4 max-w-md mx-auto">
    
    <!-- Image Preview Card -->
    <div class="bg-white rounded-lg shadow-lg overflow-hidden mb-4">
      <div class="aspect-[3/4] bg-gray-100 flex items-center justify-center">
        <img src="preview.jpg" alt="Invoice" class="w-full h-full object-contain" />
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-3">
      
      <!-- Process Button -->
      <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
        <svg class="w-5 h-5"><!-- Check icon --></svg>
        <span>Process Invoice</span>
      </button>

      <!-- Retake Button -->
      <button class="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg border border-gray-300 transition duration-200">
        Retake / Choose Again
      </button>

    </div>

  </div>
</div>
```

### Screen 4: Processing

```html
<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
  <div class="w-full max-w-md text-center">
    
    <!-- Animated spinner -->
    <div class="inline-flex items-center justify-center w-20 h-20 mb-6">
      <div class="animate-spin rounded-full h-20 w-20 border-4 border-gray-200 border-t-blue-600"></div>
    </div>

    <!-- Status text -->
    <h3 class="text-2xl font-bold text-gray-900 mb-2">Processing Invoice</h3>
    <p class="text-gray-600 mb-8">Please wait while AI extracts data and updates your sheet</p>

    <!-- Progress steps (optional visual) -->
    <div class="bg-white rounded-lg shadow-lg p-6 max-w-sm mx-auto">
      <div class="space-y-3 text-left">
        <div class="flex items-center space-x-3">
          <div class="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white"><!-- Check --></svg>
          </div>
          <span class="text-sm text-gray-600">Uploading image...</span>
        </div>
        <div class="flex items-center space-x-3">
          <div class="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full animate-pulse"></div>
          <span class="text-sm text-gray-900 font-medium">Extracting data...</span>
        </div>
        <div class="flex items-center space-x-3">
          <div class="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full"></div>
          <span class="text-sm text-gray-400">Writing to Sheets...</span>
        </div>
      </div>
    </div>

  </div>
</div>
```

### Screen 5: Success

```html
<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
  <div class="w-full max-w-md">
    
    <!-- Success icon -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
        <svg class="w-10 h-10 text-green-600"><!-- Checkmark icon --></svg>
      </div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Success!</h3>
      <p class="text-gray-600">Invoice processed and added to your Google Sheet</p>
    </div>

    <!-- Action buttons -->
    <div class="space-y-3">
      
      <!-- Primary action -->
      <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg">
        Process Another Invoice
      </button>

      <!-- Secondary action -->
      <button class="w-full bg-white hover:bg-gray-50 text-blue-600 font-medium py-3 px-6 rounded-lg border-2 border-blue-600 transition duration-200 flex items-center justify-center space-x-2">
        <svg class="w-5 h-5"><!-- External link icon --></svg>
        <span>View in Google Sheets</span>
      </button>

    </div>

  </div>
</div>
```

### Screen 6: Error State

```html
<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
  <div class="w-full max-w-md">
    
    <!-- Error icon -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
        <svg class="w-10 h-10 text-red-600"><!-- X icon --></svg>
      </div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Processing Failed</h3>
      <p class="text-gray-600 mb-4">We couldn't process your invoice</p>
    </div>

    <!-- Error details card -->
    <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
      <p class="text-sm text-red-800">
        <span class="font-semibold">Error:</span> Network connection failed. Please check your internet and try again.
      </p>
    </div>

    <!-- Action buttons -->
    <div class="space-y-3">
      <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg">
        Try Again
      </button>
      <button class="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg border border-gray-300 transition duration-200">
        Go Back
      </button>
    </div>

  </div>
</div>
```

### Common Components

#### Button Styles (Reusable Classes)

```html
<!-- Primary Button -->
<button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg">
  Button Text
</button>

<!-- Secondary Button -->
<button class="w-full bg-white hover:bg-gray-50 text-gray-900 font-semibold py-4 px-6 rounded-lg border-2 border-gray-300 transition duration-200">
  Button Text
</button>

<!-- Outline Button -->
<button class="w-full bg-white hover:bg-gray-50 text-blue-600 font-medium py-3 px-6 rounded-lg border-2 border-blue-600 transition duration-200">
  Button Text
</button>

<!-- Disabled Button -->
<button disabled class="w-full bg-gray-300 text-gray-500 font-semibold py-4 px-6 rounded-lg cursor-not-allowed">
  Button Text
</button>
```

#### Input Field

```html
<input 
  type="text"
  placeholder="Placeholder text"
  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
/>
```

#### Alert/Info Card

```html
<!-- Info -->
<div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
  <p class="text-sm text-blue-800">Info message here</p>
</div>

<!-- Success -->
<div class="bg-green-50 border border-green-200 rounded-lg p-4">
  <p class="text-sm text-green-800">Success message here</p>
</div>

<!-- Error -->
<div class="bg-red-50 border border-red-200 rounded-lg p-4">
  <p class="text-sm text-red-800">Error message here</p>
</div>
```

---

## 🛠️ Technical Stack

### Frontend
- **HTML5** - Structure
- **Tailwind CSS** (via CDN) - Styling framework
- **Vanilla JavaScript** - No framework needed for MVP
- **PWA APIs:**
  - Service Worker (basic offline detection)
  - Web App Manifest
  - Camera API (getUserMedia)
  - File API

### Styling
- **Tailwind CSS 3.x** - Utility-first CSS framework
- Use CDN for simplicity (no build process)
- Mobile-first responsive design
- Custom color palette using Tailwind configuration

### Backend Integration
- **N8N Webhook URL** - provided by user or hardcoded
- **HTTP POST** - Send image as FormData or Base64

### Browser Support
- Modern browsers (Chrome, Safari, Firefox, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📁 File Structure

```
invoice-parser-pwa/
├── index.html              # Main HTML file (includes Tailwind CDN)
├── js/
│   ├── app.js             # Main application logic
│   ├── camera.js          # Camera handling
│   └── api.js             # N8N API calls
├── manifest.json          # PWA manifest
├── sw.js                  # Service worker
├── icons/                 # App icons (various sizes)
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
└── README.md              # Setup instructions
```

**Note:** No separate CSS file needed - all styling done with Tailwind utility classes

---

## 🔌 N8N Integration

### Webhook Endpoint
```
POST https://your-n8n-instance.com/webhook/invoice-parser
```

### Request Format
```javascript
FormData:
- image: File (JPG/PNG)
- sheetsId: String (Google Sheets ID)

OR

JSON:
{
  "image": "base64_encoded_string",
  "sheetsId": "your_sheets_id_here"
}
```

### Response Format
```javascript
Success:
{
  "success": true,
  "message": "Invoice processed successfully",
  "sheetsUrl": "https://docs.google.com/spreadsheets/d/SHEET_ID"
}

Error:
{
  "success": false,
  "error": "Error message here"
}
```

---

## ⚙️ Configuration

### Environment Variables (hardcoded for MVP)
```javascript
const CONFIG = {
  N8N_WEBHOOK_URL: 'https://your-n8n-instance.com/webhook/invoice-parser',
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png']
};
```

---

## ✅ Acceptance Criteria

### Must Have:
1. ✅ User can enter Google Sheets ID
2. ✅ User can take photo using device camera
3. ✅ User can upload image from device
4. ✅ Image preview shows before processing
5. ✅ App sends data to N8N webhook
6. ✅ Loading state shows during processing
7. ✅ Success message shows on completion
8. ✅ Error message shows on failure
9. ✅ App is installable (PWA)
10. ✅ Works on mobile devices
11. ✅ Basic responsive design
12. ✅ Offline detection (show message if no internet)

### User Flow:
```
Start → Enter Sheets ID → Choose Camera/Upload → 
Preview Image → Confirm → Processing → Success/Error → 
Option to process another
```

---

## 🎨 Design Guidelines (Tailwind-based)

### Tailwind Setup
```html
<!-- Include in <head> of index.html -->
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: '#2563eb',
            hover: '#1d4ed8'
          }
        }
      }
    }
  }
</script>
```

### Color System (Tailwind Classes):
- **Primary:** `bg-blue-600` `text-blue-600` `border-blue-600`
- **Primary Hover:** `hover:bg-blue-700`
- **Success:** `bg-green-600` `text-green-600`
- **Error:** `bg-red-600` `text-red-600`
- **Background:** `bg-gray-50`
- **Card Background:** `bg-white`
- **Text Primary:** `text-gray-900`
- **Text Secondary:** `text-gray-600`
- **Border:** `border-gray-200` `border-gray-300`

### Typography (Tailwind Classes):
- **Heading Large:** `text-3xl font-bold`
- **Heading Medium:** `text-2xl font-bold`
- **Heading Small:** `text-xl font-semibold`
- **Body:** `text-base`
- **Small Text:** `text-sm`
- **Extra Small:** `text-xs`

### Spacing Guidelines:
- **Page Padding:** `p-4` (mobile), `p-6` (desktop)
- **Card Padding:** `p-6`
- **Button Padding:** `py-4 px-6` (large), `py-3 px-4` (medium)
- **Spacing Between Elements:** `space-y-4`, `space-y-3`
- **Margins:** `mb-2`, `mb-4`, `mb-6`, `mb-8`

### Component Sizes:
- **Button Height:** `py-4` (large), `py-3` (medium)
- **Input Height:** `py-3`
- **Border Radius:** `rounded-lg` (buttons, cards), `rounded-full` (icons)
- **Max Width:** `max-w-md` (500px centered)

### Shadows:
- **Card Shadow:** `shadow-lg`
- **Button Shadow:** `shadow-md hover:shadow-lg`
- **No Shadow:** `shadow-none`

### Transitions:
- **Standard:** `transition duration-200`
- **Hover Effects:** `hover:bg-blue-700 hover:shadow-lg`

### Responsive Design:
- Mobile-first approach (base classes for mobile)
- Tablet: `md:` prefix (768px+)
- Desktop: `lg:` prefix (1024px+)

Example:
```html
<div class="p-4 md:p-6 lg:p-8">
  <button class="w-full md:w-auto">Button</button>
</div>
```

### Icons:
Use **Heroicons** (works well with Tailwind):
```html
<!-- Include in <head> -->
<script src="https://unpkg.com/heroicons@2.0.18/24/outline/index.js"></script>

<!-- Example usage -->
<svg class="w-6 h-6 text-gray-600">
  <use href="#camera"></use>
</svg>
```

Or inline SVG with Tailwind classes:
```html
<svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor">
  <path d="..."/>
</svg>
```

---

## 📱 PWA Requirements

### HTML Structure (with Tailwind)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#2563eb">
  <title>Invoice Parser</title>
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- PWA Manifest -->
  <link rel="manifest" href="/manifest.json">
  
  <!-- Favicon -->
  <link rel="icon" href="/icons/icon-192x192.png">
  
  <!-- iOS Meta Tags -->
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="apple-mobile-web-app-title" content="Invoice Parser">
  <link rel="apple-touch-icon" href="/icons/icon-192x192.png">
  
  <!-- Tailwind Custom Config -->
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: '#2563eb',
          }
        }
      }
    }
  </script>
</head>
<body class="bg-gray-50">
  
  <!-- App Container -->
  <div id="app" class="min-h-screen">
    <!-- Dynamic content will be injected here -->
  </div>

  <!-- JavaScript -->
  <script src="/js/app.js"></script>
  <script src="/js/camera.js"></script>
  <script src="/js/api.js"></script>
  
  <!-- Register Service Worker -->
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  </script>
  
</body>
</html>
```

### manifest.json
```json
{
  "name": "Invoice Parser",
  "short_name": "InvoicePWA",
  "description": "Scan and parse invoices to Google Sheets",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#4285f4",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker (Basic)
```javascript
// Cache static assets
// Detect offline status
// Show offline page if needed
```

---

## 🔒 Security (MVP Level)

### Basic Validations:
- Check file type (JPG, PNG only)
- Check file size (max 5MB)
- Validate Sheets ID format (basic string check)
- Sanitize user inputs

### HTTPS Required:
- Must be served over HTTPS for camera access
- Use HTTPS for N8N webhook

---

## 🐛 Error Handling

### Scenarios to Handle:
1. **No camera permission** → Show message to enable camera
2. **File too large** → Show error: "File must be under 5MB"
3. **Invalid file type** → Show error: "Please upload JPG or PNG"
4. **Network error** → Show error: "No internet connection"
5. **N8N error** → Show error: "Processing failed. Please try again"
6. **Invalid Sheets ID** → Show error: "Please enter a valid Sheets ID"

---

## 📝 User Messages

### Loading:
- "Processing invoice..."
- "Please wait while AI extracts data..."

### Success:
- "Invoice processed successfully!"
- "Data added to your Google Sheet"

### Errors:
- "Failed to process invoice"
- "No internet connection. Please try again"
- "Camera permission denied"
- "Invalid file type. Please use JPG or PNG"

---

## 🚀 Deployment

### Hosting Options:
- GitHub Pages (recommended for MVP)
- Netlify
- Vercel
- Any static hosting

### Build Steps:
1. No build process needed (vanilla JS)
2. Upload files to hosting
3. Ensure HTTPS is enabled
4. Test on mobile devices

---

## 📊 Testing Checklist

### Functionality:
- [ ] Can enter Sheets ID
- [ ] Can take photo (mobile)
- [ ] Can upload image (desktop)
- [ ] Image preview works
- [ ] Can send to N8N
- [ ] Success state shows correctly
- [ ] Error state shows correctly
- [ ] Can process multiple invoices in a row

### PWA:
- [ ] Install prompt appears
- [ ] App installs correctly
- [ ] App icon shows on home screen
- [ ] Offline message shows when no internet

### Devices:
- [ ] Works on iPhone (Safari)
- [ ] Works on Android (Chrome)
- [ ] Works on Desktop (Chrome, Firefox)
- [ ] Responsive on different screen sizes

---

## 📚 Documentation to Include

### README.md should have:
1. What the app does
2. How to set up N8N webhook
3. How to get Google Sheets ID
4. How to install the PWA
5. How to use the app
6. Troubleshooting common issues

---

## 🎯 Success Metrics for MVP

1. App loads in < 3 seconds
2. Image capture works on first try
3. Processing completes in < 10 seconds
4. 0 critical bugs
5. Works on iOS and Android

---

## 🔄 Future Enhancements (Post-MVP)

*Not for v1, but good to keep in mind:*
- Data review before submission
- Persistent storage of Sheets ID
- History of processed invoices
- Batch processing
- Better image preprocessing
- Column mapping
- Offline queue

---

## 💡 Implementation Notes

### Keep It Simple:
- No complex state management
- No build tools or bundlers
- Use Tailwind CDN (no configuration needed)
- Vanilla JavaScript only
- Clear, commented code
- Minimal files

### Tailwind Best Practices:
- Use utility classes directly in HTML
- Avoid custom CSS (use Tailwind utilities)
- Use responsive prefixes: `md:`, `lg:`
- Leverage Tailwind's default spacing scale
- Use Tailwind color palette (gray, blue, green, red)

### Focus On:
- Core functionality working perfectly
- Clean, modern UI with Tailwind
- Good error messages
- Mobile experience
- Fast loading (CDN caching)

---

## 📞 Support & Configuration

### N8N Webhook Setup:
```
1. Create N8N workflow
2. Add Webhook node (POST)
3. Add AI processing (GPT-4 Vision or similar)
4. Add Google Sheets node
5. Get webhook URL
6. Add URL to CONFIG in app.js
```

### Google Sheets ID:
```
From URL: https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
Extract: SHEET_ID_HERE
```

---

## ✨ Final Deliverables

1. ✅ Fully functional PWA
2. ✅ All HTML/CSS/JS files
3. ✅ PWA manifest and service worker
4. ✅ App icons (8 sizes)
5. ✅ README with setup instructions
6. ✅ Tested on mobile and desktop
7. ✅ Ready to deploy to GitHub Pages

---

**Remember: This is MVP v1 - Keep it SIMPLE and FUNCTIONAL!**

The goal is to have a working app that does ONE thing well:
**Take a photo → Send to N8N → Done**

Everything else can be added in v2, v3, etc.
