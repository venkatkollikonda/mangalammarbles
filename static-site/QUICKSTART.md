# 🚀 Quick Start - Mangalam Marbles Static Website

## Get Running in 5 Minutes!

### Step 1: Open the Website
Simply double-click `index.html` to view the website in your browser.

### Step 2: Make It Yours

#### Update Contact Information
Open any HTML file and find/replace:
- **Phone**: `+91 98765 43210` → Your number
- **Email**: `info@mangalammarbles.com` → Your email
- **Address**: `123 Marble Street, City, State 12345` → Your address

#### Update Social Links
Find `<a href="#"` in the social media section and replace `#` with your URLs:
- Facebook: `https://facebook.com/yourpage`
- Instagram: `https://instagram.com/yourpage`
- LinkedIn: `https://linkedin.com/company/yourpage`

#### Change Colors
Edit `css/styles.css`, find `:root` at the top:
```css
--primary: #0a0e27;      /* Change main color */
--secondary: #d4af37;     /* Change accent color */
```

### Step 3: Add Your Images

Create an `images` folder and add your photos:
```
static-site/
├── images/
│   ├── products/
│   ├── gallery/
│   └── logo.png
```

Update image paths in HTML:
```html
<img src="images/your-photo.jpg" alt="Description">
```

### Step 4: Test Locally

**Option A - Python (if installed):**
```bash
python -m http.server 8000
```
Open `http://localhost:8000`

**Option B - VS Code:**
Install "Live Server" extension, right-click `index.html` → "Open with Live Server"

### Step 5: Deploy (Go Live!)

#### Easiest: Netlify Drop
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `static-site` folder
3. Done! Get your live URL instantly

#### GitHub Pages (Free)
1. Create GitHub account (if needed)
2. Create new repository
3. Upload all files from `static-site` folder
4. Settings → Pages → Enable
5. Site live at `https://yourusername.github.io/repo-name`

#### Traditional Hosting (cPanel)
1. Zip the `static-site` folder
2. Login to cPanel
3. File Manager → public_html
4. Upload and extract
5. Access via your domain

## 🎨 Quick Customizations

### Change Company Name
Find/Replace "Mangalam Marbles" throughout all HTML files.

### Update Logo
Replace the ✦ emoji with your logo:
```html
<!-- Find this -->
<span class="logo-icon">✦</span>

<!-- Replace with -->
<img src="images/logo.png" alt="Logo" style="height: 40px;">
```

### Add Products
In `products.html`, copy/paste a `.product-card` div and modify:
```html
<div class="product-card" data-category="italian">
  <div class="product-image">
    <div class="product-badge">Premium</div>
  </div>
  <div class="product-content">
    <h3 class="product-name">Your Product Name</h3>
    <p class="product-description">Description here</p>
    <!-- ... rest of card ... -->
  </div>
</div>
```

### Add Menu Item
In all HTML files, add to navigation:
```html
<li class="nav-item"><a href="newpage.html">New Page</a></li>
```

### Connect Contact Form
Sign up at [formspree.io](https://formspree.io), get your form ID, then in `js/main.js`:
```javascript
// Find the contactForm submission and add:
fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  body: JSON.stringify(formData),
  headers: {'Content-Type': 'application/json'}
});
```

## 📱 Need Help?

### Common Issues

**Mobile menu not working?**
- Ensure `js/main.js` is in the correct location
- Check browser console (F12) for errors

**Styles look broken?**
- Verify `css/styles.css` path is correct
- Clear browser cache (Ctrl+F5)

**Images not showing?**
- Check file paths are correct
- Ensure images are in the right format (JPG, PNG, WebP)

## ✅ Checklist

Before going live:
- [ ] Updated all contact information
- [ ] Changed social media links
- [ ] Added company logo
- [ ] Uploaded real images
- [ ] Tested on mobile device
- [ ] Connected contact form
- [ ] Updated page titles and descriptions
- [ ] Added favicon
- [ ] Tested all links

## 🎯 What's Included

**5 Pages:**
- Home - Hero, features, collections, stats, testimonials
- Products - Filterable product catalog
- Gallery - Project showcase
- About - Company information
- Contact - Contact form and info

**Features:**
- Fully responsive (mobile-first)
- Premium design theme
- No dependencies required
- Fast loading
- SEO friendly
- Easy to customize

## 🌟 Pro Tips

1. **Use High-Quality Images** - They make a huge difference
2. **Keep It Updated** - Fresh content keeps visitors coming back
3. **Test Everything** - Click all links, test all forms
4. **Mobile First** - 60%+ of visitors use mobile
5. **Optimize Speed** - Compress images, use WebP format
6. **Add Analytics** - Track visitors with Google Analytics
7. **Backup Regularly** - Keep copies of your files

## 📚 Resources

- **Free Images**: unsplash.com, pexels.com
- **Icons**: fontawesome.com, heroicons.com
- **Colors**: coolors.co, color.adobe.com
- **Fonts**: fonts.google.com
- **Compress Images**: tinypng.com, squoosh.app
- **Hosting**: netlify.com, vercel.com, github.com/pages

---

## Next Steps

1. ✅ Customize content
2. ✅ Add your images
3. ✅ Test locally
4. ✅ Deploy online
5. ✅ Share with the world!

**Your beautiful marble website is ready! 🎉**

Need detailed help? Check `README.md` for complete documentation.

