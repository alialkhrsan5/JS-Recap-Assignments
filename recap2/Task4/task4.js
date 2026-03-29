// Luodaan funktio nimeltä sortArray
function sortArray(numbers) {
    // Luodaan uusi kopio taulukosta ja järjestetään se
    let sorted = [...numbers].sort(function(a, b) {
        return a - b;
    });
    
    // Palautetaan järjestetty taulukko
    return sorted;
}

// Määritetään jokin valmis taulukko numeroita
let alkuperainenTaulukko = [15, 3, 8, 1, 9, 22];

// Tulostetaan alkuperäinen taulukko konsoliin
console.log("Original array:", alkuperainenTaulukko);

// Kutsutaan funktiota ja tulostetaan sen palauttama uusi taulukko konsoliin
console.log("Sorted array:", sortArray(alkuperainenTaulukko));