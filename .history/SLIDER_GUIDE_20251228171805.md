# Rayon Laboratories - Image Slider Setup Guide

## 📸 Image Slider Implementation

Your website now includes a **responsive image slider** in the hero section that automatically cycles through images with manual navigation controls.

## 🖼️ How to Add Your Images

### **Step 1: Add Images to Folder**

1. Place your images in the `images/` folder:
   - `d:\Works\RayonLaboratories\rayonlab\images\`

2. Required images:
   - `laboratory-equipment.jpg` (First slider image)
   - `laboratory-team.jpg` (Second slider image)

### **Step 2: Image Specifications**

For best results, use images with these specifications:

- **Format**: JPG, PNG, or WebP
- **Recommended Size**: 1920x600px (16:9 ratio)
- **Max File Size**: 500KB each
- **Optimization**: Compress images for faster loading

### **Step 3: How to Upload**

Use one of these methods:

#### **Method A: Copy Files Directly**
1. Copy your images to: `images/laboratory-equipment.jpg` and `images/laboratory-team.jpg`
2. Restart your browser to see changes

#### **Method B: Add More Images**
To add additional slides, edit `index.html`:

```html
<div class="slide fade">
    <img src="images/laboratory-equipment.jpg" alt="Laboratory Equipment">
</div>
<div class="slide fade">
    <img src="images/laboratory-team.jpg" alt="Laboratory Team">
</div>
<!-- Add more slides here -->
<div class="slide fade">
    <img src="images/your-new-image.jpg" alt="Description">
</div>
```

And add corresponding dots in the `dots-container`:

```html
<span class="dot" onclick="currentSlide(1)"></span>
<span class="dot" onclick="currentSlide(2)"></span>
<!-- Add new dot -->
<span class="dot" onclick="currentSlide(3)"></span>
```

## ✨ Slider Features

### **Auto-Play**
- Automatically cycles through images every 5 seconds
- Smooth fade transitions between slides

### **Manual Navigation**
- **Previous Arrow** (◄): Show previous image
- **Next Arrow** (►): Show next image
- **Dots**: Click any dot to jump to specific image
- Clicking arrows or dots resets the auto-play timer

### **Responsive Design**
- Arrow size adapts to screen size:
  - Desktop: 60px × 60px
  - Tablet: 50px × 50px
  - Mobile: 35px × 35px
- Dots scale proportionally
- Hero section height: 650px (desktop) → 300px (mobile)

### **Touch-Friendly**
- Large clickable areas on mobile
- Smooth animations
- Visible focus states

## 🎨 Customization Options

### **Change Auto-Play Duration**
In `js/script.js`, find this line:
```javascript
}, 5000); // Change image every 5 seconds
```
Change `5000` to your preferred milliseconds (e.g., `3000` for 3 seconds)

### **Change Slider Height**
In `css/style.css`, adjust the hero section `min-height`:
```css
.hero {
    min-height: 600px; /* Change this value */
}
```

For responsive heights at different breakpoints:
```css
@media (min-width: 1200px) {
    .hero {
        min-height: 650px;
    }
}

@media (max-width: 479px) {
    .hero {
        min-height: 300px;
    }
}
```

### **Modify Arrow Style**
In `css/style.css`, customize `.prev` and `.next`:
```css
.prev, .next {
    background-color: rgba(0, 0, 0, 0.5);
    color: white;
    /* Modify these properties */
}
```

### **Change Dot Style**
In `css/style.css`, customize `.dot`:
```css
.dot {
    background-color: rgba(255, 255, 255, 0.5);
    border: 2px solid rgba(255, 255, 255, 0.7);
}

.dot.active {
    background-color: white;
}
```

## 📱 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Tips

1. **Optimize Images**
   - Use online tools to compress images
   - Recommended: TinyPNG, ImageOptim
   - Aim for < 300KB per image

2. **Use Appropriate Format**
   - JPEG: Photos (best compression)
   - PNG: Graphics with transparency
   - WebP: Modern browsers (best quality/size)

3. **Lazy Loading** (Optional)
   Add to `<img>` tags:
   ```html
   <img src="images/laboratory-equipment.jpg" alt="Equipment" loading="lazy">
   ```

## 🔧 Troubleshooting

### **Images Not Showing**
1. Check file names match exactly (case-sensitive on servers)
2. Verify images are in `images/` folder
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check browser console for errors (F12)

### **Slider Not Auto-Playing**
1. Verify `script.js` is loaded (check HTML)
2. Check browser console for JavaScript errors
3. Ensure no conflicting JavaScript

### **Navigation Arrows Not Working**
1. Verify JavaScript is enabled
2. Check that `changeSlide()` function exists in `script.js`
3. Test with different browser

## 📋 File Structure

```
rayonlab/
├── index.html           # Contains slider HTML
├── css/
│   └── style.css        # Contains slider CSS
├── js/
│   └── script.js        # Contains slider JavaScript
└── images/              # YOUR IMAGES GO HERE
    ├── laboratory-equipment.jpg
    └── laboratory-team.jpg
```

## 🎯 Image Size Reference

Recommended aspect ratio: **16:9**

| Size | Width × Height | Best For |
|------|---------------|----------|
| Small | 1280 × 720 | Mobile |
| Medium | 1920 × 1080 | Tablets |
| Large | 2560 × 1440 | Desktop |

## ✅ Checklist

- [ ] Images placed in `images/` folder
- [ ] File names match exactly: `laboratory-equipment.jpg`, `laboratory-team.jpg`
- [ ] Images optimized and compressed
- [ ] Tested on desktop browser
- [ ] Tested on mobile/tablet
- [ ] Auto-play working
- [ ] Manual navigation working
- [ ] Dots clickable and showing active state

---

**Version**: 1.0  
**Last Updated**: December 28, 2025  
**Status**: Ready for Images

For questions, review the HTML structure in `index.html` or CSS in `css/style.css`.
