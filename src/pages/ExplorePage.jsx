import { useMemo, useState } from "react";
import StockAccordionCard from "../components/StockAccordionCard";
import { STOCKS } from "../utils/stocks";
import { sortStocksBySearch } from "../utils/stockUtils";

function ExplorePage({ searchQuery }) {
  const [openStock, setOpenStock] = useState(null);
  const stocks = useMemo(() => sortStocksBySearch(STOCKS, searchQuery), [searchQuery]);

  return (
    <section className="page explore-page">
      <div className="market-overview">
        <span>NIFTY 50 <strong>↑ +0.82%</strong></span>
        <span>SENSEX <strong>↑ +0.76%</strong></span>
      </div>
      <h2 className="page-title">Explore Stocks</h2>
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

export default ExplorePage;
