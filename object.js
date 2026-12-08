const user = {};
const products = { name: "Sepatu", price: 230000 };

function dot(){
// penggunaan dot
const user = {
  name: 'Dicoding',
  'last name': 'Indonesia',
  age: 9,
};

console.log(user.name); // Output: Dicoding
}

function squarebracket() {
  const user = {
    name: "Dicoding",
    "last name": "Indonesia",
    age: 9
  };

  console.log(user["last name"]); // Output: Indonesia
}

function objectdestructuring () {
  const user = {
    name: "Dicoding",
    lastName: "Indonesia",
    age: 9
  };

  const { name, lastName, age } = user;
  console.log(name, lastName, age); // Output: false
}

function changeval(){
  const account = {
    balance: 1000,
    debt: 10
  };

  account.balance = 2000;
  console.log(account.balance); // Output: 2000
}

function hapus() {
    const user = {
  'name': 'Dicoding',
  'last name': 'Indonesia',
  age: 9,
};

delete user.age;
console.log(user); // Output: { name: 'Dicoding', 'last name': 'Indonesia' }
}

