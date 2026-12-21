import localFont from "next/font/local";

export const baloo = localFont({
  src: "../assets/fonts/baloo-2-variable.woff2",
  weight: "400 800",
  variable: "--font-baloo",
  display: "swap",
});

export const nunito = localFont({
  src: "../assets/fonts/nunito-variable.woff2",
  weight: "200 1000",
  variable: "--font-nunito",
  display: "swap",
});
