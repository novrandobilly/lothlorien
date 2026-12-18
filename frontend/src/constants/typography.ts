import { Anek_Latin } from "next/font/google";

// The brand family. Applied by the homepage, the demo, the header and the footer,
// so pages with their own fonts do not download it.
export const brandFont = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});
