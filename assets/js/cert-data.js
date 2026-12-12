const CERTIFICATES = [
  {
    id: 1,
    certName: "Artificial Intelligence Technology and Applications",
    img: "Cert/Huawei/Artificial Intelligence Technology and Applications.png",
    issuer: "Huawei ICT Academy",
    date: "Selesai: Maret 2026 · 40 jam",
    skills: ["Python", "Machine Learning", "Deep Learning", "Conda"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><text x="1" y="12" fill="currentColor" font-family="Arial,sans-serif" font-size="9" font-weight="700">Py</text></svg>`
  },
  {
    id: 2,
    certName: "Belajar Dasar Pemrograman Web",
    img: "Cert/Dicoding/Dasar_Pemrograman_Web.png",
    issuer: "Dicoding Indonesia",
    date: "Selesai: Maret 2026 · 41 jam",
    skills: ["HTML", "CSS", "Semantic Markup"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><text x="1" y="11" fill="currentColor" font-family="Arial,sans-serif" font-size="8" font-weight="700">&lt;/&gt;</text></svg>`
  },
  {
    id: 3,
    certName: "Python Essentials 1",
    img: "Cert/Netacad/pythonessentials1.png",
    issuer: "Cisco Networking Academy",
    date: "Selesai: Mei 2026 · 40 jam",
    skills: ["Python", "Programming Fundamentals", "Data Types", "Control Structures"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><text x="1" y="12" fill="currentColor" font-family="Arial,sans-serif" font-size="9" font-weight="700">Py</text></svg>`
  },
  {
    id: 4,
    certName: "Introduction to CyberSecurity",
    img: "Cert/Netacad/cyber.png",
    issuer: "Cisco Networking Academy",
    date: "Selesai: Maret 2026 · 32 jam",
    skills: ["CyberSecurity", "Threats", "Vulnerabilities", "Protection Strategies"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><path d="M8 1 13 3v4c0 3-2 5.5-5 7-3-1.5-5-4-5-7V3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m5.5 7.5 1.6 1.6 3.4-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: 5,
    certName: "Virtual Machine Fundamental",
    img: "Cert/AgunaCourse/virtual-machine-fundamental.png",
    issuer: "Aguna Course",
    date: "Selesai: Mei 2026 · 18 jam",
    skills: ["Virtualization", "Operating Systems", "Networking", "Security Concepts"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><rect x="2" y="2" width="12" height="9" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 14h4M8 11v3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 6,
    certName: "Linux Essentials",
    img: "Cert/Netacad/linuxessentials.png",
    issuer: "Cisco Networking Academy",
    date: "Selesai: Mei 2026 · 45 jam",
    skills: ["Linux", "Operating Systems", "File Management", "Bash Scripting"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m4 6 2 2-2 2m4 0h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: 7,
    certName: "Memulai Pemrograman Dengan C",
    img: "Cert/Dicoding/pemrograman_c.png",
    issuer: "Dicoding",
    date: "Selesai: Mei 2026 · 15 jam",
    skills: ["C"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><text x="3" y="12" fill="currentColor" font-family="Arial,sans-serif" font-size="12" font-weight="700">C</text></svg>`
  },
  {
    id: 8,
    certName: "Belajar Membuat Aplikasi Web dengan React",
    img: "Cert/Dicoding/react.png",
    issuer: "Dicoding",
    date: "Selesai: Juni 2026 · 20 jam",
    skills: ["React JS", "Javascript", "React Component", "Stateful Component"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><text x="1" y="11" fill="currentColor" font-family="Arial,sans-serif" font-size="8" font-weight="700">JS</text></svg>`
  },
  {
    id: 9,
    certName: "Belajar Penerapan Data Science dengan Microsoft Fabric",
    img: "Cert/Dicoding/datascience.png",
    issuer: "Dicoding",
    date: "Selesai: Juni 2026 · 6 jam",
    skills: ["Javascript", "DOM Manipulation", "HTML", "CSS"],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:#000" aria-hidden="true"><text x="1" y="11" fill="currentColor" font-family="Arial,sans-serif" font-size="8" font-weight="700">JS</text></svg>`
  }
];
