function getValueByKey(row, keys) {
  for (const rawKey of Object.keys(row)) {
    const normalizedKey = String(rawKey).trim().toLowerCase();
    if (keys.includes(normalizedKey)) {
      return row[rawKey];
    }
  }
  return null;
}

function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") return value;
  const sanitized = String(value).replace(/,/g, "").trim();
  const parsed = Number(sanitized);
  return Number.isNaN(parsed) ? null : parsed;
}

export function normalizeRow(row) {
  return {
    Date:
      getValueByKey(row, ["date", "date  "]) ||
      getValueByKey(row, ["timestamp", "time"]) ||
      "",
    Open: toNumber(getValueByKey(row, ["open", "open price"])),
    High: toNumber(getValueByKey(row, ["high", "high price"])),
    Low: toNumber(getValueByKey(row, ["low", "low price"])),
    Close: toNumber(getValueByKey(row, ["close", "close price", "last price"])),
    Volume: toNumber(
      getValueByKey(row, [
        "volume",
        "total traded quantity",
        "deliverable qty",
        "no. of trades"
      ])
    )
  };
}

export function getFilteredData(range, data) {
  if (!data.length) return [];

  if (range === "1D") return data.slice(-1);
  if (range === "1W") return data.slice(-7);
  if (range === "1M") return data.slice(-30);
  if (range === "1Y") return data.slice(-365);

  return data;
}

export function sortStocksBySearch(stocks, query) {
  if (!query.trim()) return stocks;
  const lowered = query.trim().toLowerCase();

  return [...stocks].sort((a, b) => {
    const aMatch = a.name.toLowerCase().includes(lowered);
    const bMatch = b.name.toLowerCase().includes(lowered);
    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return a.name.localeCompare(b.name);
  });
}

export function formatRupee(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "N/A";
  }
  return `\u20b9${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
