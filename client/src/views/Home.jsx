import React from "react";
import ProductList from "./Product";
import { Box } from "@mui/material";

function Home() {
  return (
    <Box>
      {/* Visar produktflödet på startsidan. */}
      <ProductList actionType="cart" />
    </Box>
  );
}

export default Home;
