import { useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ExplorePage from "./pages/ExplorePage";
import HoldingsPage from "./pages/HoldingsPage";
import WatchlistPage from "./pages/WatchlistPage";
import InfoPage from "./pages/InfoPage";
import NewsPage from "./pages/NewsPage";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const showNavbar = !["/", "/login"].includes(location.pathname);

  return (
    <div className="app-shell">
      {showNavbar && <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />}
      <main className={showNavbar ? "page-container" : ""}>
        <Routes>
          <Route path="/" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/explore" element={<ExplorePage searchQuery={searchQuery} />} />
          <Route path="/holdings" element={<HoldingsPage />} />
          <Route path="/watchlist" element={<WatchlistPage searchQuery={searchQuery} />} />
          <Route path="/info" element={<InfoPage searchQuery={searchQuery} />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
