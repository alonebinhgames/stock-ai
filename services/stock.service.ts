export async function getStock(ticker: string) {
  const res = await fetch(
    `http://localhost:3000/api/stock/${ticker}`,
    {
        cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Không lấy được dữ liệu");
  }

  return res.json();
}