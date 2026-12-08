/* BAGIAN D — Case Operator 1 */
// D.1 —
function cekDiskon(totalBelanja) {
  if (totalBelanja >= 100000) {
    return "Pelanggan mendapatkan diskon";
  } else {
    return "Pelanggan tidak mendapatkan diskon";
  }
}

// D.2
function cekAksesUsia(umur) {
  if (umur >= 17) {
    return "Akses diizinkan";
  } else {
    return "Akses ditolak";
  }
}

// D.3
function cekHargaMurah(hargaProduk) {
  if (hargaProduk < 50000) {
    return "Harga tergolong murah";
  } else {
    return "Harga tidak di bawah Rp50.000";
  }
}

// D.4
function cekBeasiswa(nilaiRataRata, kehadiran) {
  if (nilaiRataRata >= 85 && kehadiran >= 90) {
    return "Murid menerima beasiswa";
  } else {
    return "Murid tidak menerima beasiswa";
  }
}

// D.5
function cekPromo(statusMember, totalPembelian) {
  if (statusMember === "Ya" || statusMember === "Y" || totalPembelian >= 200000) {
    return "Pelanggan mendapatkan promo";
  } else {
    return "Pelanggan tidak mendapatkan promo";
  }
}

/* BAGIAN E — Case Operator 2 */

// E.1
function hitungTotalHarga(hargaBarang, jumlahBarang) {
  const totalHarga = hargaBarang * jumlahBarang;
  return totalHarga;
}

// E.2
function cekKelulusan(nilai) {
  if (nilai >= 75) {
    return "Lulus";
  } else {
    return "Tidak Lulus";
  }
}

// E.3
function cekLogin(usernameValid, passwordValid) {
  username = "andi";
  password = '1234';
  if (username === usernameValid && password === passwordValid) {
    return "Login berhasil";
  } else {
    return "Login gagal";
  }
}

// E.4
const cekDiskonE4 = cekDiskon;

// E.5
const cekAksesUsiaE5 = cekAksesUsia;

// E.6
function hitungSisaPembagian(jumlahBarang, jumlahOrang) {
  const sisa = jumlahBarang % jumlahOrang;
  return sisa;
}

// E.7
const cekPromoE7 = cekPromo;

// E.8
function kurangiStok(stok, terjual) {
  stok -= terjual;
  return stok;
}

// E.9
function cekBonusGame(skor, level) {
  if (skor > 1000 && level >= 10) {
    return "Pemain mendapatkan bonus";
  } else {
    return "Pemain tidak mendapatkan bonus";
  }
}

/*  CONTOH PEMANGGILAN (TEST)  */

console.log("BAGIAN D");
console.log("D.1:", cekDiskon(150000)); 
console.log("D.2:", cekAksesUsia(20));
console.log("D.3:", cekHargaMurah(35000));
console.log("D.4:", cekBeasiswa(88, 92));
console.log("D.5:", cekPromo("Tidak", 250000));

console.log("\nBAGIAN E");
console.log("E.1:", hitungTotalHarga(15000, 3));
console.log("E.2:", cekKelulusan(80));
console.log("E.3:", cekLogin("andi", "1234")); 
console.log("E.4:", cekDiskonE4(150000));
console.log("E.5:", cekAksesUsiaE5(20));
console.log("E.6:", hitungSisaPembagian(25, 4)); 
console.log("E.7:", cekPromoE7("Tidak", 250000));
console.log("E.8:", kurangiStok(20, 5));
console.log("E.9:", cekBonusGame(1200, 12));