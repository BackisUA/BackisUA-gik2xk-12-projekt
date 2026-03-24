import React, { useEffect, useState } from "react";
import ProductList from "./ProductList";
import { Container, Typography, Box } from "@mui/material";

function Product({ actionType = "edit" }) {
  // Innehåller produkter som visas i listan.
  const [products, setProducts] = useState([]);

  const handleAddedToCart = (productId, amount = 1) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id !== productId) {
          return product;
        }

        const nextStock = Math.max(0, Number(product.stock || 0) - amount);
        return { ...product, stock: nextStock };
      }),
    );
  };

  useEffect(() => {
    // Hämtar produkter när komponenten laddas.
    fetch("/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Kunde inte hämta bilar:", err));
  }, []);

  return (
    <Container sx={{ py: 5 }}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: 800 }}
      >
        Produkter
      </Typography>
      <Box sx={{ mt: 4 }}>
        {products.length > 0 ? (
          <ProductList
            products={products}
            actionType={actionType}
            onAddToCartSuccess={handleAddedToCart}
          />
        ) : (
          <Typography align="center" color="text.secondary">
            Lagret är tomt för tillfället. Klicka på "Lägg till produkter" för
            att lägga till din första bil!
          </Typography>
        )}
      </Box>
    </Container>
  );
}

export default Product;
