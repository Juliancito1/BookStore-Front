import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "./pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Menu } from "./components/Menu";
function App() {
  return (
    <BrowserRouter>
    <Menu/>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
