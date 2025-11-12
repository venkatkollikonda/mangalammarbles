# Quick Start Guide - Mangalam Marbles Website

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd mangalam-marbles
npm install
```

### Step 2: Run the Website
```bash
npm start
```

### Step 3: View in Browser
Open `http://localhost:4200/` in your browser

## ✅ That's It!

Your website is now running locally. You should see a beautiful premium marble website.

---

## 📝 First Customizations

### Update Company Information

1. Open `src/assets/config/business-info.json`
2. Change:
   - Company name
   - Phone numbers
   - Email addresses
   - Physical address

### Change Website Colors

1. Open `src/styles.scss`
2. Find the `:root` section at the top
3. Modify these colors:
   ```scss
   --primary: #1a1a2e;      /* Main color */
   --secondary: #d4af37;     /* Accent color (gold) */
   ```

### Update Products

1. Open `src/assets/config/products.json`
2. Add, remove, or modify products

### Add Your Logo

1. Create your logo image file (SVG or PNG recommended)
2. Place it in `src/assets/images/`
3. Update the logo section in:
   - `src/app/components/header/header.component.html`
   - `src/app/components/footer/footer.component.html`

### Replace Images

Place your images in:
- Product images: `src/assets/images/products/`
- Gallery images: `src/assets/images/gallery/`
- General images: `src/assets/images/`

Then update the image paths in the component files.

---

## 📦 Build for Production

When you're ready to deploy:

```bash
npm run build
```

The production files will be in the `dist/` folder.

---

## 🎨 Page Overview

1. **Home** (`/`) - Main landing page with hero section
2. **Products** (`/products`) - All marble and granite products
3. **Gallery** (`/gallery`) - Project showcase with images
4. **About** (`/about`) - Company information and history
5. **Contact** (`/contact`) - Contact form and information

---

## 💡 Tips

- The website is fully responsive (mobile, tablet, desktop)
- All animations are automatic
- Forms include validation
- Navigation is fully functional
- SEO-friendly structure is built-in

---

## 🆘 Need Help?

- Check `README.md` for detailed documentation
- All components are well-organized in `src/app/components/`
- Styles are in individual `.scss` files
- Data is in `src/assets/config/` JSON files

---

## 🎯 Next Steps

1. **Add Real Images**: Replace placeholder images with actual marble photos
2. **Update Content**: Customize text in each component
3. **Connect Form**: Link contact form to your email/backend
4. **Add Analytics**: Install Google Analytics if needed
5. **Deploy**: Upload to your hosting provider

---

**Your premium marble website is ready to impress! 🎉**


