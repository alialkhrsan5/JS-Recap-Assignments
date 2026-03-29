// 1. Kysytään käyttäjältä kolmen sivun pituudet
let sivu1Syote = prompt("Anna kolmion 1. sivun pituus:");
let sivu2Syote = prompt("Anna kolmion 2. sivun pituus:");
let sivu3Syote = prompt("Anna kolmion 3. sivun pituus:");

// 2. Muutetaan syötteet numeroiksi
let sivu1 = parseFloat(sivu1Syote);
let sivu2 = parseFloat(sivu2Syote);
let sivu3 = parseFloat(sivu3Syote);

// 3. Tarkistetaan, että kaikki annetut arvot ovat oikeita numeroita ja suurempia kuin nolla
if (!isNaN(sivu1) && !isNaN(sivu2) && !isNaN(sivu3) && sivu1 > 0 && sivu2 > 0 && sivu3 > 0) {
    
    let kolmionTyyppi = "";

    // 4. Määritetään kolmion tyyppi ehtolauseilla (if-else)
    if (sivu1 === sivu2 && sivu2 === sivu3) {
        kolmionTyyppi = "Tasasivuinen (Equilateral) - Kaikki sivut ovat yhtä pitkiä.";
    } 
    else if (sivu1 === sivu2 || sivu1 === sivu3 || sivu2 === sivu3) {
        kolmionTyyppi = "Tasakylkinen (Isosceles) - Kaksi sivua on yhtä pitkiä.";
    } 
    else {
        kolmionTyyppi = "Erisivuinen (Scalene) - Kaikki sivut ovat eri pituisia.";
    }

    // 5. Tulostetaan tulos HTML-dokumenttiin
    document.getElementById("vastaus").innerHTML = `
        <p>Antamasi sivut: ${sivu1}, ${sivu2}, ${sivu3}</p>
        <p><strong>Tulos: ${kolmionTyyppi}</strong></p>
    `;

} else {
    // Jos syötteet eivät olleet numeroita tai ne olivat negatiivisia/nolla
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Syötä vain positiivisia numeroita.</p>";
}