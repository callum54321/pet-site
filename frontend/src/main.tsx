import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import "./index.css";

import MainLayout from "./components/MainLayout";
import Home from "./pages/Home";
import Cats from "./pages/Cats";
import CatProfile from "./pages/CatProfile";

// React router setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <div>404 not found</div>, // Make custom error pages like this
    children: [
      { index: true, element: <Home /> },
      { path: "/cats", element: <Cats /> },
      { path: "/cats/:id", element: <CatProfile /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
