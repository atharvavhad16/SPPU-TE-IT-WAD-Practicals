fetch("http://localhost:3000/users")
    .then(res => res.json())
    .then(users => {
        const table = document.getElementById("userTable");

        users.forEach((user, index) => {
            let row = `
                <tr>
                    <td>${index + 1}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                </tr>
            `;
            table.innerHTML += row;
        });
    })
    .catch(err => console.error(err));
