// "Ваш код повинен зробити PATCH-запит до вказаного URL, де {userId} – це ID існуючого користувача."
// "Для оновлення користувача передайте в запит нові дані, наприклад, нове ім’я."
// "Поверніть відповідь від сервера з оновленими даними користувача."

// "https://jsonplaceholder.typicode.com/users - адреса куди робити запит"

async function updateUser(id, updatedData) {
  try {
    
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;

    const response = await fetch(url, {
      method: 'PATCH', 
      body: JSON.stringify(updatedData), 
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
    });

    
    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Помилка:', error);
  }
}

console.log(updateUser(1, { name: 'New Name' }));

module.exports = updateUser;