# Mangalam Marbles - Static Website

A beautiful, premium static website for Mangalam Marbles built with pure HTML, CSS, and JavaScript. No frameworks or build tools required!

## ✨ Features

- **100% Static** - No server-side processing needed
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Premium Theme** - Luxurious gold and navy color scheme
- **Fast Loading** - Optimized for performance
- **Easy to Host** - Works on any web server or hosting service
- **SEO Friendly** - Semantic HTML structure
- **No Dependencies** - Pure HTML/CSS/JavaScript

## 📁 File Structure

```
static-site/
├── index.html          # Home page
├── products.html       # Products page
├── gallery.html        # Gallery page
├── about.html          # About page
├── contact.html        # Contact page
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # All JavaScript
└── README.md           # This file
```

## 🚀 Quick Start

### Option 1: Open Locally
1. Simply open `index.html` in your web browser
2. That's it! No installation needed.

### Option 2: Local Server
For a better development experience:

**Using Python:**
```bash
cd static-site
python -m http.server 8000
```
Then open `http://localhost:8000`

**Using Node.js (http-server):**
```bash
npm install -g http-server
cd static-site
http-server
```

**Using PHP:**
```bash
cd static-site
php -S localhost:8000
```

## 🎨 Customization Guide

### 1. Update Business Information

Edit any HTML file and update:
- Company name (currently "Mangalam Marbles")
- Phone numbers (+91 98765 43210)
- Email addresses (info@mangalammarbles.com)
- Physical address (123 Marble Street...)
- Social media links (currently "#")

### 2. Change Colors

Edit `css/styles.css` and modify the CSS variables at the top:

```css
:root {
  --primary: #0a0e27;        /* Main dark color */
  --secondary: #d4af37;       /* Gold accent */
  --accent: #c9a961;          /* Light gold */
  /* ... other colors */
}
```

**Popular Color Combinations:**

**Modern Blue & Orange:**
```css
--primary: #1e3a8a;
--secondary: #f97316;
--accent: #fb923c;
```

**Elegant Purple & Gold:**
```css
--primary: #4c1d95;
--secondary: #fbbf24;
--accent: #fcd34d;
```

### 3. Update Content

**Home Page (index.html):**
- Hero title and subtitle
- Features section
- Collections
- Statistics
- Testimonials

**Products Page (products.html):**
- Product names and descriptions
- Categories
- Features

**Gallery Page (gallery.html):**
- Project titles and descriptions

**About Page (about.html):**
- Company story
- Core values
- Team information

**Contact Page (contact.html):**
- Contact information
- Services list
- FAQ items

### 4. Add Images

**Currently using placeholder backgrounds**. To add real images:

1. Create an `images` folder in the root:
```
static-site/images/
├── products/
├── gallery/
├── logo.png
└── favicon.ico
```

2. Update image sources in HTML files:
```html
<!-- Before -->
<div class="collection-image">
  <div class="collection-overlay">...</div>
</div>

<!-- After -->
<div class="collection-image">
  <img src="images/italian-marble.jpg" alt="Italian Marble">
  <div class="collection-overlay">...</div>
</div>
```

**Recommended Image Sizes:**
- Product images: 800x800px (square)
- Gallery images: 1200x800px (landscape)
- Hero background: 1920x1080px
- Logo: 200x60px (transparent PNG or SVG)

### 5. Modify Navigation

To add/remove menu items, edit the navigation in all HTML files:

```html
<ul class="nav-menu" id="navMenu">
  <li class="nav-item"><a href="index.html">Home</a></li>
  <li class="nav-item"><a href="products.html">Products</a></li>
  <li class="nav-item"><a href="gallery.html">Gallery</a></li>
  <li class="nav-item"><a href="about.html">About Us</a></li>
  <li class="nav-item"><a href="contact.html">Contact</a></li>
  <!-- Add more items here -->
</ul>
```

### 6. Connect Contact Form

The contact form currently shows a success message without sending data. To actually send emails:

**Option 1: Formspree (Easy)**
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update `js/main.js`:

```javascript
// In the contact form submission handler
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
});
```

**Option 2: Your Backend**
Create a form handler on your server and update the form action in `contact.html`.

## 📱 Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 968px
- **Desktop**: > 968px

All pages are fully responsive out of the box.

## 🌐 Deployment

### Netlify (Recommended)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop the `static-site` folder
3. Done! Your site is live.

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
cd static-site
netlify deploy --prod
```

### GitHub Pages
1. Create a GitHub repository
2. Upload the `static-site` folder contents
3. Go to Settings > Pages
4. Select the main branch
5. Your site will be at `https://yourusername.github.io/repository-name`

### Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. Run: `cd static-site && vercel`
3. Follow prompts

### Traditional Hosting (cPanel, etc.)
1. Compress the `static-site` folder as ZIP
2. Upload to your hosting via FTP or File Manager
3. Extract to `public_html` or your web root
4. Access via your domain

### AWS S3
1. Create S3 bucket
2. Enable static website hosting
3. Upload all files from `static-site` folder
4. Set bucket policy for public access

## 🔧 Advanced Customization

### Add Google Analytics

Add before closing `</head>` tag in all HTML files:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Add Google Maps

In `contact.html`, replace the map placeholder:

```html
<!-- Replace the .map-placeholder div with: -->
<iframe 
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%" 
  height="500" 
  style="border:0;" 
  allowfullscreen="" 
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade">
</iframe>
```

Get your embed code from [Google Maps](https://www.google.com/maps).

### Add WhatsApp Button

Add before closing `</body>` tag:

```html
<a href="https://wa.me/919876543210" class="whatsapp-float" target="_blank">
  💬
</a>

<style>
.whatsapp-float {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #25D366;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  z-index: 1000;
  transition: transform 0.3s ease;
}
.whatsapp-float:hover {
  transform: scale(1.1);
}
</style>
```

### Change Fonts

Edit `<head>` section in all HTML files:

```html
<!-- Replace Playfair Display and Poppins with your choices -->
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

Then update `css/styles.css`:

```css
:root {
  --font-heading: 'YourHeadingFont', serif;
  --font-body: 'YourBodyFont', sans-serif;
}
```

## 📊 SEO Optimization

### Update Meta Tags

In each HTML file's `<head>`:

```html
<title>Your Page Title - Mangalam Marbles</title>
<meta name="description" content="Your page description">
<meta name="keywords" content="marble, granite, italian marble, indian marble">

<!-- Open Graph (for social media) -->
<meta property="og:title" content="Mangalam Marbles">
<meta property="og:description" content="Premium marble supplier">
<meta property="og:image" content="https://yoursite.com/og-image.jpg">
<meta property="og:url" content="https://yoursite.com">
```

### Create sitemap.xml

Create `sitemap.xml` in root:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yoursite.com/index.html</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yoursite.com/products.html</loc>
    <priority>0.8</priority>
  </url>
  <!-- Add other pages -->
</urlset>
```

### Create robots.txt

Create `robots.txt` in root:

```
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

## 🎯 Performance Tips

1. **Compress Images** - Use tools like TinyPNG or ImageOptim
2. **Minify CSS** - Use online CSS minifier for production
3. **Minify JavaScript** - Use JSMin or online tools
4. **Use WebP Images** - Better compression than JPG/PNG
5. **Enable Caching** - Configure your web server for browser caching
6. **Use CDN** - Consider Cloudflare for faster global delivery

## 🆘 Troubleshooting

### Mobile Menu Not Working
- Check that `js/main.js` is loading correctly
- Open browser console (F12) and check for errors

### Styles Not Loading
- Verify the path to `css/styles.css` is correct
- Check file permissions on your server

### Images Not Showing
- Verify image paths are correct
- Check image file permissions
- Ensure images are in the correct format (JPG, PNG, WebP)

### Contact Form Not Submitting
- Check browser console for errors
- Verify `js/main.js` is loading
- Ensure you've connected a form backend (Formspree, etc.)

## 📞 Support

For customization help or questions:
- Check the code comments in HTML/CSS/JS files
- All sections are clearly labeled and commented

## 📄 License

This is a custom template for Mangalam Marbles. You can modify it as needed for your business.

---

**Built with ❤️ - Pure HTML, CSS & JavaScript**

*No frameworks, no dependencies, just clean code!*

