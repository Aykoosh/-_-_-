import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import AdminPage from "./pages/AdminPage";
import UserPage from "./pages/UserPage";
import AddPage from "./pages/addPage";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/admin-page" element={<AdminPage />} />
        <Route path="/user-page" element={<UserPage />} />
        <Route path="/add" element={<AddPage />} />
      </Routes>
    </Router>
  );
}

export default App;
