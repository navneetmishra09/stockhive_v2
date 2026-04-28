import { useEffect, useState } from "react";
import Papa from "papaparse";
import { formatRupee, normalizeRow } from "../utils/stockUtils";

function StockInfoCard({ stock, isOpen, onToggle }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <article className="stock-card">
      <button className="stock-card-head" type="button" onClick={onToggle}>
        <h3>{stock.name}</h3>
        <span>{isOpen ? "Hide" : "View CSV"}</span>
      </button>

      <div className={isOpen ? "stock-card-body open" : "stock-card-body"}>
        {isOpen && (
          <div className="table-wrap">
            {loading ? (
              <p className="subtle">Loading table...</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Open</th>
                    <th>High</th>
                    <th>Low</th>
                    <th>Close</th>
                    <th>Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, index) => (
                    <tr key={`${row.Date}-${index}`}>
                      <td>{row.Date}</td>
                      <td>{formatRupee(row.Open)}</td>
                      <td>{formatRupee(row.High)}</td>
                      <td>{formatRupee(row.Low)}</td>
                      <td>{formatRupee(row.Close)}</td>
                      <td>{row.Volume ?? "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default StockInfoCard;
