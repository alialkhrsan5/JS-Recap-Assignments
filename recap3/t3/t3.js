// Etsitään HTML-sivulta elementti, johon tiedot tulostetaan
const target = document.querySelector('#target');

// 1. Haetaan selaimen nimi ja versio (BOM)
const browserName = navigator.appName;
const browserVersion = navigator.appVersion;

// 2. Haetaan käyttöjärjestelmä (BOM)
const os = navigator.platform;

// 3. Haetaan näytön resoluutio ja vapaa tila (BOM)
const screenW = screen.width;
const screenH = screen.height;
const availW = window.innerWidth;
const availH = window.innerHeight;

// 4. Haetaan ja muotoillaan päivämäärä ja kellonaika suomeksi ohjeen mukaan
const nyt = new Date();
const pvm = nyt.toLocaleDateString('fi-FI', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const aika = nyt.toLocaleTimeString('fi-FI', {
  hour: '2-digit',
  minute: '2-digit',
});

// 5. Tulostetaan kaikki tiedot sivulle <p>-elementteinä
target.innerHTML = `
  <p><strong>Selain:</strong> ${browserName}, ${browserVersion}</p>
  <p><strong>Käyttöjärjestelmä:</strong> ${os}</p>
  <p><strong>Näytön resoluutio:</strong> ${screenW} x ${screenH}</p>
  <p><strong>Selaimen vapaa tila:</strong> ${availW} x ${availH}</p>
  <p><strong>Päivämäärä:</strong> ${pvm}</p>
  <p><strong>Kellonaika:</strong> ${aika}</p>
`;
