import React from 'react';

// Custom CSS for diagrams is inline or in index.css. Let's use simple SVG classes.
const styles = {
  container: {
    width: '100%',
    height: '100%',
    minHeight: '380px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255, 255, 255, 0.01)',
    borderRadius: '12px',
    padding: '20px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  pulseNode: {
    animation: 'pulse-glow 3s infinite',
  },
  lineDraw: {
    strokeDasharray: '8, 8',
    animation: 'drawDash 25s linear infinite',
  }
};

// 1. Workflow Diagram (User Journey)
export const WorkflowDiagram = () => {
  return (
    <div style={styles.container}>
      <svg viewBox="0 0 800 350" width="100%" height="100%">
        <defs>
          <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="grad-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
          <linearGradient id="grad-teal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <style>
          {`
            .node { transition: transform 0.3s ease, filter 0.3s ease; cursor: pointer; }
            .node:hover { transform: translateY(-4px); filter: url(#glow); }
            .flow-line { stroke-dasharray: 6,6; animation: flow 20s linear infinite; }
            @keyframes flow { to { stroke-dashoffset: -100; } }
          `}
        </style>

        {/* Connections */}
        <path d="M 120 175 L 260 175" stroke="#6366f1" strokeWidth="3" className="flow-line" fill="none" />
        <path d="M 380 175 L 520 175" stroke="#ec4899" strokeWidth="3" className="flow-line" fill="none" />
        <path d="M 640 175 L 720 175" stroke="#10b981" strokeWidth="3" className="flow-line" fill="none" strokeDasharray="6,6" />
        
        {/* Branch for recruiter */}
        <path d="M 60 120 L 60 70 C 60 50, 440 50, 440 50" stroke="#a855f7" strokeWidth="2" strokeDasharray="4,4" fill="none" />
        <path d="M 440 50 L 580 120" stroke="#a855f7" strokeWidth="2" strokeDasharray="4,4" fill="none" />

        {/* Node 1: Recruiter Sets Up */}
        <g className="node" transform="translate(60, 40)">
          <circle r="25" fill="url(#grad-purple)" />
          <text y="5" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">R</text>
          <text y="42" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="500">1. Setup Role & Rubrics</text>
        </g>

        {/* Node 2: WhatsApp Invite */}
        <g className="node" transform="translate(60, 175)">
          <circle r="35" fill="url(#grad-blue)" />
          <text y="5" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="12">Invite</text>
          <text y="55" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">2. Outbound Reach</text>
          <text y="70" textAnchor="middle" fill="#64748b" fontSize="10">WhatsApp / Vernacular Voice Invite</text>
        </g>

        {/* Node 3: AI Interviewer */}
        <g className="node" transform="translate(320, 175)">
          <rect x="-60" y="-35" width="120" height="70" rx="12" fill="url(#grad-pink)" />
          <text y="-5" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="13">Redrob Vani</text>
          <text y="15" textAnchor="middle" fill="#fff" fontSize="10">Interactive Voice Assessment</text>
          <text y="55" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">3. Conversational Screening</text>
          <text y="70" textAnchor="middle" fill="#64748b" fontSize="10">Adaptive questioning in local languages</text>
        </g>

        {/* Node 4: Badging & Metrics */}
        <g className="node" transform="translate(580, 175)">
          <circle r="35" fill="url(#grad-teal)" />
          <text y="5" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="12">Badged</text>
          <text y="55" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">4. Badge Issuance</text>
          <text y="70" textAnchor="middle" fill="#64748b" fontSize="10">Verified skills logged to Redrob Profile</text>
        </g>

        {/* Node 5: Recruiter Dashboard */}
        <g className="node" transform="translate(740, 175)">
          <circle r="25" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
          <text y="4" textAnchor="middle" fill="#10b981" fontWeight="bold" fontSize="11">Rank</text>
          <text y="42" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="500">5. Recruiter Match</text>
        </g>
      </svg>
    </div>
  );
};

// 2. AI Logic & Decision Flow
export const AILogicDiagram = () => {
  return (
    <div style={styles.container}>
      <svg viewBox="0 0 800 380" width="100%" height="100%">
        <defs>
          <filter id="glow-p" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <style>
          {`
            .core-agent { transition: all 0.3s; cursor: pointer; }
            .core-agent:hover { filter: url(#glow-p); transform: scale(1.02); }
            .pulse-circle { animation: pulse 2s infinite; }
            .flow-dash { stroke-dasharray: 5,5; animation: dash 10s linear infinite; }
            @keyframes pulse { 0% { r: 6px; opacity: 1; } 100% { r: 20px; opacity: 0; } }
            @keyframes dash { to { stroke-dashoffset: -50; } }
          `}
        </style>

        {/* Input */}
        <rect x="20" y="150" width="130" height="70" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
        <text x="85" y="180" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="12">Candidate Voice</text>
        <text x="85" y="200" textAnchor="middle" fill="#94a3b8" fontSize="10">(Multilingual Speech)</text>

        {/* Connection 1 */}
        <path d="M 150 185 L 220 185" stroke="#6366f1" strokeWidth="2" className="flow-dash" fill="none" />

        {/* Multi-Agent Orchestrator (Center box) */}
        <g className="core-agent" transform="translate(220, 50)">
          <rect width="360" height="270" rx="16" fill="rgba(13, 11, 33, 0.9)" stroke="#ec4899" strokeWidth="2.5" />
          <text x="180" y="30" textAnchor="middle" fill="#ec4899" fontWeight="bold" fontSize="14" letterSpacing="0.05em">REDROB VANI AGENTIC PIPELINE</text>
          
          {/* Sub Agent 1: STT & Translation */}
          <rect x="20" y="60" width="140" height="60" rx="8" fill="#15132c" stroke="#4f46e5" strokeWidth="1" />
          <text x="90" y="85" textAnchor="middle" fill="#fff" fontWeight="600" fontSize="11">STT / Translation</text>
          <text x="90" y="102" textAnchor="middle" fill="#64748b" fontSize="9">Converts and translates</text>

          {/* Sub Agent 2: Real-time Evaluator */}
          <rect x="200" y="60" width="140" height="60" rx="8" fill="#15132c" stroke="#10b981" strokeWidth="1" />
          <text x="270" y="85" textAnchor="middle" fill="#fff" fontWeight="600" fontSize="11">Response Evaluator</text>
          <text x="270" y="102" textAnchor="middle" fill="#64748b" fontSize="9">Checks response rubrics</text>

          {/* Sub Agent 3: Adaptive Selector */}
          <rect x="110" y="170" width="140" height="60" rx="8" fill="#15132c" stroke="#a855f7" strokeWidth="1" />
          <text x="180" y="195" textAnchor="middle" fill="#fff" fontWeight="600" fontSize="11">Adaptive Selector</text>
          <text x="180" y="212" textAnchor="middle" fill="#64748b" fontSize="9">Selects next question difficulty</text>

          {/* Inner flow lines */}
          <path d="M 160 90 L 200 90" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
          <path d="M 270 120 L 270 145 L 210 145 L 210 170" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
          <path d="M 110 200 L 90 200 L 90 120" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
          
          <circle cx="180" cy="145" r="4" fill="#a855f7" />
        </g>

        {/* Connection 2 */}
        <path d="M 580 185 L 650 185" stroke="#10b981" strokeWidth="2" className="flow-dash" fill="none" />

        {/* Output */}
        <rect x="650" y="150" width="130" height="70" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
        <text x="715" y="180" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="12">Next Dynamic Question</text>
        <text x="715" y="200" textAnchor="middle" fill="#94a3b8" fontSize="10">(TTS Voice Response)</text>
      </svg>
    </div>
  );
};

// 3. System Architecture
export const SystemArchitectureDiagram = () => {
  return (
    <div style={styles.container}>
      <svg viewBox="0 0 800 380" width="100%" height="100%">
        <defs>
          <linearGradient id="grad-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
          <linearGradient id="grad-zinc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <style>
          {`
            .arch-layer { fill: rgba(255,255,255,0.02); stroke: rgba(255,255,255,0.08); rx: 12; }
            .arch-box { filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5)); transition: transform 0.2s; cursor: pointer; }
            .arch-box:hover { transform: translateY(-2px); }
          `}
        </style>

        {/* Layer 1: Client Application */}
        <rect x="10" y="20" width="780" height="70" className="arch-layer" />
        <text x="30" y="42" fill="#94a3b8" fontSize="10" fontWeight="bold">PRESENTATION LAYER (CLIENT)</text>
        
        <g className="arch-box" transform="translate(60, 45)">
          <rect width="180" height="35" rx="6" fill="url(#grad-indigo)" />
          <text x="90" y="22" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Candidate Web Portal</text>
        </g>
        <g className="arch-box" transform="translate(310, 45)">
          <rect width="180" height="35" rx="6" fill="url(#grad-indigo)" />
          <text x="90" y="22" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">WhatsApp/SMS Twilio Sandbox</text>
        </g>
        <g className="arch-box" transform="translate(560, 45)">
          <rect width="180" height="35" rx="6" fill="url(#grad-indigo)" />
          <text x="90" y="22" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Recruiter Dashboard</text>
        </g>

        {/* Layer 2: API Gateway & Logic Layer */}
        <rect x="10" y="110" width="780" height="130" className="arch-layer" />
        <text x="30" y="132" fill="#94a3b8" fontSize="10" fontWeight="bold">SERVICES & INTEGRATION LAYER</text>
        
        {/* Gateway */}
        <g className="arch-box" transform="translate(40, 150)">
          <rect width="130" height="70" rx="8" fill="url(#grad-zinc)" stroke="#6366f1" />
          <text x="65" y="32" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">API Gateway</text>
          <text x="65" y="52" textAnchor="middle" fill="#94a3b8" fontSize="9">JWT / Rate Limiting</text>
        </g>
        {/* Core Orchestrator */}
        <g className="arch-box" transform="translate(200, 150)">
          <rect width="180" height="70" rx="8" fill="url(#grad-zinc)" stroke="#ec4899" />
          <text x="90" y="32" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Orchestrator Agent</text>
          <text x="90" y="52" textAnchor="middle" fill="#94a3b8" fontSize="9">Adaptive Session Controller</text>
        </g>
        {/* Speech API */}
        <g className="arch-box" transform="translate(410, 150)">
          <rect width="150" height="70" rx="8" fill="url(#grad-zinc)" stroke="#10b981" />
          <text x="75" y="32" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">TTS & STT Engine</text>
          <text x="75" y="52" textAnchor="middle" fill="#94a3b8" fontSize="9">Gemini Flash / Whispers</text>
        </g>
        {/* Redrob API Connector */}
        <g className="arch-box" transform="translate(590, 150)">
          <rect width="170" height="70" rx="8" fill="#1e1b4b" stroke="#a855f7" />
          <text x="85" y="32" textAnchor="middle" fill="#a855f7" fontSize="11" fontWeight="bold">Redrob API Client</text>
          <text x="85" y="52" textAnchor="middle" fill="#fff" fontSize="9">Profile Badging & Ranking</text>
        </g>

        {/* Layer 3: Database & Persistence Layer */}
        <rect x="10" y="260" width="780" height="90" className="arch-layer" />
        <text x="30" y="282" fill="#94a3b8" fontSize="10" fontWeight="bold">DATA LAYER</text>

        <g className="arch-box" transform="translate(80, 295)">
          <rect width="180" height="40" rx="6" fill="#0f172a" stroke="#475569" />
          <text x="90" y="24" textAnchor="middle" fill="#fff" fontSize="11">PostgreSQL (Relational data)</text>
        </g>
        <g className="arch-box" transform="translate(310, 295)">
          <rect width="180" height="40" rx="6" fill="#0f172a" stroke="#475569" />
          <text x="90" y="24" textAnchor="middle" fill="#fff" fontSize="11">Pinecone Vector DB (Embeddings)</text>
        </g>
        <g className="arch-box" transform="translate(540, 295)">
          <rect width="180" height="40" rx="6" fill="#0f172a" stroke="#475569" />
          <text x="90" y="24" textAnchor="middle" fill="#fff" fontSize="11">Redis Cache (Session audio buffer)</text>
        </g>
      </svg>
    </div>
  );
};

// 4. Data, Context & Intelligence Layer
export const DataContextDiagram = () => {
  return (
    <div style={styles.container}>
      <svg viewBox="0 0 800 350" width="100%" height="100%">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1" />
          </marker>
        </defs>

        <style>
          {`
            .data-node { fill: #1e293b; stroke: #475569; stroke-width: 1.5; rx: 8; }
            .data-arrow { stroke: #6366f1; stroke-width: 1.5; fill: none; }
          `}
        </style>

        {/* Input Sources */}
        <g transform="translate(30, 40)">
          <rect width="180" height="60" className="data-node" />
          <text x="90" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">1. Recruiter Job Rubrics</text>
          <text x="90" y="44" textAnchor="middle" fill="#94a3b8" fontSize="9">Required skills, questions list, tags</text>
        </g>

        <g transform="translate(30, 140)">
          <rect width="180" height="60" className="data-node" />
          <text x="90" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">2. Redrob Candidate Profile</text>
          <text x="90" y="44" textAnchor="middle" fill="#94a3b8" fontSize="9">Past skills, verified badges, history</text>
        </g>

        <g transform="translate(30, 240)">
          <rect width="180" height="60" className="data-node" stroke="#ec4899" />
          <text x="90" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">3. Live Response Audio</text>
          <text x="90" y="44" textAnchor="middle" fill="#ec4899" fontSize="9">Voice streaming, tone, transcription</text>
        </g>

        {/* Pipelines / Processing */}
        <g transform="translate(300, 120)">
          <rect width="200" height="100" rx="12" fill="#0f172a" stroke="#6366f1" strokeWidth="2.5" />
          <text x="100" y="32" textAnchor="middle" fill="#6366f1" fontWeight="bold" fontSize="13">CONTEXT INJECTOR</text>
          <line x1="20" y1="45" x2="180" y2="45" stroke="rgba(255,255,255,0.08)" />
          <text x="100" y="65" textAnchor="middle" fill="#fff" fontSize="10">Combines JD rubrics + profile context</text>
          <text x="100" y="80" textAnchor="middle" fill="#fff" fontSize="10">to generate personalized adaptive questions</text>
        </g>

        <g transform="translate(580, 120)">
          <rect width="190" height="100" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
          <text x="95" y="32" textAnchor="middle" fill="#10b981" fontWeight="bold" fontSize="13">INTELLIGENCE LAYER</text>
          <line x1="20" y1="45" x2="170" y2="45" stroke="rgba(255,255,255,0.08)" />
          <text x="95" y="65" textAnchor="middle" fill="#fff" fontSize="10">Scores response transcript</text>
          <text x="95" y="80" textAnchor="middle" fill="#fff" fontSize="10">Extracts: Soft skills, Clarity, Grammar</text>
        </g>

        {/* Connections */}
        <path d="M 210 70 L 300 135" className="data-arrow" markerEnd="url(#arrow)" />
        <path d="M 210 170 L 300 170" className="data-arrow" markerEnd="url(#arrow)" />
        <path d="M 210 270 L 300 205" className="data-arrow" markerEnd="url(#arrow)" />

        <path d="M 500 170 L 570 170" className="data-arrow" stroke="#10b981" markerEnd="url(#arrow)" />
      </svg>
    </div>
  );
};

// 5. Redrob Ecosystem Integration
export const EcosystemIntegrationDiagram = () => {
  return (
    <div style={styles.container}>
      <svg viewBox="0 0 800 350" width="100%" height="100%">
        <style>
          {`
            .center-wheel { fill: #0f172a; stroke: #ec4899; stroke-width: 3; }
            .satellite { fill: #1e293b; stroke: #6366f1; stroke-width: 1.5; rx: 8; transition: transform 0.2s; cursor: pointer; }
            .satellite:hover { transform: scale(1.05); }
            .link-line { stroke: rgba(255,255,255,0.1); stroke-width: 2; }
          `}
        </style>

        {/* Lines */}
        <line x1="400" y1="175" x2="160" y2="70" className="link-line" />
        <line x1="400" y1="175" x2="160" y2="280" className="link-line" />
        <line x1="400" y1="175" x2="640" y2="70" className="link-line" />
        <line x1="400" y1="175" x2="640" y2="280" className="link-line" />

        {/* Center: Redrob Vani */}
        <circle cx="400" cy="175" r="70" className="center-wheel" />
        <text x="400" y="165" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="13">REDROB VANI</text>
        <text x="400" y="182" textAnchor="middle" fill="#ec4899" fontWeight="bold" fontSize="11">AI-Native</text>
        <text x="400" y="196" textAnchor="middle" fill="#ec4899" fontSize="10">Assessment Core</text>

        {/* Satellite 1: Sourcing */}
        <g className="satellite" transform="translate(60, 40)">
          <rect width="200" height="60" />
          <text x="100" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">Redrob Talent Discovery</text>
          <text x="100" y="45" textAnchor="middle" fill="#94a3b8" fontSize="9">Enriches profiles with verified email/phones</text>
        </g>

        {/* Satellite 2: Profile DB */}
        <g className="satellite" transform="translate(60, 250)">
          <rect width="200" height="60" />
          <text x="100" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">Redrob Accomplishment Badges</text>
          <text x="100" y="45" textAnchor="middle" fill="#94a3b8" fontSize="9">Vani assessment outputs verified badges</text>
        </g>

        {/* Satellite 3: ATS / Ranking */}
        <g className="satellite" transform="translate(540, 40)">
          <rect width="200" height="60" />
          <text x="100" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">Redrob Ranking Engine</text>
          <text x="100" y="45" textAnchor="middle" fill="#94a3b8" fontSize="9">Candidate ranking by score & badge context</text>
        </g>

        {/* Satellite 4: ATS / Workflow */}
        <g className="satellite" transform="translate(540, 250)">
          <rect width="200" height="60" />
          <text x="100" y="28" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="11">Recruiter OS / ATS Dashboard</text>
          <text x="100" y="45" textAnchor="middle" fill="#94a3b8" fontSize="9">Seamless workflow integrations and filters</text>
        </g>
      </svg>
    </div>
  );
};
