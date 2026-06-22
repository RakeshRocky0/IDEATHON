import React, { useState } from 'react';

export const Login = ({ onLoginSuccess }) => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [authLogs, setAuthLogs] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const runTelemetryVerification = (username) => {
    setIsVerifying(true);
    setAuthLogs([]);
    setErrorMsg('');

    const logSteps = [
      `[SECURE SHELL] ESTABLISHING CONNECTION TO REDROB AUTH NODE-4...`,
      `[SECURE SHELL] RESOLVING CLIENT ACCESS PARADIGM: ${username.toUpperCase()}`,
      `[HANDSHAKE] INITIATING ENCRYPTED DES-EDE3 CHALLENGE-RESPONSE...`,
      `[CRYPT REGISTRY] DECRYPTING USER SECURE KEYRING SHA-256 HASH...`,
      `[ACCESS CONTROL] VERIFYING NODE INTEGRITY & TOKEN PERMISSIONS...`,
      `[TELEMETRY] RETRIEVING PROFILE SYNC MAPPINGS... [OK]`,
      `[SECURE SHELL] ACCESS AUTHORIZED. INJECTING VANI SANDBOX CONTEXT... [SUCCESS]`
    ];

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logSteps.length) {
        const nextLog = logSteps[logIndex];
        setAuthLogs(prev => [...prev, nextLog]);
        logIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsVerifying(false);
          onLoginSuccess({
            name: activeTab === 'login' ? ((email || username).split('@')[0] || 'Administrator') : fullName,
            email: email || username || 'admin@redrob.io',
            role: 'Recruiter Admin'
          });
        }, 300);
      }
    }, 250);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (activeTab === 'register' && !fullName)) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    runTelemetryVerification(email);
  };

  const handleMockOAuth = (provider) => {
    runTelemetryVerification(`${provider.toLowerCase()}-sso@redrob.io`);
  };

  return (
    <div className="login-container animated-fadeIn">
      <div className="login-card">
        
        {/* Telemetry Node Watermark */}
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '18px',
          fontSize: '9px',
          fontFamily: 'monospace',
          color: 'var(--text-muted)',
          letterSpacing: '0.08em'
        }}>
          AUTH_NODE // IND-MUM-4
        </div>

        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '12px',
            background: 'var(--primary-gradient)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(255, 0, 128, 0.4)',
            marginBottom: '15px'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            </svg>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: '800', fontFamily: 'var(--font-title)', letterSpacing: '0.02em', margin: 0 }}>
            redrob <span style={{ color: 'var(--accent-color)' }}>VANI</span>
          </h2>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            AI-Native Conversational Pre-Screening Sandbox
          </p>
        </div>

        {!isVerifying ? (
          <>
            {/* Sign In / Register Tabs */}
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' }}>
              <button 
                onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
                className={`btn-auth-tab ${activeTab === 'login' ? 'active' : ''}`}
              >
                Sign In
              </button>
              <button 
                onClick={() => { setActiveTab('register'); setErrorMsg(''); }}
                className={`btn-auth-tab ${activeTab === 'register' ? 'active' : ''}`}
              >
                Register
              </button>
            </div>

            {errorMsg && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '10px', padding: '10px 14px', color: '#fca5a5', fontSize: '12.5px', marginBottom: '20px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span>⚠️</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
              {activeTab === 'register' && (
                <div className="login-input-group">
                  <input
                    type="text"
                    required
                    placeholder=" "
                    className="login-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <label>Full Name</label>
                </div>
              )}

              <div className="login-input-group">
                <input
                  type="email"
                  required
                  placeholder=" "
                  className="login-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label>Email Address</label>
              </div>

              <div className="login-input-group" style={{ marginBottom: '15px' }}>
                <input
                  type="password"
                  required
                  placeholder=" "
                  className="login-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label>Secure Password</label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input type="checkbox" id="remember-me" defaultChecked style={{ accentColor: 'var(--primary-color)' }} />
                  <label htmlFor="remember-me" style={{ fontSize: '11px', color: 'var(--text-secondary)', cursor: 'pointer' }}>Remember Node</label>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--accent-color)', cursor: 'pointer', fontWeight: 'bold' }}>Forgot Security Key?</span>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px 0', fontSize: '14px', borderRadius: '12px' }}>
                {activeTab === 'login' ? 'Authorize Sandbox Access' : 'Create Recruiter Profile'}
              </button>
            </form>

            {/* SSO Separator */}
            <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0', gap: '15px' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Secure Identity Auth</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
            </div>

            {/* Social Logins */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <button onClick={() => handleMockOAuth('GitHub')} className="auth-social-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub SSO</span>
              </button>
              <button onClick={() => handleMockOAuth('Google')} className="auth-social-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.51 0-6.357-2.829-6.357-6.32s2.848-6.32 6.357-6.32c1.614 0 3.15.58 4.35 1.693l3.057-3.04C19.387 2.235 15.933.75 12.24.75 5.918.75.75 5.867.75 12.18s5.168 11.43 11.49 11.43c7.098 0 11.36-4.991 11.36-11.43 0-.74-.083-1.42-.236-2.185H12.24z"/>
                </svg>
                <span>Google SSO</span>
              </button>
            </div>

            {/* Mock credentials Helper Tooltip */}
            <div style={{ marginTop: '25px', textAlign: 'center', fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              💡 Entering any valid email format and password will authorize access. Session auto-saves.
            </div>
          </>
        ) : (
          /* Telemetry Authorized console visualizer */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div className="spinner" style={{
                width: '24px',
                height: '24px',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                borderTop: '2px solid var(--accent-color)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <h4 style={{ fontSize: '16px', color: 'white', fontFamily: 'var(--font-title)' }}>Verifying Recruiter Node Authentication...</h4>
            </div>

            <div className="cyber-console" style={{ height: '240px', background: '#020108', border: '1px solid rgba(0, 242, 254, 0.2)' }}>
              {authLogs.map((log, idx) => (
                <div key={idx} className="log-entry" style={{ color: (log && log.includes('[SUCCESS]')) ? 'var(--success-color)' : '#00ff66' }}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
