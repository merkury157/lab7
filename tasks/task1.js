async function fetchUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }

    const users = await response.json();
    
    return users.map(user => ({ id: user.id, name: user.name }));

  } catch (error) {
    console.error('Error:', error);
    return [];
  }
}

console.log(fetchUsers());

module.exports = fetchUsers;