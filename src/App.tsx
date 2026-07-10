import  { useState } from 'react';

function InvestmentApp() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>AI Recommendation</h2>
      <p>Consider increasing your allocation to tech stocks.</p>
      
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? 'Hide Reasons' : 'Inspect Reasons'}
      </button>

      {showDetails && (
        <div style={{ marginTop: '10px', padding: '10px', border: '1px solid #ccc' }}>
          <h3>Reasons for this recommendation:</h3>
          <ul>
            <li>Strong recent earnings growth in the tech sector.</li>
            <li>Favorable market trends and high demand.</li>
            <li>Positive analyst ratings.</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default InvestmentApp;