import HeroImage from "/assets/pp.png";

const Image = {
  HeroImage,
};

export default Image;



import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/laravel.png";
import Tools10 from "/assets/tools/php.png";
import Tools11 from "/assets/tools/figma.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Laravel",
    ket: "Framework",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "PHP",
    ket: "Language",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
];

import Proyek2 from "/assets/proyek/proyek2.png";
import Proyek1 from "/assets/proyek/proyek1.png";
import Proyek3 from "/assets/proyek/proyek3.png";
import Proyek4 from "/assets/proyek/proyek4.png";
import Proyek5 from "/assets/proyek/proyek5.png";
import Proyek6 from "/assets/proyek/proyek6.png";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website CRUD",
    desk: "Sebuah website yang menerapkan create,read,update dan delete data",
    tools: ["Next.js", "Tailwind"],
    link: "https://github.com/Iqbaaalsy/CRUD-w-Next-React",
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Website Penjualan Makanan",
    desk: "Sebuah website berupa tampilan menu makanan yang dapat dipesan oleh user dan dapat dikelola pesanannya oleh admin",
    tools: ["PHP", "MySql", "Javascript", "AOS"],
    link: "https://github.com/Iqbaaalsy/Palembang-Food-Store",
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Website CRUD Image",
    desk: "Sebuah website yang dapat menerapkan sistem CRUD berupa teks dan gambar",
    tools: ["React.js", "Node.js"],
    link: "https://github.com/Iqbaaalsy/CRUD-Image",
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Website Penjualan 2.0",
    desk: "Sebuah website penjualan yang mana ada beberapa tampilan stok barang,keranjang dan pesanan ",
    tools: ["PHP", "MySql"],
    link: "https://github.com/Iqbaaalsy/Alfa-Shop",
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Website Akupuntur",
    desk: "Sebuah website informasi tentang akupuntur dan dapat melakukan booking waktu",
    tools: ["PHP", "MySql", "Bootstrap"],
    link: "https://github.com/Iqbaaalsy/CRKlinik-Akupuntur",
    dad: "600",
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Website Buta Warna",
    desk: "Website yang berisi informasi mengenai kelainan mata buta warna lalu terdapat test buta warna dengan metode ishihara",
    tools: ["PHP", "MySql", "Bootstrap","Javascript"],
    link: "https://github.com/Iqbaaalsy/Test-Buta-Warna",
    dad: "700",
  },
];
