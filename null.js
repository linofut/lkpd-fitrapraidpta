const name1 = { first: "Dicoding", last: null };
const name2 = { first: "Dicoding", last: undefined };

console.log(JSON.stringify(name1)); // output: {"first":"Dicoding","last":null}
console.log(JSON.stringify(name2)); // output: {"first":"Dicoding"}

//perbedaan null dan undefined
// null adalah sebuah nilai yang sengaja diberikan untuk menunjukkan bahwa variabel tersebut tidak memiliki nilai. 
// Sedangkan undefined adalah nilai default yang diberikan oleh JavaScript ketika variabel belum diinisialisasi atau belum memiliki nilai.