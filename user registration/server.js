const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let users = [];

// Load users from file
if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json"));
}

// Register API
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    const newUser = { name, email, password };
    users.push(newUser);

    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

    res.send("User Registered Successfully!");
});

// View users
app.get("/users", (req, res) => {
    res.json(users);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
