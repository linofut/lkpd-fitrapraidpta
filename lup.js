// Variabel awal
let saldo = 0;
let totalSetoran = 0;
let totalBunga = 0;
let maxKenaikan = 0;
let bulanMaxKenaikan = 0;

console.log("=== BAGIAN A ===");
console.log("Bulan\tSetoran\tBunga\tSaldo");

// BAGIAN A (For)
for (let bulan = 1; bulan <= 12; bulan++) {
  let setoran = 50000;

  // Jika bulan genap, dapat bonus 10.000
  if (bulan % 2 == 0) {
    setoran = setoran + 10000;
  }

  let bunga = 0;
  saldo = saldo + setoran;
  totalSetoran = totalSetoran + setoran;

  // Jika akhir kuartal (bulan 3, 6, 9, 12), dapat bunga 2%
  if (bulan % 3 == 0) {
    bunga = saldo * 0.02;
    saldo = saldo + bunga;
    totalBunga = totalBunga + bunga;
  }

  // Cari kenaikan terbesar (Setoran + Bunga bulan ini)
  let kenaikan = setoran + bunga;
  if (kenaikan > maxKenaikan) {
    maxKenaikan = kenaikan;
    bulanMaxKenaikan = bulan;
  }

  // Bikin grafik batang sederhana (1 bintang = 50.000)


  console.log(
    bulan +
      "\t" +
      setoran +
      "\t" +
      Math.round(bunga) +
      "\t" +
      Math.round(saldo) +
      "\t" 
  );
}

console.log("\nTotal Setoran: " + totalSetoran);
console.log("Total Bunga: " + Math.round(totalBunga));
console.log(
  "Kenaikan terbesar di bulan ke-" +
    bulanMaxKenaikan +
    " sebesar " +
    maxKenaikan
);

console.log("\n=== BAGIAN B ===");
// BAGIAN B (While)
let saldoB = saldo;
let bulanTambahan = 0;

while (saldoB < 2000000) {
  saldoB = saldoB + 50000;
  bulanTambahan++;
}
console.log(
  "Butuh " + bulanTambahan + " bulan lagi sampai saldo Rp 2.000.000."
);
console.log("Saldo akhir: " + Math.round(saldoB));

console.log("\n=== BAGIAN C ===");
// BAGIAN C (Do-While)
let saldoC = saldo; 
let jumlahTarik = 0;

do {
  saldoC = saldoC - 250000;
  jumlahTarik++;
} while (saldoC >= 250000);

console.log("Rina menarik uang sebanyak " + jumlahTarik + " kali.");
console.log("Sisa saldo akhir: " + Math.round(saldoC));
