import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AddProperty from "./pages/AddProperty";
import Favorites from "./pages/Favorites";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/dashboard" element={
          <PrivateRoute><Dashboard/></PrivateRoute>
        } />
        <Route path="/add" element={
          <PrivateRoute><AddProperty/></PrivateRoute>
        } />
        <Route path="/favorites" element={
          <PrivateRoute><Favorites/></PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
