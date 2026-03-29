async function fetchData(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Haku epäonnistui statuskoodilla: ${response.status}`);
  }
  return await response.json();
}

// Testaus (kopioitu tehtävänannosta)
(async () => {
  try {
    const url = 'https://reqres.in/api/users';
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'John Doe', job: 'Developer' })
    };
    const userData = await fetchData(url, options);
    console.log('Tehtävä 4 - Onnistui:', userData);
  } catch (error) {
    console.error('Tehtävä 4 - Virhe:', error);
  }
})();
