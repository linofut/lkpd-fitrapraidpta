// 1. Panggil modul 'readline' bawaan Node.js
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

// 2. Buka jalur komunikasi ke terminal
const rl = readline.createInterface({ input, output });

// Fungsi utama
function cekPromo(statusMember, totalPembelian) {
  if (statusMember === "Y" || totalPembelian >= 200000) {
    return "Pelanggan mendapatkan promo";
  } else {
    return "Pelanggan tidak mendapatkan promo";
  }
}

// 3. Buat fungsi async untuk menjalankan proses tanya jawab
async function mulaiProgram() {
  let inputMember;

  // Looping akan terus jalan selama input salah
  while (true) {
    // 'await' berfungsi menahan program sampai lo selesai ngetik dan pencet Enter
    inputMember = await rl.question("Apakah kamu member? (Ketik Y / N): ");
    inputMember = inputMember.toUpperCase(); // Ubah ke huruf besar

    if (inputMember === "Y" || inputMember === "N") {
      break; // Keluar dari loop kalau benar
    } else {
      console.log("-> Input salah! Tolong hanya masukkan Y atau N.\n");
    }
  }

  // 4. Kalau loop berhenti, jalankan perhitungan promo
  let totalBeli = 150000; // Contoh total pembelian
  let hasil = cekPromo(inputMember, totalBeli);

  console.log("\n--- HASIL ---");
  console.log(hasil);

  // Tutup jalur komunikasi agar program bisa selesai / berhenti
  rl.close();
}

// Jalankan programnya
mulaiProgram();
