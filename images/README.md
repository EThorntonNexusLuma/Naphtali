# Image Folders

This directory contains all images for the website.

## Folder Structure

```
images/
├── hero/           - Hero section background images
├── about/          - About page images (3 images)
├── portfolio/      - Portfolio project images
└── README.md       - This file
```

## How to Add Images

1. **Hero Image** (Homepage)
   - Place your hero background image in `images/hero/`
   - Update the path in `js/config.js` under `homepage.hero.heroImage`
   - Recommended size: 1920x1080px

2. **Portfolio Images** (Homepage)
   - Place portfolio project images in `images/portfolio/`
   - Update the paths in `js/config.js` under `homepage.portfolio.projects[].image`
   - Recommended size: 900x600px

3. **About Page Images**
   - Place 3 images in `images/about/`
   - Update the paths in `js/config.js` under `about.story.images[]`
   - Recommended sizes: Main image 600x900px, Other images 600x300px

## Supported Formats

- JPG/JPEG (recommended for photos)
- PNG (for images with transparency)
- WebP (for modern browsers, best compression)

## Optimization Tips

- Compress images before uploading to reduce page load time
- Use descriptive filenames (e.g., `hero-photographer-studio.jpg`)
- Maintain aspect ratios for consistent design
- Consider using WebP format for better performance
