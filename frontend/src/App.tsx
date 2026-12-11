import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import OTPVerification from "./OTPVerification";
import LoanLimit from "./LoanLimit";
import LoanSuccess from "./LoanSuccess"; // ✅ ADDED IMPORT
import LoanDenied from "./LoanDenied";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/otp" element={<OTPVerification />} />
        <Route path="/loan-limit" element={<LoanLimit />} />
        <Route path="/loan-success" element={<LoanSuccess />} /> {/* ✅ ADDED ROUTE */}
        <Route path="/loan-denied" element={<LoanDenied />} />
        
        {/* Catch-all: Redirects any unknown URL back to Login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;