# Movies Finder

A beautiful, responsive, and full-stack web application designed for exploring movies, actors, genres, and more. Built with React, TypeScript, Material UI, and React Query, utilizing the TMDB (The Movie Database) API to dynamically fetch and display real-time cinematic data.

## Features

- **Dynamic Homepage**: Features a visually stunning, auto-playing Hero Carousel with trending movies and curated lists of popular and top-rated movies.
- **Movie Details**: View comprehensive movie information, including large backdrop images, taglines, release dates, runtimes, ratings, plot overviews, and the top cast.
- **Actor/Person Profiles**: Explore individual actor profiles, complete with biographies, birthplaces, known credentials, and profile pictures.
- **Categorization & Genres**: Browse movies by TMDB genres or explore standard categories like "Popular," "Top Rated," and "Trending."
- **Robust Search**: Search for specific movies using the search bar, complete with paginated results.
- **Light & Dark Mode**: Seamlessly toggle between light and dark themes with persistent user preferences.
- **Responsive Layout**: A mobile-first design leveraging Material UI's grid system and a collapsible side drawer for intuitive navigation on any device.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Routing**: React Router v7
- **Data Fetching/State Management**: Tanstack React Query v5
- **UI Component Library**: Material UI (MUI) v6
- **Carousel**: React Swipeable Views
- **Build Tool**: Vite v7
- **Package Manager**: Bun

## Prerequisites

Before you begin, ensure you have the following installed to run and build the application:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Bun](https://bun.sh/) (Fast all-in-one JavaScript runtime)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository_url>
cd movies-finder
```

### 2. Install Dependencies

Using `bun`:

```bash
bun install
```

### 3. Environment Variables

To run the application, you need to provide your own API key and access token from TMDB.
Create a `.env` file in the root directory and add the following variables:

```env
VITE_API_KEY=your_tmdb_api_key_here
VITE_ACCESS_TOKEN=your_tmdb_access_token_here
```

_(You can obtain these by creating a free account at [The Movie Database](https://developer.themoviedb.org/docs/getting-started))_

### 4. Run the Development Server

Start the Vite development server:

```bash
bun run dev
```

The app will typically be running on `http://localhost:5173`. Open your browser to explore the Movie Finder app.

## Available Scripts

- `bun run dev`: Starts the development server.
- `bun run build`: Type-checks the TypeScript code and creates a production-ready build in the `dist` folder.
- `bun run preview`: Serves the production build locally.
- `bun run lint`: Runs ESLint to evaluate code quality and catch errors.

## Folder Structure

```
movies-finder/
├── src/
│   ├── api/          # TMDB API fetch functions
│   ├── components/   # Reusable UI components (MovieCard, SideBar, HeroCarousel, etc.)
│   ├── hooks/        # React Query custom hooks for data fetching
│   ├── pages/        # Application routes (Home, MovieDetail, SearchPage, etc.)
│   ├── type/         # TypeScript type definitions for the API responses
│   ├── config.ts     # Global configurations and Env variables validation
│   ├── App.tsx       # Core routing and theme setup
│   ├── AppProvider.tsx # Global state and Theme context
│   └── main.tsx      # Application entry point
├── public/           # Static public assets
├── .env              # Environment Variables
├── package.json      # Dependencies and Scripts
├── vite.config.ts    # Vite bundler configuration
└── README.md
```

## Credits

This application uses the [TMDB API](https://www.themoviedb.org/) but is not endorsed or certified by TMDB.
