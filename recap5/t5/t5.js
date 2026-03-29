const target = document.querySelector('#target');
const modal = document.querySelector('#modal');
const info = document.querySelector('#info');
const closeBtn = document.querySelector('#close-modal');

async function getRestaurants() {
  try {
    // 1. Haetaan kaikki ravintolat (AJAX call 1)
    const response = await fetch('https://media2.edu.metropolia.fi/restaurant/api/v1/restaurants');
    if (!response.ok) throw new Error('Ravintoloiden haku epäonnistui');

    const restaurants = await response.json();

    // Järjestetään aakkosjärjestykseen nimen mukaan
    restaurants.sort((a, b) => a.name.localeCompare(b.name));

    // 2. Luodaan rivit taulukkoon
    restaurants.forEach((rest) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${rest.name}</td><td>${rest.address}</td>`;

      tr.addEventListener('click', async () => {
        // Lisätään korostus (highlight)
        document.querySelectorAll('tr').forEach(r => r.classList.remove('highlight'));
        tr.classList.add('highlight');

        // 3. Haetaan valitun ravintolan päivän menu (AJAX call 2)
        try {
          const menuRes = await fetch(`https://media2.edu.metropolia.fi/restaurant/api/v1/restaurants/daily/${rest._id}/fi`);
          const menuData = await menuRes.json();

          let menuHtml = '<ul>';
          if (menuData.courses && menuData.courses.length > 0) {
            menuData.courses.forEach(course => {
              menuHtml += `<li><strong>${course.name}</strong> - ${course.price || 'Hinta ei tiedossa'}</li>`;
            });
          } else {
            menuHtml += '<li>Päivän menua ei löytynyt.</li>';
          }
          menuHtml += '</ul>';

          // 4. Täytetään modaali tiedoilla
          info.innerHTML = `
            <h2>${rest.name}</h2>
            <p>${rest.address}, ${rest.city}</p>
            <p><em>${rest.company}</em></p>
            <hr>
            <h3>Tämän päivän menu:</h3>
            ${menuHtml}
          `;
          modal.showModal();
        } catch (err) {
          info.innerHTML = '<h3>Virhe</h3><p>Menun haku epäonnistui. Tarkista verkkoyhteys.</p>';
          modal.showModal();
        }
      });
      target.appendChild(tr);
    });
  } catch (error) {
    console.error('Virhe:', error.message);
    alert('Ravintoloiden haku epäonnistui. Muista VPN-yhteys!');
  }
}

closeBtn.addEventListener('click', () => modal.close());

// Käynnistetään haku
getRestaurants();
