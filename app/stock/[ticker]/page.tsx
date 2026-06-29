import { getStock } from "@/services/stock.service";

type Props = {
  params: Promise<{
    ticker: string;
  }>;
};

export default async function StockPage({ params }: Props) {
  const { ticker } = await params;

  const stock = await getStock(ticker);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold">
          {stock.ticker}
        </h1>

        <h2 className="text-2xl mt-4">
          {stock.name}
        </h2>

        <div className="mt-8 space-y-3 text-xl">

          <p>
            💰 Giá: <b>{stock.price.toLocaleString()} đ</b>
          </p>

          <p>
            📈 Thay đổi: <b>{stock.change}%</b>
          </p>

          <p>
            🏭 Ngành: <b>{stock.industry}</b>
          </p>

        </div>

      </div>
    </main>
  );
}