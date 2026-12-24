import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Sidebar from "./components/Sidebar.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import AddMedicine from "./pages/AddMedicine.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import EditMedicine from "./pages/EditMedicine.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import Register from "./pages/Register.jsx";

function AppLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="workspace">
        <Sidebar />
        <main className="main-content"><Outlet /></main>
      </div>
      <Footer />
    </div>
  );
}

function HomeRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/medicines/new" element={<AddMedicine />} />
          <Route path="/medicines/:id/edit" element={<EditMedicine />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
