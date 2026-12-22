
const ARTICLES = [
  {
    id: 1,
    title: "Review Game Celeste: Sebuah Perjalanan Emosional Melalui Puncak Gunung",
    slug: "celeste-game-review",
    summary: "Tak hanya game yang sulit, namun juga penuh dengan emosi dan cerita yang mendalam.",
    category: "game",
    tags: ["review", "indie-game", "celeste", "game"],
    date: "2026-05-20",
    readTime: "15 min",
    url: "/articles/celeste-game-review/"
  },
  {
    id: 2,
    title: "Absolute Arch Linux Experience: Distro yang tak sesulit itu",
    slug: "absolute-arch-linux-experience",
    summary: "Orang menganggap distro arch linux itu sulit, tapi apa yang sulit? Omong kosong belaka?",
    category: "technology",
    tags: ["review", "linux", "distro", "arch"],
    date: "2026-05-30",
    readTime: "20 min",
    url: "/articles/absolute-arch-linux-experience/"
  },
  {
    id: 3,
    title: "Programming yang sebenarnya: Seperti apa cara pikir Programmer?",
    slug: "programming-yang-sebenarnya",
    summary: "Bagaimana cara seorang programmer yang baik itu berfikir?",
    category: "technology",
    tags: ["review", "linux", "distro", "arch"],
    date: "2026-06-7",
    readTime: "20 min",
    url: "/articles/programming-yang-sebenarnya/"
  },
  {
  id: 4,
    title: "Terminal: Kawan Sejati Programmer",
    slug: "terminal-sang-kawan-programmer",
    summary: "Terminal tidak unggul karena UI yang cantik, tapi unggul karena efisiensinya.",
    category: "technology",
    tags: ["terminal", "shell", "linux", "programming"],
    date: "2026-06-16",
    readTime: "20 min",
    url: "/articles/terminal-sang-kawan-programmer/"
  },
  {
  id: 5,
    title: "Android Studio: Pengalaman Pahit Manisnya Android Developer",
    slug: "android-studio-experience",
    summary: "Bagaimana cara kerja dari Android Studio? Seperti apa rasanya?",
    category: "technology",
    tags: ["android", "developer", "kotlin", "programming"],
    date: "2026-06-30",
    readTime: "15 min",
    url: "/articles/android-studio-experience/"
  },
  {
  id: 6,
    title: "The Bird Song: Menyelami Makna Lagu dan Teori Musik di Baliknya",
    slug: "the-bird-song",
    summary: "Apa yang membuat lagu ini begitu menyentuh hati? Begitu berbeda dengan lagu cinta lainnya?",
    category: "music",
    tags: ["music", "song", "theory", "love"],
    date: "2026-07-11",
    readTime: "15 min",
    url: "/articles/the-bird-song/"
  },
  {
  id: 7,
    title: "Arch User Repository: Pengalaman ekosistem AUR di Arch Linux",
    slug: "arch-user-repository",
    summary: "Pengalaman menggunakan AUR, cara kerja dibaliknya dan membuat package sendiri sebagai pengguna Arch Linux",
    category: "technology",
    tags: ["linux", "arch", "aur", "package", "repository", "yay"],
    date: "2026-07-18",
    readTime: "25 min",
    url: "/articles/arch-user-repository/"
  },
  {
  id: 8,
    title: "KDE Plasma: Desktop Environment paling user friendly untuk Linux",
    slug: "kde-plasma-experience",
    summary: "Pengalaman menggunakan KDE Plasma, Kelebihan dan Kekurangannya dibahas di sini!",
    category: "technology",
    tags: ["linux", "arch", "environment", "package", "desktop environment", "KDE Plasma"],
    date: "2026-07-26",
    readTime: "10 min",
    url: "/articles/kde-plasma-experience/"
  },
  {
  id: 9,
    title: "Root: Mode paling berbahaya di Linux",
    slug: "mode-root-linux",
    summary: "Penjelasan lengkap tentang mode root di Linux, kegunaannya sampai bahayanya jika tidak berhati-hati.",
    category: "technology",
    tags: ["linux", "root", "sudo"],
    date: "2026-08-01",
    readTime: "10 min",
    url: "/articles/mode-root-linux/"
  },
  {
  id: 10,
    title: "Git: Sang pengontrol versi terbaik andalan programmer",
    slug: "git-sang-pengontrol",
    summary: "Apa itu Git? seberapa penting ia bagi developer? kita bahas lengkap di artikel ini.",
    category: "technology",
    tags: ["linux", "git", "version control", "programming"],
    date: "2026-08-08",
    readTime: "25 min",
    url: "/articles/git-sang-pengontrol/"
  },
  {
  id: 11,
    title: "Linux: Sistem Operasi yang bukan sistem operasi",
    slug: "linux-adalah-kernel",
    summary: "Apa itu Linux? seberapa penting ia bagi pengguna? Apakah ia bisa disebut sebagai sistem operasi?",
    category: "technology",
    tags: ["linux", "operating system", "kernel"],
    date: "2026-08-15",
    readTime: "20 min",
    url: "/articles/linux-adalah-kernel/"
  },
  {
  id: 12,
    title: "FreeBSD: Nenek moyang dari MacOS",
    slug: "freebsd-sang-nenek-moyang-macos",
    summary: "Apa itu FreeBSD? seberapa penting ia bagi masa depan Apple? kita bahas lengkap di artikel ini.",
    category: "technology",
    tags: ["freebsd", "operating system", "apple"],
    date: "2026-08-15",
    readTime: "20 min",
    url: "/articles/freebsd-sang-nenek-moyang-macos/"
  },
  {
  id: 13,
    title: "Bash: Mencoba scripting terminal dengan Bash",
    slug: "bash-scripting",
    summary: "Apa itu Bash? Bagaimana ia menjadi andalan developer dalam pekerjaan yang diulang-ulang?",
    category: "technology",
    tags: ["bash", "terminal", "shell"],
    date: "2026-08-15",
    readTime: "20 min",
    url: "/articles/bash-scripting/"
  },
  {
  id: 14,
    title: "Winget: Mencoba ekosistem package manager di Windows",
    slug: "winget-package-manager",
    summary: "Apa itu Winget? Bagaimana cara mengirim package ke Winget? kita bahas lengkap di artikel ini.",
    category: "technology",
    tags: ["winget", "windows", "package manager"],
    date: "2026-08-15",
    readTime: "20 min",
    url: "/articles/winget-package-manager/"
  },
  {
  id: 15,
    title: "Pull Request: memahami ekosistem open source di github",
    slug: "memahami-pull-request",
    summary: "Apa itu Pull Request? Mengapa penting bagi software open source? kita bahas lengkap di artikel ini.",
    category: "technology",
    tags: ["pull request", "github", "open source"],
    date: "2026-09-16",
    readTime: "10 min",
    url: "/articles/memahami-pull-request/"
  },
  {
  id: 16,
    title: "Debugging: kemampuan memahami masalah dengan logika",
    slug: "debugging-dalam-programming",
    summary: "Apa itu Debugging? Mengapa sangat sulit untuk developer pemula? kita bahas di artikel ini.",
    category: "technology",
    tags: ["debugging", "coding", "problem solving"],
    date: "2026-10-18",
    readTime: "10 min",
    url: "/articles/debugging-dalam-programming/"
  },
  {
  id: 17,
    title: "Code Reading: kemampuan memahami kode hanya dengan melihat kode",
    slug: "skill-code-reading",
    summary: "Apa itu Code Reading? Mengapa sangat penting bagi developer? kita bahas di artikel ini.",
    category: "technology",
    tags: ["code reading", "coding", "problem solving"],
    date: "2026-10-24",
    readTime: "10 min",
    url: "/articles/skill-code-reading/"
  },
  {
  id: 18,
    title: "Visual Studio Code: Text Editor open source buatan Microsoft",
    slug: "visual-studio-code",
    summary: "Apa itu Visual Studio Code? Mengapa sangat sering dipakai oleh developer? kita bahas di artikel ini.",
    category: "technology",
    tags: ["vscode", "text editor", "coding"],
    date: "2026-10-30",
    readTime: "20 min",
    url: "/articles/visual-studio-code/"
  },
  {
  id: 19,
    title: "Clean Code: membuat kode standar tanpa kerumitan",
    slug: "clean-code-dalam-programming",
    summary: "Apa itu Clean Code? Bagaimana cara melakukannya? kita bahas di artikel ini.",
    category: "technology",
    tags: ["clean code", "programming", "coding"],
    date: "2026-11-06",
    readTime: "15 min",
    url: "/articles/clean-code-dalam-programming/"
  },
  {
  id: 20,
    title: "PATH: memahami environment variable di setiap sistem operasi",
    slug: "path-environment-variable",
    summary: "Apa itu PATH? Apakah setiap sistem operasi berbeda? kita bahas di artikel ini.",
    category: "technology",
    tags: ["PATH", "env", "os"],
    date: "2026-11-10",
    readTime: "6 min",
    url: "/articles/path-environment-variable/"
  },
  {
  id: 21,
    title: "Javascript: Bahasa pemrograman dengan ekosistem terluas",
    slug: "bahasa-pemrograman-javascript",
    summary: "Apa itu Javascript? Kenapa memiliki ekosistem yang luas? kita bahas di artikel ini.",
    category: "technology",
    tags: ["javascript", "programming", "web development"],
    date: "2026-11-15",
    readTime: "8 min",
    url: "/articles/bahasa-pemrograman-javascript/"
  },
  {
  id: 22,
    title: "The Winner Takes It All: Musik yang bukan untuk seorang pemenang",
    slug: "the-winner-takes-it-all",
    summary: "Apa itu The Winner Takes It All? Mengapa lagu ini begitu terkenal? kita bahas di artikel ini.",
    category: "music",
    tags: ["the winner takes it all", "musik", "abba"],
    date: "2026-11-20",
    readTime: "4 min",
    url: "/articles/the-winner-takes-it-all/"
  },
  {
  id: 23,
    title: "MVC: 3 komponen arsitektur yang paling matang",
    slug: "model-view-controller",
    summary: "Apa itu MVC? Bagaimana cara implementasinya? kita bahas di artikel ini.",
    category: "technology",
    tags: ["mvc", "coding", "arsitektur"],
    date: "2026-11-27",
    readTime: "3 min",
    url: "/articles/model-view-controller/"
  },
  {
  id: 24,
    title: "Lisensi Open Source: Aturan resmi dari OSI",
    slug: "lisensi-open-source",
    summary: "Apa itu Lisensi? Kenapa sangat penting dalam ekosistem Open Source? kita bahas di artikel ini.",
    category: "technology",
    tags: ["OSI", "open source", "lisensi"],
    date: "2026-11-28",
    readTime: "5 min",
    url: "/articles/lisensi-open-source/"
  },
  {
  id: 25,
    title: "HTML: Sang fondasi website",
    slug: "html-sang-fondasi-website",
    summary: "Apa itu HTML? Bagaimana cara menggunakannya? kita bahas di artikel ini.",
    category: "technology",
    tags: ["html", "web development", "fondasi"],
    date: "2026-12-06",
    readTime: "5 min",
    url: "/articles/html-sang-fondasi-website/"
  },
  {
  id: 26,
    title: "OmniBox: Fitur paling efisien dari sebuah browser",
    slug: "omnibox-pada-browser",
    summary: "Apa itu OmniBox? Bagaimana cara menggunakannya? kita bahas di artikel ini.",
    category: "technology",
    tags: ["omnibox", "browser", "fitur"],
    date: "2026-12-09",
    readTime: "4 min",
    url: "/articles/omnibox-pada-browser/"
  },
  {
  id: 27,
    title: "CSS: Seni mendesain website",
    slug: "css-sebagai-seni",
    summary: "Apa itu CSS? Bagaimana cara menggunakannya? kita bahas di artikel ini.",
    category: "technology",
    tags: ["css", "web development", "desain"],
    date: "2026-12-09",
    readTime: "6 min",
    url: "/articles/css-sebagai-seni/"
  },
  {
  id: 28,
    title: "Touch Typing: Belajar mengetik tanpa melihat keyboard",
    slug: "belajar-touch-typing",
    summary: "Apa itu Touch Typing? Bagaimana cara melakukannya secara efisien? kita bahas di artikel ini.",
    category: "technology",
    tags: ["touch typing", "productivity", "skills"],
    date: "2026-12-09",
    readTime: "5 min",
    url: "/articles/belajar-touch-typing/"
  },
  {
  id: 29,
    title: "SEO: Berusaha diketahui oleh mesin pencari",
    slug: "search-engine-optimization",
    summary: "Apa itu SEO? Bagaimana cara menggunakannya? kita bahas di artikel ini.",
    category: "technology",
    tags: ["seo", "search engine", "optimization"],
    date: "2026-12-10",
    readTime: "5 min",
    url: "/articles/search-engine-optimization/"
  },
  {
  id: 30,
    title: "Cara mengatasi bootloader GRUB hilang setelah update windows",
    slug: "bootloader-hilang-setelah-update-windows",
    summary: "Mengatasi permasalahan bootloader GRUB hilang setelah update windows",
    category: "technology",
    tags: ["bootloader", "grub", "windows"],
    date: "2026-12-19",
    readTime: "45 min",
    url: "/articles/bootloader-hilang-setelah-update-windows/"
  },
  {
    id: 31,
      title: "Mengatasi permission denied pada linux",
      slug: "mengatasi-error-permission-denied",
      summary: "Cara mengatasi permasalahan permission denied pada linux",
      category: "technology",
      tags: ["permission", "linux", "error"],
      date: "2026-12-20",
      readTime: "23 min",
      url: "/articles/mengatasi-error-permission-denied/"
  },
  {
    id: 32,
      title: "Lebih baik menggunakan controller atau keyboard untuk game platforming?",
      slug: "controller-dan-keyboard-game-platforming",
      summary: "Manakah yang lebih baik diantara controller dan keyboard untuk bermain game platforming? Kita bahas di artikel ini.",
      category: "game",
      tags: ["celeste", "platforming", "controller"],
      date: "2026-12-21",
      readTime: "5 min",
      url: "/articles/controller-dan-keyboard-game-platforming/"
  },
  {
    id: 33,
      title: "Google Search Console: Alat gratis untuk mengoptimalkan website",
      slug: "google-search-console",
      summary: "Google Search Console adalah alat gratis yang membantu Anda mengoptimalkan website Anda agar lebih baik dalam pencarian. Bagaimana cara menggunakannya? kita bahas di artikel ini.",
      category: "technology",
      tags: ["google", "search console", "seo"],
      date: "2026-12-22",
      readTime: "5 min",
      url: "/articles/google-search-console/"
  }
];

const CATEGORIES = [
  { value: "all", label: "semua kategori" },
  { value: "technology", label: "technology" },
  { value: "game", label: "game" },
  { value: "music", label: "music" },
  { value: "art", label: "art" }
];
