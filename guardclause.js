function beliGame(umur, punyaAkun, saldo) {
  // Satpam 1: Cek umur
  if (umur < 17) {
    console.log("Umur belum cukup!");
    return; // Langsung stop di sini
  }

  // Satpam 2: Cek akun
  if (!punyaAkun) {
  console.log("Harus bikin akun dulu!");
    return; // Langsung stop di sini
  }

  // Satpam 3: Cek saldo
  if (saldo < 50000) {
    console.log("Saldo tidak cukup!");
    return; // Langsung stop di sini
  }

  // --- JALUR UTAMA ---
  // Kalau lolos dari semua satpam di atas, kode utamanya aman dan lurus di pinggir kiri!
  console.log("Silakan download gamenya!");
}

beliGame(18, "ff", 100000)