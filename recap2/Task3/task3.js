let numbers = [];
let syote = "";

// 1. Kysytään numeroita, kunnes syöte on "done"
while (syote !== "done") {
    syote = prompt("Enter a number (or 'done' to finish):");
    
    // Varmistetaan, ettei lisätä "done"-sanaa tai tyhjiä peruutuksia taulukkoon
    if (syote !== "done" && syote !== null) {
        let luku = parseFloat(syote);
        if (!isNaN(luku)) {
            numbers.push(luku);
        }
    }
}

let evenNumbers = [];

// 2. Käydään taulukko läpi for...of -silmukalla
for (let num of numbers) {
    // 3. Tarkistetaan onko parillinen
    if (num % 2 === 0) {
        evenNumbers.push(num);
    }
}

// 4. Määritetään tulostettava teksti sen perusteella, löytyikö parillisia
let tulosTeksti = "Even Numbers: ";
if (evenNumbers.length > 0) {
    tulosTeksti += evenNumbers.join(", ");
} else {
    tulosTeksti += "None";
}

// 5. Tulostetaan HTML-dokumenttiin
document.getElementById("vastaus").innerHTML = `
    <p>${tulosTeksti}</p>
    <p><em>Program finished.</em></p>
`;