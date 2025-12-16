# E-commerce Product Card

A fully responsive e-commerce product card built with vanilla HTML, CSS, and JavaScript.

## Files

- **`standalone.html`** - Single standalone file (recommended - everything inline)
- **`index.html`** - Main HTML file (uses external CSS/JS)
- **`styles.css`** - Stylesheet
- **`script.js`** - JavaScript functionality

## Quick Start

### Option 1: Standalone File (Easiest)
```bash
# Just open standalone.html in your browser
open standalone.html
```

### Option 2: Using Python Server
```bash
cd /Users/sehaj/Downloads/E-commerce
python3 -m http.server 8080
# Then open http://localhost:8080/standalone.html
```

## Features

### HTML/CSS (50%)
- Semantic HTML structure (`<main>`, `<article>`, `<header>`)
- CSS Grid for container centering
- Flexbox for card layout
- Responsive design with media queries (768px, 480px, 360px)
- Modern design with animations and hover effects

### Responsiveness (25%)
- Desktop: Horizontal layout (image + content side-by-side)
- Tablet/Mobile: Vertical stacking
- Optimized typography and spacing for all screen sizes

### Vanilla JavaScript (25%)
- "Add to Cart" button toggles between "Add to Cart" ↔ "Added!"
- Console logging on every click
- Status message auto-hides after 3 seconds
- Quantity selector (1-10)
- Wishlist and Share buttons
- No frameworks used

## Requirements Met

✅ Semantic HTML structure  
✅ CSS Grid layout  
✅ Flexbox layout  
✅ Media Queries for responsiveness  
✅ Vanilla JavaScript DOM manipulation  
✅ Button toggle functionality  
✅ Console logging  

## Browser Support

Chrome, Firefox, Safari, Edge (latest versions)
