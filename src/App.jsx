import { Routes, Route } from "react-router";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import "./App.css";
import Dashboard from "./pages/Dashboard"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="./pages/login" element={<Login />} />
        <Route path="/pages/SignUp" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route
          path="*"
          element={<h1 className="non-found"> 404 - Page Not Found</h1>}
        />
      </Routes>
    </>
  );
}

export default App;
