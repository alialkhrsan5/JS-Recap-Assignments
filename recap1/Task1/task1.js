// 1. Kysytään käyttäjältä lämpötila prompt-ikkunalla
let celsiusSyote = prompt("Anna lämpötila Celsius-asteina:");

// 2. Muutetaan käyttäjän syöttämä teksti numeroksi (desimaaliluvuksi)
let celsius = parseFloat(celsiusSyote);

// 3. Varmistetaan, että käyttäjä oikeasti syötti numeron
if (!isNaN(celsius)) {
    
    // Lasketaan Fahrenheit ohjeen kaavalla
    let fahrenheit = (celsius * 9/5) + 32;
    
    // Lasketaan Kelvin (Celsius + 273.15)
    let kelvin = celsius + 273.15;

    // 4. Rakennetaan teksti, joka halutaan näyttää sivulla. 
    let tulostettavaTeksti = `
        <p>${celsius} °C on:</p>
        <ul>
            <li>${fahrenheit.toFixed(2)} °F</li>
            <li>${kelvin.toFixed(2)} K</li>
        </ul>
    `;

    // 5. Etsitään HTML-sivulta elementti, jonka id on "vastaus" ja lisätään teksti sinne
    document.getElementById("vastaus").innerHTML = tulostettavaTeksti;

} else {
    // Jos käyttäjä syötti jotain muuta kuin numeron, näytetään virheilmoitus
    document.getElementById("vastaus").innerHTML = "<p>Virhe! Syötä pelkkä numero.</p>";
}