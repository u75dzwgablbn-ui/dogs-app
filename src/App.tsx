import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { TopNav } from "./components/topNav/topNav";
import "./App.css";
import { Home } from "./pages/home";
import { Dogs } from "./pages/dogs";

function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/dogs" element={<Dogs/>} />
      </Routes>




    </BrowserRouter>
  );
}

export default App;
