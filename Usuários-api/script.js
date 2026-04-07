async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error("Erro na API");
        }

        const users = await response.json();
        displayUsers(users);

    } catch (error) {
        console.error("Erro:", error);
    }
}

function displayUsers(users) {
    const userList = document.getElementById('user-list');
    userList.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user.name;

        li.onclick = () => showUserDetails(user);

        userList.appendChild(li);
    });
}

function showUserDetails(user) {
    const details = document.getElementById('user-details');

    details.innerHTML = `
        <h2>${user.name}</h2>
        <p>Email: ${user.email}</p>
        <p>Telefone: ${user.phone}</p>
        <p>Site: ${user.website}</p>
        <p>Cidade: ${user.address.city}</p>
    `;
}

fetchUsers();