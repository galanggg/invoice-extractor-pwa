// Invoice Parser PWA - Main Application Logic

// Configuration
const CONFIG = {
  API_ENDPOINT: '/api/process-invoice', // Vercel serverless function proxy
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png']
};

// Application State
const AppState = {
  sheetsId: null,
  capturedImage: null, // base64 string
  sheetsUrl: null,
  currentScreen: 'setup'
};

// DOM Elements
const screens = {
  setup: document.getElementById('setupScreen'),
  capture: document.getElementById('captureScreen'),
  preview: document.getElementById('previewScreen'),
  processing: document.getElementById('processingScreen'),
  success: document.getElementById('successScreen'),
  error: document.getElementById('errorScreen')
};

const elements = {
  sheetsIdInput: document.getElementById('sheetsId'),
  sheetsIdError: document.getElementById('sheetsIdError'),
  connectBtn: document.getElementById('connectBtn'),
  helpBtn: document.getElementById('helpBtn'),
  backFromCapture: document.getElementById('backFromCapture'),
  takePhotoBtn: document.getElementById('takePhotoBtn'),
  uploadBtn: document.getElementById('uploadBtn'),
  fileInput: document.getElementById('fileInput'),
  backFromPreview: document.getElementById('backFromPreview'),
  previewImage: document.getElementById('previewImage'),
  processBtn: document.getElementById('processBtn'),
  retakeBtn: document.getElementById('retakeBtn'),
  processAnotherBtn: document.getElementById('processAnotherBtn'),
  viewSheetsBtn: document.getElementById('viewSheetsBtn'),
  retryBtn: document.getElementById('retryBtn'),
  goBackBtn: document.getElementById('goBackBtn'),
  errorMessage: document.getElementById('errorMessage'),
  offlineAlert: document.getElementById('offlineAlert')
};

// Screen Navigation
function showScreen(screenName) {
  // Hide all screens
  Object.values(screens).forEach(screen => {
    screen.classList.add('hidden');
  });

  // Show requested screen
  if (screens[screenName]) {
    screens[screenName].classList.remove('hidden');
    AppState.currentScreen = screenName;
  }
}

// Validate Sheets ID
function validateSheetsId(sheetsId) {
  // Basic validation: not empty and reasonable length
  if (!sheetsId || sheetsId.trim().length === 0) {
    return false;
  }
  // Google Sheets ID is typically 44 characters, but we'll be lenient
  if (sheetsId.trim().length < 20) {
    return false;
  }
  return true;
}

// Show/Hide Error for Sheets ID
function showSheetsIdError(show) {
  if (show) {
    elements.sheetsIdError.classList.remove('hidden');
    elements.sheetsIdInput.classList.add('border-red-500');
    elements.sheetsIdInput.classList.remove('border-gray-300');
  } else {
    elements.sheetsIdError.classList.add('hidden');
    elements.sheetsIdInput.classList.remove('border-red-500');
    elements.sheetsIdInput.classList.add('border-gray-300');
  }
}

// Event Listeners

// Connect to Sheets button
elements.connectBtn.addEventListener('click', () => {
  const sheetsId = elements.sheetsIdInput.value.trim();

  if (!validateSheetsId(sheetsId)) {
    showSheetsIdError(true);
    return;
  }

  // Store sheets ID
  AppState.sheetsId = sheetsId;
  showSheetsIdError(false);

  // Navigate to capture screen
  showScreen('capture');
});

// Allow enter key to submit
elements.sheetsIdInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    elements.connectBtn.click();
  }
});

// Help button (shows alert with instructions)
elements.helpBtn.addEventListener('click', () => {
  alert('To find your Google Sheets ID:\n\n1. Open your Google Sheet\n2. Look at the URL in your browser\n3. The Sheets ID is the long string between "/d/" and "/edit"\n\nExample URL:\nhttps://docs.google.com/spreadsheets/d/YOUR_SHEETS_ID_HERE/edit\n\nCopy and paste YOUR_SHEETS_ID_HERE into the field above.');
});

// Back from capture screen
elements.backFromCapture.addEventListener('click', () => {
  showScreen('setup');
});

// Take Photo button
elements.takePhotoBtn.addEventListener('click', () => {
  if (!checkOnlineStatus()) {
    return;
  }
  capturePhoto();
});

// Upload button
elements.uploadBtn.addEventListener('click', () => {
  if (!checkOnlineStatus()) {
    return;
  }
  elements.fileInput.click();
});

// File input change
elements.fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    handleFileSelection(file);
  }
});

// Back from preview screen
elements.backFromPreview.addEventListener('click', () => {
  showScreen('capture');
});

// Process button
elements.processBtn.addEventListener('click', () => {
  if (!checkOnlineStatus()) {
    return;
  }
  processInvoice();
});

// Retake button
elements.retakeBtn.addEventListener('click', () => {
  AppState.capturedImage = null;
  showScreen('capture');
});

// Process another button
elements.processAnotherBtn.addEventListener('click', () => {
  AppState.capturedImage = null;
  showScreen('capture');
});

// View in Sheets button
elements.viewSheetsBtn.addEventListener('click', () => {
  if (AppState.sheetsUrl) {
    window.open(AppState.sheetsUrl, '_blank');
  } else {
    // Fallback: construct URL from sheets ID
    const url = `https://docs.google.com/spreadsheets/d/${AppState.sheetsId}/edit`;
    window.open(url, '_blank');
  }
});

// Retry button
elements.retryBtn.addEventListener('click', () => {
  showScreen('preview');
});

// Go back button
elements.goBackBtn.addEventListener('click', () => {
  showScreen('capture');
});

// Handle file selection (from camera or upload)
function handleFileSelection(file) {
  // Validate file type
  if (!CONFIG.ALLOWED_TYPES.includes(file.type)) {
    showError('Invalid file type. Please use JPG or PNG format.');
    return;
  }

  // Validate file size
  if (file.size > CONFIG.MAX_FILE_SIZE) {
    showError('File is too large. Maximum size is 5MB.');
    return;
  }

  // Convert to base64
  const reader = new FileReader();
  reader.onload = (e) => {
    AppState.capturedImage = e.target.result;
    elements.previewImage.src = e.target.result;
    showScreen('preview');
  };
  reader.onerror = () => {
    showError('Failed to read file. Please try again.');
  };
  reader.readAsDataURL(file);
}

// Process invoice (send to N8N)
async function processInvoice() {
  // Show processing screen
  showScreen('processing');
  resetProcessingSteps();

  try {
    // Step 1: Start uploading image
    updateProcessingStep(1, 'active');

    // Small delay to show the first step
    await sleep(300);
    updateProcessingStep(1, 'complete');

    // Step 2: Extracting data with AI (actual N8N call)
    updateProcessingStep(2, 'active');

    // Send to N8N API - this is where the actual work happens
    const response = await sendToN8N(AppState.capturedImage, AppState.sheetsId);

    // N8N has processed the image
    updateProcessingStep(2, 'complete');

    // Step 3: Writing to Google Sheets
    updateProcessingStep(3, 'active');

    // Small delay to show sheets writing step
    await sleep(500);
    updateProcessingStep(3, 'complete');

    // Store sheets URL if provided
    if (response.sheetsUrl) {
      AppState.sheetsUrl = response.sheetsUrl;
    }

    // Show success with any data from N8N
    if (response.data) {
      console.log('N8N Response Data:', response.data);
      // You can display extracted invoice data here if needed
    }

    // Show success
    showScreen('success');

  } catch (error) {
    console.error('Processing error:', error);
    showError(error.message || 'Processing failed. Please try again.');
  }
}

// Update processing step UI
function resetProcessingSteps() {
  for (let i = 1; i <= 3; i++) {
    const step = document.getElementById(`step${i}`);
    const icon = step.querySelector('div');
    const text = step.querySelector('span');

    icon.className = 'flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full';
    icon.innerHTML = '';
    text.className = 'text-sm text-gray-400';
  }
}

function updateProcessingStep(stepNumber, state) {
  const step = document.getElementById(`step${stepNumber}`);
  const icon = step.querySelector('div');
  const text = step.querySelector('span');

  if (state === 'active') {
    icon.className = 'flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full animate-pulse flex items-center justify-center';
    icon.innerHTML = '<div class="w-2 h-2 bg-white rounded-full"></div>';
    text.className = 'text-sm text-gray-900 font-medium';
  } else if (state === 'complete') {
    icon.className = 'flex-shrink-0 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center';
    icon.innerHTML = `
      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>
    `;
    text.className = 'text-sm text-gray-500';
  }
}

// Show error screen
function showError(message) {
  elements.errorMessage.innerHTML = `<span class="font-semibold">Error:</span> ${message}`;
  showScreen('error');
}

// Online/Offline detection
function checkOnlineStatus() {
  if (!navigator.onLine) {
    elements.offlineAlert.classList.remove('hidden');
    setTimeout(() => {
      elements.offlineAlert.classList.add('hidden');
    }, 5000);
    return false;
  }
  return true;
}

// Listen for online/offline events
window.addEventListener('online', () => {
  elements.offlineAlert.classList.add('hidden');
});

window.addEventListener('offline', () => {
  elements.offlineAlert.classList.remove('hidden');
});

// Utility function: sleep
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Initialize app
function init() {
  console.log('Invoice Parser PWA initialized');
  showScreen('setup');

  // Check if already configured (for demo purposes)
  const urlParams = new URLSearchParams(window.location.search);
  const sheetsId = urlParams.get('sheetsId');
  if (sheetsId) {
    elements.sheetsIdInput.value = sheetsId;
  }
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
