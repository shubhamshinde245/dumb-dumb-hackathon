# Image Customization Marketplace

A modern web application for buying and selling customizable digital images. Built with React, TypeScript, Vite, and Supabase.

## Features

- **User Authentication**: Secure login and registration system
- **Image Gallery**: Browse and search through customizable images
- **Creator Dashboard**: Upload and manage your digital assets
- **Customization Requests**: Request custom modifications from creators
- **Messaging System**: Communicate with creators about your requests
- **Profile Management**: Manage your profile and portfolio
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: Zustand
- **Backend**: Supabase (Database, Authentication, Storage)
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd image-customization-marketplace
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

### Supabase Setup

1. Create a new Supabase project
2. Set up the database schema (SQL files will be provided)
3. Configure authentication settings
4. Update your environment variables

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run check` - Type check with TypeScript

## Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/         # Custom React hooks
├── pages/         # Page components
├── types/         # TypeScript type definitions
├── utils/         # Utility functions
├── App.tsx        # Main app component
├── main.tsx       # App entry point
└── index.css      # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.