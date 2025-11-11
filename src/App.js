import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ProductDetailPage from "./pages/ProductDetailedPage";
import CheckoutPage from "./pages/CheckoutPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import CategoryPage from "./pages/categoryPage";
import AdminDashboard from "./admin/adminDashboard";
import Order from "./admin/order";
import User from "./admin/userPage";
import Inventory from "./admin/inventory";
import AddProduct from "./admin/AddProduct";
import AddAdmin from "./admin/addAdmin";
import InventoryView from "./admin/inventoryView";
import UpdateProduct from "./admin/updateProduct";
import SuccessDialog from "./pages/successLog";
import PaymentPage from "./pages/paymentPage";
import AdminList from "./admin/adminList";
import MyOrders from "./pages/myOrders";
import FAQ from "./pages/FAQ";
import ShippingInfo from "./pages/ShippingInfo";
import Policies from "./pages/Policies";
import LowStock from "./admin/lowStock"; 



function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/product-detail/:id" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/orders" element={<Order />} />
          <Route path="/users" element={<User />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/add-admin" element={<AddAdmin />} />
          <Route path="/inventory-view" element={<InventoryView />} />
          <Route path="//update-product/:id" element={<UpdateProduct />} />
          <Route path="/success-msg" element={<SuccessDialog />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/admin-list" element={<AdminList />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping-info" element={<ShippingInfo />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/low-stock" element={<LowStock />} />
          
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
