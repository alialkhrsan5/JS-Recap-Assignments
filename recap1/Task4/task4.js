let pisteetSyote = prompt("Syötä kurssin pistemäärä (0-100):");
let pisteet = parseFloat(pisteetSyote);
let arvosana = "";

if (!isNaN(pisteet) && pisteet >= 0 && pisteet <= 100) {
    
    if (pisteet <= 39) {
        arvosana = "0";
    } else if (pisteet <= 51) {
        arvosana = "1";
    } else if (pisteet <= 63) {
        arvosana = "2";
    } else if (pisteet <= 75) {
        arvosana = "3";
    } else if (pisteet <= 87) {
        arvosana = "4";
    } else {
        arvosana = "5";
    }

    document.getElementById("vastaus").innerHTML = `
        <p>Pistemääräsi: ${pisteet}</p>
        <p><strong>Arvosana: ${arvosana}</strong></p>
    `;

} else {
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Syötä numero väliltä 0-100.</p>";
}