import { NextResponse } from "next/server";

const stocks: Record<string, any> = {
  HPG: {
    ticker: "HPG",
    name: "Tập đoàn Hòa Phát",
    price: 28150,
    change: 1.42,
    industry: "Thép",
  },

  FPT: {
    ticker: "FPT",
    name: "FPT Corporation",
    price: 125000,
    change: -0.35,
    industry: "Công nghệ",
  },

  VCB: {
    ticker: "VCB",
    name: "Vietcombank",
    price: 94500,
    change: 0.84,
    industry: "Ngân hàng",
  },
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;

  return NextResponse.json(
    stocks[ticker.toUpperCase()] ?? {
      error: "Không tìm thấy cổ phiếu",
    }
  );
}