let apa = document.getElementById("ahli");
let seting = document.getElementById("stg");
let s = document.getElementById("s");
let darmode = document.getElementById("darkcss");
darmode.href = "light.css";
let gmbr = document.createElement("img");
gmbr.src = "img/hitam.svg";
seting.appendChild(gmbr);

// settings
seting.addEventListener("click", function () {
  let iss = s.classList.contains("s");
  let set = document.createElement("div");
  set.className = "set";
  let dobel = document.createElement("div");
  dobel.className = "uhuk";
  let md = document.createElement("div");
  md.className = "wadahmode";
  let bhs = document.createElement("div");
  bhs.className = "wadahmode";
  let ket = document.createElement("p");
  ket.textContent = "Mode Gelap:";
  let btn = document.createElement("button");
  btn.className = "btn";
  let gsr = document.createElement("div");
  gsr.className = "yggeser";
  let arti = document.createElement("p");
  arti.textContent = "Bahasa:";
  let plh = document.createElement("select");
  let ind = document.createElement("option");
  ind.value = "ind";
  ind.textContent = "Indonesia";
  // let en = document.createElement("option");
  // en.value ="en";
  // en.textContent = "Inggris";
  plh.appendChild(ind);
  // plh.appendChild(en);
  bhs.appendChild(arti);
  bhs.appendChild(plh);
  // bhs.appendChild(plh);
  btn.appendChild(gsr);
  md.appendChild(ket);
  md.appendChild(btn);
  set.appendChild(md);
  set.appendChild(bhs);
  s.appendChild(dobel);
  s.appendChild(set);
  btn.addEventListener("click", function () {
    // let css = document.getElementById("css");
    let pencetan = btn.classList.contains("btn");
    if (darmode) {
      darmode.href = "dark.css";
      gmbr.src = "img/putih.svg";
    }
    if (pencetan) {
      // gmbr.src = "putih.svg";
      gsr.classList.remove("yggeser");
      gsr.classList.add("yg");
      btn.classList.remove("btn");
      btn.classList.add("onclck");
      // css.herf = "dark.css";
    } else {
      gmbr.src = "img/hitam.svg";
      darmode.href = "light.css";
      // css.herf = "style.css";
      btn.classList.remove("onclck");
      btn.classList.add("btn");
      gsr.classList.remove("yg");
      gsr.classList.add("yggeser");
    }
  });
  if (iss) {
    s.classList.remove("s");
    set.remove();
    dobel.remove();
    md.remove();
    ket.remove();
    btn.remove();
    gsr.remove();
  } else {
    s.classList.add("s");
  }
});

// skill
let skil = [
  {
    img: "img/html.svg",
    p: "HTML Secara sederhana, HTML digunakan untuk mengatur struktur yang ditampilkan di browser internet.",
  },
  {
    img: "img/css.svg",
    p: "CSS adalah bahasa yang digunakan untuk menentukan tampilan dan format elemen-elemen pada halaman web.",
  },
  {
    img: "img/js.svg",
    p: "JavaScrip adalah bahasa pemrograman yang digunakan untuk membuat halaman web menjadi interaktif dan dinamis ",
  },
];
let h = document.createElement("h2");
h.textContent = "Keahlian Saya";
let bungkus = document.createElement("div");
bungkus.className = "keahlian";
apa.appendChild(h);
apa.appendChild(bungkus);
for (i = 0; i < skil.length; i++) {
  let myskil = skil[i];

  let div = document.createElement("div");
  div.className = "card";

  let img = document.createElement("img");
  img.src = myskil.img;
  img.className = "dijs";

  let p = document.createElement("p");
  p.textContent = myskil.p;
  p.className = "pc";

  div.appendChild(img);
  div.appendChild(p);
  bungkus.appendChild(div);
}

// project1
let prjk = [
  {
    title: "Simulasi Lampu Lalu Lintas ",
    description:
      "Simulasi lampu lalulintas adalah sebuah karya cipta yang mensimulasiakn cara kerja lampu lalu litas yang bisa manual dan otmatis.",
    image: "img/trafic.gif",
    tags: ["html", "css", "javaScript"],
    link: "https://github.com/syi-ahmad/TrafficLights.git",
    coba: "lampu/index.html",
  },
  {
    title: "Kalkulator Zakat Emas",
    description:
      "Kalkulator zakat emas adalah kalkulator yang mengitung zakat emas dan mendeteksi apakah sudah mencapai nishob atau belum. ",
    image: "img/zakat.gif",
    tags: ["html", "css", "javaScript", "local storage"],
    link: "https://github.com/syi-ahmad/zakatEmas.git",
    coba: "zakat/index.html",
  },
  {
    title: "Kalkulator JavaScript",
    description:
      "Kalkulator javaScript adalah salah satu cotoh sederhana bagaimana cara pengaplikasian javaScrip dalam kehidupan sehari hari.",
    image: "img/calculator.gif",
    tags: ["html", "css", "javaScript"],
    link: "https://github.com/syi-ahmad/Calculator.git",
    coba: "calculator/index.html",
  },
];
let proyek = document.getElementById("proyek");
let judul = document.createElement("h2");
judul.textContent = "Peroyek Saya";
let container = document.createElement("div");
container.className = "cards";
proyek.appendChild(judul);
for (let i = 0; i < prjk.length; i++) {
  let project = prjk[i];

  let card = document.createElement("div");
  card.className = "kartu";

  let teks = document.createElement("div");
  teks.className = "wadah";

  let title = document.createElement("h3");
  title.className = "hpry";
  title.textContent = project.title;

  let image = document.createElement("img");
  image.className = "img-p";
  image.src = project.image;

  let description = document.createElement("p");
  description.className = "p-py";
  description.textContent = project.description;

  let bksdiv = document.createElement("div");
  bksdiv.className = "bungkusdiv";

  let buatA = document.createElement("div");
  buatA.className = "buata";
  bksdiv.appendChild(buatA);

  let more = document.createElement("a");
  more.className = "sia";
  more.href = project.link;
  more.textContent = "Lihat Detail";
  buatA.appendChild(more);

  let cba = document.createElement("div");
  cba.className = "buata";
  bksdiv.appendChild(cba);

  let coba = document.createElement("a");
  coba.className = "sia";
  coba.href = project.coba;
  coba.textContent = "Gunakan";
  cba.appendChild(coba);

  card.appendChild(image);
  card.appendChild(teks);
  teks.appendChild(title);
  teks.appendChild(description);

  let wadahTag = document.createElement("div");
  wadahTag.className = "wadahtag";
  for (let j = 0; j < prjk[i].tags.length; j++) {
    let sumberMasalah = prjk[i].tags[j];
    let tag = document.createElement("h6");
    tag.className = "tag";
    tag.textContent = sumberMasalah;

    wadahTag.appendChild(tag);
    teks.appendChild(wadahTag);
    teks.appendChild(bksdiv);
    container.appendChild(card);
    proyek.appendChild(container);
  }
}

// skill2
let prjkdua = [
  {
    title: "Short Movie",
    description:
      "Short Movie berbahasa Inggris adalah salah satu contoh projek bahasa Inggris yang bertujuan melatih bahasa Inggris.",
    image: "img/movie.gif",
    link: "https://youtu.be/7URk-_WlCyA",
  },
  {
    title: "Portfolio Canva",
    description:
      "Portfolio Canva adalah portfolio pertama yang saya buat, dibuat menggunkan Canva dan dipublish menggunakan domain dari Canva.",
    image: "img/prtflo.gif",
    link: "https://ubaidillah08.my.canva.site/portfolio",
  },
];
let containerdua = document.createElement("div");
containerdua.className = "ctn";
for (i = 0; i < prjkdua.length; i++) {
  let py = prjkdua[i];

  let card = document.createElement("div");
  card.className = "kartu";

  let teks = document.createElement("div");
  teks.className = "wadah";

  let title = document.createElement("h3");
  title.className = "hpry";
  title.textContent = py.title;

  let image = document.createElement("img");
  image.className = "img-p";
  image.src = py.image;

  let description = document.createElement("p");
  description.className = "p-py";
  description.textContent = py.description;

  let buatA = document.createElement("div");
  buatA.className = "buata";

  let more = document.createElement("a");
  more.className = "sia";
  more.href = py.link;
  more.textContent = "Lihat Detail";
  buatA.appendChild(more);

  card.appendChild(image);
  card.appendChild(teks);
  teks.appendChild(title);
  teks.appendChild(description);
  teks.appendChild(buatA);
  containerdua.appendChild(card);
  proyek.appendChild(containerdua);
}

// kontak
let kontak = [
  {
    h: "Hubungi Saya",
    hk: "Mari Terhubung",
    p: "Saya terbuka untuk menerima diskusi, saran dan keritik jadi jika anda ada masukan maka Jangan ragu untuk menghubungi saya.",
    lh: "lokasi",
    limg: "img/map.svg",
    lp: "Purwokero, Indonesia",
    eh: "Email",
    eimg: "img/amplop.svg",
    ep: "@ubedammad.gmail.com",
    sh: "Sosmed",
    sp: "+62 896 4998 2681",
    simg: "img/hp.svg",
  },
];
let ftr = document.getElementById("kontak");
for (k = 0; k < kontak.length; k++) {
  let kntk = kontak[k];

  let hj = document.createElement("h2");
  hj.className = "hj";
  hj.textContent = kntk.h;
  ftr.appendChild(hj);

  let bunksbio = document.createElement("div");
  bunksbio.className = "bio";

  let sj = document.createElement("h3");
  sj.className = "subjudul";
  sj.textContent = kntk.hk;
  bunksbio.appendChild(sj);

  let pargraf = document.createElement("p");
  pargraf.className = "ktkp";
  pargraf.textContent = kntk.p;
  bunksbio.appendChild(pargraf);

  // 1
  let data = document.createElement("div");
  data.className = "bksmp";
  let bks = document.createElement("div");
  let map = document.createElement("h4");
  map.className = "subjudul";
  map.textContent = kntk.lh;
  let parmap = document.createElement("p");
  parmap.className = "p-me";
  parmap.textContent = kntk.lp;
  bunksbio.appendChild(parmap);
  bks.appendChild(map);
  bks.appendChild(parmap);
  let gmbrmp = document.createElement("img");
  gmbrmp.className = "gmbrmp";
  gmbrmp.src = kntk.limg;
  bunksbio.appendChild(data);
  data.appendChild(gmbrmp);
  data.appendChild(bks);

  // 2
  let bksimgm = document.createElement("div");
  bksimgm.className = "bksmp";
  let bksem = document.createElement("div");
  let email = document.createElement("h4");
  email.className = "subjudul";
  email.textContent = kntk.eh;
  let epar = document.createElement("p");
  epar.className = "p-me";
  epar.textContent = kntk.ep;
  bunksbio.appendChild(epar);
  bksem.appendChild(email);
  bksem.appendChild(epar);
  let gambre = document.createElement("img");
  gambre.className = "gmbrmp";
  gambre.src = kntk.eimg;
  bunksbio.appendChild(bksimgm);
  bksimgm.appendChild(gambre);
  bksimgm.appendChild(bksem);

  // 3
  let bkshp = document.createElement("div");
  bkshp.className = "bksmp";
  let bksctk = document.createElement("div");
  let hp = document.createElement("h4");
  hp.className = "subjudul";
  hp.textContent = kntk.sh;
  let x = document.createElement("p");
  x.className = "p-me";
  x.textContent = kntk.sp;
  bksctk.appendChild(hp);
  bksctk.appendChild(x);
  let ghp = document.createElement("img");
  ghp.className = "gmbrmp";
  ghp.src = kntk.simg;
  bunksbio.appendChild(bkshp);
  bkshp.appendChild(ghp);
  bkshp.appendChild(bksctk);

  // ==============

  let bksi = document.createElement("div");
  bksi.className = "bksi";

  let form = document.createElement("form");
  form.action = "https://formspree.io/f/mvgjznle";
  form.method = "POST";
  form.className = "bksi";

  let iptn = document.createElement("label");
  let iptnama = document.createElement("input");
  iptnama.type = "text";
  iptnama.name = "name";
  iptnama.placeholder = "Nama Anda";
  iptnama.className = "iptn";
  iptn.appendChild(iptnama);
  form.appendChild(iptn);

  let ipte = document.createElement("label");
  let iptema = document.createElement("input");
  iptema.type = "email";
  iptema.name = "email";
  iptema.placeholder = "Email Anda";
  iptema.className = "ipte";
  ipte.appendChild(iptema);
  form.appendChild(ipte);

  let btp = document.createElement("label");
  let buatpar = document.createElement("textarea");
  buatpar.name = "message";
  buatpar.placeholder = "Tulis pesan";
  buatpar.className = "iptp";
  btp.appendChild(buatpar);
  form.appendChild(btp);

  let submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "submit";
  submit.textContent = "Kirim";
  form.appendChild(submit);

  let isikaki = document.createElement("div");
  isikaki.className = "isikaki";
  isikaki.appendChild(bunksbio);
  isikaki.appendChild(form);

  ftr.appendChild(isikaki);
}
