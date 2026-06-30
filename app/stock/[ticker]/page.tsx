import StockCard from "@/components/StockCard";
import { getStock } from "@/services/stock.service";

type Props = {
  params: Promise<{
    ticker: string;
  }>;
};

export default async function StockPage({ params }: Props) {
  const { ticker } = await params;

  const code = ticker.toUpperCase();

  const stock = getStock(code);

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