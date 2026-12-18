import type { SampleBusiness } from "../types";

// Sample data. No name or number here belongs to a real customer.
export const supplierBusiness: SampleBusiness = {
  id: "supplier",
  label: { en: "Packaging supplier", id: "Supplier kemasan" },
  seats: 24,
  lostSeats: [2, 6, 11, 13, 16, 20],
  lost: [
    {
      id: "lastri",
      name: "Dapur Bu Lastri",
      habit: { en: "Lunch boxes, every two weeks", id: "Kotak nasi, tiap dua minggu" },
      monthly: [6_500_000, 7_000_000, 6_000_000, 6_500_000, 6_500_000, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Same boxes as last time, 2,000 please",
            id: "Kotak yang kemarin ya, 2.000 pcs",
          },
        },
        {
          source: "receipt",
          text: { en: "Bu Lastri, 2,000 boxes, 3.25m", id: "Bu Lastri, 2.000 kotak, 3,25jt" },
        },
        { source: "excel", text: { en: "DAPUR LASTRI", id: "DAPUR LASTRI" } },
      ],
      draft: {
        en: "Hi Bu Lastri, your lunch box stock should be running low by now. Shall I prepare 2,000 of the same size?",
        id: "Halo Bu Lastri, stok kotak nasinya mungkin sudah menipis. Mau saya siapkan 2.000 dengan ukuran yang sama?",
      },
      returned: { en: "Ordering lunch boxes again", id: "Pesan kotak nasi lagi" },
    },
    {
      id: "teras",
      name: "Kopi Teras",
      habit: { en: "Paper cups, monthly", id: "Gelas kertas, tiap bulan" },
      monthly: [4_000_000, 4_200_000, 3_800_000, 4_000_000, 0, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Last batch of lids was loose",
            id: "Tutup gelas yang kemarin agak longgar",
          },
        },
        {
          source: "receipt",
          text: { en: "Kopi Teras, 4,000 cups, 4m", id: "Kopi Teras, 4.000 gelas, 4jt" },
        },
        { source: "excel", text: { en: "TERAS KOPI", id: "TERAS KOPI" } },
      ],
      draft: {
        en: "Hi, the last lids we sent you were loose, and we are sorry. We have a tighter one now. May I send you a few to try?",
        id: "Halo Kak, maaf tutup gelas yang terakhir longgar. Sekarang ada yang lebih rapat. Boleh saya kirim beberapa untuk dicoba?",
      },
      returned: { en: "Ordering cups again", id: "Pesan gelas lagi" },
    },
    {
      id: "kenanga",
      name: "Roti Kenanga",
      habit: { en: "Bread bags, monthly", id: "Plastik roti, tiap bulan" },
      monthly: [3_200_000, 3_000_000, 3_400_000, 3_200_000, 3_200_000, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: { en: "Can you print our new logo?", id: "Bisa cetak logo baru kami?" },
        },
        {
          source: "receipt",
          text: { en: "Kenanga, 16 rolls, 3.2m", id: "Kenanga, 16 rol, 3,2jt" },
        },
        { source: "excel", text: { en: "ROTI KENANGA", id: "ROTI KENANGA" } },
      ],
      draft: {
        en: "Hi, you asked about bags with your new logo. Shall I send you a sample design this week?",
        id: "Halo Kak, dulu sempat tanya plastik dengan logo baru. Mau saya kirim contoh desainnya minggu ini?",
      },
      returned: { en: "Ordering printed bags", id: "Pesan plastik dengan logo baru" },
    },
    {
      id: "slamet",
      name: "Bakso Pak Slamet",
      habit: { en: "Takeaway bowls, monthly", id: "Mangkuk bungkus, tiap bulan" },
      monthly: [1_500_000, 1_400_000, 1_600_000, 0, 0, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Closed for a while, moving the stall",
            id: "Tutup dulu, warungnya mau pindah",
          },
        },
        {
          source: "receipt",
          text: { en: "Slamet, 1,000 bowls, 1.5m", id: "Slamet, 1.000 mangkuk, 1,5jt" },
        },
        { source: "excel", text: { en: "BAKSO SLAMET", id: "BAKSO SLAMET" } },
      ],
      draft: {
        en: "Hi Pak Slamet, is the new place open yet? We can deliver the bowls straight there.",
        id: "Halo Pak Slamet, warung barunya sudah buka? Mangkuknya bisa kami antar langsung ke sana.",
      },
      returned: { en: "Ordering for the new place", id: "Pesan untuk warung baru" },
    },
    {
      id: "tan",
      name: "Sambal Nyonya Tan",
      habit: { en: "Glass jars, monthly", id: "Botol kaca, tiap bulan" },
      monthly: [2_400_000, 2_400_000, 2_200_000, 2_600_000, 2_400_000, 2_400_000, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Do you have the 200 ml size?",
            id: "Ada ukuran yang 200 ml?",
          },
        },
        {
          source: "receipt",
          text: { en: "Ny. Tan, 600 jars, 2.4m", id: "Ny. Tan, 600 botol, 2,4jt" },
        },
        { source: "excel", text: { en: "SAMBAL TAN", id: "SAMBAL TAN" } },
      ],
      draft: {
        en: "Hi Nyonya Tan, the 200 ml jars you asked about are in. Would you like to see one first?",
        id: "Halo Nyonya Tan, botol 200 ml yang dulu ditanyakan sudah ada. Mau lihat contohnya dulu?",
      },
      returned: { en: "Ordering the 200 ml jars", id: "Pesan botol 200 ml" },
    },
    {
      id: "mira",
      name: "Kue Kering Mira",
      habit: { en: "Cookie tins, monthly", id: "Toples kue, tiap bulan" },
      monthly: [800_000, 700_000, 900_000, 800_000, 0, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "I'll order again before the holidays",
            id: "Nanti pesan lagi menjelang hari raya ya",
          },
        },
        {
          source: "receipt",
          text: { en: "Mira, 200 tins, 800k", id: "Mira, 200 toples, 800rb" },
        },
        { source: "excel", text: { en: "MIRA KUE", id: "MIRA KUE" } },
      ],
      draft: {
        en: "Hi Mira, the holidays are getting close. Shall I set aside 200 tins before they run out?",
        id: "Halo Kak Mira, hari raya sudah dekat. Mau saya sisihkan 200 toples sebelum habis?",
      },
      returned: { en: "Ordering cookie tins again", id: "Pesan toples lagi" },
    },
  ],
};
