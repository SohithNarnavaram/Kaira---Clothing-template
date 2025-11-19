# Setup Instructions

## Important: Copy Images

Before running the project, you need to copy all images from the `images/` folder to `public/images/`:

**On Windows (PowerShell):**
```powershell
Copy-Item -Path "images\*" -Destination "public\images\" -Recurse
```

**On Mac/Linux:**
```bash
cp -r images/* public/images/
```

Or manually copy all files from the `images` folder to the `public/images` folder.

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Project Structure

- All React components are in `src/components/`
- Global styles are in `src/index.css`
- Images should be in `public/images/`
- The main App component is in `src/App.tsx`

## Notes

- The project uses Tailwind CSS for styling
- All original animations and effects are preserved
- Swiper.js is used for all carousels
- AOS (Animate On Scroll) is used for scroll animations

