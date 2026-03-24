const db = require("../models");
const validate = require("validate.js");

// Valideringsregler för produktdata.
const constraints = {
  title: {
    presence: {
      allowEmpty: false,
      message: "^Namnet på bilen får inte vara tomt",
    },
    length: {
      minimum: 2,
      maximum: 100,
      tooShort: "^Namnet måste vara minst %{count} tecken långt.",
      tooLong: "^Namnet får inte vara längre än %{count} tecken långt",
    },
  },
  price: {
    presence: { message: "^Pris är obligatoriskt" },
    numericality: {
      greaterThan: 0,
      message: "^Priset måste vara ett positivt tal",
    },
  },
  stock: {
    numericality: {
      onlyInteger: true,
      greaterThanOrEqualTo: 0,
    },
  },
};
const {
  createResponseSuccess,
  createResponseError,
  createResponseMessage,
} = require("../helpers/responseHelper");

// Returnerar alla produkter inklusive tillhorande betyg.
async function getAll() {
  try {
    const allProducts = await db.product.findAll({
      include: [db.rating],
    });
    return createResponseSuccess(
      allProducts.map((product) => _formatProduct(product)),
    );
  } catch (error) {
    return createResponseError(error.status || 500, error.message);
  }
}

// Returnerar en produkt med tillhorande betyg och anvandarinfo.
async function getById(id) {
  try {
    const product = await db.product.findOne({
      where: { id },
      include: [
        {
          model: db.rating,
          include: [db.user],
        },
      ],
    });

    if (!product) {
      return createResponseError(404, "Bilen hittades inte.");
    }

    return createResponseSuccess(_formatProduct(product));
  } catch (error) {
    return createResponseError(error.status || 500, error.message);
  }
}

// Skapar ett nytt betyg för vald produkt.
async function addRating(id, ratingData) {
  if (!id) {
    return createResponseError(422, "Produkt-id är obligatoriskt.");
  }
  try {
    ratingData.product_id = id;
    const newRating = await db.rating.create(ratingData);
    return createResponseSuccess(newRating);
  } catch (error) {
    return createResponseError(error.status || 500, error.message);
  }
}

// Skapar en ny produktpost.
async function create(product) {
  if (product.topSpeed === undefined && product.mileage !== undefined) {
    product.topSpeed = product.mileage;
    delete product.mileage;
  }

  if (!product.title && product.brand && product.model) {
    product.title = `${product.brand} ${product.model}`;
  }

  if (
    product.price !== undefined &&
    product.price !== null &&
    product.price !== ""
  ) {
    product.price = parseFloat(product.price);
  }

  // Normaliserar stock till heltal och standardvarde.
  if (
    product.stock === undefined ||
    product.stock === null ||
    product.stock === ""
  ) {
    product.stock = 1;
  } else {
    product.stock = parseInt(product.stock, 10);
  }

  const invalidData = validate(product, constraints);
  if (invalidData) {
    return createResponseError(422, invalidData);
  }

  try {
    const newProduct = await db.product.create(product);
    return createResponseSuccess(newProduct);
  } catch (error) {
    return createResponseError(error.status || 500, error.message);
  }
}

// Uppdaterar en befintlig produktpost.
async function update(product, id) {
  if (!id) {
    return createResponseError(422, "Id saknas för uppdatering.");
  }

  if (product.topSpeed === undefined && product.mileage !== undefined) {
    product.topSpeed = product.mileage;
    delete product.mileage;
  }

  // Sätter title automatiskt när brand och model finns.
  if (!product.title && product.brand && product.model) {
    product.title = `${product.brand} ${product.model}`;
  }

  // Konverterar pris till numeriskt varde innan validering.
  if (product.price) {
    product.price = parseFloat(product.price);
  }

  // Konverterar stock till heltal vid uppdatering.
  if (
    product.stock !== undefined &&
    product.stock !== null &&
    product.stock !== ""
  ) {
    product.stock = parseInt(product.stock, 10);
  }

  // Validerar produktdatan innan databasuppdatering.
  const invalidData = validate(product, constraints);
  if (invalidData) {
    return createResponseError(422, invalidData);
  }

  try {
    const existingProduct = await db.product.findOne({ where: { id } });
    if (!existingProduct) {
      return createResponseError(404, "Hittade ingen bil att uppdatera.");
    }

    // Sparar uppdateringen med normaliserad och validerad data.
    await db.product.update(product, { where: { id } });
    return createResponseMessage(200, "Bilen uppdaterades framgångsrikt.");
  } catch (error) {
    return createResponseError(error.status || 500, error.message);
  }
}

// Raderar en produkt och dess relaterade betyg.
async function deleteProduct(id) {
  if (!id) {
    return createResponseError(422, "Id är obligatoriskt för att radera.");
  }
  try {
    // Tar bort betyg som är kopplade till produkten.
    await db.rating.destroy({ where: { product_id: id } });

    // Tar bort produkten efter relaterade poster rensats.
    await db.product.destroy({ where: { id: id } });

    return createResponseMessage(
      200,
      "Bilen och dess betyg raderades ur systemet.",
    );
  } catch (error) {
    console.error("Fel vid radering i service:", error);
    return createResponseError(500, error.message);
  }
}

// Formaterar produktobjekt och beräknar medelbetyg för API-svaret.
function _formatProduct(product) {
  const ratings = product.ratings || [];

  // Beräknar medel värde för alla betyg.
  const totalRating = ratings.reduce((sum, r) => sum + r.rating, 0);
  const averageRating =
    ratings.length > 0 ? (totalRating / ratings.length).toFixed(1) : 0;

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price: product.price,
    imageUrl: product.imageUrl,
    brand: product.brand,
    model: product.model,
    year: product.year,
    topSpeed: product.topSpeed,
    stock: product.stock,
    averageRating: parseFloat(averageRating),
    ratings: ratings.map((r) => ({
      id: r.id,
      rating: r.rating,
      author: r.user ? r.user.username : "Anonym",
      createdAt: r.createdAt,
    })),
  };
}

module.exports = {
  getById,
  getAll,
  addRating,
  create,
  update,
  deleteProduct,
};
