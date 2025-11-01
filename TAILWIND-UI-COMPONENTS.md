# Invoice Parser PWA - Tailwind UI Components

## 🎨 Complete Tailwind Component Library

This document contains all ready-to-use Tailwind components for the Invoice Parser PWA.

---

## 📱 Complete Screen Templates

### 1. Setup Screen (Initial Screen)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice Parser - Setup</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50">
  
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      
      <!-- Header Section -->
      <div class="text-center mb-8">
        <!-- App Icon -->
        <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
        </div>
        
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Invoice Parser</h1>
        <p class="text-gray-600">Scan invoices to Google Sheets instantly</p>
      </div>

      <!-- Main Card -->
      <div class="bg-white rounded-lg shadow-lg p-6">
        <label for="sheetsId" class="block text-sm font-medium text-gray-700 mb-2">
          Google Sheets ID
        </label>
        <input 
          type="text" 
          id="sheetsId"
          placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
        <p class="text-xs text-gray-500 mt-2 flex items-center">
          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Found in your Google Sheet URL
        </p>
        
        <button class="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
          Connect to Sheets
        </button>
      </div>

      <!-- Help Link -->
      <div class="mt-6 text-center">
        <button class="text-sm text-blue-600 hover:text-blue-700 hover:underline">
          How do I find my Sheets ID?
        </button>
      </div>

    </div>
  </div>

</body>
</html>
```

---

### 2. Capture Screen

```html
<body class="bg-gray-50">
  
  <!-- Header with Back Button -->
  <div class="bg-white border-b border-gray-200 px-4 py-3 flex items-center sticky top-0 z-10">
    <button onclick="goBack()" class="text-gray-600 hover:text-gray-900 transition">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>
    <h2 class="ml-3 text-lg font-semibold text-gray-900">Scan Invoice</h2>
  </div>

  <!-- Main Content -->
  <div class="p-4 max-w-md mx-auto pt-12">
    
    <!-- Icon Section -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mb-4 shadow-lg">
        <svg class="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">Choose Method</h3>
      <p class="text-gray-600">Take a photo or upload from your device</p>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-4">
      
      <!-- Take Photo Button -->
      <button onclick="openCamera()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-3">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
        </svg>
        <span>Take Photo</span>
      </button>

      <!-- Upload Button -->
      <button onclick="uploadFile()" class="w-full bg-white hover:bg-gray-50 text-gray-900 font-semibold py-4 px-6 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition duration-200 flex items-center justify-center space-x-3">
        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
        </svg>
        <span>Upload Image</span>
      </button>

    </div>

    <!-- Info Card -->
    <div class="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <p class="text-sm text-blue-800">
        <span class="font-semibold">Tip:</span> Make sure the invoice is clear and well-lit for best AI extraction results
      </p>
    </div>

  </div>

</body>
```

---

### 3. Preview & Confirm Screen

```html
<body class="bg-gray-50">
  
  <!-- Header -->
  <div class="bg-white border-b border-gray-200 px-4 py-3 flex items-center sticky top-0 z-10">
    <button onclick="goBack()" class="text-gray-600 hover:text-gray-900 transition">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>
    <h2 class="ml-3 text-lg font-semibold text-gray-900">Preview Invoice</h2>
  </div>

  <div class="p-4 max-w-md mx-auto pb-24">
    
    <!-- Image Preview Card -->
    <div class="bg-white rounded-lg shadow-xl overflow-hidden mb-4 border border-gray-200">
      <div class="aspect-[3/4] bg-gray-100 flex items-center justify-center relative">
        <!-- Image will be injected here -->
        <img id="previewImage" src="" alt="Invoice Preview" class="w-full h-full object-contain" />
        
        <!-- Loading Overlay (hidden by default) -->
        <div id="imageLoading" class="absolute inset-0 bg-gray-900 bg-opacity-50 hidden items-center justify-center">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
        </div>
      </div>
      
      <!-- Image Info -->
      <div class="px-4 py-3 bg-gray-50 border-t border-gray-200">
        <p class="text-xs text-gray-600 flex items-center">
          <svg class="w-4 h-4 mr-1.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
          Image ready for processing
        </p>
      </div>
    </div>

    <!-- Action Buttons (Fixed at bottom) -->
    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 space-y-3 max-w-md mx-auto">
      
      <!-- Process Button -->
      <button onclick="processInvoice()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
        </svg>
        <span>Process Invoice</span>
      </button>

      <!-- Retake Button -->
      <button onclick="retakePhoto()" class="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg border border-gray-300 hover:border-gray-400 transition duration-200">
        Retake / Choose Again
      </button>

    </div>

  </div>

</body>
```

---

### 4. Processing Screen

```html
<body class="bg-gray-50">
  
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md text-center">
      
      <!-- Animated Spinner -->
      <div class="inline-flex items-center justify-center w-20 h-20 mb-6">
        <div class="animate-spin rounded-full h-20 w-20 border-4 border-gray-200 border-t-blue-600"></div>
      </div>

      <!-- Status Text -->
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Processing Invoice</h3>
      <p class="text-gray-600 mb-8">AI is extracting data and updating your sheet</p>

      <!-- Progress Steps -->
      <div class="bg-white rounded-lg shadow-lg p-6 max-w-sm mx-auto">
        <div class="space-y-4 text-left">
          
          <!-- Step 1: Complete -->
          <div class="flex items-center space-x-3">
            <div class="flex-shrink-0 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <span class="text-sm text-gray-500">Uploading image</span>
          </div>

          <!-- Step 2: Active -->
          <div class="flex items-center space-x-3">
            <div class="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full animate-pulse flex items-center justify-center">
              <div class="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span class="text-sm text-gray-900 font-medium">Extracting data with AI</span>
          </div>

          <!-- Step 3: Pending -->
          <div class="flex items-center space-x-3">
            <div class="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full"></div>
            <span class="text-sm text-gray-400">Writing to Google Sheets</span>
          </div>

        </div>
      </div>

      <!-- Cancel Button (Optional) -->
      <button onclick="cancelProcessing()" class="mt-6 text-sm text-gray-600 hover:text-gray-900 transition">
        Cancel
      </button>

    </div>
  </div>

</body>
```

---

### 5. Success Screen

```html
<body class="bg-gray-50">
  
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      
      <!-- Success Icon with Animation -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4 animate-bounce">
          <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mb-2">Success!</h3>
        <p class="text-gray-600">Invoice has been processed and added to your Google Sheet</p>
      </div>

      <!-- Success Details Card -->
      <div class="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-green-600">
        <div class="space-y-2">
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600">Invoice Number:</span>
            <span class="font-semibold text-gray-900">INV-2024-001</span>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600">Total Amount:</span>
            <span class="font-semibold text-gray-900">$1,234.56</span>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600">Processed At:</span>
            <span class="font-semibold text-gray-900">2:45 PM</span>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="space-y-3">
        
        <!-- Primary Action -->
        <button onclick="processAnother()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
          Process Another Invoice
        </button>

        <!-- Secondary Action -->
        <button onclick="viewInSheets()" class="w-full bg-white hover:bg-gray-50 text-blue-600 font-medium py-3 px-6 rounded-lg border-2 border-blue-600 hover:border-blue-700 transition duration-200 flex items-center justify-center space-x-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
          <span>View in Google Sheets</span>
        </button>

      </div>

    </div>
  </div>

</body>
```

---

### 6. Error Screen

```html
<body class="bg-gray-50">
  
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      
      <!-- Error Icon -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
          <svg class="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mb-2">Processing Failed</h3>
        <p class="text-gray-600">We couldn't process your invoice</p>
      </div>

      <!-- Error Details Card -->
      <div class="bg-red-50 border-l-4 border-red-600 rounded-lg p-4 mb-6 flex items-start space-x-3">
        <svg class="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        <div>
          <p class="text-sm text-red-800">
            <span class="font-semibold">Error:</span> Network connection failed. Please check your internet and try again.
          </p>
          <p class="text-xs text-red-700 mt-1">Error Code: NET_ERR_001</p>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="space-y-3">
        
        <!-- Retry Button -->
        <button onclick="retry()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          <span>Try Again</span>
        </button>

        <!-- Go Back Button -->
        <button onclick="goBack()" class="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg border border-gray-300 hover:border-gray-400 transition duration-200">
          Go Back
        </button>

      </div>

      <!-- Help Link -->
      <div class="mt-6 text-center">
        <button class="text-sm text-gray-600 hover:text-gray-900">
          Need help? Contact support
        </button>
      </div>

    </div>
  </div>

</body>
```

---

## 🧩 Reusable Components

### Loading Spinner

```html
<!-- Small Spinner -->
<div class="animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-blue-600"></div>

<!-- Medium Spinner -->
<div class="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>

<!-- Large Spinner -->
<div class="animate-spin rounded-full h-20 w-20 border-4 border-gray-200 border-t-blue-600"></div>
```

### Alert/Notification Components

```html
<!-- Success Alert -->
<div class="bg-green-50 border-l-4 border-green-600 rounded-lg p-4 flex items-start space-x-3">
  <svg class="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>
  <p class="text-sm text-green-800">Success message here</p>
</div>

<!-- Info Alert -->
<div class="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4 flex items-start space-x-3">
  <svg class="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
  <p class="text-sm text-blue-800">Info message here</p>
</div>

<!-- Warning Alert -->
<div class="bg-yellow-50 border-l-4 border-yellow-600 rounded-lg p-4 flex items-start space-x-3">
  <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
  </svg>
  <p class="text-sm text-yellow-800">Warning message here</p>
</div>

<!-- Error Alert -->
<div class="bg-red-50 border-l-4 border-red-600 rounded-lg p-4 flex items-start space-x-3">
  <svg class="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>
  <p class="text-sm text-red-800">Error message here</p>
</div>
```

### Button Variants

```html
<!-- Primary Button -->
<button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
  Primary Action
</button>

<!-- Secondary Button -->
<button class="w-full bg-white hover:bg-gray-50 text-gray-900 font-semibold py-4 px-6 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition duration-200">
  Secondary Action
</button>

<!-- Outline Button (Blue) -->
<button class="w-full bg-white hover:bg-blue-50 text-blue-600 font-medium py-3 px-6 rounded-lg border-2 border-blue-600 hover:border-blue-700 transition duration-200">
  Outline Action
</button>

<!-- Danger Button -->
<button class="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg">
  Danger Action
</button>

<!-- Success Button -->
<button class="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg">
  Success Action
</button>

<!-- Disabled Button -->
<button disabled class="w-full bg-gray-300 text-gray-500 font-semibold py-4 px-6 rounded-lg cursor-not-allowed">
  Disabled
</button>

<!-- Icon Button -->
<button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>
  <span>With Icon</span>
</button>

<!-- Small Button -->
<button class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition">
  Small Button
</button>
```

### Input Fields

```html
<!-- Text Input -->
<input 
  type="text" 
  placeholder="Enter text"
  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
/>

<!-- Text Input with Label -->
<div>
  <label class="block text-sm font-medium text-gray-700 mb-2">
    Label Text
  </label>
  <input 
    type="text" 
    placeholder="Enter text"
    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
  />
  <p class="text-xs text-gray-500 mt-1">Helper text goes here</p>
</div>

<!-- Input with Icon -->
<div class="relative">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
  </div>
  <input 
    type="text" 
    placeholder="Search..."
    class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
  />
</div>

<!-- Input with Error -->
<div>
  <input 
    type="text" 
    placeholder="Enter text"
    class="w-full px-4 py-3 border-2 border-red-500 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition"
  />
  <p class="text-xs text-red-600 mt-1 flex items-center">
    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
    This field is required
  </p>
</div>
```

### Cards

```html
<!-- Basic Card -->
<div class="bg-white rounded-lg shadow-lg p-6">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">Card Title</h3>
  <p class="text-gray-600">Card content goes here</p>
</div>

<!-- Card with Border Accent -->
<div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">Card Title</h3>
  <p class="text-gray-600">Card content goes here</p>
</div>

<!-- Hoverable Card -->
<div class="bg-white rounded-lg shadow-md hover:shadow-xl p-6 transition duration-200 cursor-pointer transform hover:-translate-y-1">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">Hoverable Card</h3>
  <p class="text-gray-600">Hover over me!</p>
</div>
```

### Modal/Dialog (Optional for errors)

```html
<!-- Overlay -->
<div class="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
  
  <!-- Modal -->
  <div class="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
    
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-xl font-bold text-gray-900">Modal Title</h3>
      <button class="text-gray-400 hover:text-gray-600">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Content -->
    <p class="text-gray-600 mb-6">Modal content goes here</p>

    <!-- Actions -->
    <div class="flex space-x-3">
      <button class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition">
        Confirm
      </button>
      <button class="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg border border-gray-300 transition">
        Cancel
      </button>
    </div>

  </div>

</div>
```

---

## 🎨 Animation Classes

```html
<!-- Fade In -->
<div class="animate-fadeIn">Content</div>

<!-- Bounce -->
<div class="animate-bounce">Content</div>

<!-- Spin -->
<div class="animate-spin">Content</div>

<!-- Pulse -->
<div class="animate-pulse">Content</div>

<!-- Slide Up -->
<div class="transform translate-y-4 transition-transform duration-300 hover:translate-y-0">
  Content
</div>

<!-- Scale on Hover -->
<div class="transform transition-transform duration-200 hover:scale-105">
  Content
</div>
```

---

## 📱 Responsive Utilities

```html
<!-- Hide on Mobile, Show on Desktop -->
<div class="hidden md:block">Desktop only</div>

<!-- Show on Mobile, Hide on Desktop -->
<div class="block md:hidden">Mobile only</div>

<!-- Different Padding on Mobile vs Desktop -->
<div class="p-4 md:p-6 lg:p-8">Responsive padding</div>

<!-- Responsive Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Items -->
</div>

<!-- Responsive Text Size -->
<h1 class="text-2xl md:text-3xl lg:text-4xl">Responsive heading</h1>
```

---

## 🔧 Custom Tailwind Config (if needed)

If you want to add custom animations or extend Tailwind:

```html
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: '#2563eb',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0', transform: 'translateY(10px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          }
        },
        animation: {
          fadeIn: 'fadeIn 0.5s ease-in-out',
        }
      }
    }
  }
</script>
```

---

## ✨ Tips for Using These Components

1. **Copy-Paste Ready**: All components are ready to use
2. **Consistent Spacing**: Uses Tailwind's spacing scale (4, 6, 8, etc.)
3. **Hover Effects**: Most interactive elements have hover states
4. **Focus States**: All inputs have focus rings for accessibility
5. **Responsive**: Works on mobile and desktop out of the box
6. **Dark Mode Ready**: Can easily add dark mode with `dark:` prefix

---

**Ready to build!** Use these components in your PWA and customize as needed.
