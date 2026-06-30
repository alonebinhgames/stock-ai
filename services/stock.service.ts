export type Stock = {
  name: string;
  price: string;
  change: string;
  industry: string;
};

const stocks: Record<string, Stock> = {
  HPG: {
    name: "Tập đoàn Hòa Phát",
    price: "28,150",
    change: "+1.42%",
    industry: "Thép",
  },
  FPT: {
    name: "CTCP FPT",
    price: "121,000",
    change: "+0.85%",
    industry: "Công nghệ",
  },
  VCB: {
    name: "Vietcombank",
    price: "89,200",
    change: "-0.32%",
    industry: "Ngân hàng",
  },
};

export function getStock(ticker: string): Stock {
  return (
    stocks[ticker.toUpperCase()] ?? {
      name: "Không tìm thấy",
      price: "---",
      change: "---",
      industry: "---",
    }
  );
}