import { useMemo, useState } from "react";
import StockAccordionCard from "../components/StockAccordionCard";
import { STOCKS } from "../utils/stocks";
import { sortStocksBySearch } from "../utils/stockUtils";

function WatchlistPage({ searchQuery }) {
  const [openStock, setOpenStock] = useState(null);
  const stocks = useMemo(
    () => sortStocksBySearch([...STOCKS].reverse(), searchQuery),
    [searchQuery]
  );

  return (
    <section className="page">
      <h2>Watchlist</h2>
      <div className="card-grid">
        {stocks.map((stock) => (
          <StockAccordionCard
            key={stock.name}
            stock={stock}
            isOpen={openStock === stock.name}
            onToggle={() => setOpenStock(openStock === stock.name ? null : stock.name)}
          />
        ))}
      </div>
    </section>
  );
}

export default WatchlistPage;
