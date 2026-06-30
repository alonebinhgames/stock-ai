"use client";

import { useState } from "react";

type Props = {
  ticker: string;
};

export default function AIAnalysis({ ticker }: Props) {
  const [show, setShow] = useState(false);

  return (
    <>
      <button
        onClick={() => setShow(true)}
        className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
      >
        🤖 Phân tích AI
      </button>

      {show && (
        <div className="mt-6 rounded-xl border border-green-600 bg-slate-950 p-6">
          <h3 className="text-xl font-bold text-green-400">
            📊 Phân tích {ticker}
          </h3>

          <div className="mt-4 space-y-2 text-slate-300">
            <p>• Đây là bản phân tích demo.</p>
            <p>• Doanh nghiệp đang được theo dõi.</p>
            <p>• AI sẽ đánh giá xu hướng giá.</p>
            <p>• AI sẽ tổng hợp tin tức.</p>
            <p>• AI sẽ phân tích rủi ro.</p>
          </div>

          <button
            onClick={() => setShow(false)}
            className="mt-6 rounded-lg bg-slate-800 px-4 py-2"
          >
            Đóng
          </button>
        </div>
      )}
    </>
  );
}