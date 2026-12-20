"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

import {
  getBackgroundVisualization,
  subscribeToBackgroundVisualization,
} from "@/lib/background-visualization";

const MstVisualization = dynamic(() => import("./MstVisualization"), {
  ssr: false,
});
const AstarVisualization = dynamic(() => import("./AstarVisualization"), {
  ssr: false,
});

const HomeVisualization = () => {
  const visualization = useSyncExternalStore(
    subscribeToBackgroundVisualization,
    getBackgroundVisualization,
    () => "astar",
  );

  return visualization === "astar" ? (
    <AstarVisualization />
  ) : (
    <MstVisualization showGrid={false} />
  );
};

export default HomeVisualization;
