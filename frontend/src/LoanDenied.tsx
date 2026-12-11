// src/LoanDenied.tsx
import { useNavigate } from "react-router-dom";
import { XCircle, ArrowLeft } from "lucide-react";

const LoanDenied = () => {
  const navigate = useNavigate();

  const handleTryAgain = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="app-container">
      <div className="header">
        <div className="header-icon"><XCircle size={32} color="white" /></div>
        <h1 className="header-title">FastLoan<span>MoMo</span></h1>
      </div>
      <div className="main-card" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <XCircle size={72} color="#EF4444" />
        </div>
        <h2 className="title">Demande Refusée</h2>
        <p className="subtitle" style={{ fontSize: '16px', marginBottom: '24px' }}>
          Malheureusement, l'administrateur n'a pas pu approuver votre prêt.
        </p>

        <div style={{ backgroundColor: '#FEF2F2', padding: '20px', borderRadius: '16px', border: '1px solid #FECACA', marginBottom: '32px' }}>
          <p style={{ color: '#B91C1C', fontWeight: 600, fontSize: '15px', lineHeight: '1.5' }}>
            Fonds insuffisants. Veuillez déposer de l'argent sur votre compte MoMo et réessayer.
          </p>
        </div>

        <button onClick={handleTryAgain} className="btn-primary" style={{ backgroundColor: '#111827', color: 'white', padding: "16px", fontSize: "18px", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <ArrowLeft size={20} /> Retour à la connexion
        </button>
      </div>
    </div>
  );
};

export default LoanDenied;