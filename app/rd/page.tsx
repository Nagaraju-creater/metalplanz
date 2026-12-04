import type { Metadata } from "next";
import RDClient from "./RDClient";

export const metadata: Metadata = {
  title: "Engineering & R&D",
  description: "Advanced simulation and feasibility analysis for precision engineering projects. We offer stress analysis, gas porosity, shrinkage prediction and more.",
};

export default function RDPage() {
  return <RDClient />;
}
