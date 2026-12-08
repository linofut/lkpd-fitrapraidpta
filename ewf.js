let saldo = 0;
let totalSetoran = 0;
let totalBunga = 0;
let maxKenaikan = 0;
let bulanMaxKenaikan = 0;

for (let bulan = 1; bulan <= 12; bulan++) {
  let setoran = 50000;

  if (bulan % 2 == 0) {
    setoran = setoran + 10000;
  }
  let bunga = 0;

  if (bulan % 3 == 0) {
    bunga = saldo * 0.02;
    saldo = saldo + bunga;
    totalBunga = totalBunga + bunga;
  }
  saldo = saldo + setoran;
  totalSetoran = totalSetoran + setoran;
  let kenaikan = setoran + bunga;
  if (kenaikan > maxKenaikan) {
    maxKenaikan = kenaikan;
    bulanMaxKenaikan = bulan;
  }

  console.log(
    bulan.toLocaleString() +
      "\t" +
      setoran.toLocaleString() +
      "\t" +
      Math.round(bunga).toLocaleString() +
      "\t" +
      Math.round(saldo).toLocaleString() +
      "\t"
  );
}

console.log("\nTotal Setoran: " + totalSetoran.toLocaleString());
console.log("Total Bunga: " + Math.round(totalBunga).toLocaleString());
console.log(
  "Kenaikan terbesar di bulan ke-" +
    bulanMaxKenaikan +
    " sebesar " +
    maxKenaikan.toLocaleString()
);

let saldoA = saldo;
let bulanTambahan = 0;
let akhir = 2000000;
if (saldoA < akhir) {
  while (saldoA < akhir) {
    saldoA = saldoA + 50000;
    bulanTambahan++;
  }
}
console.log(
  "Butuh " + bulanTambahan + " bulan lagi sampai saldo Rp " + akhir.toLocaleString()
);
console.log("Saldo akhir: " + Math.round(saldoA).toLocaleString());


let saldoB = saldo;
let tarik = 0;

do {
  saldoB = saldoB - 250000;
  tarik++;
} while (saldoB >= 250000);
console.log("Tarik " + tarik + " kali, sisa saldo: " + Math.round(saldoB).toLocaleString());