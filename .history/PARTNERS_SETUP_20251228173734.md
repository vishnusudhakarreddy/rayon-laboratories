# Partners Section - Logo Setup Guide

## ✅ What's Been Done

Your website now has a **professional Partners section** with 8 partner logos:

1. ✅ Avantor (Delivered by VWR)
2. ✅ RANKEM
3. ✅ J.T.Baker
4. ✅ VWR
5. ✅ HiMedia
6. ✅ ThermoFisher Scientific
7. ✅ BOROSIL
8. ✅ CyberLab

## 📁 File Changes

### **Updated Files:**
- ✅ `index.html` - Changed "Team" menu item to "Partners", added Partners section
- ✅ `css/style.css` - Added Partners section styling with responsive design

### **New Files:**
- 📸 `images/partner-avantor.svg` - Placeholder logo
- 📸 `images/partner-rankem.svg` - Placeholder logo
- 📸 `images/partner-jtbaker.svg` - Placeholder logo
- 📸 `images/partner-vwr.svg` - Placeholder logo
- 📸 `images/partner-himedia.svg` - Placeholder logo
- 📸 `images/partner-thermofisher.svg` - Placeholder logo
- 📸 `images/partner-borosil.svg` - Placeholder logo
- 📸 `images/partner-cyberlab.svg` - Placeholder logo

## 🎨 Partners Section Features

### **Responsive Grid**
- Desktop: 4 columns (200px min width)
- Tablet: 2 columns
- Mobile: 1 column

### **Styling**
- Light gray background cards
- Hover effects (lift up animation)
- Shadow effects
- Professional layout

### **Logo Display**
- Centered logos in each card
- Max height: 120px (fits in card)
- Object-fit: contain (maintains aspect ratio)
- Color filter applied

---

## 🖼️ HOW TO ADD ACTUAL PARTNER LOGOS

### **Step 1: Get the Partner Logos**

You need high-quality logo images for each partner. Save them with these exact names:

```
images/
├── partner-avantor.svg          (or .png, .jpg)
├── partner-rankem.svg           (or .png, .jpg)
├── partner-jtbaker.svg          (or .png, .jpg)
├── partner-vwr.svg              (or .png, .jpg)
├── partner-himedia.svg          (or .png, .jpg)
├── partner-thermofisher.svg     (or .png, .jpg)
├── partner-borosil.svg          (or .png, .jpg)
└── partner-cyberlab.svg         (or .png, .jpg)
```

### **Step 2: Logo Requirements**

**Best Format:** SVG (scalable, small file size)  
**Acceptable:** PNG (with transparent background), JPG

**Specifications:**
- Size: At least 300×300px (for clarity)
- Format: SVG preferred, PNG/JPG acceptable
- Background: Transparent (PNG) or white
- File size: < 100KB each
- Aspect ratio: Any (will be centered and contained)

### **Step 3: Crop from Your Image**

You provided an image with partner logos. Here's how to crop each one:

**Option A: Use Online Tool (Easiest)**
1. Go to: **pixlr.com** or **photopea.com**
2. Upload your image
3. Use rectangle select tool to crop each logo
4. Export as SVG or PNG
5. Save with the correct name

**Option B: Use Python Script**

Create a file `crop_logos.py`:

```python
from PIL import Image
import os

# Open your image
img = Image.open('partner-logos.jpg')

# Define the crop coordinates for each logo
# (left, top, right, bottom) - adjust based on your image
logos = {
    'partner-avantor.png': (10, 10, 110, 110),
    'partner-rankem.png': (120, 10, 220, 110),
    'partner-jtbaker.png': (230, 10, 330, 110),
    'partner-vwr.png': (340, 10, 440, 110),
    'partner-himedia.png': (10, 120, 110, 220),
    'partner-borosil.png': (120, 120, 220, 220),
    'partner-cyberlab.png': (230, 120, 330, 220),
    'partner-thermofisher.png': (340, 120, 440, 220),
}

# Crop and save each logo
for filename, coords in logos.items():
    cropped = img.crop(coords)
    cropped.save(f'images/{filename}')
    print(f'Saved {filename}')
```

**Option C: Manual Using Paint/Photoshop**
1. Open your partner image
2. Use crop tool for each logo
3. Save individually with correct names in `images/` folder

### **Step 4: Replace Placeholder SVGs**

1. Delete the placeholder SVG files (or keep them as backup)
2. Replace with actual logo images
3. Keep the exact same filenames

### **Step 5: Test**

1. Open `index.html` in browser
2. Scroll to Partners section
3. All 8 logos should appear in a grid
4. Test on mobile (F12 device toolbar)
5. Hover over logos to see effects

---

## 🎯 PARTNERS SECTION LAYOUT

### Desktop View (4 columns)
```
┌────────────┬────────────┬────────────┬────────────┐
│  Logo 1    │  Logo 2    │  Logo 3    │  Logo 4    │
├────────────┼────────────┼────────────┼────────────┤
│  Logo 5    │  Logo 6    │  Logo 7    │  Logo 8    │
└────────────┴────────────┴────────────┴────────────┘
```

### Tablet View (2 columns)
```
┌──────────────────┬──────────────────┐
│     Logo 1       │     Logo 2       │
├──────────────────┼──────────────────┤
│     Logo 3       │     Logo 4       │
├──────────────────┼──────────────────┤
│     Logo 5       │     Logo 6       │
├──────────────────┼──────────────────┤
│     Logo 7       │     Logo 8       │
└──────────────────┴──────────────────┘
```

### Mobile View (1 column)
```
┌──────────────────┐
│     Logo 1       │
├──────────────────┤
│     Logo 2       │
├──────────────────┤
│     Logo 3       │
├──────────────────┤
│     Logo 4       │
├──────────────────┤
│     Logo 5       │
├──────────────────┤
│     Logo 6       │
├──────────────────┤
│     Logo 7       │
├──────────────────┤
│     Logo 8       │
└──────────────────┘
```

---

## 📊 QUICK REFERENCE

| Property | Value |
|----------|-------|
| Section ID | `#partners` |
| Grid Columns (Desktop) | 4 |
| Grid Columns (Tablet) | 2 |
| Grid Columns (Mobile) | 1 |
| Card Padding | 30px |
| Min Height | 150px |
| Hover Effect | Lift up 10px |
| Logo Max Height | 120px |
| Logo Max Width | 100% |

---

## ✨ CUSTOMIZATION

### Change Number of Columns

**File:** `css/style.css` (search for `.partners-grid`)

```css
.partners-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    /* Change minmax(200px, 1fr) to minmax(250px, 1fr) for wider cards */
}
```

### Change Card Padding

```css
.partner-card {
    padding: 30px;  /* Change this value */
}
```

### Change Hover Effect

```css
.partner-card:hover {
    transform: translateY(-10px);  /* Change -10px to desired distance */
}
```

### Add Border to Cards

```css
.partner-card {
    border: 2px solid var(--secondary-color);  /* Add this line */
}
```

---

## 🆘 TROUBLESHOOTING

### **Logos not showing?**
1. Check file names are exact: `partner-avantor.svg` (case-sensitive)
2. Verify files are in `images/` folder
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check console (F12 → Console) for errors

### **Logos appear stretched/distorted?**
1. Use PNG with transparent background
2. Ensure logo has good aspect ratio
3. SVG is recommended (scalable)

### **Grid not wrapping correctly?**
1. Check browser window size
2. Try different breakpoints (F12 device toolbar)
3. Test on actual devices

---

## 📝 NEXT STEPS

1. **Download/prepare actual partner logos** from each company
2. **Crop/optimize** logos to appropriate size
3. **Replace** the SVG placeholder files with actual logos
4. **Test** in browser on all devices
5. **Deploy** to web server

---

## 💡 TIPS

- Use **SVG format** for best results (scalable, small file size)
- Get logos with **transparent backgrounds** (PNG) when possible
- Keep **consistent sizing** across logos
- Test **hover effects** work smoothly
- Check **mobile view** looks good

---

**Status:** ✅ Partners section implemented, ready for logos  
**Next:** Add your partner logo images to the `images/` folder

See `INDEX.html` for the Partners section HTML structure.
