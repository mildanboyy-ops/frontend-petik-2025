/* 
    1. Array
    2. Membuat Array bisa dengan:
    - []
    - Array()
*/

const fruits = [ "apel", "Anggur", "Jeruk" ];
const animals = Array( "Kucing", "Singa", "Elang");

// fruits.push( "Mangga" ); // Menambah Dari Belakang.
// fruits.unshift( "Kambing" ); // Menambah Dari Depan.

// fruits.shift() // Menghapus Dari Depan
// animals.pop() // Menghapus Dari Belakang

// fruits.forEach((fruit) => console.log(fruit));
// console.log(`\n`);
// animals.forEach((animal) => console.log(animal));

const fruitsUpper = fruits.map((fruit) => fruit.toUpperCase());
console.log(fruitsUpper);

const longNameFruits = fruits.filter((fruit) => fruit.length > 5);
console.log(longNameFruits);

const combine = [...fruits, ...animals];

const foundItems = combine.find((item) => item == "apel". toLowerCase());
console.log(foundItems);

// includes : adalah untuk pencarian data yang di include
console.log(combine.includes("Singa"));

//



