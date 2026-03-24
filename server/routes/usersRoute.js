const router = require("express").Router();
const db = require("../models");
validate = require("validate.js");
const productService = require("../services/productService");

// Valideringsregler för skapande och uppdatering av användare.
const constraints = {
  email: {
    length: {
      minimum: 4,
      maximum: 200,
      tooShort: "^E-postadressen måste vara minst %{count} tecken lång.",
      tooLong: "^E-postadressen får inte vara längre än %{count} tecken lång.",
    },
    email: {
      message: "^Epostadressen är i ett felaktigt format.",
    },
  },
  username: {
    length: {
      minimum: 3,
      maximum: 50,
      tooShort: "^Användarnamnet måste vara minst %{count} tecken lång.",
      tooLong: "^Användarnamnet får inte vara längre än %{count} tecken lång.",
    },
  },
  imageUrl: {
    url: {
      message: "^Sökvägen är felaktig.",
    },
  },
};

// Hämtar poster kopplade till angiven användare.
router.get("/:id/posts", (req, res) => {
  const id = req.params.id;

  productService.getByAuthor(id).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Hämtar alla användare.
router.get("/", (req, res) => {
  db.user.findAll().then((result) => {
    res.send(result);
  });
});

// Skapar en användare efter validering.
router.post("/", (req, res) => {
  const user = req.body;
  const invalidData = validate(user, constraints);
  if (invalidData) {
    res.status(400).json(invalidData);
  } else {
    db.user.create(user).then((result) => {
      res.send(result);
    });
  }
});

// Uppdaterar en användare efter validering.
router.put("/", (req, res) => {
  const user = req.body;
  const invalidData = validate(user, constraints);
  const id = user.id;
  if (invalidData || !id) {
    res.status(400).json(invalidData || "id är obligatoriskt");
  } else {
    db.user
      .update(user, {
        where: { id: user.id },
      })
      .then((result) => {
        res.send(result);
      })
      .catch((err) => {
        res.status(500).send(err);
      });
  }
});

// Tar bort en användare via id i request body.
router.delete("/", (req, res) => {
  db.user
    .destroy({
      where: { id: req.body.id },
    })
    .then(() => {
      res.json("inlägget raderades");
    });
});

module.exports = router;
