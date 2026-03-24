const db = require("../models");
const {
  createResponseSuccess,
  createResponseError,
} = require("../helpers/responseHelper");

async function getCartByUser(userId) {
  try {
    const [cart] = await db.cart.findOrCreate({
      where: { user_id: userId, payed: false },
      include: [
        {
          model: db.product,
          through: { attributes: ["amount"] },
        },
      ],
    });
    return createResponseSuccess(cart);
  } catch (error) {
    return createResponseError(500, error.message);
  }
}

async function addProductToCart(userId, productId, amount = 1) {
  try {
    const parsedAmount = parseInt(amount, 10) || 1;
    if (parsedAmount <= 0) {
      return createResponseError(422, "Antal måste vara minst 1.");
    }

    const product = await db.product.findOne({ where: { id: productId } });
    if (!product) {
      return createResponseError(404, "Bilen hittades inte.");
    }

    if (product.stock <= 0) {
      return createResponseError(409, "Bilen är slut i lager.");
    }

    if (parsedAmount > product.stock) {
      return createResponseError(
        409,
        `Endast ${product.stock} st finns i lager.`,
      );
    }

    const [cart] = await db.cart.findOrCreate({
      where: { user_id: userId, payed: false },
    });

    const existingRow = await db.cart_row.findOne({
      where: { cart_id: cart.id, product_id: productId },
    });

    if (existingRow) {
      await existingRow.update({ amount: existingRow.amount + parsedAmount });
    } else {
      await db.cart_row.create({
        cart_id: cart.id,
        product_id: productId,
        amount: parsedAmount,
      });
    }

    // Uppdaterar lagersaldo när produkt reserveras i varukorgen.
    await product.update({ stock: product.stock - parsedAmount });

    return createResponseSuccess({
      message: "Bilen har lagts till i din korg.",
    });
  } catch (error) {
    return createResponseError(500, error.message);
  }
}

async function updateProductAmount(cartId, productId, newAmount) {
  try {
    const parsedAmount = parseInt(newAmount, 10) || 1;
    if (parsedAmount <= 0) {
      return createResponseError(422, "Antal måste vara minst 1.");
    }

    const cartRow = await db.cart_row.findOne({
      where: { cart_id: cartId, product_id: productId },
    });

    if (!cartRow) {
      return createResponseError(404, "Produkten finns inte i varukorgen.");
    }

    const product = await db.product.findOne({ where: { id: productId } });
    if (!product) {
      return createResponseError(404, "Bilen hittades inte.");
    }

    // Beräknar skillnaden för lagersaldouppdatering.
    const difference = parsedAmount - cartRow.amount;

    if (difference > product.stock) {
      return createResponseError(
        409,
        `Endast ${product.stock} st finns tillgänglig i lager.`,
      );
    }

    await cartRow.update({ amount: parsedAmount });
    await product.update({ stock: product.stock - difference });

    return createResponseSuccess({
      message: "Antal uppdaterat.",
    });
  } catch (error) {
    return createResponseError(500, error.message);
  }
}

async function removeProductFromCart(cartId, productId) {
  try {
    const cartRow = await db.cart_row.findOne({
      where: { cart_id: cartId, product_id: productId },
    });

    if (!cartRow) {
      return createResponseError(404, "Produkten finns inte i varukorgen.");
    }

    // Återställer lagersaldo när produkt tas bort från varukorgen.
    const product = await db.product.findOne({ where: { id: productId } });
    if (product) {
      await product.update({ stock: product.stock + cartRow.amount });
    }

    await cartRow.destroy();

    return createResponseSuccess({
      message: "Produkten har tagits bort från varukorgen.",
    });
  } catch (error) {
    return createResponseError(500, error.message);
  }
}

async function clearCart(cartId) {
  try {
    const cartRows = await db.cart_row.findAll({
      where: { cart_id: cartId },
    });

    // Återställer lagersaldo för alla produkter i varukorgen.
    for (const row of cartRows) {
      const product = await db.product.findOne({
        where: { id: row.product_id },
      });
      if (product) {
        await product.update({ stock: product.stock + row.amount });
      }
    }

    await db.cart_row.destroy({ where: { cart_id: cartId } });

    return createResponseSuccess({
      message: "Varukorgen har tömts.",
    });
  } catch (error) {
    return createResponseError(500, error.message);
  }
}

async function checkout(cartId) {
  try {
    await db.cart.update({ payed: true }, { where: { id: cartId } });
    return createResponseSuccess({
      message: "Tack för ditt köp hos SPL Performance!",
    });
  } catch (error) {
    return createResponseError(500, error.message);
  }
}

module.exports = {
  getCartByUser,
  addProductToCart,
  updateProductAmount,
  removeProductFromCart,
  clearCart,
  checkout,
};
