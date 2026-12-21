import { CalculatorPageFeature } from "@/features/calculator";
import { calculatorMetadata } from "@/features/calculator/metadata";

export const metadata = calculatorMetadata("id");

export default function CalculatorPageId() {
  return <CalculatorPageFeature locale="id" />;
}
