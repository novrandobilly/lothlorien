import { CalculatorPageFeature } from "@/features/calculator";
import { calculatorMetadata } from "@/features/calculator/metadata";

export const metadata = calculatorMetadata("en");

export default function CalculatorPage() {
  return <CalculatorPageFeature locale="en" />;
}
