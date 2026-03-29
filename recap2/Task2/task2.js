let numbers = [];

for (let i = 0; i < 5; i++) {
    let syote = prompt(`Anna numero ${i + 1} / 5:`);
    numbers.push(parseFloat(syote));
}

let htmlTuloste = `<p>Numerot: [${numbers.join(', ')}]</p>`;

let etsittava = parseFloat(prompt("Anna etsittävä numero:"));

if (numbers.includes(etsittava)) {
    htmlTuloste += `<p>Numero ${etsittava} löytyy taulukosta.</p>`;
} else {
    htmlTuloste += `<p>Numeroa ${etsittava} ei löydy taulukosta.</p>`;
}

numbers.pop();
htmlTuloste += `<br><p>Päivitetyt numerot (viimeinen poistettu): [${numbers.join(', ')}]</p>`;

numbers.sort(function(a, b) {
    return a - b;
});
htmlTuloste += `<br><p>Järjestetyt numerot: [${numbers.join(', ')}]</p>`;

document.getElementById("vastaus").innerHTML = htmlTuloste;