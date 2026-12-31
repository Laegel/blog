import { useEffect, useRef } from "react";

import { startBoard } from "@/board";

const Board = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => startBoard(canvas.current!), []);
  return <canvas ref={canvas} className="board" aria-hidden="true" />;
};

export default Board;
