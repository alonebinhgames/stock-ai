import StockCard from "@/components/StockCard";

type Props = {
  params: Promise<{
    ticker: string;
  }>;
};

const stocks = {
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
} as const;

export default async function StockPage({ params }: Props) {
  const { ticker } = await params;

  const code = ticker.toUpperCase();

  const stock =
    stocks[code as keyof typeof stocks] ?? {
      name: "Không tìm thấy",
      price: "---",
      change: "---",
      industry: "---",
    };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <a
          href="/"
          className="text-green-400 hover:underline"
        >
          ← Quay về
        </a>

        <StockCard
          code={code}
          name={stock.name}
          price={stock.price}
          change={stock.change}
          industry={stock.industry}
        />
      </div>
    </main>
  );
}