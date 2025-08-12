# Smart Seva - Tamil Nadu Government Healthcare Support

A modern, responsive healthcare support website for Tamil Nadu Government with OP booking, blood group finder, and pregnancy record management.

## Features

- **OP Booking**: Simple form for outpatient appointment booking
- **Blood Group Finder**: Search and find nearby hospitals with blood availability
- **Pregnancy Records**: Comprehensive medical record management for pregnant women

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Dependencies

This project uses:
- React 18
- TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Lucide React (icons)

## Project Structure

```
smart-seva/
├── public/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   ├── index.css        # Global styles
│   └── vite-env.d.ts    # TypeScript definitions
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Usage

1. **OP Booking**: Fill out patient details and select department
2. **Blood Group Finder**: Select blood group to see nearby hospitals
3. **Pregnancy Records**: Login/signup to manage comprehensive medical records

## Support

For technical support, contact the development team or refer to the documentation.