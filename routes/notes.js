const express = require("express");

const router = express.Router();

const db = require("../database/db");


// GET NOTES
router.get("/", (req, res) => {

  db.all(
    "SELECT * FROM notes ORDER BY id DESC",
    [],
    (err, rows) => {

      if (err) {

        return res.status(500).json({
          error: err.message
        });

      }

      res.json(rows);

    }
  );

});


// ADD NOTE
router.post("/", (req, res) => {

  const { content } = req.body;

  if (!content || content.trim() === "") {

    return res.status(400).json({
      message: "Note cannot be empty"
    });

  }

  db.run(
    "INSERT INTO notes(content) VALUES(?)",
    [content],

    function(err) {

      if (err) {

        return res.status(500).json({
          error: err.message
        });

      }

      res.json({
        message: "Note Added Successfully"
      });

    }
  );

});

module.exports = router;