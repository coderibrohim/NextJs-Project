"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-3 mt-4">
      <button
        onClick={() =>  setCount(count - 1)}
        className="px-3 py-1 border rounded"
      >
        -
      </button>
      <span className="text-lg font-bold">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="px-3 py-1 border rounded"
      >
        +
      </button>
    </div>
  );
}
