/**
 * data.ts
 * Konten untuk website ulang tahun Adel.
 * Teks ditulis dengan bahasa yang hangat, tulus, dan manusiawi.
 */

export interface PolaroidPhoto {
  id: number;
  url: string;
  title: string;
  date: string;
  rotation: string;
  caption: string;
}

export interface FavoriteMemory {
  id: number;
  url: string;
  title: string;
  category: string;
  description: string;
}

export const BIRTHDAY_DATA = {
  girlfriendName: "Adel",

  // Hero Section
  hero: {
    mainTitle: "Happy Birthday, Adel",
    subTitle: "Untuk seseorang yang tanpa sadar selalu membuat hari-hariku terasa lebih berarti.",
    buttonLabel: "Buka Pesanku",
  },

  // Love Letter
  loveLetter: {
    title: "Surat untukmu",
    paragraphs: [
      "Selamat ulang tahun yaa, Adel 🎂❤️",
      "Yeay, level kamu nambah satu wkwkwk. Semoga di umur yang baru ini banyak hal baik yang datang ke kamu, banyak bahagia, banyak rezeki, dan semoga apa yang lagi kamu usahain sekarang bisa berjalan lancar.",
      "Jujur aku nggak jago bikin kata-kata romantis atau panjang-panjang yang puitis gitu wkwkwk. Tapi aku cuma mau bilang kalau aku seneng banget bisa kenal kamu dan punya banyak cerita bareng kamu sampai sekarang.",
      "Makasih ya udah hadir di hidup aku. Makasih udah jadi tempat cerita, tempat ngeluh, tempat ketawa, dan kadang jadi orang yang paling sering aku ganggu tiap hari wkwkwk.",
      "Semoga kamu selalu sehat, nggak gampang capek, nggak kebanyakan mikir hal-hal yang bikin sedih, dan semoga hari-hari kamu ke depan jauh lebih menyenangkan dari sebelumnya.",
      "Kalau lagi ada masalah, jangan dipendem sendiri ya. Kalau lagi capek, istirahat. Kalau lagi sedih, cerita. Aku mungkin nggak selalu bisa bantu nyelesain semuanya, tapi aku bakal selalu dengerin.",
      "Hari ini pokoknya harus bahagia. Nggak boleh sedih. Nggak boleh nangis. Kecuali nangis karena terharu dapet website ulang tahun sekeren ini dari aku 😎☝️ wkwkwk.",
      "Sekali lagi, selamat ulang tahun ya, Adel ❤️"
    ],
    signature: "Rafi"
  },

  // Polaroid Modern Gallery
  polaroids: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=600",
      title: "Tawa Pertama",
      date: "14 Februari 2025",
      rotation: "-rotate-3 hover:-rotate-1",
      caption: "Sejak saat itu, aku selalu suka melihatmu tertawa."
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=600",
      title: "Jalan Berdua",
      date: "25 Maret 2025",
      rotation: "rotate-2 hover:rotate-0",
      caption: "Tidak ada tujuan pasti — tapi bersamamu, itu sudah cukup."
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&q=80&w=600",
      title: "Senja itu",
      date: "10 April 2025",
      rotation: "-rotate-2 hover:-rotate-4",
      caption: "Langitnya indah, tapi mataku selalu kembali ke kamu."
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
      title: "Wajah itu",
      date: "05 Mei 2025",
      rotation: "rotate-3 hover:rotate-1",
      caption: "Kamu tidak tahu seberapa sering aku memandangmu diam-diam."
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?auto=format&fit=crop&q=80&w=600",
      title: "Jalan-jalan Kecil",
      date: "18 Mei 2025",
      rotation: "-rotate-1 hover:rotate-1",
      caption: "Tempat baru, tapi rasanya selalu seperti pulang — selama kamu ada."
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=600",
      title: "Momen Tenang",
      date: "01 Juni 2025",
      rotation: "rotate-2 hover:-rotate-2",
      caption: "Tidak semua harus dirayakan keras — ini cukup, dan aku bahagia."
    }
  ] as PolaroidPhoto[],

  // Favorite Memories
  favoriteMemories: [
    {
      id: 1,
      url: "/1.jpeg",
      title: "Pagi yang Tenang",
      category: "Pagi hari",
      description: "Ada pagi-pagi tertentu yang terasa berbeda — ketika kamu bercerita tentang mimpimu semalam sambil menunggu kopi dingin, dan aku mendengarkan tanpa ingin mengakhirinya."
    },
    {
      id: 2,
      url: "/2.jpeg",
      title: "Berjalan Tanpa Rencana",
      category: "Perjalanan",
      description: "Kami tidak tahu mau ke mana waktu itu. Tapi entah mengapa, justru hari itu yang paling aku ingat — mungkin karena tidak ada tekanan, hanya dua orang yang memilih untuk ada bersama."
    },
    {
      id: 3,
      url: "/3.jpeg",
      title: "Makan Siang Sederhana",
      category: "Momen kecil",
      description: "Bukan tempat mewah, bukan menu spesial. Tapi aku ingat kamu tertawa sampai hampir tersedak, dan itu menjadi salah satu momen favoritku hingga sekarang."
    },
    {
      id: 4,
      url: "/4.jpeg",
      title: "Di Tepi Pantai",
      category: "Liburan",
      description: "Ombak datang dan pergi, pasir basah di antara jari kaki — dan kamu yang berdiri di sana, terlihat lebih bebas dari biasanya. Aku senang melihat kamu seperti itu."
    },
    {
      id: 5,
      url: "/5.jpeg",
      title: "Malam yang Panjang",
      category: "Malam",
      description: "Kita bicara sampai larut — tentang banyak hal, tentang tidak ada hal. Aku lupa waktu, and rasanya tidak masalah sama sekali."
    },
    {
      id: 6,
      url: "/6.jpeg",
      title: "Kejutan Kecil",
      category: "Hadiah",
      description: "Bukan karena hadiahnya — tapi ekspresi wajahmu waktu itu. Itu yang membuatku ingin terus memberikan kejutan kecil untukmu."
    },
    {
      id: 7,
      url: "/7.jpeg",
      title: "Nonton Bersama",
      category: "Santai",
      description: "Kamu yang pilih filmnya, aku yang bawa makanan. Di satu titik kamu bersandar dan aku berpikir — aku ingin momen seperti ini terus berulang."
    },
    {
      id: 8,
      url: "/8.jpeg",
      title: "Merencanakan Hal-hal",
      category: "Masa depan",
      description: "Kita punya kebiasaan bicara tentang hal-hal yang ingin dilakukan nanti. Aku suka bagian itu — karena artinya kita membayangkan masa depan dengan orang yang sama."
    },
    {
      id: 9,
      url: "/9.jpeg",
      title: "Senyum itu",
      category: "Selalu",
      description: "Sulit dijelaskan bagaimana senyummu bekerja padaku. Tapi aku tahu — setiap kali kamu tersenyum, ada sesuatu di dadaku yang rasanya menjadi lebih ringan."
    }
  ] as FavoriteMemory[],

  // Birthday Wishes
  birthdayWishes: {
    title: "Untuk Adel, di hari ulang tahunnya",
    longWishes: "Adel,\n\nAku harap di hari ini kamu merasakan hal yang sama seperti yang aku rasakan setiap kali bersamamu — hangat, dan tidak ingin berakhir.\n\nSemoga semua yang kamu inginkan pelan-pelan menjadi nyata. Semoga kamu selalu punya ruang untuk beristirahat ketika lelah, dan semangat untuk terus melangkah ketika sudah siap. Semoga orang-orang di sekitarmu memperlakukanmu dengan baik — seperti yang kamu layak dapatkan.\n\nDan untuk hal-hal yang belum terwujud — aku masih di sini, masih mendukungmu, dan masih percaya padamu."
  },
  // Final Section
  final: {
    mainText: "Happy Birthday, Adel",
    subText: "Terima kasih sudah hadir. Terima kasih sudah menjadi kamu.",
    oneLastMessageBtn: "Satu Kata Terakhir",
    fullScreenLoveMsg: "I love you, Adel."
  },

  // Piano composition
  pianoMusic: [
    { note: "C4", duration: 1.0, time: 0.0 },
    { note: "E4", duration: 1.0, time: 0.5 },
    { note: "G4", duration: 1.0, time: 1.0 },
    { note: "C5", duration: 1.5, time: 1.5 },

    { note: "G3", duration: 1.0, time: 3.0 },
    { note: "B3", duration: 1.0, time: 3.5 },
    { note: "D4", duration: 1.0, time: 4.0 },
    { note: "G4", duration: 1.5, time: 4.5 },

    { note: "A3", duration: 1.0, time: 6.0 },
    { note: "C4", duration: 1.0, time: 6.5 },
    { note: "E4", duration: 1.0, time: 7.0 },
    { note: "A4", duration: 1.5, time: 7.5 },

    { note: "F3", duration: 1.0, time: 9.0 },
    { note: "A3", duration: 1.0, time: 9.5 },
    { note: "C4", duration: 1.0, time: 10.0 },
    { note: "F4", duration: 1.5, time: 10.5 },

    { note: "C5", duration: 1.0, time: 12.0 },
    { note: "B4", duration: 1.0, time: 13.0 },
    { note: "A4", duration: 1.5, time: 14.0 },
    { note: "G4", duration: 2.0, time: 15.5 },

    { note: "F4", duration: 1.0, time: 18.0 },
    { note: "E4", duration: 1.0, time: 19.0 },
    { note: "D4", duration: 1.5, time: 20.0 },
    { note: "C4", duration: 2.5, time: 21.5 },
  ]
};

export const NOTE_FREQS: Record<string, number> = {
  "G3": 196.00, "A3": 220.00, "B3": 246.94,
  "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00, "B4": 493.88,
  "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99
};
