import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import StoreRegistrationPage from './pages/StoreRegistrationPage';
import { AuthContextProvider } from './contexts/authContext';
import './App.css';

function App() {
  return (
    <AuthContextProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/register" element={<StoreRegistrationPage />} />
        </Routes>
      </Router>
    </AuthContextProvider>
  );
}

export default App;