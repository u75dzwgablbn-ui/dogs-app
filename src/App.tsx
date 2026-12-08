import { BrowserRouter, Routes, Route } from "react-router";
import { TopNav } from "./components/topNav/topNav";
import "./App.css";
import { Home } from "./pages/home";
import { DogsPage } from "./pages/dogs";
import { DogsDetails } from "./pages/dogDetails";

function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dogs" element={<DogsPage />} />
        <Route path="/dogs/:id" element={<DogsDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
