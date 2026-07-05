import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "../modules/products/components/ProductList";
import SingleProduct from "../modules/product-detail/components/SingleProduct";
import LoginForm from "../modules/auth/components/LoginForm";
import CartPage from "../modules/cart/components/CartPage";
import CategoryPage from "../modules/categories/components/CategoryPage";
import AIAssistantPage from "../modules/ai-assistant/components/AIAssistantPage";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<SingleProduct />} />
        <Route path="/categories" element={<CategoryPage />} />
        <Route path="/assistant" element={<AIAssistantPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
