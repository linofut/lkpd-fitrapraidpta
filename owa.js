function tentukanGrade(nilaiPABP, nilaiMatematika, nilaiDPK) {
  let rataRata = (nilaiPABP + nilaiMatematika + nilaiDPK) / 3;

  if (rataRata >= 80 && rataRata <= 100) {
    grade = "A";
  } else if (rataRata >= 75 && rataRata < 80) {
    grade = "B";
  } else if (rataRata >= 65 && rataRata < 75) {
    grade = "C";
  } else if (rataRata >= 45 && rataRata < 65) {
    grade = "D";
  } else if (rataRata >= 0 && rataRata < 45) {
    grade = "E";
  } else {
    grade = "K";
  }

  return `Nilai Rata-rata: ${rataRata.toFixed(2)}\nGrade: ${grade}`;
}

function buatKodePegawai(golongan, tanggal, bulan, tahun, nomorUrut) {
let namaBulan
        let bulanAngka = parseInt(bulan);

switch (bulanAngka) {
    case 1: namaBulan = "JANUARI"; break;
    case 2: namaBulan = "FEBRUARI"; break;
    case 3: namaBulan = "MARET"; break;
    case 4: namaBulan = "APRIL"; break;
    case 5: namaBulan = "MEI"; break;
    case 6: namaBulan = "JUNI"; break;
    case 7: namaBulan = "JULI"; break;
    case 8: namaBulan = "AGUSTUS"; break;
    case 9: namaBulan = "SEPTEMBER"; break;
    case 10: namaBulan = "OKTOBER"; break;
    case 11: namaBulan = "NOVEMBER"; break;
    case 12: namaBulan = "DESEMBER"; break;
    default: namaBulan = "BULAN TIDAK VALID";
}


  let strTanggal = String(tanggal).padStart(2, "0");
  let strNomorUrut = String(nomorUrut).padStart(2, "0");

  let kodePegawai = `${golongan}${strTanggal}${namaBulan}${tahun}${strNomorUrut}`;

  return `Kode Pegawai: ${kodePegawai}`;
}

function tambahSatuDetik(jam, menit, detik) {
  detik += 1;

  if (detik >= 60) {
    detik = 0;
    menit += 1;
  }

  if (menit >= 60) {
    menit = 0;
    jam += 1;
  }

  if (jam >= 24) {
    jam = 0;
  }

  let formatJam = String(jam).padStart(2, "0");
  let formatMenit = String(menit).padStart(2, "0");
  let formatDetik = String(detik).padStart(2, "0");

  return `${formatJam}:${formatMenit}:${formatDetik}`;
}

let pabp = Number(prompt("SOAL 1\nMasukkan nilai PABP:"));
let matematika = Number(prompt("SOAL 1\nMasukkan nilai Matematika:"));
let dpk = Number(prompt("SOAL 1\nMasukkan nilai DPK:"));
alert("=== HASIL SOAL 1 ===\n\n" + tentukanGrade(pabp, matematika, dpk));











let gol = prompt("SOAL 2\nMasukkan Golongan (1-4):");
let tgl = prompt("SOAL 2\nMasukkan Tanggal Lahir (1-31):");
let bln = prompt("SOAL 2\nMasukkan Bulan Lahir (1-12):");
let thn = prompt("SOAL 2\nMasukkan Tahun Lahir (Contoh: 1978):");
let urut = prompt("SOAL 2\nMasukkan Nomor Urut:");
alert("=== HASIL SOAL 2 ===\n\n" + buatKodePegawai(gol, tgl, bln, thn, urut));





let jam = Number(prompt("SOAL 3\nMasukkan Jam (0-23):"));
let menit = Number(prompt("SOAL 3\nMasukkan Menit (0-59):"));
let detik = Number(prompt("SOAL 3\nMasukkan Detik (0-59):"));
alert(
  "=== HASIL SOAL 3 ===\n\nWaktu Awal: " +
    String(jam).padStart(2, "0") +
    ":" +
    String(menit).padStart(2, "0") +
    ":" +
    String(detik).padStart(2, "0") +
    "\nSetelah ditambah 1 detik: " +
    tambahSatuDetik(jam, menit, detik)
);
