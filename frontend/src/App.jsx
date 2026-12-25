import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import BookDetail from "./pages/BookDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyBooks from "./pages/MyBooks";
import AddBook from "./pages/AddBook";
import Exchanges from "./pages/Exchanges";
import Profile from "./pages/Profile";
import Reviews from "./pages/Reviews";

function Private({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
            <Route path="/my-books" element={<Private><MyBooks /></Private>} />
            <Route path="/add-book" element={<Private><AddBook /></Private>} />
            <Route path="/exchanges" element={<Private><Exchanges /></Private>} />
            <Route path="/profile" element={<Private><Profile /></Private>} />
            <Route path="/reviews" element={<Private><Reviews /></Private>} />
            <Route path="/reviews/:userId" element={<Reviews />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}