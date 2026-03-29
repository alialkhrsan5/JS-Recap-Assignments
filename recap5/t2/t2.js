async function createUser() {
  const newUser = { name: 'Matti', job: 'Koodari' };
  const response = await fetch('https://reqres.in/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1'
    },
    body: JSON.stringify(newUser)
  });
  const data = await response.json();
  console.log('Tehtävä 2 - Luotu:', data);
}
createUser();
