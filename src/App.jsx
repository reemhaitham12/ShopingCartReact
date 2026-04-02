import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import CartPage from "./Components/CartPage";
import MultiStepFormPage from "./Components/MultiStepFormPage";
import CounterHistoryPage from "./Components/CounterHistoryPage";
import UsersPage from "./Components/UsersPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/multi-step-form" element={<MultiStepFormPage />} />
        <Route path="/counter-history" element={<CounterHistoryPage />} />
        <Route path="/users" element={<UsersPage />} />
      </Routes>
    </BrowserRouter>
  );
}

