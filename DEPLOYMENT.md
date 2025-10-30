# 🚀 Deploy to GitHub Pages

Follow these steps to host your photo gallery on GitHub Pages for free!

## 📋 Prerequisites

- A GitHub account (create one at https://github.com)
- Git installed on your computer

## 🔧 Step-by-Step Deployment

### 1. Initialize Git Repository

Open terminal/command prompt in the `images` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Photo gallery"
```

### 2. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `photo-gallery` (or any name you prefer)
3. Description: "My beautiful photo gallery"
4. Make it **Public** (required for free GitHub Pages)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

### 3. Push to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/YOUR-USERNAME/photo-gallery.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under "Source", select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**

### 5. Access Your Gallery

After 1-2 minutes, your gallery will be live at:
```
https://YOUR-USERNAME.github.io/photo-gallery/
```

## 📸 Adding New Photos

### Method 1: Via GitHub Web Interface
1. Go to your repository on GitHub
2. Click "Add file" → "Upload files"
3. Drag and drop your new photos
4. Scroll down and click "Commit changes"
5. Update `gallery.js` to include the new filenames in the `imageFiles` array

### Method 2: Via Git (Recommended)
```bash
# Add new photos to the folder
# Then commit and push:
git add .
git commit -m "Add new photos"
git push
```

Don't forget to update the `imageFiles` array in `gallery.js`!

## 🔄 Automatic Photo Loading (Advanced)

To avoid manually updating the file list, you can:

### Option A: Use GitHub API
Modify `gallery.js` to fetch files from GitHub API:
```javascript
// This would require updating the JavaScript to use GitHub's API
// to list repository contents
```

### Option B: Create a JSON manifest
Create a `photos.json` file:
```json
{
  "images": [
    "photo1.jpg",
    "photo2.jpg"
  ]
}
```

Then update `gallery.js` to load from this JSON file.

## 🎨 Custom Domain (Optional)

To use your own domain (e.g., `gallery.yourdomain.com`):

1. Buy a domain from any registrar
2. In your repository, create a file named `CNAME` with your domain:
   ```
   gallery.yourdomain.com
   ```
3. In your domain's DNS settings, add a CNAME record:
   - Type: CNAME
   - Name: gallery (or @)
   - Value: YOUR-USERNAME.github.io

## ⚠️ Important Notes

### File Size Limits
- GitHub has a 100MB file size limit per file
- Repository size should stay under 1GB
- Compress large images before uploading

### Privacy
- GitHub Pages sites are **always public**
- Anyone with the URL can view your photos
- Don't upload sensitive/private photos

### Upload Feature
- The upload button will work on GitHub Pages
- However, uploads are **temporary** (stored in browser only)
- They won't persist after page refresh
- To make uploads permanent, you'd need a backend server

## 🔧 Troubleshooting

### Gallery not loading?
1. Check that `index.html` is in the root folder
2. Verify GitHub Pages is enabled in Settings
3. Wait 2-3 minutes for deployment
4. Clear browser cache

### Images not showing?
1. Make sure image filenames in `gallery.js` match exactly (case-sensitive)
2. Check that images are in the same folder as `index.html`
3. Verify images are committed and pushed to GitHub

### 404 Error?
- Check the URL format: `https://username.github.io/repository-name/`
- Make sure repository is public
- Verify branch is set to `main` in Pages settings

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [Markdown Guide](https://www.markdownguide.org/)

## 🎉 You're Done!

Your photo gallery is now live on the internet! Share the URL with friends and family.

---

**Need help?** Open an issue on your GitHub repository or check the documentation.
