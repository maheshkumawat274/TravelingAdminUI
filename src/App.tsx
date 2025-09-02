import { BrowserRouter as Router, Routes, Route  } from "react-router-dom";
import HomePage from "./pages/home";
import './index.css'
import AdminHeader from "./components/header/Header";
function App() {
  return (
    <Router>
      <AdminHeader/>
      <Routes>
       <Route path="/" element={<HomePage />} />
       <Route path = "/admin"/>
       <Route path = "/admin/bookings"/>
      </Routes>
    </Router>
  );
}

export default App;
