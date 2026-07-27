import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Success from "./pages/Success";
import OrderDetail from "./pages/OrderDetail";

function App() {
  const [searchFilters, setSearchFilters] = useState(null);

  const handleSearch = (filters) => {
    setSearchFilters(filters);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-stone-50">
        <Header onSearch={handleSearch} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage searchFilters={searchFilters} />}
            />

            <Route
              path="/menu"
              element={<MenuPage />}
            />

            <Route
              path="/about"
              element={<AboutPage />}
            />

            <Route
              path="/blog"
              element={<BlogPage />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/checkout"
              element={<Checkout />}
            />

            <Route
              path="/success"
              element={<Success />}
            />

            <Route
            path="/orders"
            element={<Orders />}
          />
            <Route
          path="/orders/:id"
          element={<OrderDetail />}
        />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;