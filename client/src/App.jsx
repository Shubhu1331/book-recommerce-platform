import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import Marketplace from './pages/Marketplace.jsx';
import SellBook from './pages/SellBook.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Checkout from './pages/Checkout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

const App = () => (
  <>
    <Navbar />
    <main className="py-4" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route
          path="/sell"
          element={
            <ProtectedRoute>
              <SellBook />
            </ProtectedRoute>
          }
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/checkout/:bookId"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </main>
    <Footer />
  </>
);

export default App;

