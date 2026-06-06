import CategoryProducts from "../pages/guest/category-products";
import ProductDetail from "../pages/guest/product-detail";
import Products from "../pages/guest/products";
import GuestLayout from "../layout/guest";
import { Route } from "react-router-dom";
import Cart from "../pages/guest/cart";

const GuestRoutes = (
  <Route path="/" element={<GuestLayout />}>
    <Route path="" element={<Products />} />
    <Route path="cart" element={<Cart />} />
    <Route path="products" element={<Products />} />
    <Route path="products/:id" element={<ProductDetail />} />
    <Route path="category/:categoryId" element={<CategoryProducts />} />
  </Route>
)

export default GuestRoutes