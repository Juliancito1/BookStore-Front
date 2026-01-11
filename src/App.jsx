import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "./pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Menu } from "./components/Menu";
import { Admin } from "./pages/Admin";
import { Login } from "./pages/Login/Login";
import { Register } from "./pages/Register/Register";
import { VerifyEmail } from "./pages/verifyEmail/VerifyEmail";

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verifyEmail" element={<VerifyEmail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
