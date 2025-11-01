// Invoice Parser PWA - Camera and File Handling

// Capture photo using device camera
async function capturePhoto() {
  try {
    // Check if getUserMedia is supported
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Camera access is not supported on this device/browser. Please use the Upload Image option instead.');
      return;
    }

    // Request camera access
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'environment', // Use rear camera on mobile
        width: { ideal: 1920 },
        height: { ideal: 1080 }
      }
    });

    // Create video element to capture photo
    const video = document.createElement('video');
    video.srcObject = stream;
    video.autoplay = true;
    video.playsInline = true;

    // Create capture UI
    createCameraUI(video, stream);

  } catch (error) {
    console.error('Camera error:', error);

    // Handle specific error types
    if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
      alert('Camera permission denied. Please enable camera access in your browser settings and try again.');
    } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
      alert('No camera found on this device. Please use the Upload Image option instead.');
    } else {
      alert('Failed to access camera. Please try using the Upload Image option instead.');
    }
  }
}

// Create camera UI overlay
function createCameraUI(video, stream) {
  // Create overlay container
  const overlay = document.createElement('div');
  overlay.id = 'cameraOverlay';
  overlay.className = 'fixed inset-0 bg-black z-50 flex flex-col';

  // Create header
  const header = document.createElement('div');
  header.className = 'bg-black bg-opacity-75 px-4 py-3 flex items-center justify-between';
  header.innerHTML = `
    <button id="closeCameraBtn" class="text-white hover:text-gray-300 transition">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>
    <h2 class="text-white font-semibold">Take Photo</h2>
    <div class="w-6"></div>
  `;

  // Create video container
  const videoContainer = document.createElement('div');
  videoContainer.className = 'flex-1 flex items-center justify-center bg-black';
  video.className = 'max-w-full max-h-full object-contain';
  videoContainer.appendChild(video);

  // Create controls
  const controls = document.createElement('div');
  controls.className = 'bg-black bg-opacity-75 px-4 py-6 flex items-center justify-center';
  controls.innerHTML = `
    <button id="captureBtn" class="w-16 h-16 bg-white rounded-full border-4 border-blue-600 hover:bg-gray-100 transition transform hover:scale-105">
    </button>
  `;

  // Assemble overlay
  overlay.appendChild(header);
  overlay.appendChild(videoContainer);
  overlay.appendChild(controls);
  document.body.appendChild(overlay);

  // Wait for video to be ready
  video.addEventListener('loadedmetadata', () => {
    video.play();
  });

  // Close button handler
  document.getElementById('closeCameraBtn').addEventListener('click', () => {
    stopCamera(stream);
    document.body.removeChild(overlay);
  });

  // Capture button handler
  document.getElementById('captureBtn').addEventListener('click', () => {
    const imageData = captureFrame(video);
    stopCamera(stream);
    document.body.removeChild(overlay);

    // Convert data URL to File object
    dataURLtoFile(imageData, 'invoice.jpg').then(file => {
      handleFileSelection(file);
    });
  });
}

// Capture frame from video
function captureFrame(video) {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const context = canvas.getContext('2d');
  context.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Return as data URL (JPEG format, 90% quality)
  return canvas.toDataURL('image/jpeg', 0.9);
}

// Stop camera stream
function stopCamera(stream) {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
}

// Convert data URL to File object
function dataURLtoFile(dataURL, filename) {
  return new Promise((resolve, reject) => {
    try {
      const arr = dataURL.split(',');
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);

      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }

      const file = new File([u8arr], filename, { type: mime });
      resolve(file);
    } catch (error) {
      reject(error);
    }
  });
}

// Check camera permissions (optional - for better UX)
async function checkCameraPermission() {
  if (!navigator.permissions) {
    return 'prompt'; // Permissions API not supported
  }

  try {
    const result = await navigator.permissions.query({ name: 'camera' });
    return result.state; // 'granted', 'denied', or 'prompt'
  } catch (error) {
    return 'prompt';
  }
}
