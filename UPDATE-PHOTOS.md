# 📸 How to Add New Photos to Your Gallery

After deploying to GitHub Pages, here's how to add new photos:

## 🔄 Method 1: Using Git (Recommended)

### Step 1: Add Your Photos
1. Copy your new photos to the `images` folder
2. Note the filenames (e.g., `new-photo1.jpg`, `new-photo2.jpg`)

### Step 2: Update gallery.js
Open `gallery.js` and add your new filenames to the `imageFiles` array:

```javascript
const imageFiles = [
    '2.jpg',
    'IMG-20251027-WA0002.jpg',
    // ... existing files ...
    'new-photo1.jpg',  // Add your new photos here
    'new-photo2.jpg',
    'new-photo3.jpg'
];
```

### Step 3: Commit and Push
```bash
git add .
git commit -m "Add new photos"
git push
```

Your gallery will update in 1-2 minutes!

## 🌐 Method 2: Using GitHub Website

### Step 1: Upload Photos
1. Go to your repository on GitHub
2. Click "Add file" → "Upload files"
3. Drag and drop your new photos
4. Click "Commit changes"

### Step 2: Edit gallery.js
1. Click on `gallery.js` in your repository
2. Click the pencil icon (Edit)
3. Add your new filenames to the `imageFiles` array
4. Click "Commit changes"

## 🎬 Adding Videos

For video files (MP4, etc.):

1. Add the video file to your folder
2. Update the `videoFiles` array in `gallery.js`:

```javascript
const videoFiles = [
    'VID-20251027-WA0001.mp4',
    'my-new-video.mp4'  // Add here
];
```

## 📝 Quick Reference

### File Size Limits
- Maximum file size: 100MB per file
- Recommended: Keep images under 5MB for faster loading
- Compress large images before uploading

### Supported Formats
- **Images**: JPG, PNG, GIF, WebP, SVG
- **Videos**: MP4, WebM, OGG

### Image Optimization Tips
Use online tools to compress images:
- [TinyPNG](https://tinypng.com/) - PNG/JPG compression
- [Squoosh](https://squoosh.app/) - Advanced image optimization
- [ImageOptim](https://imageoptim.com/) - Desktop app (Mac/Windows)

## 🔧 Troubleshooting

### New photos not showing?
1. **Check filenames** - Must match exactly (case-sensitive)
2. **Clear cache** - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. **Wait** - GitHub Pages takes 1-2 minutes to update
4. **Verify push** - Check that files appear in your GitHub repository

### Images loading slowly?
1. Compress images to reduce file size
2. Use JPG for photos (smaller than PNG)
3. Resize large images (recommended max: 2000px width)

## 🚀 Pro Tip: Batch Update Script

Create `update-gallery.bat` for quick updates:

```batch
@echo off
echo Adding new photos to gallery...
git add .
git commit -m "Update gallery with new photos"
git push
echo Done! Gallery will update in 1-2 minutes.
pause
```

Save this in your images folder and double-click to push updates!

## 📱 Mobile Upload

To add photos from your phone:
1. Use GitHub mobile app
2. Or email photos to yourself and add via computer
3. Or use cloud storage (Dropbox, Google Drive) to sync

---

**Happy photo sharing! 📸**
