# Icons Directory

This directory contains the app icons for the Invoice Parser PWA.

## Required Icon Sizes

- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

## Generating Icons

### Option 1: Using the Icon Generator (Recommended)

1. Open `generate-icons.html` in your web browser
2. Click "Generate All Icons"
3. Download each icon by clicking the "Download" button
4. Save all icons in this directory

### Option 2: Using Online Tools

Visit https://realfavicongenerator.net/ or https://www.pwabuilder.com/ and upload a 512x512 PNG image to generate all required sizes.

### Option 3: Using ImageMagick (CLI)

If you have ImageMagick installed:

```bash
# Create a master 512x512 icon first, then resize:
convert icon-512x512.png -resize 72x72 icon-72x72.png
convert icon-512x512.png -resize 96x96 icon-96x96.png
convert icon-512x512.png -resize 128x128 icon-128x128.png
convert icon-512x512.png -resize 144x144 icon-144x144.png
convert icon-512x512.png -resize 152x152 icon-152x152.png
convert icon-512x512.png -resize 192x192 icon-192x192.png
convert icon-512x512.png -resize 384x384 icon-384x384.png
```

## Design Guidelines

- Use a simple, recognizable icon design
- Ensure good contrast for visibility
- Follow PWA icon guidelines for maskable icons
- Use the brand color: #2563eb (blue-600)
