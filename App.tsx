import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductsNew from "./pages/ProductsNew";
import ProductsList from "./pages/ProductsList";
import ProductsVersions from "./pages/ProductsVersions";
import Admin from "./pages/Admin";
import AdminOrganizations from "./pages/AdminOrganizations";
import AdminUsers from "./pages/AdminUsers";
import AdminBilling from "./pages/AdminBilling";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/new" element={<ProductsNew />} />
      <Route path="/products/list" element={<ProductsList />} />
      <Route path="/products/versions" element={<ProductsVersions />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/organizations" element={<AdminOrganizations />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/billing" element={<AdminBilling />} />
      <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;