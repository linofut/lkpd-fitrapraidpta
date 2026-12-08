function hitungnilai(nilai) {
  if (nilai >= 75 && nilai <= 100) {
    console.log("lulus");
  } else {
    console.log("ga");
  }
}

function peminjamanlaptop(anggotalab, meminjamlaptoplain) {
  if (anggotalab && !meminjamlaptoplain) {
    console.log("boleh pinjam");
  } else {
    console.log("gaboleh pinjam");
  }
}
// guard clause
function cekgangen(nomor) {
  if (nomor <= 1 || nomor >= 30) {
    console.log("tidak valid");
    return;
  }
  if (nomor % 2 == 0) {
    console.log("genap");
  } else {
    console.log("ganjil");
  }
}

function cekgangenB(nomor) {
if (nomor >= 1 && nomor <= 30) {
  if (nomor % 2 == 0) {
    console.log("genap");
  } else {
    console.log("ganjil");
  }
} else {
  console.log("1 - 30");
}
}

hitungnilai(75);
peminjamanlaptop(1, 0);
cekgangen(12);
cekgangenB(23)


nomor = 20;
hasil = (nomor < 1 || nomor > 30) ? "Nomor komputer tidak valid" : (nomor % 2 == 0) ? "Nomor Genap" : "Nomor Ganjil";
console.log(hasil)

function cek3(){
  if (nomor > 1 && nomor < 30) {
  if (nomor % 3 == 0) {
    console.log("genap");
  } else {
    console.log("ganjil");
  }
} else {
  console.log("1 - 30");
}
}
