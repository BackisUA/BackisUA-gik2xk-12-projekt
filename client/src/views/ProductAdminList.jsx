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

function ProductAdminList({ products }) {
  return (
    // Renderar produktkort för administrativ översikt.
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
            </CardContent>
            <CardActions sx={{ p: 2, display: "flex", gap: 1 }}>
              <Button
                size="small"
                variant="outlined"
                component={Link}
                to={`/products/${product.id}`}
                sx={{
                  flexGrow: 1,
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
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductAdminList;
