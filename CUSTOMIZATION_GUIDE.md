# Customization Guide - Mangalam Marbles Website

Complete guide to customizing your new marble website.

## 🎨 Branding & Design

### 1. Change Logo

**Option 1: Using Text Logo (Current)**
The website currently uses a stylized text logo with an icon. To modify:

**File**: `src/app/components/header/header.component.html`
```html
<span class="logo-main">Your Company Name</span>
<span class="logo-sub">TAGLINE</span>
```

Also update in: `src/app/components/footer/footer.component.html`

**Option 2: Using Image Logo**
1. Place your logo file (SVG recommended) in `src/assets/images/`
2. Replace the logo HTML with:
```html
<img src="assets/images/your-logo.svg" alt="Your Company" class="logo-image">
```

### 2. Color Scheme

**File**: `src/styles.scss` (lines 16-30)

Current colors:
```scss
:root {
  --primary: #1a1a2e;        /* Navy blue - main brand color */
  --secondary: #d4af37;       /* Gold - accent color */
  --accent: #c9a961;          /* Light gold */
  --white: #ffffff;
  --light-bg: #f8f9fa;        /* Light gray background */
  --text-dark: #2c3e50;       /* Dark text */
  --text-light: #6c757d;      /* Light text */
}
```

**Popular Color Combinations**:

**Option 1: Modern Blue & Orange**
```scss
--primary: #1e3a8a;
--secondary: #f97316;
--accent: #fb923c;
```

**Option 2: Elegant Purple & Gold**
```scss
--primary: #4c1d95;
--secondary: #fbbf24;
--accent: #fcd34d;
```

**Option 3: Professional Green & Gray**
```scss
--primary: #064e3b;
--secondary: #10b981;
--accent: #34d399;
```

### 3. Fonts

**Current fonts**: Playfair Display (headings) + Poppins (body)

To change fonts:

1. Visit [Google Fonts](https://fonts.google.com)
2. Select your fonts
3. Update `src/index.html` (line 12):
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

4. Update `src/styles.scss`:
```scss
--font-heading: 'YourHeadingFont', serif;
--font-body: 'YourBodyFont', sans-serif;
```

---

## 📝 Content Updates

### 1. Home Page

**File**: `src/app/components/home/home.component.ts`

**Hero Section**:
```typescript
// Edit the hero title and subtitle directly in the HTML:
// File: src/app/components/home/home.component.html (lines 8-13)
```

**Features** (lines 13-36):
```typescript
features = [
  {
    icon: '💎',
    title: 'Your Feature',
    description: 'Your description'
  }
  // Add or modify features here
];
```

**Collections** (lines 38-56):
```typescript
collections = [
  {
    title: 'Collection Name',
    description: 'Description',
    image: 'path/to/image.jpg',
    route: '/products'
  }
];
```

**Testimonials** (lines 58-74):
```typescript
testimonials = [
  {
    name: 'Customer Name',
    role: 'Their Role',
    content: 'Their testimonial',
    rating: 5
  }
];
```

### 2. Products Page

**File**: `src/app/components/products/products.component.ts`

Add/Edit products (lines 25-108):
```typescript
products = [
  {
    id: 1,
    name: 'Product Name',
    category: 'italian', // or 'indian', 'granite', 'onyx'
    price: 'Premium', // or 'Standard', 'Luxury'
    description: 'Product description',
    image: 'assets/images/products/your-image.jpg',
    features: ['Feature 1', 'Feature 2', 'Feature 3']
  }
];
```

### 3. Gallery Page

**File**: `src/app/components/gallery/gallery.component.ts`

Add gallery items (lines 31-102):
```typescript
galleryItems = [
  {
    id: 1,
    title: 'Project Name',
    category: 'residential', // or 'commercial'
    type: 'flooring', // or 'walls', 'countertops'
    image: 'assets/images/gallery/your-image.jpg',
    description: 'Project description'
  }
];
```

### 4. About Page

**File**: `src/app/components/about/about.component.ts`

**Company Values** (lines 13-36):
```typescript
values = [
  {
    icon: '💎',
    title: 'Value Name',
    description: 'Description'
  }
];
```

**Team Members** (lines 38-56):
```typescript
team = [
  {
    name: 'Person Name',
    role: 'Their Position',
    description: 'About them',
    image: 'assets/images/team/photo.jpg'
  }
];
```

**Company Milestones** (lines 58-67):
```typescript
milestones = [
  { 
    year: '2024', 
    event: 'Achievement', 
    description: 'Details' 
  }
];
```

### 5. Contact Page

**File**: `src/app/components/contact/contact.component.ts`

**Contact Information** (lines 23-38):
```typescript
contactInfo = [
  {
    icon: '📍',
    title: 'Visit Us',
    details: ['Address Line 1', 'Address Line 2', 'City, State']
  },
  // Modify phone, email sections
];
```

**Services List** (lines 40-47):
```typescript
services = [
  'Service 1',
  'Service 2',
  // Add your services
];
```

---

## 🖼️ Images

### Image Locations

- **Products**: `src/assets/images/products/`
- **Gallery**: `src/assets/images/gallery/`
- **Team**: `src/assets/images/team/`
- **General**: `src/assets/images/`

### Image Guidelines

**Recommended Sizes**:
- Product images: 800x800px (square)
- Gallery images: 1200x800px (landscape)
- Team photos: 600x600px (square)
- Hero backgrounds: 1920x1080px

**Format**:
- Use WebP for best quality/size ratio
- JPG for photos
- PNG for logos and graphics
- SVG for icons and logos

**Optimization**:
- Compress images before uploading
- Use tools like TinyPNG or ImageOptim
- Keep file sizes under 200KB when possible

### Adding Images

1. Place image files in appropriate folder
2. Update the path in component TypeScript file:
```typescript
image: 'assets/images/your-folder/your-image.jpg'
```

---

## ⚙️ Configuration Files

### Business Information

**File**: `src/assets/config/business-info.json`

```json
{
  "companyName": "Your Company",
  "tagline": "Your Tagline",
  "contact": {
    "phone": ["+1 234 567 8900"],
    "email": ["info@yourcompany.com"],
    "address": {
      "street": "Your Street",
      "city": "Your City",
      "state": "Your State",
      "pincode": "12345",
      "country": "Your Country"
    }
  },
  "social": {
    "facebook": "https://facebook.com/yourpage",
    "instagram": "https://instagram.com/yourpage",
    "linkedin": "https://linkedin.com/company/yourpage",
    "youtube": "https://youtube.com/@yourpage"
  }
}
```

### Products Configuration

**File**: `src/assets/config/products.json`

Centralized product data (optional - you can use this or the TypeScript file).

---

## 📱 Layout & Structure

### Changing Section Order

Each page component has sections in its HTML file. Reorder them by cutting and pasting:

Example - `home.component.html`:
```html
<!-- Move sections around -->
<section class="hero">...</section>
<section class="features">...</section>
<section class="collections">...</section>
<!-- Reorder as needed -->
```

### Hiding Sections

Add `*ngIf="false"` to any section you want to hide:
```html
<section class="testimonials" *ngIf="false">
  <!-- This section won't display -->
</section>
```

### Changing Grid Layouts

Most pages use grid classes. Modify the number:
```html
<!-- 3 columns -->
<div class="grid grid-3">

<!-- Change to 4 columns -->
<div class="grid grid-4">

<!-- Change to 2 columns -->
<div class="grid grid-2">
```

---

## 🔗 Navigation

### Adding Menu Items

**File**: `src/app/components/header/header.component.html`

Add new nav items (after line 20):
```html
<li class="nav-item">
  <a routerLink="/your-page" routerLinkActive="active">
    Your Page
  </a>
</li>
```

Then create the route in `src/app/app.routes.ts`:
```typescript
{
  path: 'your-page',
  loadComponent: () => import('./components/your-page/your-page.component')
    .then(m => m.YourPageComponent)
}
```

### Removing Menu Items

Simply delete or comment out the `<li>` element in the header.

---

## 🎯 Advanced Customizations

### Adding Animation

Add animation classes to any element:
```html
<div class="animate-fade-in-up">Content</div>
```

Available animations:
- `animate-fade-in`
- `animate-fade-in-up`
- `animate-fade-in-down`
- `animate-slide-in-left`
- `animate-slide-in-right`
- `animate-scale-in`

### Custom Button Styles

Use existing button classes:
```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>
<button class="btn btn-outline">Outline Button</button>
<button class="btn btn-outline-light">Light Outline</button>
```

### Responsive Breakpoints

Modify breakpoints in component SCSS files:
```scss
@media (max-width: 768px) {
  // Mobile styles
}

@media (max-width: 968px) {
  // Tablet styles
}
```

---

## 🔌 Connecting Contact Form

### To Email Service

**Option 1: Using Formspree** (Easiest)
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update `contact.component.ts`:
```typescript
onSubmit() {
  fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(this.contactForm),
    headers: { 'Content-Type': 'application/json' }
  });
}
```

**Option 2: Using Your Backend**
```typescript
onSubmit() {
  // Replace with your API endpoint
  fetch('https://your-api.com/contact', {
    method: 'POST',
    body: JSON.stringify(this.contactForm),
    headers: { 'Content-Type': 'application/json' }
  })
  .then(response => response.json())
  .then(data => {
    this.formSubmitted = true;
  });
}
```

---

## 🚀 Deployment

### Building for Production

```bash
npm run build
```

Output location: `dist/mangalam-marbles/`

### Deployment Platforms

**Netlify** (Recommended):
1. Connect your GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist/mangalam-marbles/browser`

**Vercel**:
1. Import project
2. Framework: Angular
3. Deploy

**Traditional Hosting** (cPanel, etc):
1. Build the project
2. Upload contents of `dist/mangalam-marbles/browser/` to public_html
3. Configure `.htaccess` for Angular routing

---

## 📊 Adding Analytics

### Google Analytics

1. Get your GA4 tracking ID
2. Add to `src/index.html` before `</head>`:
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

---

## 💡 Tips & Best Practices

1. **Test on Multiple Devices**: Always check mobile, tablet, and desktop
2. **Optimize Images**: Compress before uploading
3. **Keep Content Updated**: Regular updates improve SEO
4. **Backup Regularly**: Keep copies of your customizations
5. **Use Version Control**: Consider using Git for tracking changes

---

## 🆘 Troubleshooting

### Website Won't Start
- Run `npm install` again
- Check Node.js version (should be 18+)
- Delete `node_modules` and run `npm install`

### Images Not Showing
- Check file path (case-sensitive)
- Ensure image exists in correct folder
- Check file extension matches code

### Styling Issues
- Clear browser cache
- Check for typos in class names
- Verify SCSS compilation

### Form Not Submitting
- Check console for errors
- Verify form validation
- Test with simpler validation first

---

## 📚 Resources

- [Angular Documentation](https://angular.io/docs)
- [SCSS Guide](https://sass-lang.com/guide)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

---

**Need more help?** Check the main README.md file or the code comments in each component!


