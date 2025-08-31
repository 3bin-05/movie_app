# MovieFinder - React Movie Listing Application

A modern, responsive movie discovery application built with React, TypeScript, and TailwindCSS. Search through millions of movies using the OMDb API, view detailed information, and manage your personal favorites.

## Features

- **Movie Search**: Real-time search through millions of movies, TV shows, and episodes
- **Detailed Views**: Rich modal interface showing complete movie information
- **Favorites Management**: Add/remove movies from favorites with localStorage persistence
- **Pagination**: Browse through multiple pages of search results
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing
- **Modern UI**: Clean interface with smooth animations and micro-interactions

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd movie-finder
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory.

## Deployment

### GitHub Pages

1. Install the gh-pages package:
```bash
npm install --save-dev gh-pages
```

2. Add these scripts to your `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/movie-finder"
}
```

3. Deploy:
```bash
npm run deploy
```

### Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to configure your deployment.

Alternatively, you can connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Build your project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## API Configuration

This application uses the OMDb API for movie data. The current implementation includes a demo API key that has usage limitations. For production use:

1. Get your own API key from [OMDb API](http://www.omdbapi.com/apikey.aspx)
2. Replace the API key in `src/utils/api.ts`
3. Consider implementing rate limiting and error handling for production use

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Vite** - Build tool and development server
- **Lucide React** - Icons
- **OMDb API** - Movie data source

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── SearchBar.tsx
│   ├── MovieCard.tsx
│   ├── MovieModal.tsx
│   ├── Pagination.tsx
│   ├── FavoritesList.tsx
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   └── WelcomeMessage.tsx
├── hooks/               # Custom React hooks
│   ├── useMovies.ts
│   └── useFavorites.ts
├── types/               # TypeScript type definitions
│   └── movie.ts
├── utils/               # Utility functions
│   ├── api.ts
│   └── localStorage.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).