# Bio D - Sustainable Packaging Solutions

A modern, responsive website for Bio D built with **React**, **Vite**, and **Tailwind CSS**. This project showcases Bio D's sustainable packaging solutions and environmental impact.

## 🚀 Features

- ⚡ **Lightning Fast**: Built with Vite for optimal performance
- 🎨 **Modern UI**: Styled with Tailwind CSS for a clean, responsive design
- 🔄 **Smooth Animations**: Custom scroll animations and transitions
- 📱 **Fully Responsive**: Works seamlessly on all devices
- 🧩 **Component-Based**: Modular React components for easy maintenance
- 🛣️ **Client-Side Routing**: React Router for smooth page transitions

## 📁 Project Structure

```
Bio-D/
├── public/
│   └── assets/          # Images, videos, and static assets
├── src/
│   ├── components/      # Reusable React components
│   │   ├── home/       # Home page specific components
│   │   ├── Navbar.jsx  # Navigation bar
│   │   └── Footer.jsx  # Footer component
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── AboutUs.jsx
│   │   ├── Impact.jsx
│   │   └── Solution.jsx
│   ├── hooks/          # Custom React hooks
│   │   ├── useScrollAnimation.js
│   │   └── useNavbar.js
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Steps

1. **Navigate to the project directory**:
   ```bash
   cd Bio-D.-main
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 📦 Building for Production

To create a production build:

```bash
npm run build
```
or
```bash
yarn build
```

The optimized files will be in the `dist/` folder.

## 🎯 Preview Production Build

To preview the production build locally:

```bash
npm run preview
```
or
```bash
yarn preview
```

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Technologies

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing

## 🎨 Customization

### Tailwind Configuration

Edit `tailwind.config.js` to customize:
- Colors (primary, secondary, accent)
- Fonts
- Animations
- Breakpoints

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.jsx`
3. Update navigation links in `src/components/Navbar.jsx`

### Modifying Assets

All images and videos are stored in the `public/assets/` folder. To update:
1. Replace files in `public/assets/logo/`
2. Update the image paths in components if filenames change

## 📝 Notes

- The `assets/` folder contains all images and videos. **Do not delete or rename** files without updating references in the components.
- Custom hooks for animations are in `src/hooks/` for easy reuse.
- All components use Tailwind CSS classes for styling.

## 🤝 Contributing

When adding new features:
1. Keep components small and focused
2. Use custom hooks for reusable logic
3. Follow the existing naming conventions
4. Test on multiple screen sizes

## 📄 License

This project is private and confidential.

---

**Built with ❤️ for a sustainable future**
