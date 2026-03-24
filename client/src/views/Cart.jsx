import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Button,
  Divider,
  colors,
  IconButton,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";

function Cart() {
  const [cart, setCart] = useState(null);
  // Använder en fast användare tills autentisering är inkopplad.
  const userId = 1;

  const formatCurrency = (value) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
    }).format(value);

  const fetchCart = () => {
    fetch(`/cart/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setCart(data))
      .catch((err) => console.error("Kunde inte hämta korgen:", err));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleCheckout = () => {
    if (!cart) return;
    fetch(`/cart/checkout/${cart.id}`, { method: "PUT" })
      .then(() => {
        alert("Tack för ditt köp hos SPL Performance!");
        // Nollställer lokal varukorg efter genomfört köp.
        setCart(null);
      })
      .catch((err) => console.error("Checkout gick fel:", err));
  };

  // Uppdaterar antalet på en produkt i varukorgen.
  const handleUpdateAmount = async (productId, newAmount) => {
    if (newAmount <= 0) {
      alert("Antal måste vara minst 1.");
      return;
    }

    try {
      const response = await fetch(`/cart/update/${cart.id}/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: newAmount }),
      });

      if (response.ok) {
        fetchCart();
      } else {
        const error = await response.json();
        alert(error.message || "Kunde inte uppdatera antal.");
      }
    } catch (err) {
      console.error("Fel vid uppdatering av antal:", err);
      alert("Ett fel uppstod vid uppdatering.");
    }
  };

  // Tar bort en enskild produkt från varukorgen.
  const handleRemoveProduct = async (productId) => {
    if (!window.confirm("Är du säker på att du vill ta bort denna produkt?")) {
      return;
    }

    try {
      const response = await fetch(`/cart/remove/${cart.id}/${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchCart();
      } else {
        const error = await response.json();
        alert(error.message || "Kunde inte ta bort produkten.");
      }
    } catch (err) {
      console.error("Fel vid radering av produkt:", err);
      alert("Ett fel uppstod vid radering.");
    }
  };

  // Tömmer hela varukorgen.
  const handleClearCart = async () => {
    if (!window.confirm("Är du säker på att du vill tömma hela varukorgen?")) {
      return;
    }

    try {
      const response = await fetch(`/cart/clear/${cart.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setCart(null);
      } else {
        const error = await response.json();
        alert(error.message || "Kunde inte tömma varukorgen.");
      }
    } catch (err) {
      console.error("Fel vid tömning av varukorg:", err);
      alert("Ett fel uppstod vid tömning.");
    }
  };

  if (!cart || !cart.products || cart.products.length === 0) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h5">
          Din varukorg är tom. Gå till lagret och hitta din drömbil!
        </Typography>
      </Container>
    );
  }

  const lineItems = cart.products.map((product) => {
    const amount = Number(product.cart_row?.amount || 1);
    const unitPrice = Number(product.price || 0);

    return {
      ...product,
      amount,
      lineTotal: amount * unitPrice,
    };
  });

  const total = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
        Din Varukorg
      </Typography>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
        <List>
          {lineItems.map((item) => (
            <React.Fragment key={item.id}>
              <ListItem alignItems="flex-start">
                <ListItemAvatar>
                  <Avatar
                    variant="rounded"
                    src={item.imageUrl}
                    sx={{ width: 60, height: 60, mr: 2 }}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={`${item.brand} ${item.model}`}
                  secondary={`Produktionsår: ${item.year}`}
                />
                {/* Antal-kontroller med plus och minus-knappar. */}
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mr: 3 }}
                >
                  <IconButton
                    size="small"
                    onClick={() => handleUpdateAmount(item.id, item.amount - 1)}
                    sx={{ color: "primary.main" }}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ minWidth: 30, textAlign: "center" }}>
                    {item.amount}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => handleUpdateAmount(item.id, item.amount + 1)}
                    sx={{ color: "primary.main" }}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: "black",
                    mr: 2,
                    minWidth: 100,
                  }}
                >
                  {formatCurrency(item.lineTotal)}
                </Typography>
                {/* Delete-knapp för enskild produkt. */}
                <IconButton
                  size="small"
                  onClick={() => handleRemoveProduct(item.id)}
                  sx={{ color: "error.main" }}
                >
                  <DeleteIcon />
                </IconButton>
              </ListItem>
              <Divider component="li" />
            </React.Fragment>
          ))}
        </List>
        <Box sx={{ mt: 2, textAlign: "right" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "black" }}>
            Totalsumma: {formatCurrency(total)}
          </Typography>
        </Box>
        <Box
          sx={{ mt: 4, display: "flex", gap: 2, justifyContent: "flex-end" }}
        >
          {/* Töm varukorg-knapp. */}
          <Button
            variant="outlined"
            color="error"
            size="large"
            startIcon={<DeleteSweepIcon />}
            onClick={handleClearCart}
            sx={{ py: 1.5, px: 3, borderRadius: 2 }}
          >
            Töm varukorg
          </Button>
          {/* Genomför köp-knapp. */}
          <Button
            variant="contained"
            color="success"
            size="large"
            startIcon={<CheckCircleIcon />}
            onClick={handleCheckout}
            sx={{ py: 1.5, px: 5, borderRadius: 2 }}
          >
            Genomför köp
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default Cart;
