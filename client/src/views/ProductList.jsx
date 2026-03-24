import React from "react";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
} from "@mui/material";
import { Link } from "react-router-dom";

function ProductList({ products, actionType = "edit", onAddToCartSuccess }) {
  // Lägger till en produkt i varukorgen och uppdaterar förälderkomponent vid behov.
  const handleAddToCart = async (productId) => {
    try {
      const response = await fetch("/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: 1,
          productId,
          amount: 1,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || "Kunde inte lägga till i kundvagn");
      }

      if (onAddToCartSuccess) {
        onAddToCartSuccess(productId, 1);
      }

      alert("Bilen lades till i kundvagnen.");
    } catch (error) {
      console.error(error);
      alert(
        error.message ||
          "Något gick fel när bilen skulle läggas till i kundvagnen.",
      );
    }
  };

  return (
    // Renderar produktkort i ett responsivt grid.
    <Grid container spacing={4}>
      {products.map((product) => (
        <Grid item key={product.id} xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              borderRadius: 3,
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
              border: "1px solid rgba(0, 212, 255, 0.15)",
              background: "transparent",
              transition: "all 0.3s ease",
              backdropFilter: "blur(10px)",
              "&:hover": {
                border: "1px solid rgba(0, 212, 255, 0.4)",
                boxShadow:
                  "0 12px 48px rgba(0, 212, 255, 0.15), inset 0 0 20px rgba(0, 212, 255, 0.05)",
                transform: "translateY(-4px)",
                backdropFilter: "blur(15px)",
              },
            }}
          >
            <CardMedia
              component="img"
              image={
                product.imageUrl ||
                "https://via.placeholder.com/300x200?text=Ingen+bild"
              }
              alt={product.model}
              sx={{ height: 200 }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                variant="overline"
                sx={{
                  fontWeight: "bold",
                  color: "#00d4ff",
                  fontSize: "11px",
                  letterSpacing: "0.5px",
                }}
              >
                {product.brand}
              </Typography>
              <Typography
                gutterBottom
                variant="h5"
                component="h2"
                sx={{
                  fontWeight: "bold",
                  color: "#ffffff",
                  mb: 1,
                }}
              >
                {product.model}
              </Typography>
              <Typography
                variant="h6"
                sx={{ mb: 1, color: "#00d4ff", fontWeight: 600 }}
              >
                {new Intl.NumberFormat("sv-SE", {
                  style: "currency",
                  currency: "SEK",
                }).format(product.price)}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255, 255, 255, 0.6)" }}
              >
                Produktionsår: {product.year} | Topphastighet:{" "}
                {product.topSpeed}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mt: 1,
                  fontWeight: 600,
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                Lager:{" "}
                {Number(product.stock) > 0 ? product.stock : "Slut i lager"}
              </Typography>
            </CardContent>
            <CardActions
              sx={{ p: 2, display: "flex", gap: 1, flexDirection: "column" }}
            >
              <Button
                size="small"
                variant="outlined"
                component={Link}
                to={`/products/${product.id}`}
                fullWidth
                sx={{
                  color: "#00d4ff",
                  borderColor: "rgba(0, 212, 255, 0.5)",
                  textTransform: "uppercase",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(0, 212, 255, 0.1)",
                    borderColor: "rgba(0, 212, 255, 0.8)",
                    boxShadow: "0 0 15px rgba(0, 212, 255, 0.2)",
                  },
                }}
              >
                Se detaljer
              </Button>

              {actionType === "cart" ? (
                <Button
                  size="small"
                  variant="contained"
                  disabled={Number(product.stock) <= 0}
                  onClick={() => handleAddToCart(product.id)}
                  fullWidth
                  sx={{
                    background:
                      Number(product.stock) > 0
                        ? "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)"
                        : "rgba(100, 100, 100, 0.4)",
                    color:
                      Number(product.stock) > 0
                        ? "#0f1419"
                        : "rgba(255, 255, 255, 0.5)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    fontSize: "10px",
                    letterSpacing: "0.5px",
                    transition: "all 0.3s ease",
                    "&:hover":
                      Number(product.stock) > 0
                        ? {
                            boxShadow: "0 0 15px rgba(0, 212, 255, 0.3)",
                            transform: "translateY(-2px)",
                          }
                        : {},
                  }}
                >
                  {Number(product.stock) > 0
                    ? "Lägg till i kundvagn"
                    : "Slut i lager"}
                </Button>
              ) : (
                <Button
                  size="small"
                  variant="contained"
                  component={Link}
                  to={`/products/${product.id}/edit`}
                  fullWidth
                  sx={{
                    background:
                      "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
                    color: "#0f1419",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    fontSize: "10px",
                    letterSpacing: "0.5px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 0 15px rgba(0, 212, 255, 0.3)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Redigera
                </Button>
              )}
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductList;
