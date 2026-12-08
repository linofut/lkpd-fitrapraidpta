
function askText(label, fallback) {
  const v = prompt(label, fallback);
  if (v === null || v.trim() === "") return fallback;
  return v.trim();
}

function askNumber(label, fallback) {
  const v = prompt(label, String(fallback));
  if (v === null || v.trim() === "" || isNaN(Number(v))) return fallback;
  return Number(v);
}

function show(title, data) {
  const text = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  alert(title + "\n\n" + text);
  console.log(title, data);
}

function lkpd1() {
  // No. 1 - Tukar isi gelas
  const gelas1Awal = askText("LKPD 1 No.1 - Gelas 1:", "Hijau");
  const gelas2Awal = askText("LKPD 1 No.1 - Gelas 2:", "Merah");

  let gelas1 = gelas1Awal;
  let gelas2 = gelas2Awal;
  const temp = gelas1;
  gelas1 = gelas2;
  gelas2 = temp;

  show("LKPD 1 No.1 - Tukar Isi Gelas", {
    sebelum: { gelas1: gelas1Awal, gelas2: gelas2Awal },
    sesudah: { gelas1, gelas2 }
  });

  const a = askNumber("LKPD 1 No.2/3 - Bilangan 1:", 10);
  const b = askNumber("LKPD 1 No.2/3 - Bilangan 2:", 25);
  const c = askNumber("LKPD 1 No.2/3 - Bilangan 3:", 17);

  let terbesar = a;
  if (b > terbesar) terbesar = b;
  if (c > terbesar) terbesar = c;

  show("LKPD 1 No.2/3 - Bilangan Terbesar", {
    bilangan: { a, b, c },
    terbesar
  });
}

function lkpd2() {
  const nama = askText("LKPD 2 No.1 - Nama karyawan:", "Budi");
  const gajiPokok = askNumber("LKPD 2 No.1 - Gaji pokok:", 5000000);

  const tunjangan = 0.2 * gajiPokok;
  const pajak = 0.15 * (gajiPokok + tunjangan);
  const gajiBersih = gajiPokok + tunjangan - pajak;

  show("LKPD 2 No.1 - Gaji Karyawan", {
    nama,
    gajiPokok,
    tunjangan,
    pajak,
    gajiBersih
  });

  const jam = askNumber("LKPD 2 No.2 - Jam:", 1);
  const menit = askNumber("LKPD 2 No.2 - Menit:", 30);
  const detik = askNumber("LKPD 2 No.2 - Detik:", 40);

  const totalDetik = jam * 3600 + menit * 60 + detik;

  show("LKPD 2 No.2 - Konversi ke Total Detik", {
    jam,
    menit,
    detik,
    totalDetik
  });

  const total = askNumber("LKPD 2 No.3 - Total detik:", 5440);

  const j = Math.floor(total / 3600);
  const sisa = total % 3600;
  const m = Math.floor(sisa / 60);
  const d = sisa % 60;

  show("LKPD 2 No.3 - Konversi Total Detik", {
    totalDetik: total,
    hasil: `${j} jam ${m} menit ${d} detik`
  });
}

function lkpd3() {
  const beratGram = askNumber("LKPD 3 No.1 - Berat jeruk (gram):", 250);

  const hargaPer100Gram = 500;
  const totalSebelumDiskon = (beratGram / 100) * hargaPer100Gram;
  const diskon = 0.05 * totalSebelumDiskon;
  const totalSetelahDiskon = totalSebelumDiskon - diskon;

  show("LKPD 3 No.1 - Pembayaran Jeruk", {
    beratGram,
    totalSebelumDiskon,
    diskon,
    totalSetelahDiskon
  });

  const bilangan = askNumber("LKPD 3 No.2 - Bilangan bulat:", 1234567);

  const bilAbs = Math.abs(Math.trunc(bilangan));
  const satuan = bilAbs % 10;
  const puluhan = Math.floor(bilAbs / 10) % 10;
  const ratusan = Math.floor(bilAbs / 100) % 10;

  show("LKPD 3 No.2 - Satuan/Puluhan/Ratusan", {
    bilangan,
    satuan,
    puluhan,
    ratusan
  });

  // No. 3 - Cuaca Fahrenheit
  const fahrenheit = askNumber("LKPD 3 No.3 - Suhu Fahrenheit:", 95);

  const celsius = ((fahrenheit - 32) * 5) / 9;
  let status;
  if (celsius > 30) status = "Panas";
  else if (celsius < 25) status = "Dingin";
  else status = "Normal";

  show("LKPD 3 No.3 - Cek Cuaca", {
    fahrenheit,
    celsius,
    status
  });
}

function lkpd4() {
  const pabp = askNumber("LKPD 4 No.1 - Nilai PABP:", 70);
  const mtk = askNumber("LKPD 4 No.1 - Nilai Matematika:", 82);
  const dpk = askNumber("LKPD 4 No.1 - Nilai DPK:", 77);

  const rataRata = (pabp + mtk + dpk) / 3;

  let grade;
  if (rataRata >= 80 && rataRata <= 100) grade = "A";
  else if (rataRata >= 75 && rataRata < 80) grade = "B";
  else if (rataRata >= 65 && rataRata < 75) grade = "C";
  else if (rataRata >= 45 && rataRata < 65) grade = "D";
  else if (rataRata >= 0 && rataRata < 45) grade = "E";
  else grade = "K";

  show("LKPD 4 No.1 - Grade Rata-rata", {
    nilai: { PABP: pabp, Matematika: mtk, DPK: dpk },
    rataRata,
    grade
  });

  const kode = askText("LKPD 4 No.2 - Kode pegawai 11 digit:", "22505197803");

  const namaBulan = [
    "JANUARI",
    "FEBRUARI",
    "MARET",
    "APRIL",
    "MEI",
    "JUNI",
    "JULI",
    "AGUSTUS",
    "SEPTEMBER",
    "OKTOBER",
    "NOVEMBER",
    "DESEMBER"
  ];

  if (!/^\d{11}$/.test(kode)) {
    show(
      "LKPD 4 No.2 - Kode Pegawai",
      "Kode tidak valid: harus 11 digit angka"
    );
  } else {
    const g = kode[0];
    const dd = kode.substring(1, 3);
    const mm = parseInt(kode.substring(3, 5), 10);
    const yyyy = kode.substring(5, 9);
    const nn = parseInt(kode.substring(9, 11), 10);

    let golongan;
    switch (g) {
      case "1":
        golongan = 1;
        break;
      case "2":
        golongan = 2;
        break;
      case "3":
        golongan = 3;
        break;
      case "4":
        golongan = 4;
        break;
      default:
        golongan = "Tidak valid";
    }

    if (mm < 1 || mm > 12) {
      show("LKPD 4 No.2 - Kode Pegawai", "Bulan tidak valid");
    } else {
      show("LKPD 4 No.2 - Kode Pegawai", {
        kode,
        nomorGolongan: golongan,
        tanggalLahir: `${dd} ${namaBulan[mm - 1]} ${yyyy}`,
        nomorUrut: nn
      });
    }
  }

  const waktu = askText("LKPD 4 No.3 - Waktu hh:mm:ss:", "02:13:23");

  const [hh, mm2, ss] = waktu.split(":").map(Number);
  let totalDetikWaktu = hh * 3600 + mm2 * 60 + ss + 1;
  totalDetikWaktu = ((totalDetikWaktu % 86400) + 86400) % 86400;

  const hasilJam = String(Math.floor(totalDetikWaktu / 3600)).padStart(2, "0");
  const hasilMenit = String(Math.floor((totalDetikWaktu % 3600) / 60)).padStart(
    2,
    "0"
  );
  const hasilDetik = String(totalDetikWaktu % 60).padStart(2, "0");

  show("LKPD 4 No.3 - Tambah 1 Detik", {
    waktuAwal: waktu,
    waktuSetelah: `${hasilJam}:${hasilMenit}:${hasilDetik}`
  });
}

function lkpd5() {
  const batas = askNumber("LKPD 5 No.1 - Batas akhir (default 50):", 50);
  const hasil1 = [];
  for (let i = 1; i <= batas; i++) hasil1.push(i);
  show("LKPD 5 No.1 - Bilangan 1 s.d. Batas", hasil1.join(", "));

  const hasil2 = [];
  for (let i = 1; i <= batas; i++) {
    if (i % 2 === 1) hasil2.push(i);
  }
  show("LKPD 5 No.2 - Bilangan Ganjil", hasil2.join(", "));

  const hasil3 = [];
  for (let i = 1; i <= batas; i++) {
    if (i % 2 === 0) hasil3.push(i);
  }
  show("LKPD 5 No.3 - Bilangan Genap", hasil3.join(", "));

  const hasil4 = [];
  for (let i = 1; i <= batas; i++) {
    const jenis = i % 2 === 1 ? "ganjil" : "genap";
    hasil4.push(`${i} bilangan ${jenis}`);
  }
  show("LKPD 5 No.4 - Ganjil/Genap", hasil4.join("\n"));

  const data = [];
  for (let i = 1; i <= 20; i++) {
    data.push(askNumber(`LKPD 5 No.5 - Bilangan ke-${i}:`, i));
  }

  let terbesar = data[0];
  let terkecil = data[0];
  let total = 0;

  for (let i = 0; i < data.length; i++) {
    if (data[i] > terbesar) terbesar = data[i];
    if (data[i] < terkecil) terkecil = data[i];
    total += data[i];
  }

  show("LKPD 5 No.5 - Analisis 20 Bilangan", {
    data,
    terbesar,
    terkecil,
    rataRata: total / data.length
  });
}

function lkpd6() {
  // No. 1 - Juara kelas
  const jumlahSiswa = askNumber("LKPD 6 No.1 - Jumlah siswa:", 15);
  const mapel = ["MTK", "INDO", "INGG", "DPK", "Agama"];
  const siswaArray = [];

  for (let i = 1; i <= jumlahSiswa; i++) {
    const nama = askText(`LKPD 6 No.1 - Nama siswa ke-${i}:`, `Siswa ${i}`);
    const nilai = {};

    for (const m of mapel) {
      nilai[m] = askNumber(`LKPD 6 No.1 - Nilai ${m} ${nama}:`, 95);
    }

    const kehadiran = askNumber(`LKPD 6 No.1 - Kehadiran ${nama} (%):`, 100);

    siswaArray.push({ nama, nilai, kehadiran });
  }

  const juara = [];

  for (const siswa of siswaArray) {
    const totalNilai = mapel.reduce(
      (total, m) => total + (siswa.nilai[m] || 0),
      0
    );

    if (totalNilai >= 475 && siswa.kehadiran === 100) {
      juara.push({
        nama: siswa.nama,
        totalNilai
      });
    }
  }

  show("LKPD 6 No.1 - Juara Kelas", {
    jumlahSiswa,
    juara
  });

  const vip = askNumber("LKPD 6 No.2 - Tiket VIP terjual:", 35);
  const eksekutif = askNumber("LKPD 6 No.2 - Tiket Eksekutif terjual:", 20);
  const ekonomi = askNumber("LKPD 6 No.2 - Tiket Ekonomi terjual:", 30);

  const hargaVIP = askNumber("LKPD 6 No.2 - Harga tiket VIP:", 100000);
  const hargaEksekutif = askNumber(
    "LKPD 6 No.2 - Harga tiket Eksekutif:",
    75000
  );
  const hargaEkonomi = askNumber("LKPD 6 No.2 - Harga tiket Ekonomi:", 50000);

  function persenVIP(jumlah) {
    if (jumlah >= 35) return 0.25;
    if (jumlah >= 20) return 0.15;
    return 0.05;
  }

  function persenEksekutif(jumlah) {
    if (jumlah >= 40) return 0.2;
    if (jumlah >= 20) return 0.1;
    return 0.02;
  }

  const persenEkonomi = 0.07;

  const pendapatanVIP = vip * hargaVIP;
  const pendapatanEksekutif = eksekutif * hargaEksekutif;
  const pendapatanEkonomi = ekonomi * hargaEkonomi;

  const keuntunganVIP = pendapatanVIP * persenVIP(vip);
  const keuntunganEksekutif = pendapatanEksekutif * persenEksekutif(eksekutif);
  const keuntunganEkonomi = pendapatanEkonomi * persenEkonomi;

  const totalKeuntungan =
    keuntunganVIP + keuntunganEksekutif + keuntunganEkonomi;

  const totalTiket = vip + eksekutif + ekonomi;

  show("LKPD 6 No.2 - Bioskop", {
    perKelas: {
      VIP: { terjual: vip, keuntungan: keuntunganVIP },
      Eksekutif: { terjual: eksekutif, keuntungan: keuntunganEksekutif },
      Ekonomi: { terjual: ekonomi, keuntungan: keuntunganEkonomi }
    },
    totalKeuntungan,
    totalTiket
  });
}
lkpd1();
lkpd2();
lkpd3();
lkpd4();
lkpd5();
lkpd6();
