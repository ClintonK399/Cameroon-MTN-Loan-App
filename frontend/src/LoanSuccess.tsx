// src/LoanSuccess.tsx
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle2, Clock } from "lucide-react";

const LoanSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const amount = location.state?.amount || 0;

  const formatXAF = (val: number) => {
    return Math.round(val).toLocaleString("fr-FR").replace(/\u202f/g, " ");
  };

  return (
    <div className="app-container">
      <div className="header">
        <div className="header-icon"><CheckCircle2 size={32} color="white" /></div>
        <h1 className="header-title">FastLoan<span>MoMo</span></h1>
      </div>
      <div className="main-card" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <CheckCircle2 size={72} color="#10B981" />
        </div>
        <h2 className="title">Prêt Approuvé !</h2>
        <p className="subtitle" style={{ fontSize: '16px', marginBottom: '24px' }}>
          Votre prêt de <strong>{formatXAF(amount)} XAF</strong> a été approuvé avec succès.
        </p>
        
        <div style={{ backgroundColor: '#F0FDF4', padding: '20px', borderRadius: '16px', border: '1px solid #BBF7D0', marginBottom: '32px' }}>
          <Clock size={32} color="#15803D" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ color: '#15803D', fontWeight: 800, fontSize: '16px', marginBottom: '8px' }}>Décaissement en cours</h3>
          <p style={{ color: '#166534', fontWeight: 500, fontSize: '14px', lineHeight: '1.5' }}>
            Le montant sera directement transféré sur votre portefeuille MTN MoMo sous <strong>30 minutes</strong>.
          </p>
        </div>

        <button onClick={() => { localStorage.clear(); navigate("/"); }} className="btn-primary" style={{ padding: "16px", fontSize: "18px" }}>
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
};

export default LoanSuccess;