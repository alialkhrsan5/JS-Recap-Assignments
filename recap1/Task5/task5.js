let lukuSyote = prompt("Syötä positiivinen kokonaisluku (esim. 5):");
let luku = parseInt(lukuSyote);
let summa = 0;

if (!isNaN(luku) && luku > 0) {
    
    for (let i = 1; i <= luku; i++) {
        summa += i;
    }

    document.getElementById("vastaus").innerHTML = `
        <p>Syötit luvun: ${luku}</p>
        <p><strong>Lukujen summa 1-${luku} on: ${summa}</strong></p>
    `;

} else {
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Varmista, että syötät positiivisen kokonaisluvun.</p>";
}