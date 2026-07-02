# MovieFinder

MovieFinder is a full-stack movie discovery web app built with React, Express, MongoDB, and the TMDB API. It lets users browse trending movies, search and filter titles, view movie details and trailers, save movies to a personal watchlist, and get recommendations from a mood-based search feature.

The app uses a dark, poster-focused design inspired by modern streaming and movie discovery platforms.

## Features

- Browse trending, top-rated, and recently released movies
- Search movies by title
- Filter movies by genre, rating, and sorting mode
- View detailed movie pages with backdrop, poster, rating, release date, genres, overview, cast, trailer, and recommendations
- Register and login with JWT authentication
- Save and remove movies from a personal watchlist
- Mood-based movie search using OpenAI when available
- Local fallback mood parser when OpenAI API quota is unavailable
- Responsive dark UI built with Tailwind CSS
- Protected watchlist routes using backend auth middleware

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Tailwind CSS
- React Query
- Axios
- lucide-react
- react-youtube

### Backend

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JSON Web Token
- bcrypt
- dotenv
- Axios
- OpenAI API, optional

### External APIs

- TMDB API for movie data, posters, trailers, genres, cast, and recommendations
- OpenAI API for optional mood parsing

## Project Structure

```text
MovieFinder/
  backend/
    src/
      app.js
      server.js
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
  frontend/
    public/
    src/
      api/
      components/
      context/
      hooks/
      pages/
      App.jsx
      main.jsx
      router.jsx
```

## Environment Variables

This project needs environment variables. Do not upload your real `.env` files to GitHub.

Create this file for the backend:

```text
backend/.env
```

Example:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/moviefinder?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
TMDB_API_KEY=your-tmdb-api-key
OPENAI_API_KEY=
```

Create this file for the frontend:

```text
frontend/.env
```

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/MovieFinder.git
cd MovieFinder
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Add environment variables

Copy the example files and fill in your real values:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

### 4. Start the backend

```bash
npm run dev:backend
```

The backend runs on:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 5. Start the frontend

Open another terminal and run:

```bash
npm run dev:frontend
```

The frontend runs on:

```text
http://localhost:5173
```

## API Routes

### Auth

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Movies

```text
GET /api/movies/home
GET /api/movies
GET /api/movies/genres
GET /api/movies/:id
```

### Mood Search

```text
POST /api/mood/search
```

### Watchlist

```text
GET    /api/watchlist
POST   /api/watchlist
DELETE /api/watchlist/:tmdbId
```

## How It Works

The frontend uses React Query hooks to request data from the Express backend. The backend talks to TMDB for movie data and MongoDB Atlas for saved users and watchlist items.

When a user logs in, the backend creates a JWT. The frontend stores that token and sends it with protected requests. The watchlist routes verify the token before saving or removing movies.

Mood search first tries to use OpenAI to turn natural language into movie discovery filters. If OpenAI is not configured or quota is unavailable, the backend uses a local keyword fallback so the feature still works.

## Deployment

Recommended deployment setup:

- Frontend: Vercel
- Backend: Render or Railway
- Database: MongoDB Atlas

For deployed frontend:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

For deployed backend:

```env
CLIENT_URL=https://your-frontend-url.vercel.app
MONGO_URI=your-mongodb-atlas-uri
JWT_SECRET=your-production-secret
TMDB_API_KEY=your-tmdb-api-key
OPENAI_API_KEY=optional
```

Make sure MongoDB Atlas Network Access allows your deployed backend to connect.

## What I Learned

This project helped me practice:

- Building a full-stack MERN-style application
- Creating Express REST APIs
- Connecting MongoDB Atlas with Mongoose
- Implementing JWT authentication
- Hashing passwords with bcrypt
- Calling third-party APIs with Axios
- Managing frontend server state with React Query
- Building responsive interfaces with Tailwind CSS
- Handling protected routes and auth tokens
- Preparing a project for deployment

## Security Notes

- Never commit `.env` files
- Keep API keys private
- Use a strong `JWT_SECRET`
- Regenerate exposed API keys before deploying
- Restrict MongoDB Atlas network access for production when possible

## License

This project is for learning and portfolio use.
