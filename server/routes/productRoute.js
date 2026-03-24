const router = require("express").Router();
const productService = require("../services/productService");

// Skapar ett nytt betyg för angiven produkt.
router.post("/:id/addRating", (req, res) => {
  const id = req.params.id;
  const ratingData = req.body;

  productService.addRating(id, ratingData).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Hämtar en produkt via id.
router.get("/:id", (req, res) => {
  const id = req.params.id;
  productService.getById(id).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Hämtar alla produkter.
router.get("/", (req, res) => {
  productService.getAll().then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Skapar en ny produkt.
router.post("/", (req, res) => {
  const product = req.body;
  productService.create(product).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Uppdaterar en befintlig produkt.
router.put("/", (req, res) => {
  const product = req.body;
  const id = product.id;

  productService.update(product, id).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Tar bort en produkt via id.
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  productService.deleteProduct(id).then((result) => {
    res.status(result.status).json(result.data);
  });
});

module.exports = router;
