import type { SampleBusiness } from "../types";

// Sample data. No name or number here belongs to a real customer.
export const tennisBusiness: SampleBusiness = {
  id: "tennis",
  label: { en: "Tennis court", id: "Lapangan tenis" },
  seats: 24,
  lostSeats: [3, 7, 10, 14, 17, 21],
  lost: [
    {
      id: "dimas",
      name: "Dimas",
      habit: { en: "Saturday mornings", id: "Sabtu pagi" },
      monthly: [1_800_000, 1_950_000, 1_650_000, 1_800_000, 1_800_000, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Saturday at 7 as usual, four of us",
            id: "Sabtu jam 7 kayak biasa ya, berempat",
          },
        },
        { source: "receipt", text: { en: "Dimas, 3 hours, 450k", id: "Dimas, 3 jam, 450rb" } },
        { source: "excel", text: { en: "DIMAS P", id: "DIMAS P" } },
      ],
      draft: {
        en: "Hi Dimas, Saturday mornings have been quiet without your group. Want me to hold the 7 o'clock court for you this Saturday?",
        id: "Halo Mas Dimas, Sabtu pagi sepi tanpa rombongan Mas. Mau saya simpankan lapangan jam 7 untuk Sabtu ini?",
      },
      returned: { en: "Playing Saturdays again", id: "Main lagi tiap Sabtu" },
    },
    {
      id: "hendra",
      name: "Pak Hendra",
      habit: { en: "Tuesday evenings", id: "Selasa malam" },
      monthly: [1_200_000, 1_350_000, 1_050_000, 1_200_000, 0, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Is the court free Tuesday at 7?",
            id: "Mas, lapangan Selasa jam 7 masih ada?",
          },
        },
        { source: "receipt", text: { en: "Hendra, 2 hours, 300k", id: "Hendra, 2 jam, 300rb" } },
        { source: "excel", text: { en: "HENDRA S", id: "HENDRA S" } },
      ],
      draft: {
        en: "Hi Pak Hendra, it has been a while since your last Tuesday game. Shall I hold the 7 pm court for you this week?",
        id: "Halo Pak Hendra, sudah lama tidak main Selasa malam. Mau saya simpankan lapangan jam 7 untuk Selasa ini?",
      },
      returned: { en: "Back on Tuesday evenings", id: "Main lagi Selasa malam" },
    },
    {
      id: "yusuf",
      name: "Coach Yusuf",
      habit: { en: "Afternoon classes", id: "Kelas sore" },
      monthly: [2_400_000, 2_400_000, 2_100_000, 2_700_000, 2_400_000, 2_400_000, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Two kids left, so the class is on hold",
            id: "Dua anak berhenti les, kelasnya libur dulu",
          },
        },
        {
          source: "receipt",
          text: { en: "Coach Yusuf, 4 classes, 600k", id: "Coach Yusuf, 4 kelas, 600rb" },
        },
        { source: "excel", text: { en: "YUSUF (COACH)", id: "YUSUF (COACH)" } },
      ],
      draft: {
        en: "Hi Coach, is the class starting again? Your usual afternoon court is still free if you need it.",
        id: "Halo Coach, kelasnya sudah mau mulai lagi? Lapangan sore yang biasa masih kosong kalau Coach perlu.",
      },
      returned: { en: "Teaching in the afternoon again", id: "Kelas sorenya jalan lagi" },
    },
    {
      id: "ratna",
      name: "Bu Ratna",
      habit: { en: "Wednesday mornings", id: "Rabu pagi" },
      monthly: [600_000, 450_000, 750_000, 0, 0, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "My knee hurts, I'll rest for now",
            id: "Lutut saya lagi sakit, istirahat dulu ya",
          },
        },
        { source: "receipt", text: { en: "Ratna, 1 hour, 150k", id: "Ratna, 1 jam, 150rb" } },
        { source: "excel", text: { en: "IBU RATNA", id: "IBU RATNA" } },
      ],
      draft: {
        en: "Hi Bu Ratna, how is your knee? No rush. When you feel ready, your Wednesday morning court is here.",
        id: "Halo Bu Ratna, bagaimana lututnya? Tidak perlu buru-buru. Kalau sudah siap, lapangan Rabu paginya ada.",
      },
      returned: { en: "Back on Wednesday mornings", id: "Main lagi Rabu pagi" },
    },
    {
      id: "arief",
      name: "Pak Arief",
      habit: { en: "Friday evenings", id: "Jumat malam" },
      monthly: [900_000, 900_000, 750_000, 1_050_000, 900_000, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "My partner moved away, looking for a new one",
            id: "Partner saya pindah kota, lagi cari lawan main",
          },
        },
        { source: "receipt", text: { en: "Arief, 2 hours, 300k", id: "Arief, 2 jam, 300rb" } },
        { source: "excel", text: { en: "ARIEF W", id: "ARIEF W" } },
      ],
      draft: {
        en: "Hi Pak Arief, still looking for a partner? Someone at your level plays on Fridays. Shall I introduce you?",
        id: "Halo Pak Arief, masih cari lawan main? Ada yang levelnya mirip di Jumat malam. Mau saya kenalkan?",
      },
      returned: { en: "Playing Fridays again", id: "Main lagi Jumat malam" },
    },
    {
      id: "sinta",
      name: "Sinta",
      habit: { en: "Sunday afternoons", id: "Minggu sore" },
      monthly: [450_000, 450_000, 300_000, 600_000, 0, 0, 0, 0],
      scraps: [
        {
          source: "whatsapp",
          text: {
            en: "Do you have rackets to borrow?",
            id: "Kak, ada raket yang bisa dipinjam?",
          },
        },
        { source: "receipt", text: { en: "Sinta, 1 hour, 150k", id: "Sinta, 1 jam, 150rb" } },
        { source: "excel", text: { en: "SINTA", id: "SINTA" } },
      ],
      draft: {
        en: "Hi Sinta, would you like to play again this Sunday? I can set a racket aside for you.",
        id: "Halo Kak Sinta, mau main lagi Minggu ini? Raketnya bisa saya siapkan.",
      },
      returned: { en: "Back on Sunday afternoons", id: "Main lagi Minggu sore" },
    },
  ],
};
