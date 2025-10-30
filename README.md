# 📸 Beautiful Photo Gallery

A modern, responsive photo gallery web application with upload functionality.

## ✨ Features

- **Beautiful Masonry Layout** - Responsive grid that adapts to all screen sizes
- **Lightbox Viewer** - Full-screen image viewing with keyboard navigation
- **Upload Photos** - Drag & drop or browse to add new photos
- **Smooth Animations** - Elegant transitions and hover effects
- **Video Support** - Display both images and videos
- **Modern UI** - Built with Tailwind CSS and Font Awesome icons

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended for Sharing)
Host your gallery online for free! See [DEPLOYMENT.md](DEPLOYMENT.md) for full instructions.

**Quick Deploy:**
1. Double-click `setup-github.bat`
2. Follow the prompts
3. Your gallery will be live at: `https://YOUR-USERNAME.github.io/photo-gallery/`

### Option 2: Local Server
For testing and development:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

**Using Node.js:**
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000

# Then open: http://localhost:8000
```

**Using PHP:**
```bash
php -S localhost:8000

# Then open: http://localhost:8000
```

### Option 3: Simple File Open (Basic)
1. Simply double-click `index.html` to open in your browser
2. The gallery will display all photos in the folder

## 🎮 Usage

### Viewing Photos
- Click any photo to open in lightbox mode
- Use arrow keys (← →) or navigation buttons to browse
- Press ESC to close lightbox

### Uploading Photos
1. Click the **+** button in the bottom-right corner
2. Drag & drop files or click "Browse Files"
3. Preview your selections
4. Click "Upload Files" to add them to the gallery

### Keyboard Shortcuts
- `←` Previous image (in lightbox)
- `→` Next image (in lightbox)
- `ESC` Close lightbox

## 📁 File Structure

```
images/
├── index.html          # Main HTML file
├── gallery.js          # JavaScript functionality
├── README.md          # This file
└── [your photos]      # All your image files
```

## 🎨 Customization

### Change Colors
Edit the gradient colors in `index.html`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modify Grid Columns
Adjust the responsive breakpoints in the CSS:
```css
@media (min-width: 1280px) {
    .gallery-container {
        columns: 4; /* Change this number */
    }
}
```

### Update Gallery Title
Change the title in `index.html`:
```html
<h1>My Photo Gallery</h1>
```

## 📝 Notes

- **Upload Feature**: Currently stores uploaded images in browser memory (client-side only)
- For persistent uploads, you'll need a backend server (Node.js, PHP, Python, etc.)
- Supported formats: JPG, PNG, GIF, MP4
- All images are loaded from the same directory as `index.html`

## 🔧 Future Enhancements

To make uploads persistent, you can:
1. Set up a backend server (Express.js, Flask, etc.)
2. Use cloud storage (Firebase, AWS S3, Cloudinary)
3. Implement a database for metadata
4. Add user authentication
5. Enable photo editing features

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📄 License

Free to use and modify for personal and commercial projects.

---

**Enjoy your beautiful photo gallery! 🎉**
