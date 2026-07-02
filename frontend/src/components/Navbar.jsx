import { Film, Heart, LogOut, Search, Sparkles, UserCircle } from "lucide-react";
import { Form, Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const navLinkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-white text-ink" : "text-slate-300 hover:bg-white/10 hover:text-white"
  }`;

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleSearch(event) {
    event.preventDefault();
    if (query.trim()) {
      navigate(`/browse?query=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/88 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-lg font-black tracking-wide">
          <span className="grid h-10 w-10 place-items-center rounded bg-accent shadow-glow">
            <Film size={22} />
          </span>
          MovieFinder
        </Link>

        <Form onSubmit={handleSearch} className="hidden min-w-48 flex-1 items-center rounded-full border border-white/10 bg-white/5 px-4 sm:flex">
          <Search size={18} className="text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search movies"
            className="h-11 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-slate-500"
          />
        </Form>

        <div className="flex items-center gap-1">
          <NavLink to="/browse" className={navLinkClass}>
            Browse
          </NavLink>
          <NavLink to="/mood" className={navLinkClass}>
            <span className="inline-flex items-center gap-1">
              <Sparkles size={15} /> Mood
            </span>
          </NavLink>
          <NavLink to="/watchlist" className={navLinkClass}>
            <span className="inline-flex items-center gap-1">
              <Heart size={15} /> Watchlist
            </span>
          </NavLink>
        </div>

        {user ? (
          <button
            type="button"
            onClick={logout}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
            title={`Log out ${user.name}`}
          >
            <LogOut size={18} />
          </button>
        ) : (
          <Link to="/login" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10" title="Log in">
            <UserCircle size={21} />
          </Link>
        )}
      </nav>
    </header>
  );
}
