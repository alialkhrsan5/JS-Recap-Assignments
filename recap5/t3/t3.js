async function testError() {
  try {
    const response = await fetch('https://reqres.in/api/unknown/23');
    if (!response.ok) {
      throw new Error('Sivua ei löytynyt (404)');
    }
  } catch (error) {
    console.error('Tehtävä 3 - Virhe saatu kiinni:', error.message);
  }
}
testError();
