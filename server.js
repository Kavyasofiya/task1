const express = require("express");

const cors = require("cors");

const path = require("path");

const app = express();

const notesRoutes = require("./routes/notes");


// Middleware
app.use(cors());

app.use(express.json());


// Static Files
app.use(express.static(path.join(__dirname, "public")));


// Routes
app.use("/api/notes", notesRoutes);


// Server
const PORT = 3000;

app.listen(PORT, () => {

  console.log(`Server Running on http://localhost:${PORT}`);

});