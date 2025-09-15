import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SignIn from './components/SignIn';
import CallsList from "./components/CallsList";
import CallForm from "./components/CallForm";
import CallsDashboard from "./components/CallsDashboard";

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) setToken(savedToken);
  }, []);

  return (
    <Router>
      <Routes>
        {/* SignIn route */}
        <Route 
          path="/login" 
          element={!token ? <SignIn setToken={setToken} /> : <Navigate to="/" />} 
        />

        {/* Dashboard route */}
        <Route 
          path="/" 
          element={token ? <CallsDashboard token={token} /> : <Navigate to="/login" />} 
        />

        {/* Calls list route */}
        <Route 
          path="/calls" 
          element={token ? <CallsList token={token} /> : <Navigate to="/login" />} 
        />

        {/* Call form route */}
        <Route 
          path="/new-call" 
          element={token ? <CallForm token={token} /> : <Navigate to="/login" />} 
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
