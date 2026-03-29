// 1. Kysytään ensimmäisen pisteen koordinaatit
let piste1 = prompt("Anna 1. pisteen koordinaatit muodossa x,y (esim. 2,5):");

// 2. Kysytään toisen pisteen koordinaatit
let piste2 = prompt("Anna 2. pisteen koordinaatit muodossa x,y (esim. 6,8):");

// 3. Pilkotaan syötteet pilkun kohdalta taulukoiksi (array).
// Esim. "2,5" muuttuu taulukoksi ["2", "5"]
let p1Osat = piste1.split(',');
let p2Osat = piste2.split(',');

// 4. Otetaan taulukoista arvot ulos ja muutetaan ne numeroiksi
let x1 = parseFloat(p1Osat[0]); // Taulukon ensimmäinen alkio on indeksissä 0
let y1 = parseFloat(p1Osat[1]); // Toinen alkio on indeksissä 1

let x2 = parseFloat(p2Osat[0]);
let y2 = parseFloat(p2Osat[1]);

// 5. Tarkistetaan, että kaikki arvot ovat oikeita numeroita
if (!isNaN(x1) && !isNaN(y1) && !isNaN(x2) && !isNaN(y2)) {
    
    // 6. Lasketaan etäisyys annetulla kaavalla
    // Math.pow(luku, 2) korottaa luvun toiseen potenssiin
    // Math.sqrt() ottaa neliöjuuren koko sulkujen sisällöstä
    let xErotusPotenssiin = Math.pow((x2 - x1), 2);
    let yErotusPotenssiin = Math.pow((y2 - y1), 2);
    
    let etaisyys = Math.sqrt(xErotusPotenssiin + yErotusPotenssiin);

    // 7. Tulostetaan tulos HTML-sivulle
    document.getElementById("vastaus").innerHTML = `
        <p>Pisteen 1 koordinaatit: (${x1}, ${y1})</p>
        <p>Pisteen 2 koordinaatit: (${x2}, ${y2})</p>
        <p><strong>Pisteiden välinen etäisyys on: ${etaisyys.toFixed(2)}</strong></p>
    `;

} else {
    // Jos syötteissä oli jotain muuta kuin numeroita ja pilkku
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Varmista, että annoit koordinaatit muodossa x,y.</p>";
}