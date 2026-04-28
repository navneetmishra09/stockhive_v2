import { useNavigate } from "react-router-dom";

function HoldingsPage() {
  const navigate = useNavigate();

  return (
    <section className="page">
      <h2>Holdings</h2>
      <div className="empty-card">
        <p>No holdings yet</p>
        <button type="button" className="action-btn" onClick={() => navigate("/watchlist")}>
          Add from Watchlist
        </button>
      </div>
    </section>
  );
}

export default HoldingsPage;
