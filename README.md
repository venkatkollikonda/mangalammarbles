# Mangalam Marbles Website

A premium, modern website for Mangalam Marbles - your trusted source for Italian and Indian marble, granite, and onyx.

![Mangalam Marbles](https://img.shields.io/badge/Angular-19-red?style=flat&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)
![SCSS](https://img.shields.io/badge/SCSS-Styled-pink?style=flat&logo=sass)

## ✨ Features

### 🎨 Modern Design
- **Premium Theme**: Luxurious gold and navy color scheme
- **Responsive Layout**: Perfect on all devices (mobile, tablet, desktop)
- **Smooth Animations**: Engaging user experience with tasteful transitions
- **Professional Typography**: Playfair Display for headings, Poppins for body

### 📄 Pages Included
1. **Home** - Stunning hero section with features, collections, stats, and testimonials
2. **Products** - Filterable product showcase with detailed information
3. **Gallery** - Beautiful project gallery with lightbox functionality
4. **About** - Company story, values, timeline, team, and certifications
5. **Contact** - Contact form, information cards, FAQ section

### 🚀 Key Highlights
- ✅ Angular 19 standalone components
- ✅ Modern SCSS styling with CSS custom properties
- ✅ Mobile-first responsive design
- ✅ SEO-friendly structure
- ✅ Fast loading times
- ✅ Easy to customize
- ✅ Clean, maintainable code

## 🛠️ Installation

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Setup Instructions

1. **Navigate to the project directory**
   ```bash
   cd mangalam-marbles
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

## 📦 Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🎨 Customization Guide

### Changing Colors

Edit `src/styles.scss` and modify the CSS custom properties:

```scss
:root {
  --primary: #1a1a2e;        /* Main dark color */
  --secondary: #d4af37;       /* Gold accent */
  --accent: #c9a961;          /* Light gold */
  /* ... other colors ... */
}
```

### Updating Business Information

Edit `src/assets/config/business-info.json`:

```json
{
  "companyName": "Your Company Name",
  "contact": {
    "phone": ["+91 YOUR NUMBER"],
    "email": ["your@email.com"]
  }
  /* ... more settings ... */
}
```

### Adding Products

Edit `src/assets/config/products.json` to add new products or modify existing ones.

### Changing Images

Place your images in:
- `src/assets/images/` - General images
- `src/assets/images/products/` - Product images
- `src/assets/images/gallery/` - Gallery images

Update the image paths in the component TypeScript files.

## 📁 Project Structure

```
mangalam-marbles/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/          # Navigation header
│   │   │   ├── footer/          # Footer with links
│   │   │   ├── home/            # Home page
│   │   │   ├── products/        # Products page
│   │   │   ├── gallery/         # Gallery page
│   │   │   ├── about/           # About page
│   │   │   └── contact/         # Contact page
│   │   ├── app.component.ts     # Root component
│   │   └── app.routes.ts        # Route configuration
│   ├── assets/
│   │   ├── config/              # Configuration files
│   │   └── images/              # Image assets
│   ├── styles.scss              # Global styles
│   ├── index.html               # HTML entry point
│   └── main.ts                  # App bootstrap
├── angular.json                 # Angular configuration
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
└── README.md                    # This file
```

## 🎯 Features Breakdown

### Header Component
- Sticky navigation with scroll effect
- Responsive mobile menu
- Active route highlighting
- CTA button for quick actions

### Home Page
- Full-screen hero section with gradient background
- Feature cards highlighting key benefits
- Product collection showcase
- Statistics counter
- Customer testimonials
- Call-to-action sections

### Products Page
- Category filtering system
- Product cards with images and details
- Features list for each product
- Quick quote and gallery links
- Features banner
- Expert consultation CTA

### Gallery Page
- Masonry-style grid layout
- Category filtering
- Lightbox for image viewing
- Navigation between images
- Hover effects with overlays

### About Page
- Company story and history
- Core values showcase
- Timeline of milestones
- Team member profiles
- Certifications display

### Contact Page
- Full-featured contact form
- Form validation
- Contact information cards
- Services list
- Social media links
- FAQ section
- Map placeholder

### Footer
- Company information
- Quick links navigation
- Product categories
- Contact details
- Social media links
- Copyright information

## 🎨 Design System

### Color Palette
- **Primary**: Navy (#1a1a2e) - Professional and elegant
- **Secondary**: Gold (#d4af37) - Luxury and premium feel
- **Accent**: Light Gold (#c9a961) - Complementary highlights

### Typography
- **Headings**: Playfair Display - Elegant serif font
- **Body**: Poppins - Modern sans-serif font

### Spacing Scale
- XS: 0.5rem (8px)
- SM: 1rem (16px)
- MD: 1.5rem (24px)
- LG: 2rem (32px)
- XL: 3rem (48px)
- 2XL: 4rem (64px)
- 3XL: 6rem (96px)

## 🔧 Technology Stack

- **Framework**: Angular 19
- **Language**: TypeScript 5.6
- **Styling**: SCSS with CSS Custom Properties
- **Fonts**: Google Fonts (Playfair Display, Poppins)
- **Icons**: Unicode Emoji (easily replaceable)

## 📱 Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 968px
- **Desktop**: > 968px

## 🚀 Performance Optimizations

- Lazy loading of route components
- Optimized images (recommendations in place)
- Minimal external dependencies
- CSS animations using GPU acceleration
- Tree-shakable standalone components

## 📝 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a custom website for Mangalam Marbles. For modifications or enhancements, please contact the development team.

## 📄 License

Copyright © 2024 Mangalam Marbles. All rights reserved.

## 📞 Support

For any questions or support regarding this website:
- Email: info@mangalammarbles.com
- Phone: +91 98765 43210

---

## 🎓 Quick Reference

### Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build

# Run tests (if configured)
npm test
```

### File Paths to Remember

- **Global styles**: `src/styles.scss`
- **Business info**: `src/assets/config/business-info.json`
- **Products data**: `src/assets/config/products.json`
- **Routes**: `src/app/app.routes.ts`
- **Colors/theme**: `src/styles.scss` (CSS custom properties)

### Key Customization Points

1. **Logo**: Update in `header.component.html` and `footer.component.html`
2. **Colors**: Modify CSS variables in `src/styles.scss`
3. **Content**: Update component TypeScript files for static content
4. **Images**: Replace placeholder images in `src/assets/images/`
5. **Contact Form**: Connect to backend API in `contact.component.ts`

---

**Built with ❤️ for Mangalam Marbles**

*A premium website showcasing the finest marble and granite collections*


