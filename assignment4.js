assignment4/
│
├── server.js
├── users.json
└── bonus.js
[]

************************************************************************************

const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const readUsers = () =>
  JSON.parse(fs.readFileSync("users.json", "utf8"));

const writeUsers = (data) =>
  fs.writeFileSync("users.json", JSON.stringify(data, null, 2));

/**
 * 1️⃣ Add User
 * POST /user
 */
app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: Date.now(),
    name,
    age,
    email
  };

  users.push(newUser);
  writeUsers(users);
  res.json(newUser);
});

/**
 * 2️⃣ Update User by ID
 * PATCH /user/:id
 */
app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  Object.assign(user, req.body);
  writeUsers(users);
  res.json(user);
});

/**
 * 3️⃣ Delete User by ID
 * DELETE /user/:id
 */
app.delete("/user/:id?", (req, res) => {
  const id = req.params.id || req.body.id;
  let users = readUsers();

  users = users.filter(u => u.id != id);
  writeUsers(users);

  res.json({ message: "User deleted" });
});

/**
 * 4️⃣ Get User by Name
 * GET /user/getByName?name=Ahmed
 */
app.get("/user/getByName", (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.name === req.query.name);
  res.json(user || { message: "User not found" });
});

/**
 * 5️⃣ Get All Users
 * GET /user
 */
app.get("/user", (req, res) => {
  const users = readUsers();
  res.json(users);
});

/**
 * 6️⃣ Filter Users by Minimum Age
 * GET /user/filter?minAge=25
 */
app.get("/user/filter", (req, res) => {
  const users = readUsers();
  const minAge = Number(req.query.minAge);

  const filtered = users.filter(u => u.age >= minAge);
  res.json(filtered);
});

/**
 * 7️⃣ Get User by ID
 * GET /user/:id
 */
app.get("/user/:id", (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id == req.params.id);

  res.json(user || { message: "User not found" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

**
*******************************************************************************************

🎵 Musicana Records – ERD (Text Explanation)
Entities:

Musician

musician_id (PK)

name

street

city

phone

Instrument

instrument_name (PK)

musical_key

Album

album_id (PK)

title (unique)

copyright_date

producer_id (FK → Musician)

Song

song_id (PK)

title (unique)

author

album_id (FK)

Relationships:

Musician ↔ Instrument

Many-to-Many

Junction table: MusicianInstrument

Album ↔ Song

One-to-Many

One album → many songs

Song belongs to only one album

Musician ↔ Song

Many-to-Many

Junction table: MusicianSong

Producer Relationship

Album has exactly one producer

Producer is a musician

One musician can produce many albums

Musician ───< MusicianInstrument >─── Instrument
   |
   └──< MusicianSong >── Song >── Album ─── Producer (Musician)

   ***************************************************************************************