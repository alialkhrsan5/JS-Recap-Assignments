let maaraSyote = prompt("Kuinka monta elokuvaa haluat arvostella?");
let maara = parseInt(maaraSyote);
let movies = [];

if (!isNaN(maara) && maara > 0) {
    
    // Kysytään elokuvien tiedot
    for (let i = 0; i < maara; i++) {
        let leffanNimi = prompt(`Anna ${i + 1}. elokuvan nimi:`);
        let arvosanaSyote = prompt(`Anna arvosana elokuvalle "${leffanNimi}" (1-5):`);
        let leffanArvosana = parseFloat(arvosanaSyote);

        // Lisätään objekti taulukkoon
        movies.push({
            title: leffanNimi,
            rating: leffanArvosana
        });
    }

    // Järjestetään elokuvat arvosanan perusteella laskevasti (korkein ensin)
    movies.sort(function(a, b) {
        return b.rating - a.rating;
    });

    // Korkeimmin arvosteltu on nyt listan ensimmäisenä (indeksi 0)
    let highestRated = movies[0];

    // Rakennetaan tulostettava HTML
    let htmlTuloste = `<h2>Korkeimmin arvosteltu elokuva:</h2>`;
    htmlTuloste += `<p><strong>${highestRated.title}</strong> - Arvosana: ${highestRated.rating}</p>`;
    
    htmlTuloste += `<h3>Kaikki arvostellut elokuvat:</h3><ul>`;
    for (let movie of movies) {
        htmlTuloste += `<li>${movie.title} - Arvosana: ${movie.rating}</li>`;
    }
    htmlTuloste += `</ul>`;

    document.getElementById("vastaus").innerHTML = htmlTuloste;

} else {
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Syötä nollaa suurempi kokonaisluku.</p>";
}