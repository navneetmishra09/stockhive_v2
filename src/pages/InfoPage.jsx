import { useMemo, useState } from "react";
import StockInfoCard from "../components/StockInfoCard";
import { STOCKS } from "../utils/stocks";
import { sortStocksBySearch } from "../utils/stockUtils";

function InfoPage({ searchQuery }) {
  const [openStock, setOpenStock] = useState(null);
  const stocks = useMemo(() => sortStocksBySearch(STOCKS, searchQuery), [searchQuery]);

  return (
    <section className="page">
      <h2>Stock Info</h2>
      <div className="card-grid">
        {stocks.map((stock) => (
          <StockInfoCard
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

export default InfoPage;
