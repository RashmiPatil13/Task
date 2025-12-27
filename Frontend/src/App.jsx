import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Admindashboard from "./Pages/Admindashboard";
import Coachdashboard from "./Pages/Coachdashboard";
import Athletedashboard from "./Pages/Athletedashboard";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<Admindashboard />} />
        <Route path="/coach" element={<Coachdashboard />} />
        <Route path="/athlete" element={<Athletedashboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
