import React, { useState } from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import { Toaster } from 'react-hot-toast';
import App from "./App.jsx";
import Dashboard from "./Dashboard.jsx";
import Debtors from "./Debtors.jsx";
import Lent_records from "./Lent_records.jsx";
import Payments from "./Payments.jsx";
import Due_Dates from "./Due_Dates.jsx";
import './index.css';



// ✅ Define routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // this contains your sidebar
    children: [
      {
        path: "/", // default page
        element: <Debtors  />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/lent-records",
        element: <Lent_records  />,
      },
      {
        path: "/payments",
        element: <Payments  />,
      },
      {
        path: "/notification",
        element: <Due_Dates  />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      <RouterProvider router={router} />
    </>
  </StrictMode>
);
