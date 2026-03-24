import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// Importerar vykomponenter som används av routingen.
import ProductEdit from "./views/ProductEdit.jsx";
import Product from "./views/Product.jsx";
import ProductDetail from "./views/ProductDetail.jsx";
import Home from "./views/Home.jsx";
import Cart from "./views/Cart.jsx";
import Admin from "./views/Admin.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        // Route för administrationsvyn.
        path: "/admin",
        element: <Admin />,
      },
      {
        // Route för att skapa en ny produkt.
        path: "/products/new",
        element: <ProductEdit />,
      },
      {
        // Route för att redigera en befintlig produkt.
        path: "/products/:id/edit",
        element: <ProductEdit />,
      },
      {
        // Route för produktoversikt.
        path: "/products",
        element: <Product />,
      },
      {
        // Route för detaljvy av en specifik produkt.
        path: "/products/:id",
        element: <ProductDetail />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "products/:id/edit",
        element: <ProductEdit />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
