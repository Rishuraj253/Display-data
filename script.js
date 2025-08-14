const userContainer = document.getElementById('userContainer');
const errorMessage = document.getElementById('errorMessage');
const reloadBtn = document.getElementById('reloadBtn');

async function fetchUserData() {
    userContainer.innerHTML = ''; // Clear previous data
    errorMessage.textContent = ''; // Clear previous error

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // Simulate a network error for testing by uncommenting:
        // throw new Error("Simulated Network Error");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const users = await response.json();
        displayUsers(users);

    } catch (error) {
        console.error('Error fetching users:', error);
        errorMessage.textContent = `Failed to fetch data: ${error.message}`;
    }
}

function displayUsers(users) {
    users.forEach(user => {
        const card = document.createElement('div');
        card.classList.add('user-card');

        card.innerHTML = `
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;

        userContainer.appendChild(card);
    });
}

// Event listener for reload button
reloadBtn.addEventListener('click', fetchUserData);

// Initial fetch when page loads
fetchUserData();
