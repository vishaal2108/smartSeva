# Smart Seva Setup Guide

## Quick Setup (Recommended)

### Option 1: Using this existing project
If you're already in the project directory:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Option 2: Creating from scratch

1. **Create a new Vite + React + TypeScript project:**
   ```bash
   npm create vite@latest smart-seva-healthcare -- --template react-ts
   cd smart-seva-healthcare
   ```

2. **Install required dependencies:**
   ```bash
   npm install
   npm install lucide-react
   npm install -D tailwindcss postcss autoprefixer
   ```

3. **Initialize Tailwind CSS:**
   ```bash
   npx tailwindcss init -p
   ```

4. **Copy all the files from this project to your new project**

5. **Start the development server:**
   ```bash
   npm run dev
   ```

## File Structure

After setup, your project should have this structure:

```
smart-seva-healthcare/
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx              # Main component (copy from this project)
│   ├── main.tsx             # Entry point (copy from this project)
│   ├── index.css            # Global styles (copy from this project)
│   └── vite-env.d.ts        # TypeScript definitions
├── index.html               # HTML template (copy from this project)
├── package.json             # Dependencies (copy from this project)
├── tailwind.config.js       # Tailwind config (copy from this project)
├── postcss.config.js        # PostCSS config (copy from this project)
├── tsconfig.json            # TypeScript config (copy from this project)
├── tsconfig.app.json        # App TypeScript config (copy from this project)
├── tsconfig.node.json       # Node TypeScript config (copy from this project)
├── vite.config.ts           # Vite config (copy from this project)
├── eslint.config.js         # ESLint config (copy from this project)
└── README.md                # Project documentation
```

## Required Libraries

The project uses these main libraries:

### Core Dependencies
- **React** (^18.3.1) - UI library
- **React DOM** (^18.3.1) - React DOM renderer
- **Lucide React** (^0.344.0) - Icon library

### Development Dependencies
- **Vite** (^5.4.2) - Build tool and dev server
- **TypeScript** (^5.5.3) - Type checking
- **Tailwind CSS** (^3.4.1) - Utility-first CSS framework
- **PostCSS** (^8.4.35) - CSS processing
- **Autoprefixer** (^10.4.18) - CSS vendor prefixing
- **ESLint** - Code linting

## Commands

```bash
# Install dependencies
npm install

# Start development server (usually runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Troubleshooting

### Common Issues:

1. **Port already in use**: Vite will automatically use the next available port
2. **Module not found**: Make sure all dependencies are installed with `npm install`
3. **TypeScript errors**: Check that all files are copied correctly
4. **Tailwind styles not working**: Ensure `index.css` contains the Tailwind directives

### System Requirements:
- Node.js 16+ 
- npm 7+ or yarn 1.22+
- Modern web browser

## Deployment

For production deployment:

1. Build the project: `npm run build`
2. The `dist` folder contains all static files
3. Deploy the `dist` folder to any static hosting service (Netlify, Vercel, etc.)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+