import React, { useState, useEffect } from 'react';
import { SlideDeck } from './components/SlideDeck';
import { CandidateDemo } from './components/CandidateDemo';
import { RecruiterDashboard } from './components/RecruiterDashboard';
import { InterviewBuilder } from './components/InterviewBuilder';
import { Login } from './components/Login';

const STARTUP_LOGS = [
  "[09:00:01] REDROB-VANI PROTOCOL STANDBY... INITIALIZING CORE NODE",
  "[09:00:02] CONTEXT INJECTION LAYER: STACKED WITH REDROB PROFILE DATA (12.4M NODES CONNECTED)",
  "[09:00:02] SPEECH INTEGRATION NODE: GOOGLE TTS API CORE ONLINE [OK]",
  "[09:00:03] SPEECH TRANSCRIPTION GATEWAY: WHISPER MULTILINGUAL V3 READY [OK]",
  "[09:00:03] DYNAMIC RUBRIC SCHEMAS LOADED (148 PROFILE MAPPINGS CACHED)",
  "[09:00:04] MULTI-AGENT ORCHESTRATOR PIPELINE STATUS: ONLINE [UPTIME 99.98%]",
  "[09:00:04] READY FOR CONCURRENT CONVERSATIONAL SCREENING SESSIONS ON PORT 5173"
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('redrob_is_logged_in') === 'true');
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('redrob_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [activeTab, setActiveTab] = useState('landing'); // 'landing', 'slides', 'candidate', 'recruiter', 'registry', 'console'
  const [logs, setLogs] = useState(STARTUP_LOGS);

  const handleLogout = () => {
    localStorage.removeItem('redrob_is_logged_in');
    localStorage.removeItem('redrob_current_user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    addLog(`[AUTH] User session terminated.`);
  };
  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Amit Sharma",
      location: "Bengaluru, India",
      language: "Hindi (हिंदी) & English",
      roleMatch: 94,
      technicalScore: 92,
      communicationScore: 89,
      problemSolvingScore: 95,
      hesitations: "Low",
      speechRate: "135 WPM",
      badge: "Redrob Vani Verified (Grade A+)",
      transcript: [
        { q: "Introduce yourself and why you're interested in this Software Engineer position.", a: "Hello, I am Amit. I graduated from NIT Trichy and have worked at a fintech startup for 2 years. I love working with high-scale microservices. I am excited about Redrob because building an AI Operating System for recruitment in India is a massive opportunity, and my backend skills fit perfectly here." },
        { q: "Critical database bug in production just before a major client demo. What is your action?", a: "My immediate priority is containment. I would alert my engineering lead and DevOps. I'd verify the production logs to check the database load. If the bug causes data corruption, I'll temporarily disable the corruptive feature or roll back to the previous stable release. Simultaneously, I'd prepare a replication script in staging to patch the bug and deploy a hotfix, keeping stakeholders informed." },
        { q: "Disagreement with a senior developer on a design decision. Example?", a: "I had a case where a senior wanted to use Elasticsearch for a simple lookup table. I felt PostgreSQL JSONB was simpler and cheaper. Instead of arguing, I spun up a quick Docker benchmark comparing latency and resource consumption. I showed him the metrics. He agreed PostgreSQL was sufficient for our volume. We saved infrastructure costs and avoided unnecessary pipeline complexity." }
      ]
    },
    {
      id: 2,
      name: "Priya Patel",
      location: "Mumbai, India",
      language: "English & Gujarati",
      roleMatch: 88,
      technicalScore: 85,
      communicationScore: 92,
      problemSolvingScore: 87,
      hesitations: "Very Low",
      speechRate: "142 WPM",
      badge: "Redrob Vani Verified (Grade A)",
      transcript: [
        { q: "Introduce yourself and why you're interested in this Software Engineer position.", a: "Hi! I am Priya, a frontend-focused engineer with 3 years of experience. I build polished user interfaces using React and Tailwind. I want to join Redrob to work on making complex AI tools feel simple, intuitive, and visually responsive for regular job seekers and recruiters." },
        { q: "Critical database bug in production just before a major client demo. What is your action?", a: "I would check if the bug directly affects the frontend demo flow. If so, I'd coordinate with backend to deploy a quick mockup/fallback behavior on the frontend so the client doesn't see a broken page. Simultaneously, I'd assist in troubleshooting the API errors and make sure we communicate the issue honestly." },
        { q: "Disagreement with a senior developer on a design decision. Example?", a: "In my last project, we disagreed on using Redux vs Context API for state management. I advocated for Context because our state was small. We did a brief team vote and agreed to go with Context, which kept our bundle size small and simplified debugging." }
      ]
    },
    {
      id: 3,
      name: "Karthik Raja",
      location: "Chennai, India",
      language: "Tamil (தமிழ்) & English",
      roleMatch: 83,
      technicalScore: 81,
      communicationScore: 84,
      problemSolvingScore: 85,
      hesitations: "Medium",
      speechRate: "120 WPM",
      badge: "Redrob Vani Verified (Grade B+)",
      transcript: [
        { q: "Introduce yourself and why you're interested in this Software Engineer position.", a: "Hello, my name is Karthik. I've worked as a full stack developer for 1.5 years. I am skilled in Node.js and React. I am passionate about how AI can help automate tedious tasks, and I want to help build the next-generation hiring systems on the Redrob platform." },
        { q: "Critical database bug in production just before a major client demo. What is your action?", a: "I would look at the database queries and check if there are index locks. I would write a quick script to fix the broken database table entries, or let the team know we need to postpone the demo by 15 minutes to address the bug safely." },
        { q: "Disagreement with a senior developer on a design decision. Example?", a: "We disagreed on standardizing API endpoints. I explained my approach using REST guidelines. The senior explained why our custom protocol worked better for legacy systems. I understood his reason and integrated his design." }
      ]
    }
  ]);
  const [notification, setNotification] = useState(null);
  const [customInterview, setCustomInterview] = useState(null);
  const [customTemplates, setCustomTemplates] = useState([]);

  const addLog = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const role = params.get('role');
    const lang = params.get('lang');
    const custom = params.get('custom');
    if (custom && role) {
      const generatedQs = [
        `Welcome to your voice screening! Introduce yourself and explain why you're interested in the ${role} role.`,
        `Could you outline your technical background and describe the most complex software system you designed for a ${role} role?`,
        `If a critical system components fail right before a major launch, what are your immediate incident response steps?`,
        `How do you handle disagreement with senior architects or key product stakeholders on key design decisions?`,
        `How do you balance structural code clean-up with urgent deadlines in a high-growth environment?`
      ];
      setCustomInterview({
        jobTitle: role,
        language: lang || 'en-IN',
        difficulty: 'Mid',
        questions: generatedQs
      });
      setActiveTab('candidate');
      setTimeout(() => {
        addLog(`[SYSTEM] Initialized custom candidate assessment sandbox for role: "${role}" via shared link.`);
      }, 500);
    }
  }, []);

  const handleAssessmentComplete = (history, selectedLang) => {
    // Generate scores based on history content length
    const totalChars = history.reduce((sum, h) => sum + h.answer.length, 0);
    const tech = Math.min(98, 76 + Math.floor((totalChars % 22)));
    const comm = Math.min(98, 82 + Math.floor((totalChars % 16)));
    const prob = Math.min(98, 77 + Math.floor((totalChars % 19)));
    const match = Math.round((tech + comm + prob) / 3);

    const langName = selectedLang.includes('hi') ? 'Hindi' :
                     selectedLang.includes('ta') ? 'Tamil' :
                     selectedLang.includes('te') ? 'Telugu' :
                     selectedLang.includes('kn') ? 'Kannada' : 'English';

    const newCandidate = {
      id: candidates.length + 1,
      name: `User Run #${candidates.length - 2} (You)`,
      jobRole: customInterview ? customInterview.jobTitle : "Software Engineer Intern / Associate",
      location: "Verified Sandbox Session",
      language: `${langName} & English`,
      roleMatch: match,
      technicalScore: tech,
      communicationScore: comm,
      problemSolvingScore: prob,
      hesitations: "Very Low",
      speechRate: "138 WPM",
      badge: `Redrob Vani Verified (Grade ${match >= 90 ? 'A+' : 'A'})`,
      transcript: history.map((h, i) => ({ q: h.question, a: h.answer }))
    };

    addLog(`[EVALUATOR] Syncing candidate evaluations to Redrob Profile API...`);
    addLog(`[EVALUATOR] Accomplishment Badge Issued: RRV-SE-2026-92841 (Score: ${match}%)`);

    // Add new candidate and sort by match score descending
    const updated = [newCandidate, ...candidates].sort((a, b) => b.roleMatch - a.roleMatch);
    setCandidates(updated);
    
    // Trigger notification toast
    setNotification("Evaluation completed! Syncing badge to Recruiter Dashboard.");
    setTimeout(() => {
      setNotification(null);
    }, 6000);
  };

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Telemetry Status Bar */}
        <div style={{
          background: '#090518',
          padding: '6px 40px',
          borderBottom: '1px solid rgba(99, 102, 241, 0.1)',
          fontSize: '11px',
          color: 'var(--success-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'monospace',
          letterSpacing: '0.05em'
        }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>NODE: ASIA-SOUTH-1 (MUMBAI)</span>
            <span>SYSTEM UPTIME: 99.98%</span>
            <span>ACTIVE AGENTS: 4 CONTROLLERS</span>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success-color)', display: 'inline-block', boxShadow: '0 0 8px var(--success-color)' }} />
              VANI NETWORK STATUS: ONLINE
            </span>
          </div>
        </div>

        <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Login onLoginSuccess={(user) => {
            localStorage.setItem('redrob_is_logged_in', 'true');
            localStorage.setItem('redrob_current_user', JSON.stringify(user));
            setIsLoggedIn(true);
            setCurrentUser(user);
            addLog(`[AUTH] User session authorized: ${user.name} (${user.email})`);
          }} />
        </main>

        <footer style={{
          padding: '25px 40px',
          borderTop: '1px solid var(--border-color)',
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--text-muted)',
          background: 'rgba(7, 5, 20, 0.65)'
        }}>
          Redrob Vani • Track 1 Challenge Submission Portal • Designed for INDIA.RUNS 2026.
        </footer>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* Telemetry Status Bar */}
      <div style={{
        background: '#090518',
        padding: '6px 40px',
        borderBottom: '1px solid rgba(99, 102, 241, 0.1)',
        fontSize: '11px',
        color: 'var(--success-color)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'monospace',
        letterSpacing: '0.05em'
      }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>NODE: ASIA-SOUTH-1 (MUMBAI)</span>
          <span>SYSTEM UPTIME: 99.98%</span>
          <span>ACTIVE AGENTS: 4 CONTROLLERS</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success-color)', display: 'inline-block', boxShadow: '0 0 8px var(--success-color)' }} />
            VANI NETWORK STATUS: ONLINE
          </span>
        </div>
      </div>

      {/* Premium Header */}
      <header style={{
        padding: '20px 40px',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(7, 5, 20, 0.75)',
        backdropFilter: 'blur(20px)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setActiveTab('landing')}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            background: 'var(--primary-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(255, 0, 128, 0.4)'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            </svg>
          </div>
          <div>
            <span style={{ fontSize: '20px', fontWeight: '800', fontFamily: 'var(--font-title)', letterSpacing: '0.02em', background: 'linear-gradient(to right, #fff, #a0aec0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              redrob
            </span>
            <span style={{ fontSize: '20px', fontWeight: '300', fontFamily: 'var(--font-title)', marginLeft: '4px', color: 'var(--accent-color)' }}>
              VANI
            </span>
          </div>
        </div>

        {/* Tab Controls */}
        <nav style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.4)', padding: '4px', borderRadius: '30px', border: '1px solid var(--border-color)' }}>
          {[
            { id: 'landing', label: 'Portal' },
            { id: 'slides', label: 'Slides' },
            { id: 'builder', label: 'Interview Builder' },
            { id: 'candidate', label: 'Candidate Sandbox' },
            { id: 'recruiter', label: 'Recruiter Console' },
            { id: 'registry', label: 'Badges' },
            { id: 'console', label: 'Telemetry Console' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '10px 18px',
                borderRadius: '25px',
                border: 'none',
                background: activeTab === tab.id ? 'var(--primary-gradient)' : 'transparent',
                color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                fontWeight: '600',
                fontSize: '13px',
                fontFamily: 'var(--font-title)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* User profile / Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'white', fontFamily: 'var(--font-title)' }}>{currentUser?.name || 'Administrator'}</span>
            <span style={{ fontSize: '10px', color: 'var(--accent-color)', fontWeight: 'bold', fontFamily: 'var(--font-title)' }}>{currentUser?.role || 'Recruiter Admin'}</span>
          </div>
          <button 
            onClick={handleLogout}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              background: 'rgba(239, 68, 68, 0.08)',
              color: '#fca5a5',
              fontSize: '11px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-title)'
            }}
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '45px 40px', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
        
        {/* Toast Notification */}
        {notification && (
          <div style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            background: 'var(--primary-gradient)',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-lg), 0 0 20px rgba(255, 0, 128, 0.4)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontWeight: '700',
            fontSize: '14px',
            letterSpacing: '0.02em',
            animation: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{notification}</span>
          </div>
        )}

        {/* Tab Router Panels */}
        
        {/* LANDING PORTAL */}
        {activeTab === 'landing' && (
          <div className="animated-fadeIn" style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ display: 'inline-block', padding: '6px 16px', background: 'rgba(99,102,241,0.1)', border: '1px solid var(--border-color)', borderRadius: '30px', color: '#00dfd8', fontSize: '12px', fontWeight: 'bold', marginBottom: '25px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              INDIA.RUNS Challenge Entry
            </div>
            
            <h1 style={{ fontSize: '56px', fontWeight: '800', fontFamily: 'var(--font-title)', lineHeight: '1.1', marginBottom: '20px', background: 'linear-gradient(135deg, #ffffff 30%, #a0aec0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              The Future of Indian Hiring is <span style={{ color: 'var(--accent-color)' }}>Voice-First</span>.
            </h1>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '750px', margin: '0 auto 40px auto', lineHeight: '1.6' }}>
              Redrob Vani replaces cold assessments with multi-lingual voice-first AI agents. Candidates converse in their local language, verify competencies dynamically, and publish verified accomplishment badges.
            </p>

            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '60px' }}>
              <button onClick={() => setActiveTab('candidate')} className="btn-primary" style={{ padding: '16px 36px', fontSize: '15px' }}>
                Initialize Assessment Sandbox
              </button>
              <button onClick={() => setActiveTab('slides')} className="btn-secondary" style={{ padding: '16px 36px', fontSize: '15px' }}>
                View Submission Slides
              </button>
            </div>

            {/* Key Portal Telemetry stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', maxWidth: '900px', margin: '0 auto' }}>
              <div className="glass-panel" style={{ padding: '25px', textAlign: 'center' }}>
                <div style={{ fontSize: '36px', fontWeight: '800', color: 'white', fontFamily: 'var(--font-title)', marginBottom: '8px' }}>30+</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Languages Supported</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Hindi, Telugu, Tamil, Kannada & more</div>
              </div>
              <div className="glass-panel" style={{ padding: '25px', textAlign: 'center' }}>
                <div style={{ fontSize: '36px', fontWeight: '800', color: '#00dfd8', fontFamily: 'var(--font-title)', marginBottom: '8px' }}>75%</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Time-to-Screen Saved</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>AI-automated adaptive loops</div>
              </div>
              <div className="glass-panel" style={{ padding: '25px', textAlign: 'center' }}>
                <div style={{ fontSize: '36px', fontWeight: '800', color: 'var(--accent-color)', fontFamily: 'var(--font-title)', marginBottom: '8px' }}>12.4M</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Profiles Synchronized</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Integrated with Redrob OS Database</div>
              </div>
            </div>
          </div>
        )}

        {/* SUBMISSION SLIDES */}
        {activeTab === 'slides' && (
          <div className="glass-panel animated-fadeIn" style={{ padding: '30px 40px', minHeight: '580px' }}>
            <SlideDeck />
          </div>
        )}

        {/* INTERVIEW BUILDER */}
        {activeTab === 'builder' && (
          <InterviewBuilder 
            onLaunchSandbox={(interview) => {
              setCustomInterview(interview);
              setActiveTab('candidate');
              addLog(`[SYSTEM] Initialized custom candidate assessment sandbox for role: "${interview.jobTitle}"`);
            }}
            onSaveTemplate={(template) => {
              setCustomTemplates(prev => [template, ...prev]);
              addLog(`[SYSTEM] Saved custom template: "${template.jobTitle}" to Recruiter Dashboard templates.`);
              setNotification(`Saved template: "${template.jobTitle}" successfully!`);
              setTimeout(() => setNotification(null), 4000);
            }}
          />
        )}

        {/* CANDIDATE SANDBOX */}
        {activeTab === 'candidate' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>
                Candidate Voice Assessment Sandbox
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
                Complete the adaptive voice interview using natural regional language speech synthesis!
              </p>
            </div>
            <CandidateDemo onComplete={handleAssessmentComplete} onLog={addLog} customInterview={customInterview} />
          </div>
        )}

        {/* RECRUITER CONSOLE */}
        {activeTab === 'recruiter' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>
                Recruiter Management Dashboard
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
                Review candidate audio transcripts, key competency metrics, verify badges, and auto-generate screening parameters.
              </p>
            </div>
            <RecruiterDashboard 
              candidates={candidates} 
              customTemplates={customTemplates}
              activeCustomInterview={customInterview}
              onSelectTemplate={(template) => {
                setCustomInterview(template);
                setActiveTab('candidate');
                addLog(`[SYSTEM] Launched custom sandbox assessment for template: "${template.jobTitle}"`);
              }}
            />
          </div>
        )}

        {/* BADGE REGISTRY */}
        {activeTab === 'registry' && (
          <div className="animated-fadeIn">
            <div style={{ textAlign: 'center', marginBottom: '35px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>
                Cryptographic Badge Registry
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
                Cryptographically verifiable accomplishment badges issued by Redrob Vani screening nodes.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '25px' }}>
              {/* Badge 1 */}
              <div className="glass-panel" style={{ padding: '25px', display: 'flex', gap: '20px' }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(255,255,255,0.2)',
                  flexShrink: 0,
                  boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 'bold' }}>Software Engineering (Associate)</h4>
                    <span className="cyber-badge">Grade A+</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '8px' }}>
                    Issued for outstanding technical proficiency in production hotfix paradigms and microservices benchmarking.
                  </div>
                  <div style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                    SHA-256: 8f3b177d9c228ae9b1a03e3f43b18c...
                  </div>
                </div>
              </div>

              {/* Badge 2 */}
              <div className="glass-panel" style={{ padding: '25px', display: 'flex', gap: '20px' }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #7928ca 0%, #ff0080 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(255,255,255,0.2)',
                  flexShrink: 0,
                  boxShadow: '0 0 15px rgba(255, 0, 128, 0.4)'
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 'bold' }}>Vernacular Support Executive</h4>
                    <span className="cyber-badge" style={{ color: '#ec4899', borderColor: 'rgba(236,72,153,0.3)', background: 'rgba(236,72,153,0.08)' }}>Grade A</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '8px' }}>
                    Issued for excellent language transition consistency, clarity of intent, and fast customer crisis simulation resolution.
                  </div>
                  <div style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                    SHA-256: 4f17e3a9b19e2cde99a038f32bc18b...
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TELEMETRY CONSOLE */}
        {activeTab === 'console' && (
          <div className="animated-fadeIn">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '28px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>
                  Telemetry Log Terminal
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
                  Live API executions, transcribing statuses, and routing operations in the Vani system.
                </p>
              </div>
              <button onClick={() => setLogs([])} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '12px' }}>
                Clear Terminal Logs
              </button>
            </div>

            <div className="cyber-console" style={{ height: '450px', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
              {logs.map((log, index) => (
                <div key={index} className="log-entry">
                  {log}
                </div>
              ))}
              <div style={{ height: '5px' }} />
            </div>
          </div>
        )}
      </main>

      {/* Modern Footer */}
      <footer style={{
        padding: '25px 40px',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
        fontSize: '12px',
        color: 'var(--text-muted)',
        background: 'rgba(7, 5, 20, 0.65)'
      }}>
        Redrob Vani • Track 1 Challenge Submission Portal • Designed for INDIA.RUNS 2026.
      </footer>
    </div>
  );
}

export default App;
