async function deleteUser(id) {
  try {
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;

    const response = await fetch(url, {
      method: 'DELETE',
    });

    // Повертаємо весь об'єкт відповіді, щоб тест міг перевірити response.status
    return response;

  } catch (error) {
    console.error('Помилка при видаленні:', error);
  }
}

console.log(deleteUser(1));

module.exports = deleteUser;