# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Invoice Parser PWA - A Progressive Web App that captures/uploads invoice photos, sends them to N8N for AI processing, and automatically populates data into Google Sheets.

**Current Status**: Early development phase - requirements defined, implementation pending.

**Tech Stack**: Vanilla JavaScript, HTML5, Tailwind CSS (CDN), PWA APIs (Service Worker, Camera API)

## Development Commands

This project uses vanilla JavaScript with no build process:

**Local Development**:
```bash
# Serve locally (use any simple HTTP server)
python3 -m http.server 8000
# or
npx serve .
```

**Testing**:
- Manual testing on mobile devices required
- HTTPS required for camera access (use ngrok for local testing)

## Architecture

### Application Flow
```
1. Setup Screen → User enters Google Sheets ID
2. Capture Screen → Take photo OR upload image
3. Preview Screen → Confirm image before processing
4. Processing Screen → Show loading state with progress steps
5. Success/Error Screen → Display result and action buttons
```

### File Structure (Target)
```
/
├── index.html           # Main HTML with Tailwind CDN
├── js/
│   ├── app.js          # Main application logic and state management
│   ├── camera.js       # Camera/file upload handling
│   └── api.js          # N8N webhook integration
├── manifest.json       # PWA manifest
├── sw.js              # Service worker (offline detection only)
├── icons/             # App icons (72x72 to 512x512)
└── README.md          # User-facing documentation
```

### Key Implementation Details

**State Management**: Simple vanilla JS object in `app.js`:
- Store Sheets ID in memory (session only)
- Track current screen state
- Store captured image as base64

**N8N Integration**:
- Endpoint: POST to configured webhook URL
- Payload: FormData or JSON with `image` (base64) and `sheetsId`
- Response handling: Success shows extracted data, error shows retry option

**PWA Requirements**:
- Must be served over HTTPS (camera access)
- Service worker for installability (no offline caching for MVP)
- manifest.json with proper icons and theme colors

### Design System (Tailwind)

**Color Palette**:
- Primary: `blue-600` (#2563eb)
- Success: `green-600`
- Error: `red-600`
- Background: `gray-50`
- Text: `gray-900` (primary), `gray-600` (secondary)

**Component Patterns**:
- Use utility classes directly in HTML (no custom CSS)
- Mobile-first responsive design
- All interactive elements have hover/focus states
- Consistent spacing: `p-4`, `space-y-4`, `mb-6`, etc.

See TAILWIND-UI-COMPONENTS.md for complete component library.

## MVP Scope

**MUST HAVE**:
- Google Sheets ID input (basic validation)
- Camera capture + file upload (JPG/PNG only, max 5MB)
- Image preview before processing
- Send to N8N webhook
- Loading state during processing
- Success/error handling
- Installable PWA
- Offline detection

**EXPLICITLY EXCLUDED FROM MVP**:
- Column mapping configuration
- Data review/editing
- Offline queue/sync
- Batch processing
- History view
- IndexedDB storage
- Authentication
- Image preprocessing (crop, rotate, enhance)

## Configuration

**Environment Variables** (hardcoded in `app.js` for MVP):
```javascript
const CONFIG = {
  N8N_WEBHOOK_URL: 'https://your-n8n-instance.com/webhook/invoice-parser',
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png']
};
```

## Critical Implementation Notes

1. **Keep It Simple**: No frameworks, no build tools, no bundlers
2. **Mobile-First**: Design and test for mobile devices primarily
3. **Error Handling**: Cover all scenarios listed in REQUIREMENTS.md:719-727
4. **Camera Permissions**: Handle denial gracefully with clear messaging
5. **File Validation**: Check type and size before upload
6. **Network Errors**: Detect offline state and show appropriate message

## Testing Requirements

**Device Testing**:
- iOS Safari (primary mobile target)
- Chrome Mobile (Android)
- Desktop Chrome/Firefox

**Functionality Checklist**:
- Camera capture works on mobile
- File upload works on desktop
- PWA install prompt appears
- Offline detection shows message
- N8N integration sends correct payload
- Success/error states display correctly

## N8N Webhook Contract

**Expected Request**:
```javascript
{
  "image": "base64_encoded_string",
  "sheetsId": "your_sheets_id_here"
}
```

**Expected Response**:
```javascript
// Success
{
  "success": true,
  "message": "Invoice processed successfully",
  "sheetsUrl": "https://docs.google.com/spreadsheets/d/SHEET_ID"
}

// Error
{
  "success": false,
  "error": "Error message here"
}
```

## Important Constraints

1. **No External Dependencies**: Everything via CDN (Tailwind only)
2. **Session-Only Storage**: Don't persist Sheets ID
3. **HTTPS Required**: For camera access and PWA features
4. **Single File Processing**: No batch operations in MVP
5. **No Authentication**: Trust-based system for MVP

## Reference Documentation

- Full requirements: See REQUIREMENTS.md
- Complete UI components: See TAILWIND-UI-COMPONENTS.md
- PWA manifest structure: REQUIREMENTS.md:671-694
- All screen designs with code: TAILWIND-UI-COMPONENTS.md:10-398
