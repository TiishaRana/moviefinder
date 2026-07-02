import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import BrowsePage from "./pages/BrowsePage.jsx";
import MoodPage from "./pages/MoodPage.jsx";
import MovieDetailPage from "./pages/MovieDetailPage.jsx";
import WatchlistPage from "./pages/WatchlistPage.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <BrowsePage /> },
      { path: "browse", element: <BrowsePage /> },
      { path: "mood", element: <MoodPage /> },
      { path: "movies/:id", element: <MovieDetailPage /> },
      {
        path: "watchlist",
        element: (
          <ProtectedRoute>
            <WatchlistPage />
          </ProtectedRoute>
        )
      },
      { path: "login", element: <AuthPage mode="login" /> },
      { path: "register", element: <AuthPage mode="register" /> }
    ]
  }
]);
