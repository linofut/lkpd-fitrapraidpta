function array(teks) {
  const foo = Array.from(teks);
  console.log(foo); // Output: ['f', 'o', 'o']
}

array("epep");

function fruit(){
  const fruits = ["apple", "banana", "cherry", "", "grape"];
  console.log(fruits); // Output: ['apple', 'banana', 'cherry', '', 'grape']
}

function zero() {
  const myArray = [42, 55, 30];
  console.log(myArray[1]); // Output: 55
}

function change() {
  let myArray = [1, 2, 3, 4, 5];
  myArray[1] = 10;
  console.log(myArray); // Output: [1, 10, 3, 4, 5]
}

function add()  {
  let myArray = [1, 2, 3, 4, 5];
  myArray.push(6);
  console.log(myArray); // Output: [1, 2, 3, 4, 5, 6]
//kalo di hapus ganti jadi delete dan balik kata nya jadi delete.myArray
}