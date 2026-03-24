const router = require("express").Router();
// Service-lager för varukorgens affärslogik.
const cartService = require("../services/cartService");

router.get("/user/:id", (req, res) => {
  cartService.getCartByUser(req.params.id).then((result) => {
    res.status(result.status).json(result.data);
  });
});

router.post("/add", (req, res) => {
  const { userId, productId, amount } = req.body;
  cartService.addProductToCart(userId, productId, amount).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Uppdaterar antalet på en produkt i varukorgen.
router.put("/update/:cartId/:productId", (req, res) => {
  const { cartId, productId } = req.params;
  const { amount } = req.body;
  cartService.updateProductAmount(cartId, productId, amount).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Tar bort en enskild produkt från varukorgen.
router.delete("/remove/:cartId/:productId", (req, res) => {
  const { cartId, productId } = req.params;
  cartService.removeProductFromCart(cartId, productId).then((result) => {
    res.status(result.status).json(result.data);
  });
});

// Tömmer hela varukorgen.
router.delete("/clear/:cartId", (req, res) => {
  const { cartId } = req.params;
  cartService.clearCart(cartId).then((result) => {
    res.status(result.status).json(result.data);
  });
});

router.put("/checkout/:id", (req, res) => {
  cartService.checkout(req.params.id).then((result) => {
    res.status(result.status).json(result.data);
  });
});

module.exports = router;
