import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Button,
  Rating,
  Divider,
  Alert,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function ProductDetail() {
  // Läser produkt-id från URL-parametern.
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [ratingMessage, setRatingMessage] = useState("");

  const addToCart = () => {
    // Använder en fast användare tills autentisering är inkopplad.
    const cartData = {
      userId: 1,
      productId: product.id,
      amount: 1,
    };

    fetch("/cart/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cartData),
    })
      .then((res) => res.json())
      .then((data) => {
        // Visar bekräftelse efter lyckad läggning i varukorg.
        alert("RC-Bilen har lagts till i din varukorg!");
        console.log("Success:", data);
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Något gick fel när RC-bilen skulle läggas i korgen.");
      });
  };

  const handleRating = (event, newValue) => {
    if (!newValue) return;

    const ratingData = {
      rating: newValue,
      userId: 1,
    };

    fetch(`/products/${id}/addRating`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ratingData),
    })
      .then((res) => res.json())
      .then((data) => {
        setRatingMessage(
          `Tack! Ditt betyg (${newValue} stjärnor) har registrerats.`,
        );

        // Hämtar om produkten så att uppdaterat snittbetyg visas direkt.
        fetch(`/products/${id}`)
          .then((res) => res.json())
          .then((updatedCar) => setProduct(updatedCar));
      })
      .catch((err) => console.error("Fel vid betygsättning:", err));
  };

  useEffect(() => {
    fetch(`/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Fel vid hämtning av RC-bil:", err));
  }, [id]);

  if (!product)
    return <Typography>Laddar bilens specifikationer...</Typography>;

  return (
    <Container sx={{ py: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <img
              src={product.imageUrl || "https://via.placeholder.com/600x400"}
              alt={product.title}
              style={{ width: "100%", borderRadius: "15px" }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              variant="overline"
              color="primary"
              sx={{ fontWeight: "bold" }}
            >
              {product.brand}
            </Typography>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 800 }}>
              {product.model}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Rating value={product.averageRating} precision={0.5} readOnly />
              <Typography variant="body1" sx={{ ml: 1, fontWeight: "bold" }}>
                {product.averageRating
                  ? `${product.averageRating} / 5`
                  : "Inga betyg ännu"}
              </Typography>
            </Box>

            <Typography
              variant="h4"
              color="secondary"
              sx={{ mb: 3, fontWeight: 700 }}
            >
              {new Intl.NumberFormat("sv-SE", {
                style: "currency",
                currency: "SEK",
              }).format(product.price)}
            </Typography>

            <Typography
              variant="body1"
              paragraph
              sx={{ color: "text.secondary", mb: 4 }}
            >
              {product.description}
            </Typography>

            <Divider sx={{ mb: 4 }} />

            <Grid container spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={6}>
                <Typography variant="subtitle2">Produktionsår</Typography>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  {product.year}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2">Topphastighet</Typography>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  {product.topSpeed}
                </Typography>
              </Grid>
            </Grid>

            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<ShoppingCartIcon />}
              onClick={addToCart}
              sx={{ py: 2, borderRadius: 3, fontSize: "1.2rem" }}
            >
              Lägg i varukorg
            </Button>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="h6" align="center" gutterBottom>
              Vad tycker du om bilen?
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
                gap: 1,
                mb: 4,
              }}
            >
              <Rating
                name="simple-controlled"
                size="large"
                onChange={handleRating}
              />
              {ratingMessage && (
                <Alert severity="success">{ratingMessage}</Alert>
              )}
            </Box>

            {/* Lista med tidigare registrerade betyg. */}
            <Box sx={{ mt: 3, p: 2, bgcolor: "#f9f9f9", borderRadius: 2 }}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 2 }}
              >
                Tidigare betyg:
              </Typography>
              {product.ratings && product.ratings.length > 0 ? (
                // Visar senaste betyg först.
                [...product.ratings].reverse().map((ratingObj, index) => (
                  <Box
                    key={index}
                    sx={{ mb: 1, display: "flex", alignItems: "center" }}
                  >
                    <Rating value={ratingObj.rating} size="small" readOnly />
                    <Typography
                      variant="body2"
                      sx={{ ml: 1, color: "text.secondary" }}
                    >
                      - {ratingObj.author || "Anonym"}
                    </Typography>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Inga betyg har lämnats ännu. Bli den första!
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default ProductDetail;
