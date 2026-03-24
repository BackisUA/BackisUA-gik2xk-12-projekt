import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Grid,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

function ProductEdit() {
  const navigate = useNavigate();
  // Läser id-parameter för att avgöra om sidan är i redigeringsläge.
  const { id } = useParams();

  // True när en befintlig produkt redigeras.
  const isEditMode = Boolean(id);

  const [product, setProduct] = useState({
    brand: "",
    model: "",
    price: "",
    stock: 1,
    year: "",
    topSpeed: "",
    description: "",
    imageUrl: "",
  });

  // Hämtar produktdata vid redigering och fyller formularfälten.
  useEffect(() => {
    if (isEditMode) {
      fetch(`/products/${id}`)
        .then((res) => res.json())
        .then((data) => {
          // Mappning till formulärstate med fallback-värden.
          setProduct({
            brand: data.brand || "",
            model: data.model || "",
            price: data.price || "",
            stock: data.stock ?? 1,
            year: data.year || "",
            topSpeed: data.topSpeed || "",
            description: data.description || "",
            imageUrl: data.imageUrl || "",
          });
        })
        .catch((err) => console.error("Kunde inte hämta RC-bilen:", err));
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };
  const handleDelete = async () => {
    // Bekräftar radering innan begäran skickas.
    if (
      window.confirm(
        `Är du helt säker på att du vill ta bort ${product.brand} ${product.model} ur lagret?`,
      )
    ) {
      try {
        const response = await fetch(`/products/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          alert("Bilen har raderats från systemet.");
          navigate("/products");
        } else {
          alert("Kunde inte radera bilen. Kontrollera backenden.");
        }
      } catch (error) {
        console.error("Fel vid radering:", error);
        alert("Ett tekniskt fel uppstod.");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Väljer HTTP-metod baserat på läge.
    const method = isEditMode ? "PUT" : "POST";

    // Skapar title-fält för backendvalidering.
    const productDataMode = {
      ...product,
      title: `${product.brand} ${product.model}`,
    };

    fetch("/products", {
      method: method,
      headers: { "Content-Type": "application/json" },
      // Skickar id vid uppdatering, annars endast ny produktdata.
      body: JSON.stringify(isEditMode ? { ...product, id } : productDataMode),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Kunde inte spara bilen.");
        }
        return res.json();
      })
      .then(() => {
        alert(
          isEditMode
            ? "Bilens information har uppdaterats!"
            : "Bilen har sparats i lagret!",
        );
        navigate("/products");
      })
      .catch((err) => {
        console.error("Fel:", err);
        alert("Något gick fel när vi försökte spara.");
      });
  };

  return (
    <Container maxWidth="md">
      <Paper
        elevation={3}
        sx={{
          p: 4,
          mt: 4,
          borderRadius: 3,
          background: "transparent",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0, 212, 255, 0.15)",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(0, 212, 255, 0.05)",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#ffffff",
            textShadow: "0 2px 8px rgba(0, 212, 255, 0.2)",
          }}
        >
          {/* Rubrik varierar mellan skapande och redigering. */}
          {isEditMode
            ? `Redigera ${product.brand} ${product.model}`
            : "Registrera Ny Bil"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Märke"
                name="brand"
                value={product.brand}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Modell"
                name="model"
                value={product.model}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Pris (kr)"
                name="price"
                type="number"
                value={product.price}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Antal i lager"
                name="stock"
                type="number"
                value={product.stock}
                onChange={handleChange}
                inputProps={{ min: 0, step: 1 }}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Produktionsår"
                name="year"
                type="number"
                value={product.year}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Topphastighet"
                name="topSpeed"
                type="text"
                value={product.topSpeed}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Bild-URL"
                name="imageUrl"
                value={product.imageUrl}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Beskrivning"
                name="description"
                multiline
                rows={4}
                value={product.description}
                onChange={handleChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    background: "rgba(10, 14, 21, 0.6)",
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 212, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00d4ff",
                      boxShadow: "0 0 12px rgba(0, 212, 255, 0.2)",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                    opacity: 1,
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                    "&.Mui-focused": {
                      color: "#00d4ff",
                    },
                  },
                }}
              />
            </Grid>
          </Grid>
          {/* Primära handlingar för spara och eventuell radering. */}
          <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                py: 1.5,
                background: "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
                color: "#0f1419",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 8px 24px rgba(0, 212, 255, 0.3)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              {isEditMode ? "Spara ändringar" : "Spara bil i lager"}
            </Button>

            {/* Raderingsknapp visas endast i redigeringsläge. */}
            {isEditMode && (
              <Button
                variant="outlined"
                fullWidth
                onClick={handleDelete}
                sx={{
                  py: 1.5,
                  color: "#ff6b6b",
                  borderColor: "rgba(255, 107, 107, 0.5)",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(255, 107, 107, 0.1)",
                    borderColor: "#ff6b6b",
                    boxShadow: "0 0 15px rgba(255, 107, 107, 0.2)",
                  },
                }}
              >
                Ta bort bil från lager
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default ProductEdit;
