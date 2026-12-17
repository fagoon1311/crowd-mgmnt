
"use client";

import { useEffect } from "react";
import {
  useStartSimulation,
  useStopSimulation,
} from "@/hooks/use-simulation";

export default function SimulationRunner() {
  const { mutate: startSimulation } = useStartSimulation();
  const { mutate: stopSimulation } = useStopSimulation();

  useEffect(() => {
    startSimulation();

    return () => {
      stopSimulation();
    };
  }, [startSimulation, stopSimulation]);

  return null;
}
