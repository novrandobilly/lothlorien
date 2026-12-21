import type { Localized } from "@/lib/locale";
import kota from "./kota.json";

export interface Business {
  id: string;
  label: string;
  complaint: string;
  /** "Claude + Gmail", or a "[placeholder]". */
  guide: string;
  status: string;
  /** Where the bubble points, as fractions of the city image. */
  pin: number[];
  /** Where the car parks, as an index in the road path. */
  roadIndex: number;
}

/** In street order, left to right. */
export const businesses: Localized<Business[]> = { id: kota.businesses };

export const defaultBusinessIndex = kota.businesses.findIndex(
  ({ id }) => id === kota.defaultBusiness,
);

interface CityCopy {
  imageAlt: string;
  previous: string;
  next: string;
  read: string;
  request: string;
}

export const cityCopy: Localized<CityCopy> = {
  id: {
    imageAlt:
      "Kota kecil dengan sepuluh bisnis di sepanjang jalan: sports center, F&B, toko, katering, klinik, bengkel, e-commerce, administrasi, konsultan, dan keuangan",
    previous: "Bisnis sebelumnya",
    next: "Bisnis berikutnya",
    read: "Baca guide ini",
    request: "Minta yang ini didahulukan",
  },
};
