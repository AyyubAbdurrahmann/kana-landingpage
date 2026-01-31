export type DemoQuestion = {
  id: number;
  question: string;
  options: string[];
  answer: number; // index jawaban benar
};

export type SubjectMetadata = {
  name: string;
  slug: string;
  questions: DemoQuestion[];
};

export const demoQuestions: Record<string, DemoQuestion[]> = {
  sains: [
    {
      id: 1,
      question: "Apa peranan energi matahari dalam ekosistem?",
      options: [
        "Menjadi sumber energi utama bagi semua makhluk hidup",
        "Mengatur siklus air di bumi",
        "Mengontrol rotasi bumi",
        "Menyebabkan perubahan cuaca",
      ],
      answer: 0,
    },
    {
      id: 2,
      question: "Partikel dasar penyusun atom adalah?",
      options: ["Proton, neutron, dan elektron", "Hanya proton", "Nukleon dan foton", "Elektron dan foton"],
      answer: 0,
    },
    {
      id: 3,
      question: "Proses perubahan wujud dari cair menjadi gas disebut?",
      options: ["Kondensasi", "Sublimasi", "Evaporasi", "Deposisi"],
      answer: 2,
    },
    {
      id: 4,
      question: "Organisme yang mampu menghasilkan makanannya sendiri disebut?",
      options: ["Konsumen", "Produsen", "Dekomposer", "Herbivora"],
      answer: 1,
    },
    {
      id: 5,
      question: "Kecepatan cahaya dalam vakum adalah?",
      options: ["300.000 km/s", "150.000 km/s", "450.000 km/s", "600.000 km/s"],
      answer: 0,
    },
  ],

  sejarah: [
    {
      id: 1,
      question: "Peristiwa apa yang mengawali Perang Dunia II?",
      options: [
        "Penyerangan Jepang ke Pearl Harbor",
        "Invasi Jerman ke Polandia",
        "Perang Sipil Spanyol",
        "Revolusi Bolshevik",
      ],
      answer: 1,
    },
    {
      id: 2,
      question: "Siapa tokoh yang memimpin Revolusi Perancis?",
      options: ["Napoleon Bonaparte", "Louis XVI", "George Washington", "Otto von Bismarck"],
      answer: 0,
    },
    {
      id: 3,
      question: "Pada tahun berapa Indonesia memproklamasikan kemerdekaannya?",
      options: ["1942", "1944", "1945", "1947"],
      answer: 2,
    },
    {
      id: 4,
      question: "Dinasti apa yang membangun Tembok Besar Tiongkok?",
      options: ["Dinasti Ming", "Dinasti Han", "Dinasti Tang", "Dinasti Zhou"],
      answer: 0,
    },
    {
      id: 5,
      question: "Siapa penemu mesin uap yang mengawali Revolusi Industri?",
      options: ["James Watt", "Thomas Edison", "Alexander Graham Bell", "Nikola Tesla"],
      answer: 0,
    },
  ],

  matematika: [
    {
      id: 1,
      question: "Berapakah hasil dari 25 + 15 × 2?",
      options: ["80", "55", "65", "75"],
      answer: 1,
    },
    {
      id: 2,
      question: "Berapakah luas segitiga dengan alas 10 cm dan tinggi 8 cm?",
      options: ["40 cm²", "80 cm²", "20 cm²", "160 cm²"],
      answer: 0,
    },
    {
      id: 3,
      question: "Berapakah keliling lingkaran dengan jari-jari 7 cm? (π = 22/7)",
      options: ["44 cm", "88 cm", "154 cm", "77 cm"],
      answer: 0,
    },
    {
      id: 4,
      question: "Berapakah hasil dari 2³ + 3²?",
      options: ["17", "15", "13", "19"],
      answer: 0,
    },
    {
      id: 5,
      question: "Jika 5x = 25, berapakah nilai x?",
      options: ["5", "4", "3", "6"],
      answer: 0,
    },
  ],

  komputer: [
    {
      id: 1,
      question: "Apa kepanjangan dari HTML?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
      ],
      answer: 0,
    },
    {
      id: 2,
      question: "Bahasa pemrograman mana yang paling banyak digunakan untuk web development?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: 2,
    },
    {
      id: 3,
      question: "Apa itu database?",
      options: [
        "Tempat penyimpanan data terstruktur",
        "Program untuk membuat website",
        "Alat untuk mengedit video",
        "Aplikasi untuk chatting",
      ],
      answer: 0,
    },
    {
      id: 4,
      question: "Apa kegunaan utama API?",
      options: [
        "Memungkinkan aplikasi berkomunikasi dengan aplikasi lain",
        "Mengenkripsi data pengguna",
        "Mempercepat koneksi internet",
        "Membuat database lebih efisien",
      ],
      answer: 0,
    },
    {
      id: 5,
      question: "Apa itu cloud computing?",
      options: [
        "Komputasi berbasis awan yang sebenarnya",
        "Penyimpanan dan pemrosesan data di server jarak jauh",
        "Hanya untuk perusahaan besar",
        "Alternatif untuk hard drive saja",
      ],
      answer: 1,
    },
  ],

  hukum: [
    {
      id: 1,
      question: "Apa pengertian hukum?",
      options: [
        "Aturan yang dibuat oleh pemerintah untuk mengatur kehidupan masyarakat",
        "Perintah dari seseorang yang kaya",
        "Peraturan yang tidak perlu diikuti",
        "Hanya untuk menghukum orang jahat",
      ],
      answer: 0,
    },
    {
      id: 2,
      question: "Siapa yang berwenang membuat undang-undang di Indonesia?",
      options: ["Presiden", "Dewan Perwakilan Rakyat (DPR)", "Hakim", "Polisi"],
      answer: 1,
    },
    {
      id: 3,
      question: "Apa perbedaan antara hukum pidana dan hukum perdata?",
      options: [
        "Hukum pidana mengurus perkara kriminal, hukum perdata mengurus sengketa antara individu",
        "Tidak ada perbedaan",
        "Hukum perdata lebih berat dari hukum pidana",
        "Hukum pidana hanya untuk perempuan",
      ],
      answer: 0,
    },
    {
      id: 4,
      question: "Apa yang dimaksud dengan HAM (Hak Asasi Manusia)?",
      options: [
        "Hak dasar yang dimiliki setiap manusia sejak lahir",
        "Hak yang diberikan oleh pemerintah",
        "Hak yang hanya untuk orang kaya",
        "Hak yang bisa dihapus kapan saja",
      ],
      answer: 0,
    },
    {
      id: 5,
      question: "Kapan Deklarasi Hak Asasi Manusia PBB disahkan?",
      options: ["1945", "1948", "1950", "1955"],
      answer: 1,
    },
  ],
};

export const subjectMetadata: Record<string, SubjectMetadata> = {
  sains: {
    name: "Sains",
    slug: "sains",
    questions: demoQuestions.sains,
  },
  sejarah: {
    name: "Sejarah",
    slug: "sejarah",
    questions: demoQuestions.sejarah,
  },
  matematika: {
    name: "Matematika",
    slug: "matematika",
    questions: demoQuestions.matematika,
  },
  komputer: {
    name: "Komputer",
    slug: "komputer",
    questions: demoQuestions.komputer,
  },
  hukum: {
    name: "Hukum",
    slug: "hukum",
    questions: demoQuestions.hukum,
  },
};
