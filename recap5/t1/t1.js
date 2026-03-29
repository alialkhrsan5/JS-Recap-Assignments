async function getOneUser() {
  try {
    const response = await fetch('https://reqres.in/api/users/1', {
      headers: { 'x-api-key': 'reqres-free-v1' }
    });
    const data = await response.json();
    console.log('Tehtävä 1 - Käyttäjä 1:', data);
  } catch (error) {
    console.error('Virhe:', error);
  }
}
getOneUser();
