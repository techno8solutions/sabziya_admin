import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/layout/Layout";

// Pages
import  Dashboard from "../pages/Dashboard";
import Products from "../pages/products/Products";
import DeliveryPartners from "../pages/deliveryPartner/DeliveryPartners";
import Orders from "../pages/order/Orders";
import Login from "../pages/Login";


const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes with Layout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="delivery-partners" element={<DeliveryPartners />} />
        <Route path="orders" element={<Orders />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Route>

      {/* Catch-all redirect to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

// import {  Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import Login from "../pages/Login";
// import Dashboard from "../pages/Dashboard";

// const ProtectedRoute = ({ children }) => {
//   const { user } = useAuth();
//   return user ? children : <Navigate to="/login" />;
// };

// export default function AppRoutes() {
//   return (
//     // <BrowserRouter>
//      <>
//          <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//      </>
//     // </BrowserRouter>
//   );
// }
