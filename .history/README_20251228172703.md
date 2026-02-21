# Rayon Laboratories - Responsive Website

A professional, fully responsive static website built for Rayon Laboratories with modern design and mobile-first approach.

## 📱 Responsive Design Breakpoints

The website is optimized for all device sizes with the following breakpoints:

### **Desktop (1200px and above)**
- Full multi-column layouts
- Large hero section (150px padding)
- Grid layouts for services (3 columns) and team (3 columns)
- Optimal spacing and font sizes

### **Tablet (769px - 1199px)**
- Adjusted grid layouts (2 columns for services/team)
- Optimized container width (960px max)
- Medium font sizes and spacing
- All features fully functional

### **Medium Mobile (600px - 768px)**
- 2-column grid for services and team
- Full-width responsive layout
- Touch-optimized menu with improved spacing
- Readable font sizes

### **Small Mobile (480px - 599px)**
- Single-column layouts
- Full-screen mobile menu
- Touch-friendly buttons (min 48x48px)
- Optimized form inputs (48px minimum height)
- Readable font sizes (0.9rem - 1rem minimum)

### **Extra Small Mobile (Below 480px)**
- Fully optimized for small screens
- Fixed mobile menu that doesn't overlap content
- Ultra-responsive text sizing
- Touch-friendly all interactive elements
- Proper spacing for small screens

## 🎯 Responsive Features

### **Mobile Menu**
- Hamburger toggle on screens below 768px
- Click outside to close
- ESC key to close
- Auto-closes when navigation link is clicked
- Full-screen overlay on very small devices
- No content overlap

### **Touch Optimization**
- All buttons have minimum 48x48px touch targets
- Form inputs are 48px tall for easy mobile input
- Tap highlight removed for smooth experience
- Font smoothing enabled
- No text selection on interactive elements

### **Flexible Images & Content**
- Hero section scales responsively
- Service cards stack on mobile
- Team members display in grid that adapts
- Contact form layout adapts to screen size

### **Performance**
- CSS media queries organized for clarity
- Minimal JavaScript for menu handling
- Smooth scrolling for better UX
- Intersection Observer for scroll animations

## 📋 File Structure

```
rayonlab/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles with responsive breakpoints
├── js/
│   └── script.js       # Interactive JavaScript (menu, forms)
└── README.md           # This file
```

## 🚀 How to Use

### **View Locally**
1. Open `index.html` in any modern web browser
2. Or use VS Code Live Server extension
3. Test responsiveness by resizing the browser

### **Test on Mobile Devices**
- Use Chrome/Firefox Developer Tools to simulate different devices
- Or upload to a server and access from actual mobile devices
- Check all breakpoints for proper layout

### **Customize**

#### **Colors**
Edit the CSS variables in `style.css` (lines 10-17):
```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --accent-color: #e74c3c;
    /* ... more colors ... */
}
```

#### **Content**
Edit `index.html` to update:
- Company name and information
- Services offered
- Team members
- Contact details
- Social media links

#### **Breakpoints**
All responsive breakpoints are clearly marked in `style.css`:
- `@media (min-width: 1200px)` - Large Desktop
- `@media (min-width: 769px) and (max-width: 1199px)` - Tablet
- `@media (min-width: 600px) and (max-width: 768px)` - Medium Mobile
- `@media (min-width: 480px) and (max-width: 599px)` - Small Mobile
- `@media (max-width: 479px)` - Extra Small Mobile

## 🎨 Key Responsive Components

### **Navigation Bar**
- Sticky positioning on all devices
- Hamburger menu on screens < 768px
- Smooth transitions and hover effects

### **Hero Section**
- Responsive padding: 150px (desktop) → 60px (mobile)
- Responsive typography: 3.5rem → 1.4rem
- Maintains aspect ratio

### **Service Cards**
- 3 columns (desktop) → 2 columns (tablet) → 1 column (mobile)
- Consistent hover effects on hover-capable devices
- Touch-friendly on mobile

### **Contact Form**
- Responsive grid layout
- Touch-optimized input fields
- Full-width on mobile

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## ✨ Features

✅ Fully responsive design  
✅ Mobile-first approach  
✅ Touch-friendly interface  
✅ Smooth scrolling navigation  
✅ Animated elements on scroll  
✅ Professional layout  
✅ SEO-friendly HTML  
✅ No dependencies required  
✅ Fast loading  
✅ Accessibility-ready  

## 🔧 Customization Guide

### **Add Your Logo**
In `index.html`, replace the navbar brand text with an image:
```html
<div class="navbar-brand">
    <img src="path/to/logo.png" alt="Rayon Laboratories">
</div>
```

### **Update Contact Information**
Edit the contact section with your actual details:
- Address
- Phone number
- Email address

### **Add Images**
Create an `images/` folder and add:
- Team member photos
- Service images
- Company logo
- Hero background (can be CSS gradient)

### **Change Color Scheme**
Modify the CSS variables to match your branding

## 📞 Support

For questions about responsiveness or customization, review the CSS media queries section or HTML structure.

---

**Version:** 1.0  
**Last Updated:** December 28, 2025  
**Status:** Production Ready
