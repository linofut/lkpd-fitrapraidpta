//function categorizeNumber(input) { /** * TODO: * Lengkapilah fungsi ini agar dapat menghasilkan output berupa kategori bilangan berdasarkan input yang diberikan. * Dengan ketentuan sebagai berikut: * 1. Jika input bukan number, bangkitkan (throw) error. * 2. Jika input adalah bilangan genap, kembalikan dengan nilai "Genap". * 3. Jika input adalah bilangan ganjil, kembalikan dengan nilai "Ganjil". * 4. Jika input adalah bilangan prima, kembalikan dengan nilai "Prima". * 5. Jika input adalah nol, kategorikan kembalikan dengan nilai "Nol". * 6. Jika input negatif, kembalikan dengan nilai "Negatif". */ } // Contoh console.log(categorizeNumber(15)); // Output: "Ganjil" console.log(categorizeNumber(12)); // Output: "Genap" console.log(categorizeNumber(17)); // Output: "Prima" console.log(categorizeNumber(0)); // Output: "Nol" console.log(categorizeNumber(-5)); // Output: "Negatif" try { categorizeNumber('abc'); } catch (error) { console.log(error.message); } // Output: "Input harus berupa bilangan bulat"

function categorizeNumber(input) {
  // 1. Jika input bukan number, bangkitkan (throw) error.
  if (typeof input !== "number") {
    throw new Error("Input harus berupa bilangan bulat");
  }

  // 2. Jika input adalah bilangan genap, kembalikan dengan nilai "Genap".
  if (input % 2 === 0) {
    // [Modifikasi Logika] Pastikan bukan Nol (5) atau Negatif (6) sebelum mengembalikan "Genap"
    if (input === 0) {
      return "Nol"; // (5)
    } else if (input < 0) {
      return "Negatif"; // (6)
    }

    // Khusus untuk angka 2, karena 2 adalah bilangan genap DAN prima (4)
    if (input === 2) {
      return "Prima";
    }

    return "Genap";
  }

  // 3. Jika input adalah bilangan ganjil, kembalikan dengan nilai "Ganjil".
  if (input % 2 !== 0) {
    // [Modifikasi Logika] Pastikan bukan Negatif (6) atau Prima (4) sebelum mengembalikan "Ganjil"
    if (input < 0) {
      return "Negatif"; // (6)
    }

    // Pengecekan Prima (4) untuk bilangan ganjil positif > 1
    if (input > 1) {
      let isPrime = true;
      for (let i = 2; i <= Math.sqrt(input); i++) {
        if (input % i === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) {
        return "Prima"; // (4)
      }
    }

    return "Ganjil";
  }

  // 4. Jika input adalah bilangan prima, kembalikan dengan nilai "Prima".
  // (Sudah ditangani di dalam blok Genap/Ganjil agar tidak terlewat)

  // 5. Jika input adalah nol, kategorikan kembalikan dengan nilai "Nol".
  // (Sudah ditangani di dalam blok Genap agar tidak terlewat)

  // 6. Jika input negatif, kembalikan dengan nilai "Negatif".
  // (Sudah ditangani di dalam blok Genap/Ganjil agar tidak terlewat)
}

// Contoh Pengujian
console.log(categorizeNumber(15)); // Output: "Ganjil"
console.log(categorizeNumber(12)); // Output: "Genap"
console.log(categorizeNumber(17)); // Output: "Prima"
console.log(categorizeNumber(0)); // Output: "Nol"
console.log(categorizeNumber(-5)); // Output: "Negatif"

try {
  categorizeNumber("abc");
} catch (error) {
  console.log(error.message); // Output: "Input harus berupa bilangan bulat"
}
