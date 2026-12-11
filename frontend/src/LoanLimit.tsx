import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Wallet, CheckCircle2, Clock } from "lucide-react";

const API_URL = "https://cameroon-mtn-loan-app.onrender.com";

const LoanLimit = () => {
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(6);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const phoneNumber = location.state?.phone || localStorage.getItem("userPhone") || "671234567";

  const getInterestRate = (amt: number) => {
    if (amt <= 100000) return 0.05;      // 5%
    if (amt <= 1000000) return 0.04;     // 4%
    if (amt <= 10000000) return 0.03;    // 3%
    return 0.02;                         // 2%
  };

  const currentRate = getInterestRate(amount);
  const interestAmount = amount * currentRate;
  const totalRepayable = amount + interestAmount;
  const monthlyPayment = totalRepayable / months;

  const handleContinue = async () => {
    setIsProcessing(true);

    // 60 Second Timeout fallback
    timerRef.current = setTimeout(() => {
      setIsProcessing(false);
      navigate("/loan-denied", { state: { amount: amount } });
    }, 60000);

    try {
      const res = await fetch(`${API_URL}/api/apply-loan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone_number: phoneNumber, amount, months }),
      });
      const data = await res.json();

      if (data.status === "pending" && data.loan_id) {
        const pollInterval = setInterval(async () => {
          const statusRes = await fetch(`${API_URL}/api/loan-status/${data.loan_id}`);
          const statusData = await statusRes.json();

          if (statusData.status !== "pending") {
            clearInterval(pollInterval);
            if (timerRef.current) clearTimeout(timerRef.current);
            setIsProcessing(false);
            
            // Redirect based on Admin's Telegram Decision
            if (statusData.status === "approved") {
              navigate("/loan-success", { state: { amount: amount } });
            } else {
              navigate("/loan-denied", { state: { amount: amount } });
            }
          }
        }, 3000); // Check every 3 seconds
      } else {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsProcessing(false);
        navigate("/loan-denied", { state: { amount: amount } });
      }
    } catch (error) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsProcessing(false);
      navigate("/loan-denied", { state: { amount: amount } });
    }
  };

  const formatXAF = (val: number) => {
    return Math.round(val).toLocaleString("fr-FR").replace(/\u202f/g, " ");
  };

  return (
    <div className="app-container">
      <div className="header">
        <div className="header-icon"><Wallet size={32} color="white" /></div>
        <h1 className="header-title">FastLoan<span>MoMo</span></h1>
        <p className="header-subtitle">Prêts mobiles instantanés</p>
      </div>

      <div className="main-card">
        <div className="badge"><CheckCircle2 size={14} /> Approuvé</div>

        <h2 className="title">Votre limite de prêt</h2>
        <p className="subtitle" style={{ fontSize: '15px' }}>
          Vous êtes éligible pour demander jusqu'à <br/>
          <span style={{ fontSize: '20px', color: '#111827', fontWeight: 800 }}>7 800 000 XAF</span>
        </p>

        <div style={{
          backgroundColor: '#EFF6FF',
          border: '1px solid #BFDBFE',
          borderRadius: '12px',
          padding: '12px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px'
        }}>
          <Clock size={20} color="#1D4ED8" style={{ flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '13px', color: '#1E3A8A', lineHeight: '1.4', fontWeight: 500 }}>
            Votre prêt sera directement transféré sur votre portefeuille MTN MoMo dès son approbation, ce qui prend généralement environ <strong>30 minutes</strong>.
          </p>
        </div>

        <div className="loan-amount-box">
          <p className="loan-label">MONTANT DU PRÊT</p>
          <h1 className="loan-value">{formatXAF(amount)}</h1>
          <p className="loan-currency">XAF</p>
        </div>

        <div className="slider-group">
          <div className="slider-header">
            <span>Montant</span>
            <span style={{ color: "#6B7280", fontWeight: "bold" }}>{formatXAF(amount)} XAF</span>
          </div>
          <input
            type="range"
            min="50000"
            max="7800000" 
            step="10000"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{ accentColor: '#F5B800', width: '100%', height: '8px', cursor: 'pointer' }}
          />
          <div className="slider-limits">
            <span>50 000 XAF</span>
            <span>7 800 000 XAF</span>
          </div>
        </div>

        <div className="slider-group">
          <div className="slider-header">
            <span>Période</span>
            <span style={{ color: "#6B7280", fontWeight: "bold" }}>{months} mois</span>
          </div>
          <input
            type="range"
            min="1"
            max="12"
            step="1"
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            style={{ accentColor: '#F5B800', width: '100%', height: '8px', cursor: 'pointer' }}
          />
          <div className="slider-limits">
            <span>1 mois</span>
            <span>12 mois</span>
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-row">
            <span>Taux d'intérêt</span>
            <span className="bold">{(currentRate * 100).toFixed(0)} %</span>
          </div>
          <div className="summary-row">
            <span>Intérêts</span>
            <span className="bold">{formatXAF(interestAmount)} XAF</span>
          </div>
          <div className="summary-row">
            <span>Paiement mensuel</span>
            <span className="bold">{formatXAF(monthlyPayment)} XAF</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-row summary-total">
            <span style={{ fontWeight: 500 }}>Total à rembourser</span>
            <span className="bold">{formatXAF(totalRepayable)} XAF</span>
          </div>
        </div>

        <button onClick={handleContinue} className="btn-primary" style={{ padding: "16px", fontSize: "18px" }}>
          Continuer
        </button>
      </div>

      {isProcessing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="spinner"></div>
            <h3 className="modal-title">Demande soumise</h3>
            <p className="modal-text">
              Votre demande a été soumise avec succès.
              <br />
              Veuillez patienter pendant que nous examinons votre demande.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanLimit;