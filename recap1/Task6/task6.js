let lukuSyote = prompt("Syötä positiivinen kokonaisluku kertotaulua varten:");
let luku = parseInt(lukuSyote);

if (!isNaN(luku) && luku > 0) {
    
    let tauluHTML = "<table>";

    for (let i = 1; i <= luku; i++) {
        tauluHTML += "<tr>"; 
        
        for (let j = 1; j <= luku; j++) {
            tauluHTML += `<td>${i * j}</td>`; 
        }
        
        tauluHTML += "</tr>"; 
    }

    tauluHTML += "</table>";

    document.getElementById("vastaus").innerHTML = `
        <p>Kertotaulu lukuun ${luku} asti:</p>
        ${tauluHTML}
    `;

} else {
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Syötä positiivinen kokonaisluku.</p>";
}