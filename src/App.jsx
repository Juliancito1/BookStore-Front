import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "./pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Menu } from "./components/Menu";
import { Admin } from "./pages/adminPages/Admin";
import { EditBook } from "./pages/adminPages/EditBook";
import { Login } from "./pages/Login/Login";
import { Register } from "./pages/Register/Register";
import { VerifyEmail } from "./pages/verifyEmail/VerifyEmail";
import { EditProfile } from "./pages/EditProfile/EditProfile";
import { BookDetail } from "./pages/bookDetail/BookDetail";
import { AdminProtectedRoute } from "./routes/AdminProtectedRoute";
import { UserProtectedRoute } from "./routes/UserProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <Admin />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/book/:id/edit"
          element={
            <AdminProtectedRoute>
              <EditBook />
            </AdminProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verifyEmail" element={<VerifyEmail />} />
        <Route
          path="/edit-profile"
          element={
            <UserProtectedRoute>
              <EditProfile />
            </UserProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
