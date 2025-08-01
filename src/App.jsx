// import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import DealsMarquee from "./Components/DealsMarquee";
// import Home from "./pages/Home";
// import ProductDetails from "./pages/Product/ProductDetails";
// import ProductsPage from "./pages/Product/ProductsPage";
// import CreateProduct from "./pages/Product/CreateProduct";
// import Login from "./pages/Login";
// import { ToastContainer } from "react-toastify";
// import PrivateRoute from "./Components/PrivateRoute";
// import CreateCategory from "./pages/admin/Category/CreateCategory";

// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminLayout from "./pages/admin/AdminLayout.JSX";

// // Public Layout for normal pages
// const PublicLayout = ({ children }) => {
//   const location = useLocation();
//   const hideLayout = location.pathname === "/login"; // Hide navbar/deals on login

//   return (
//     <>
//       {!hideLayout && <Navbar />}
//       {!hideLayout && <DealsMarquee />}
//       {children}
//     </>
//   );
// };

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         {/* Public routes wrapped in PublicLayout */}
//         <Route
//           path="/"
//           element={
//             <PublicLayout>
//               <Home />
//             </PublicLayout>
//           }
//         />
//         <Route
//           path="/products"
//           element={
//             <PublicLayout>
//               <ProductsPage />
//             </PublicLayout>
//           }
//         />
//         <Route
//           path="/product/:id"
//           element={
//             <PublicLayout>
//               <ProductDetails />
//             </PublicLayout>
//           }
//         />
//         <Route path="/login" element={<Login />} />

//         {/* Admin Routes with AdminLayout */}
//         <Route
//           path="/admin/dashboard"
//           element={
//             <PrivateRoute requiredRole="ADMIN">
//               <AdminLayout>
//                 <AdminDashboard />
//               </AdminLayout>
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/admin/products/create"
//           element={
//             <PrivateRoute requiredRole="ADMIN">
//               <AdminLayout>
//                 <CreateProduct />
//               </AdminLayout>
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/admin/category/create"
//           element={
//             <PrivateRoute requiredRole="ADMIN">
//               <AdminLayout>
//                 <CreateCategory />
//               </AdminLayout>
//             </PrivateRoute>
//           }
//         />

//         {/* 404 Page */}
//         <Route
//           path="*"
//           element={
//             <PublicLayout>
//               <h1 className="text-center text-3xl mt-10">404 Not Found</h1>
//             </PublicLayout>
//           }
//         />
//       </Routes>
//       <ToastContainer />
//     </Router>
//   );
// };

// export default App;



























import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import DealsMarquee from "./Components/DealsMarquee";
import Home from "./pages/Home";
import ProductDetails from "./pages/admin/Product/ProductDetails";
import ProductsPage from "./pages/admin/Product/ProductsPage";
import Login from "./pages/Login";
import { ToastContainer } from "react-toastify";
import PrivateRoute from "./Components/PrivateRoute";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLayout from "./pages/admin/AdminLayout.JSX";
import CreateCategory from "./pages/admin/Category/CreateCategory";
import ManageCategories from "./pages/admin/Category/ManageCategories";
import CreateBrand from "./pages/admin/Brand/CreateBrand";
import ManageBrands from "./pages/admin/Brand/ManageBrands";
import ApproveSellers from "./pages/admin/Seller/ApproveSellers";
import CreateProduct from "./pages/admin/Product/CreateProduct";

// Seller pages
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerLayout from "./pages/seller/SellerLayout";
import SellerProducts from "./pages/seller/Products";
import SellerAddProduct from "./pages/seller/AddProduct";
import SellerInventory from "./pages/seller/Inventory";
import SellerOrders from "./pages/seller/Orders";
import SellerProfile from "./pages/seller/Profile";
import { toastOptions } from "./utils/Constants";
import CreateSubCategory from "./pages/admin/SubCategory/CreateSubCategory";


// Public Layout for normal customer pages
const PublicLayout = ({ children }) => {
  const location = useLocation();
  const hideLayout = location.pathname === "/login"; // Hide navbar/deals on login

  return (
    <>
      {!hideLayout && <Navbar />}
      {!hideLayout && <DealsMarquee />}
      {children}
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        {/* -------------------- CUSTOMER ROUTES -------------------- */}
        <Route path="/" element={
          <PublicLayout>
            <Home />
          </PublicLayout>
        }
        />
        <Route path="/products" element={
          <PublicLayout>
            <ProductsPage />
          </PublicLayout>
        }
        />
        <Route path="/product/:id" element={
          <PublicLayout>
            <ProductDetails />
          </PublicLayout>
        }
        />
        <Route path="/login" element={<Login />} />

        {/* -------------------- ADMIN ROUTES -------------------- */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <ManageCategories />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/category/create"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <CreateCategory />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/brands"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <ManageBrands />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/brands/create"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <CreateBrand />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/sellers"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <ApproveSellers />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/products/create"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <CreateProduct />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/subcategory/create"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminLayout>
                <CreateSubCategory />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        {/* -------------------- SELLER ROUTES -------------------- */}
        <Route
          path="/seller/dashboard"
          element={
            <PrivateRoute requiredRole="SELLER">
              <SellerLayout>
                <SellerDashboard />
              </SellerLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/seller/products"
          element={
            <PrivateRoute requiredRole="SELLER">
              <SellerLayout>
                <SellerProducts />
              </SellerLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/seller/products/create"
          element={
            <PrivateRoute requiredRole="SELLER">
              <SellerLayout>
                <SellerAddProduct />
              </SellerLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/seller/inventory"
          element={
            <PrivateRoute requiredRole="SELLER">
              <SellerLayout>
                <SellerInventory />
              </SellerLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/seller/orders"
          element={
            <PrivateRoute requiredRole="SELLER">
              <SellerLayout>
                <SellerOrders />
              </SellerLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/seller/profile"
          element={
            <PrivateRoute requiredRole="SELLER">
              <SellerLayout>
                <SellerProfile />
              </SellerLayout>
            </PrivateRoute>
          }
        />

        {/* -------------------- 404 FALLBACK -------------------- */}
        <Route
          path="*"
          element={
            <PublicLayout>
              <h1 className="text-center text-3xl mt-10">404 Not Found</h1>
            </PublicLayout>
          }
        />
      </Routes>
      <ToastContainer  {...toastOptions} />
    </Router>
  );
};

export default App;
