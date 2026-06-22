import React, { useState } from 'react';

const INITIAL_CANDIDATES = [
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
      { q: "Introduce yourself and outline your core career objectives?", a: "Hello, I am Amit. I graduated from NIT Trichy and have worked at a fintech startup for 2 years. I love working with high-scale microservices. I am excited about Redrob because building an AI Operating System for recruitment in India is a massive opportunity, and my backend skills fit perfectly here." },
      { q: "Describe your technical background and highlight the most complex software system you have built?", a: "My technical background is mostly backend engineering with Node.js and Java. The most complex system I built was a real-time ledger service processing 5,000 transactions per second with database consistency across regional nodes." },
      { q: "In a fast-paced team, you suddenly notice a critical database bug in production just before a major client demo. What is your immediate action?", a: "My immediate priority is containment. I would alert my engineering lead and DevOps. I'd verify the production logs to check the database load. If the bug causes data corruption, I'll temporarily disable the corruptive feature or roll back to the previous stable release. Simultaneously, I'd prepare a replication script in staging to patch the bug and deploy a hotfix, keeping stakeholders informed." },
      { q: "How do you usually handle disagreement with a senior developer on a design decision? Can you give me a brief example?", a: "I had a case where a senior wanted to use Elasticsearch for a simple lookup table. I felt PostgreSQL JSONB was simpler and cheaper. Instead of arguing, I spun up a quick Docker benchmark comparing latency and resource consumption. I showed him the metrics. He agreed PostgreSQL was sufficient for our volume." },
      { q: "Suppose our API experiences a 10x spike in traffic within 5 minutes, causing severe latency. How would you diagnose and scale the system?", a: "If we see a 10x traffic spike, I would look at the load balancer throughput first. Then I'd check DB CPU utilization. If the DB is the bottleneck, I'd spin up read replicas immediately and enable high-level Redis caching for static lookups. For API gateways, I would scale the Kubernetes pods horizontally." },
      { q: "How do you balance the trade-offs between writing clean, highly maintainable code and meeting tight business delivery deadlines?", a: "I believe in writing clean, modular code from day one because code is read much more than written. However, if deadlines are critical, I make conscious trade-offs, like avoiding over-engineering and stubbing advanced optimization features, but always checking in a clean interface and documenting technical debt." },
      { q: "If a security leak exposes sensitive user credentials in our repository, what is your step-by-step incident response?", a: "For a credentials leak, my immediate response is key revocation. I would rotate the keys, invalidate all active sessions, use git-filter-repo to clean the history, audit active logs for suspicious access, and set up automated pre-commit hooks to scan for keys." },
      { q: "With the rapid evolution of AI models and web technologies, how do you continuously learn and adapt your engineering skillset?", a: "I learn by building. I set up mini-projects to explore new frameworks, read engineering blogs from Netlfix and Uber, and follow the latest advancements in LLMs on arXiv. Hand-on coding is the only way to stay sharp." },
      { q: "Can you describe a past experience collaborating with product managers and QA engineers to resolve a bottleneck?", a: "In my last team, there was a bottleneck in releasing backend changes due to late QA testing. I collaborated with the PM to establish clear specifications early, and built mock backend endpoints. This allowed QA to write tests parallel to my development, cutting release cycles in half." },
      { q: "Why are you interested in joining Redrob's AI Operating System team, and how do you see AI transforming recruitment in the next five years?", a: "Redrob's vision of skills-first hiring is revolutionary. Resume screening is fundamentally broken due to keyword matching. By using voice-first AI like Vani, we can pre-screen communication, technical logic, and soft skills globally and match verified candidates with absolute speed." }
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
      { q: "Introduce yourself and outline your core career objectives?", a: "Hi! I am Priya, a frontend-focused engineer with 3 years of experience. I build polished user interfaces using React and Tailwind. I want to join Redrob to work on making complex AI tools feel simple, intuitive, and visually responsive for regular job seekers and recruiters." },
      { q: "Describe your technical background and highlight the most complex software system you have built?", a: "I specialize in React, TypeScript, and state management. The most complex system I built was a drag-and-drop workflow canvas for marketing campaigns that handled canvas rendering with optimized memoization and state tracking." },
      { q: "In a fast-paced team, you suddenly notice a critical database bug in production just before a major client demo. What is your immediate action?", a: "I would check if the bug directly affects the frontend demo flow. If so, I'd coordinate with backend to deploy a quick mockup/fallback behavior on the frontend so the client doesn't see a broken page. Simultaneously, I'd assist in troubleshooting the API errors and make sure we communicate the issue honestly." },
      { q: "How do you usually handle disagreement with a senior developer on a design decision? Can you give me a brief example?", a: "In my last project, we disagreed on using Redux vs Context API for state management. I advocated for Context because our state was small. We did a brief team vote and agreed to go with Context, which kept our bundle size small and simplified debugging." },
      { q: "Suppose our API experiences a 10x spike in traffic within 5 minutes, causing severe latency. How would you diagnose and scale the system?", a: "For frontend, a traffic spike means ensuring our assets are cached on the CDN edge. I would verify Cloudflare caching rules. If the API is slow, I'd add skeleton loaders and optimistic UI updates to make the app feel responsive to users." },
      { q: "How do you balance the trade-offs between writing clean, highly maintainable code and meeting tight business delivery deadlines?", a: "I prioritize user experience. If deadlines are tight, I focus on core user interactions first, skipping visual animations or secondary features. I make sure the core forms are validated and stable, leaving polishing for subsequent hotfixes." },
      { q: "If a security leak exposes sensitive user credentials in our repository, what is your step-by-step incident response?", a: "If a secret is exposed in the frontend client code, I would tell the backend team to immediately invalidate the secret. In frontend repositories, secrets should never be in the bundle. I'd update our CI/CD pipeline to reject builds containing config files." },
      { q: "With the rapid evolution of AI models and web technologies, how do you continuously learn and adapt your engineering skillset?", a: "I follow frontend developer newsletters and participate in developer communities. I frequently try out newer libraries, like React 19 features or Vite bundler configurations, in side projects to understand their architectural trade-offs." },
      { q: "Can you describe a past experience collaborating with product managers and QA engineers to resolve a bottleneck?", a: "I worked with a PM and QA when a design was constantly changing mid-development. I set up a design-system review process in Figma before coding. This reduced duplicate feedback and allowed QA to verify exact styling alignments." },
      { q: "Why are you interested in joining Redrob's AI Operating System team, and how do you see AI transforming recruitment in the next five years?", a: "AI-native pre-screening is the future. It saves hundreds of hours for recruiters and lets developers showcase their communication and technical skills. Redrob Vani is at the forefront of this shift, and I want to help build its frontend interface." }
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
      { q: "Introduce yourself and outline your core career objectives?", a: "Hello, my name is Karthik. I've worked as a full stack developer for 1.5 years. I am skilled in Node.js and React. I am passionate about how AI can help automate tedious tasks, and I want to help build the next-generation hiring systems on the Redrob platform." },
      { q: "Describe your technical background and highlight the most complex software system you have built?", a: "I build full-stack web applications. The most complex system was an inventory management app with a real-time alert system using Socket.io and PostgreSQL triggers to warn managers when stock fell below threshold." },
      { q: "In a fast-paced team, you suddenly notice a critical database bug in production just before a major client demo. What is your immediate action?", a: "I would look at the database queries and check if there are index locks. I would write a quick script to fix the broken database table entries, or let the team know we need to postpone the demo by 15 minutes to address the bug safely." },
      { q: "How do you usually handle disagreement with a senior developer on a design decision? Can you give me a brief example?", a: "We disagreed on standardizing API endpoints. I explained my approach using REST guidelines. The senior explained why our custom protocol worked better for legacy systems. I understood his reason and integrated his design." },
      { q: "Suppose our API experiences a 10x spike in traffic within 5 minutes, causing severe latency. How would you diagnose and scale the system?", a: "Under a traffic spike, I would monitor memory leaks in our Node.js server. I would upgrade the server instance or increase clustering to utilize all CPU cores, and set up a rate-limiter to prevent server crashes." },
      { q: "How do you balance the trade-offs between writing clean, highly maintainable code and meeting tight business delivery deadlines?", a: "I try to keep code simple. Simple code is faster to write and easier to maintain. If business needs are urgent, I write working code first, then refactor it during QA testing cycles." },
      { q: "If a security leak exposes sensitive user credentials in our repository, what is your step-by-step incident response?", a: "I would tell my security lead. I'd delete the commit containing the leak from git, force push the clean branch, change the password of the leaked account, and enable multi-factor authentication on all administrative services." },
      { q: "With the rapid evolution of AI models and web technologies, how do you continuously learn and adapt your engineering skillset?", a: "I learn by watching coding tutorials on YouTube and reading documentation. I also ask senior developers in my team for reviews on my code, which helps me learn coding standards and design patterns." },
      { q: "Can you describe a past experience collaborating with product managers and QA engineers to resolve a bottleneck?", a: "We had an issue where backend changes broke frontend screens. I suggested we use TypeScript interfaces shared across both repositories. This made sure QA didn't catch type mismatch bugs at the end of sprints." },
      { q: "Why are you interested in joining Redrob's AI Operating System team, and how do you see AI transforming recruitment in the next five years?", a: "Recruitment is very slow. I think Vani will help candidates from smaller colleges get interviewed by top companies because companies can easily evaluate them using AI without manually looking at their resumes." }
    ]
  }
];

export const RecruiterDashboard = ({ candidates = INITIAL_CANDIDATES, customTemplates = [], activeCustomInterview, onSelectTemplate }) => {
  const [selectedCandidateId, setSelectedCandidateId] = useState(1);
  const [jdText, setJdText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState([]);

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId) || candidates[0];

  const handleGenerateQuestions = (e) => {
    e.preventDefault();
    if (!jdText) return;
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedQuestions([
        "Explain how you would design an asynchronous task queue to process bulk PDF uploads under heavy traffic.",
        "A critical microservice fails silently in background processing. How do you construct your monitoring and alerting pipeline to detect this in under 60 seconds?",
        "If you discover that a third-party API integration in our core payment workflow is returning intermittent timeout errors, how do you handle it to ensure zero payment data is lost?"
      ]);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div style={{ color: 'white', display: 'flex', flexDirection: 'column', gap: '30px' }} className="animated-fadeIn">
      {/* Upper Grid: Candidates list & Active evaluation */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '25px' }}>
        
        {/* Ranked Candidates Card */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'var(--font-title)' }}>Ranked Candidates (Redrob Vani Screened)</h4>
            <span style={{ fontSize: '11px', background: 'rgba(99,102,241,0.2)', color: 'var(--primary-color)', padding: '4px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
              {candidates.length} Total
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            {candidates.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedCandidateId(c.id)}
                style={{
                  padding: '16px',
                  borderRadius: '10px',
                  border: selectedCandidateId === c.id ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                  background: selectedCandidateId === c.id ? 'rgba(99, 102, 241, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '15px', color: 'white' }}>{c.name}</div>
                    {c.jobRole && c.jobRole !== "Software Engineer Intern / Associate" && (
                      <span className="cyber-badge" style={{ fontSize: '9px', padding: '2px 6px', color: 'var(--accent-color)', borderColor: 'rgba(0, 242, 254, 0.2)', background: 'rgba(0, 242, 254, 0.05)' }}>
                        {c.jobRole}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {c.jobRole || "Software Engineer Intern / Associate"} • {c.location} • <span style={{ color: 'var(--success-color)', fontWeight: '500' }}>{c.language}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: c.roleMatch >= 90 ? 'var(--success-color)' : 'var(--text-primary)', fontFamily: 'var(--font-title)' }}>
                    {c.roleMatch}%
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Match Score</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Evaluation Metrics */}
        {selectedCandidate && (
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'var(--font-title)', marginBottom: '4px', color: 'var(--primary-color)' }}>
              AI Analysis Profile: {selectedCandidate.name}
            </h4>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '20px', fontWeight: '600' }}>
              Target Role: {selectedCandidate.jobRole || "Software Engineer Intern / Associate"}
            </div>

            {/* Metrics Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '25px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Technical Accuracy</span>
                  <span style={{ fontWeight: 'bold' }}>{selectedCandidate.technicalScore}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                  <div style={{ width: `${selectedCandidate.technicalScore}%`, height: '100%', background: 'var(--primary-gradient)', borderRadius: '4px' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Soft Skills & Language Clarity</span>
                  <span style={{ fontWeight: 'bold' }}>{selectedCandidate.communicationScore}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                  <div style={{ width: `${selectedCandidate.communicationScore}%`, height: '100%', background: 'var(--accent-gradient)', borderRadius: '4px' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Problem Solving Capability</span>
                  <span style={{ fontWeight: 'bold' }}>{selectedCandidate.problemSolvingScore}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                  <div style={{ width: `${selectedCandidate.problemSolvingScore}%`, height: '100%', background: 'var(--success-gradient)', borderRadius: '4px' }} />
                </div>
              </div>
            </div>

            {/* Vocal & Verification Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>SPEECH FLUIDITY</div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: 'white', marginTop: '4px' }}>{selectedCandidate.hesitations} Hesitations</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>SPEECH PACE</div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: 'white', marginTop: '4px' }}>{selectedCandidate.speechRate}</div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>REDROB BADGE ISSUED</div>
                <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--success-color)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  {selectedCandidate.badge}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selected Candidate Voice Transcript & Translations */}
      {selectedCandidate && (
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'var(--font-title)', marginBottom: '15px' }}>
            Assessment Audio Transcript & Translations ({selectedCandidate.name})
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '450px', overflowY: 'auto', paddingRight: '8px' }}>
            {selectedCandidate.transcript.map((t, idx) => (
              <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '15px' }}>
                <div style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Question {idx + 1}: {t.q}
                </div>
                <div style={{ fontSize: '14px', lineHeight: '1.6', color: 'white', marginTop: '8px' }}>
                  "{t.a}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Setup Role & Saved Templates Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '25px' }}>
        
        {/* Role Assessment Setup Card */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'var(--font-title)', marginBottom: '10px' }}>
            Setup Redrob Vani Voice Screening for a New Role
          </h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '20px', lineHeight: '1.5' }}>
            Paste a Job Description. Our agentic system will analyze it, map it to core competency rubrics, and dynamically generate custom voice screening questions.
          </p>

          <form onSubmit={handleGenerateQuestions} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <textarea
              placeholder="Paste Job Description here... E.g. 'We are hiring a Lead Backend Developer with expertise in Go, Kafka, and distributed state systems...'"
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              style={{
                width: '100%',
                minHeight: '100px',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'rgba(0,0,0,0.2)',
                color: 'white',
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
            <button type="submit" disabled={isGenerating || !jdText} className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              {isGenerating ? 'Analyzing JD & Generating Questions...' : 'Generate Voice Screening Questions'}
            </button>
          </form>

          {generatedQuestions.length > 0 && (
            <div style={{ marginTop: '25px', background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '8px', padding: '15px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '14px', color: 'var(--primary-color)', marginBottom: '12px' }}>
                AI-Generated Competency Questions (Synced to Vani Orchestrator):
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '15px', color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6' }}>
                {generatedQuestions.map((q, index) => (
                  <li key={index}>
                    <strong style={{ color: 'white' }}>Question {index + 1}:</strong> {q}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Saved Templates Card */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'var(--font-title)', marginBottom: '10px' }}>
            Saved Custom Interview Templates
          </h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '20px', lineHeight: '1.5' }}>
            Select a custom role generated in the Interview Builder to launch the Candidate Sandbox simulator.
          </p>

          {customTemplates.length === 0 ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px', border: '1px dashed var(--border-color)', borderRadius: '12px' }}>
              <span style={{ fontSize: '28px', marginBottom: '10px' }}>📁</span>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>No Saved Custom Templates</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Compile templates in the "Interview Builder" tab.</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', flex: 1, maxHeight: '220px', paddingRight: '5px' }}>
              {customTemplates.map((tpl) => (
                <div 
                  key={tpl.id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'rgba(255, 255, 255, 0.01)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.2s'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '13.5px', color: 'white' }}>{tpl.jobTitle}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {tpl.questions.length} Qs • {tpl.difficulty} Level
                    </div>
                  </div>
                  <button 
                    onClick={() => onSelectTemplate(tpl)}
                    className="btn-secondary" 
                    style={{ padding: '6px 12px', fontSize: '11px', borderRadius: '6px', height: 'fit-content' }}
                  >
                    Launch
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
