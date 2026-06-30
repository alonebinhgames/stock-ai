import AIAnalysis from "./AIAnalysis";

type Props = {
  code: string;
  name: string;
  price: string;
  change: string;
  industry: string;
};

export default function StockCard({
  code,
  name,
  price,
  change,
  industry,
}: Props) {
  const changeColor = change.startsWith("-")
    ? "text-red-400"
    : "text-green-400";

  return (
    <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-6xl font-bold text-white">
            {code}
          </h1>

          <p className="mt-2 text-xl text-slate-400">
            {name}
          </p>
        </div>

        <AIAnalysis ticker={code} />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-slate-950 p-5">
          <p className="text-slate-400">Giá</p>

          <p className="mt-2 text-3xl font-bold text-white">
            {price}
          </p>
        </div>

        <div className="rounded-xl bg-slate-950 p-5">
          <p className="text-slate-400">Thay đổi</p>

          <p className={`mt-2 text-3xl font-bold ${changeColor}`}>
            {change}
          </p>
        </div>

        <div className="rounded-xl bg-slate-950 p-5">
          <p className="text-slate-400">Ngành</p>

          <p className="mt-2 text-3xl font-bold text-white">
            {industry}
          </p>
        </div>
      </div>
    </div>
  );
}