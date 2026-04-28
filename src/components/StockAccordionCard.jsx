import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { formatRupee, getFilteredData, normalizeRow } from "../utils/stockUtils";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

function StockAccordionCard({ stock, isOpen, onToggle }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState("1M");

  useEffect(() => {
    setLoading(true);
    Papa.parse(stock.file, {
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (result) => {
        const cleanData = result.data
          .map(normalizeRow)
          .filter((row) => row.Date && row.Close !== null && row.Close !== undefined);
        setData(cleanData);
        setLoading(false);
      },
      error: () => {
        setLoading(false);
      }
    });
  }, [stock.file]);

  const filteredData = useMemo(() => getFilteredData(range, data), [range, data]);
  const currentPrice = data[data.length - 1]?.Close;
  const prevPrice = data[data.length - 2]?.Close;

  let priceColor = "white";
  if (data.length >= 2) {
    if (currentPrice > prevPrice) {
      priceColor = "#22c55e";
    } else if (currentPrice < prevPrice) {
      priceColor = "#ef4444";
    }
  }

  const priceDifference =
    data.length >= 2 && currentPrice !== undefined && prevPrice !== undefined
      ? currentPrice - prevPrice
      : null;
  const percentChange =
    priceDifference !== null && prevPrice
      ? (priceDifference / prevPrice) * 100
      : null;
  const isPositive = priceDifference !== null && priceDifference > 0;
  const isNegative = priceDifference !== null && priceDifference < 0;
  const changeArrow = isPositive ? "\u2191" : isNegative ? "\u2193" : "";
  const formattedPercent =
    percentChange !== null
      ? `${isPositive ? "+" : isNegative ? "" : ""}${percentChange.toFixed(2)}%`
      : null;

  const labels = filteredData.map((d) => d.Date);
  const values = filteredData.map((d) => d.Close);
  const chartData = {
    labels,
    datasets: [
      {
        label: "Price",
        data: values,
        borderColor: "#38bdf8",
        tension: 0.3
      }
    ]
  };

  return (
    <article className="stock-card">
      <button className="stock-card-head" type="button" onClick={onToggle}>
        <div className="stock-card-summary">
          <div>
            <h3>{stock.name}</h3>
            <p className="stock-price" style={{ color: loading ? "#9ca3af" : priceColor }}>
              {loading ? "Loading..." : formatRupee(currentPrice)}
            </p>
          </div>
          <div className="stock-change" style={{ color: loading ? "#9ca3af" : priceColor }}>
            {!loading && formattedPercent ? (
              <>
                <span>{changeArrow}</span>
                <span>{formatRupee(Math.abs(priceDifference))}</span>
                <span>{formattedPercent}</span>
              </>
            ) : (
              <span className="subtle">Awaiting update</span>
            )}
          </div>
        </div>
        <span className={isOpen ? "stock-toggle open" : "stock-toggle"}>+</span>
      </button>

      <div className={isOpen ? "stock-card-body open" : "stock-card-body"}>
        {isOpen && (
          <div className="chart-panel">
            <div className="filter-row">
              {["1D", "1W", "1M", "1Y", "ALL"].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={range === option ? "filter-btn active" : "filter-btn"}
                  onClick={() => setRange(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="chart-wrap">
              {!loading && filteredData.length > 0 ? (
                <Line
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        labels: { color: "#ffffff" }
                      },
                      tooltip: {
                        callbacks: {
                          label: (context) => `Price: ${formatRupee(context.parsed.y)}`
                        }
                      }
                    },
                    scales: {
                      x: { ticks: { color: "#9ca3af" } },
                      y: {
                        ticks: {
                          color: "#9ca3af",
                          callback: (value) => formatRupee(value)
                        }
                      }
                    }
                  }}
                />
              ) : (
                <p className="subtle">{loading ? "Loading chart..." : "No data available"}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default StockAccordionCard;
