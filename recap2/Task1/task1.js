// 1. Luodaan hedelmätaulukko
let fruits = ["apple", "banana", "orange", "grape", "kiwi"];

// 2. Tulostetaan taulukon sisältö konsoliin
console.log("Fruits:", fruits);

// 3. Tulostetaan taulukon pituus (kuinka monta alkiota)
console.log("Length of Fruits:", fruits.length);

// 4. Tulostetaan alkio indeksistä 2
console.log("Element at Index 2:", fruits[2]);

// 5. Tulostetaan viimeinen alkio käyttämällä length-ominaisuutta
console.log("Last Element of Fruits:", fruits[fruits.length - 1]);

// 6. Luodaan tyhjä taulukko vihanneksille
let vegetables = [];

// 7. Kysytään käyttäjältä kolme vihannesta ja lisätään ne taulukkoon push()-metodilla
let veg1 = prompt("Anna 1. vihannes:");
vegetables.push(veg1);

let veg2 = prompt("Anna 2. vihannes:");
vegetables.push(veg2);

let veg3 = prompt("Anna 3. vihannes:");
vegetables.push(veg3);

// 8. Tulostetaan vihannestaulukon sisältö konsoliin
console.log("Vegetables:", vegetables);

// 9. Tulostetaan vihannestaulukon pituus
console.log("Length of Vegetables:", vegetables.length);