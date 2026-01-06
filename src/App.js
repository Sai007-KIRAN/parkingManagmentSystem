import logo from './logo.svg';
import './App.css';
import { LoginPage } from './pages/loginPage.jsx';
import RegisterPage from "./pages/RegisterPage.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {HomePage} from "./pages/HomePage.jsx"; 
import {UserParking} from "./pages/UserParking.jsx";
import {ProfilePage} from "./pages/ProfilePage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import AdminHomePage from "./pages/AdminHomePage.jsx";
import AdminProfilePage from "./pages/AdminProfilePage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/parking" element={<UserParking />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/admin/home" element={<AdminHomePage />} />
        <Route path="/admin/profile" element={<AdminProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
