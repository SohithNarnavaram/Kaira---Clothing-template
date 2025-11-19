# Kaira - React TypeScript Fashion Store

This is a React + TypeScript conversion of the Kaira Bootstrap 5 Fashion Store HTML template, using Tailwind CSS for styling.

## Features

- ✅ React 18 with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Swiper.js for carousels and sliders
- ✅ AOS (Animate On Scroll) for animations
- ✅ All original UI effects and styles preserved
- ✅ Responsive design
- ✅ Modern component architecture

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Copy images folder:**
   - Copy the `images` folder from the root directory to the `public` folder
   - The images should be accessible at `/images/...` paths

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── SVGSprites.tsx      # SVG icon sprites
│   ├── Preloader.tsx       # Loading preloader
│   ├── SearchPopup.tsx     # Search popup modal
│   ├── CartOffcanvas.tsx   # Shopping cart sidebar
│   ├── Header.tsx          # Navigation header
│   ├── Billboard.tsx       # Hero banner section
│   ├── Features.tsx        # Features section
│   ├── Categories.tsx      # Category showcase
│   ├── ProductCarousel.tsx # Reusable product carousel
│   ├── Collection.tsx      # Collection showcase
│   ├── VideoSection.tsx    # Video section
│   ├── Testimonials.tsx    # Testimonials slider
│   ├── Blog.tsx            # Blog posts section
│   ├── Newsletter.tsx       # Newsletter signup
│   ├── Instagram.tsx       # Instagram feed
│   └── Footer.tsx         # Footer component
├── App.tsx                 # Main app component
├── main.tsx                # Entry point
└── index.css               # Global styles with Tailwind
```

## Key Features Preserved

- All original animations and effects
- Image zoom effects on hover
- Link hover animations
- Border animations
- Swiper carousels with custom navigation
- Search popup functionality
- Cart offcanvas
- Responsive navigation
- AOS scroll animations
- All original styling and colors

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Swiper.js** - Touch slider
- **AOS** - Animate On Scroll library
- **Vite** - Build tool

## Notes

- All images should be placed in the `public/images/` directory
- The project uses the same color scheme and fonts as the original
- All interactive elements maintain their original behavior
- The UI and effects remain exactly the same as the original HTML version

