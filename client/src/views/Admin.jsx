import React from "react";
import ProductAdminList from "./Product";
import { Box } from "@mui/material";

function Admin() {
  return (
    <Box>
      {/* Renderar administrativ produktvy. */}
      <ProductAdminList />
    </Box>
  );
}

export default Admin;
