import React, { useState, useEffect } from 'react';

const LANGUAGE_VOICES = {
  'en-IN': 'English (India)',
  'hi-IN': 'Hindi (हिंदी)',
  'ta-IN': 'Tamil (தமிழ்)',
  'te-IN': 'Telugu (తెలుగు)',
  'kn-IN': 'Kannada (ಕನ್ನಡ)',
  'mr-IN': 'Marathi (मराठी)',
  'bn-IN': 'Bengali (বাংলা)',
  'gu-IN': 'Gujarati (ગુજરાતી)',
  'ml-IN': 'Malayalam (മലയാളം)',
  'ur-IN': 'Urdu (اردو)'
};

// Simple smart template generator based on keywords
const generateMockQuestions = (title, description, focus, difficulty, count, language) => {
  const normTitle = title.toLowerCase();
  const normDesc = description.toLowerCase();
  const qCount = parseInt(count) || 5;

  let pool = [];

  // Backend indicators
  if (normTitle.includes('back') || normTitle.includes('api') || normTitle.includes('data') || normTitle.includes('engine') || normTitle.includes('py') || normTitle.includes('node') || normTitle.includes('go') || normTitle.includes('java') || normTitle.includes('sys') || normDesc.includes('database') || normDesc.includes('backend') || normDesc.includes('server')) {
    pool = [
      `Welcome to your voice screening! Introduce yourself and explain why you're interested in the ${title} role.`,
      `In a high-throughput system for a ${title}, how would you design an asynchronous task queue or caching layer to handle bulk requests under heavy load?`,
      `If a critical background microservice fails silently in production, how would you construct your monitoring and logging pipeline to detect it in under 60 seconds?`,
      `For our ${title} platform, suppose a database transaction lock causes severe API response latency. How would you diagnose, scale, or optimize this database layer?`,
      `How do you handle database migration challenges and ensure backward compatibility in API responses when deploying backend updates?`,
      `Tell me about a time you had to resolve a high-severity security bug or credential leak in your backend repository. What was your incident response?`,
      `How do you handle disagreement with a senior engineer or systems architect on a backend design decision? Can you give a brief example?`,
      `How do you balance writing perfectly clean, highly scalable code with the urgent business need to deliver features quickly?`,
      `Can you explain your strategies for optimizing heavy database queries (indexing, partitioning, caching)?`,
      `How would you design a rate-limiter to protect a critical public-facing API endpoint?`,
      `What is your experience with containerization (Docker, Kubernetes) and orchestrating container workloads?`,
      `How do you prevent SQL injection, XSS, and CSRF vulnerabilities in backend services?`,
      `Describe your approach to testing backend microservices. Do you focus on unit, integration, or E2E tests?`,
      `What are the key considerations when designing a distributed system to ensure high availability and eventual consistency?`,
      `How would you handle a memory leak in a production backend instance under heavy traffic?`,
      `Can you discuss your experience with message brokers like Kafka or RabbitMQ, and how they help decouple system components?`,
      `What is your criteria for choosing between SQL (e.g. PostgreSQL) and NoSQL (e.g. MongoDB) database systems?`,
      `How do you set up CI/CD pipelines to ensure safe and zero-downtime deployment for backend services?`,
      `Tell me about a time you had to optimize an API endpoint's response latency from seconds to milliseconds.`,
      `Why do you want to join Redrob, and how do you think voice-first AI will change the landscape of backend architectures?`
    ];
  } 
  // Frontend indicators
  else if (normTitle.includes('front') || normTitle.includes('react') || normTitle.includes('ui') || normTitle.includes('ux') || normTitle.includes('web') || normTitle.includes('js') || normTitle.includes('css') || normDesc.includes('frontend') || normDesc.includes('interface') || normDesc.includes('react')) {
    pool = [
      `Welcome to your voice screening! Introduce yourself and explain why you're interested in the ${title} role.`,
      `How would you structure a complex global state in React for a ${title} to prevent unnecessary re-renders in heavy list or canvas components?`,
      `Explain how you would optimize asset loading, code splitting, and web performance metrics (like LCP and CLS) for a high-traffic ${title} landing page.`,
      `If you notice that a third-party analytical script is causing intermittent UI blocking or latency, how would you troubleshoot and resolve it?`,
      `Can you discuss your preferred styling approach in large projects and how you ensure consistent themes across both dark and light modes?`,
      `Describe a situation where a product mockup required a highly complex animation. How did you implement it in React/CSS without dropping frames?`,
      `How do you collaborate with UX designers and QA engineers when design requirements change mid-development?`,
      `How do you keep up with the rapid evolution of web standards, libraries (like React 19), and build tools (like Vite)?`,
      `How do you design and structure components to make them highly reusable across different apps or pages?`,
      `Can you explain how you ensure web accessibility (WCAG compliance, ARIA attributes) in your frontend components?`,
      `What is your approach to handling frontend errors gracefully (React Error Boundaries, custom fallbacks)?`,
      `How do you optimize frontend bundle sizes and reduce the time-to-interactive (TTI)?`,
      `Discuss your experience with modern state-management frameworks (Redux Toolkit, Zustand, Context API).`,
      `How would you design a dynamic dashboard layout that is completely responsive across mobile, tablet, and desktop views?`,
      `Describe how you handle client-side form validation and sanitize inputs to prevent security issues.`,
      `What strategies do you use for caching client-side requests or utilizing local storage/IndexedDB?`,
      `How do you implement robust client-side testing (Jest, React Testing Library, Playwright)?`,
      `Can you explain the difference between client-side rendering (CSR), server-side rendering (SSR), and static site generation (SSG) in web apps?`,
      `Tell me about a time you resolved a complex visual layout bug that behaved differently across Chrome, Safari, and Firefox.`,
      `Why are you interested in Redrob, and how do you see AI transforming frontend interfaces and client-side interactions?`
    ];
  } 
  // Product / PM indicators
  else if (normTitle.includes('product') || normTitle.includes('manager') || normTitle.includes('pm') || normTitle.includes('lead') || normTitle.includes('agile') || normDesc.includes('roadmap') || normDesc.includes('scrum') || normDesc.includes('stakeholder')) {
    pool = [
      `Welcome to your voice screening! Introduce yourself and explain why you're interested in the ${title} role.`,
      `As a ${title}, how do you prioritize feature requests when engineering resources are constrained and two key stakeholders have conflicting deadlines?`,
      `Describe a time you launched a product feature that did not meet user adoption expectations. What metrics did you trace, and how did you pivot?`,
      `How do you balance technical debt cleanups and performance optimizations with the delivery of new user-facing product features?`,
      `Can you give an example of how you translated a highly ambiguous customer feedback request into concrete technical specifications?`,
      `How do you foster alignment and clear communication between engineering, design, marketing, and QA teams throughout your product cycles?`,
      `What key analytics metrics (e.g. churn, daily active users, retention) do you monitor daily to assess the success of your product features?`,
      `Why are you interested in joining Redrob's team, and how do you see AI transforming product development over the next five years?`,
      `How do you identify product market fit and conduct customer validation interviews?`,
      `Can you describe how you structure a 12-month product roadmap and communicate it to senior leadership?`,
      `How do you approach competitor analysis and make decisions to differentiate your product?`,
      `What strategies do you use to gather qualitative and quantitative data from users to guide product decisions?`,
      `Describe a time you had to say "no" to an important client or executive request. How did you handle that conversation?`,
      `How do you design user onboarding flows to minimize friction and maximize activation rates?`,
      `Discuss your approach to A/B testing: how do you design tests, analyze statistical significance, and decide on changes?`,
      `How do you align product goals with the company's high-level business objectives and revenue targets?`,
      `Explain your process for running product retrospectives and using them to improve subsequent release sprints.`,
      `How do you handle changes in market dynamics or technology spikes that require a major pivot in your product roadmap?`,
      `Describe a time you successfully managed a product launch from conception to global availability.`,
      `How do you see the integration of voice-first conversational AI changing regular digital products in the near future?`
    ];
  } 
  // Default / general
  else {
    pool = [
      `Welcome to your voice screening! Introduce yourself and explain why you're interested in the ${title} role.`,
      `Could you describe your technical background and highlight the most complex software system or project you have designed for a ${title} role?`,
      `In a fast-paced development team, you notice a critical dependency or database bug just before a major demo. What is your immediate action?`,
      `How do you handle technical disagreements or architectural debates within your engineering team? Can you share a brief example?`,
      `How do you balance the trade-offs between writing clean, highly maintainable code and meeting tight business delivery deadlines?`,
      `What is your step-by-step incident response if a security scanner flags exposed API keys in your active branch?`,
      `With the rapid development of generative AI models, how do you continuously learn and adapt your skillset as a ${title}?`,
      `Why are you interested in joining Redrob's team, and how do you see AI transforming recruitment over the next five years?`,
      `Describe your approach to collaborating with cross-functional team members (designers, PMs, QA).`,
      `Tell me about a time you had to learn a completely new framework or tool on the job. How did you master it quickly?`,
      `How do you ensure high code quality, consistency, and readability in code reviews?`,
      `What is your experience with Agile/Scrum methodologies, and how do you optimize your sprint velocity?`,
      `How do you handle high-pressure situations, such as production outages or tight delivery deadlines?`,
      `Tell me about a time you proposed a technical improvement that saved company costs or developer time.`,
      `What are the key features of an inclusive, productive engineering culture, and how do you contribute to it?`,
      `How do you document your code, APIs, and system architectures to ensure other developers can easily ramp up?`,
      `Describe a time you made a technical mistake or bad design choice. What did you learn and how did you resolve it?`,
      `How do you prioritize task management and structure your daily workflow to be highly productive?`,
      `Discuss how you balance code modularity and abstraction: when is it better to build an abstraction vs keeping it simple?`,
      `What is your perspective on how developer tools (like AI coding assistants) will shape the role of software engineers in the future?`
    ];
  }

  // Adjust pool by focus area to mix in specialized questions
  if (focus === 'System Design' && pool.length > 3) {
    pool.splice(2, 0, `Can you explain how you would design a scalable, fault-tolerant notification microservice for a ${title} supporting millions of mobile alerts daily?`);
  } else if (focus === 'Communication' && pool.length > 3) {
    pool.splice(3, 0, `Can you describe a time you had to explain a complex technical issue or bottleneck to a non-technical business stakeholder? How did you frame it?`);
  } else if (focus === 'Leadership' && pool.length > 3) {
    pool.splice(2, 0, `As a ${difficulty} professional, how do you mentor junior team members, delegate tasks, and ensure code quality standards are maintained?`);
  }

  // Slice down to requested count
  return pool.slice(0, Math.min(qCount, pool.length));
};

export const InterviewBuilder = ({ onLaunchSandbox, onSaveTemplate }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [focusArea, setFocusArea] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Mid');
  const [questionCount, setQuestionCount] = useState('5');
  const [language, setLanguage] = useState('en-IN');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationLogs, setGenerationLogs] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [newQuestionText, setNewQuestionText] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!jobTitle) return;

    setIsGenerating(true);
    setQuestions([]);
    setGenerationLogs([]);

    const logMessages = [
      `[09:00:01] [ORCHESTRATOR] Initializing Interview Generator Pipeline...`,
      `[09:00:01] [COMPILER] Analyzing job description for role: "${jobTitle}"`,
      `[09:00:02] [COMPILER] Detected core department profile: ${focusArea}`,
      `[09:00:02] [EVALUATOR] Extracting competency requirements (${difficulty} Level)...`,
      `[09:00:03] [RUBRIC] Mapping skillsets to Vani Adaptive evaluation templates...`,
      `[09:00:03] [TTS ENGINE] Selecting voice profiles for ${LANGUAGE_VOICES[language]}...`,
      `[09:00:04] [LLM] Generating ${questionCount} custom screening questions...`,
      `[09:00:04] [ORCHESTRATOR] Custom Interview package created successfully! [READY]`
    ];

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logMessages.length) {
        const nextLog = logMessages[logIndex];
        setGenerationLogs(prev => [...prev, nextLog]);
        logIndex++;
      } else {
        clearInterval(interval);
        const generated = generateMockQuestions(jobTitle, jobDescription, focusArea, difficulty, questionCount, language);
        setQuestions(generated);
        setIsGenerating(false);
      }
    }, 350);
  };

  const handleStartEdit = (index) => {
    setEditingIndex(index);
    setEditingText(questions[index]);
  };

  const handleSaveEdit = (index) => {
    const updated = [...questions];
    updated[index] = editingText;
    setQuestions(updated);
    setEditingIndex(null);
  };

  const handleDeleteQuestion = (index) => {
    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    setQuestions([...questions, newQuestionText.trim()]);
    setNewQuestionText('');
  };

  const handleTryInterview = () => {
    if (questions.length === 0) return;
    onLaunchSandbox({
      jobTitle: jobTitle || 'Custom Assessment Role',
      language,
      difficulty,
      questions
    });
  };

  const handleSaveTemplate = () => {
    if (questions.length === 0) return;
    onSaveTemplate({
      id: Date.now(),
      jobTitle: jobTitle || 'Custom Assessment Role',
      description: jobDescription,
      language,
      difficulty,
      focusArea,
      questions
    });
  };

  const handleShare = () => {
    setShowShareModal(true);
    setCopied(false);
  };

  const copyLinkToClipboard = () => {
    const cleanTitle = encodeURIComponent(jobTitle || 'Custom-Role');
    const mockUrl = `${window.location.origin}/?role=${cleanTitle}&lang=${language}&custom=true`;
    navigator.clipboard.writeText(mockUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }} className="animated-fadeIn">
      
      {/* Left panel: Form parameters */}
      <div className="glass-panel" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
        <div>
          <h3 style={{ fontSize: '20px', color: 'white', fontFamily: 'var(--font-title)', marginBottom: '6px' }}>Configure Custom Role</h3>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Enter details to compile custom voice assessments.
          </p>
        </div>

        <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: 'white', marginBottom: '6px' }}>JOB NAME / TITLE</label>
            <input
              type="text"
              placeholder="e.g. Lead Backend Engineer"
              required
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'rgba(0,0,0,0.3)',
                color: 'white',
                fontSize: '14px',
                fontFamily: 'var(--font-body)'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: 'white', marginBottom: '6px' }}>JOB DESCRIPTION</label>
            <textarea
              placeholder="Paste the job requirements... e.g. Node.js, systems architecture, clean APIs, etc."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              style={{
                width: '100%',
                minHeight: '80px',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'rgba(0,0,0,0.3)',
                color: 'white',
                fontSize: '13px',
                fontFamily: 'var(--font-body)',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: 'white', marginBottom: '6px' }}>FOCUS AREA</label>
              <select
                value={focusArea}
                onChange={(e) => setFocusArea(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: '#090518',
                  color: 'white',
                  fontSize: '13px'
                }}
              >
                <option value="Technical">Technical Logic</option>
                <option value="System Design">System Design</option>
                <option value="Communication">Communication</option>
                <option value="Leadership">Leadership</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: 'white', marginBottom: '6px' }}>DIFFICULTY</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: '#090518',
                  color: 'white',
                  fontSize: '13px'
                }}
              >
                <option value="Junior">Junior</option>
                <option value="Mid">Mid Level</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead / Staff</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: 'white', marginBottom: '6px' }}>QUESTIONS (3-20)</label>
              <input
                type="number"
                min="3"
                max="20"
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'rgba(0,0,0,0.3)',
                  color: 'white',
                  fontSize: '13px'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: 'white', marginBottom: '6px' }}>LANGUAGE</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: '#090518',
                  color: 'white',
                  fontSize: '13px'
                }}
              >
                {Object.entries(LANGUAGE_VOICES).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isGenerating || !jobTitle}
            className="btn-primary"
            style={{ marginTop: '10px', width: '100%', opacity: !jobTitle ? 0.6 : 1 }}
          >
            {isGenerating ? 'Compiling Parameters...' : 'Generate Voice Assessment'}
          </button>
        </form>
      </div>

      {/* Right panel: Live logs / Question editor */}
      <div className="glass-panel" style={{ padding: '25px', display: 'flex', flexDirection: 'column', minHeight: '450px' }}>
        
        {/* State 1: Empty state */}
        {!isGenerating && questions.length === 0 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', border: '1px solid rgba(99,102,241,0.2)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </div>
            <h4 style={{ fontSize: '18px', color: 'white', marginBottom: '8px' }}>No Active Interview Assessment</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: '1.6' }}>
              Fill in the job title and configuration on the left, then click **Generate Voice Assessment** to design a dynamic multi-lingual AI screening session.
            </p>
          </div>
        )}

        {/* State 2: Generating loader with console logs */}
        {isGenerating && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div className="spinner" style={{
                width: '24px',
                height: '24px',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                borderTop: '2px solid var(--primary-color)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <h4 style={{ fontSize: '16px', color: 'white' }}>Agentic Pipeline Orchestrator Running...</h4>
            </div>

            <div className="cyber-console" style={{ flex: 1, height: '300px', background: '#020108' }}>
              {generationLogs.map((log, idx) => (
                <div key={idx} className="log-entry" style={{ color: (log && log.includes('[READY]')) ? 'var(--success-color)' : '#00ff66' }}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* State 3: Generated list and Editor */}
        {!isGenerating && questions.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
            
            {/* Header with actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px' }}>
              <div>
                <h4 style={{ fontSize: '18px', color: 'white', fontFamily: 'var(--font-title)' }}>
                  Screening Questions ({questions.length})
                </h4>
                <div style={{ fontSize: '12px', color: 'var(--accent-color)', fontWeight: '600', marginTop: '2px' }}>
                  Role: {jobTitle} • {LANGUAGE_VOICES[language]}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={handleShare} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '12px', borderRadius: '8px' }}>
                  Share Link
                </button>
                <button onClick={handleSaveTemplate} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '12px', borderRadius: '8px' }}>
                  Save Template
                </button>
              </div>
            </div>

            {/* Questions Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '350px', overflowY: 'auto', paddingRight: '5px' }}>
              {questions.map((q, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(255, 255, 255, 0.01)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '10px',
                    padding: '12px 15px',
                    position: 'relative',
                    transition: 'all 0.2s'
                  }}
                >
                  {editingIndex === idx ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <textarea
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        style={{
                          width: '100%',
                          minHeight: '60px',
                          background: '#090518',
                          color: 'white',
                          border: '1px solid var(--primary-color)',
                          borderRadius: '6px',
                          padding: '8px',
                          fontSize: '13px',
                          fontFamily: 'var(--font-body)'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => setEditingIndex(null)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(idx)}
                          style={{ background: 'var(--primary-color)', border: 'none', color: 'white', borderRadius: '4px', padding: '4px 10px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: 'bold', textTransform: 'uppercase' }}>
                          Question {idx + 1}
                        </span>
                        
                        {/* Hover controls */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            onClick={() => handleStartEdit(idx)}
                            style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '11px' }}
                            title="Edit question"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => handleDeleteQuestion(idx)}
                            style={{ background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '11px' }}
                            title="Delete question"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                      <p style={{ fontSize: '13.5px', color: 'white', lineHeight: '1.5' }}>
                        "{q}"
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add New Question Row */}
            <form onSubmit={handleAddQuestion} style={{ display: 'flex', gap: '10px', borderTop: '1px solid var(--border-color)', paddingTop: '15px' }}>
              <input
                type="text"
                placeholder="Add custom question to this interview..."
                value={newQuestionText}
                onChange={(e) => setNewQuestionText(e.target.value)}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'rgba(0,0,0,0.3)',
                  color: 'white',
                  fontSize: '13px'
                }}
              />
              <button type="submit" className="btn-secondary" style={{ padding: '0 18px', borderRadius: '8px', fontSize: '13px' }}>
                Add
              </button>
            </form>

            {/* Action Banner */}
            <div
              style={{
                marginTop: '10px',
                background: 'rgba(99, 102, 241, 0.05)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '12px',
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '15px'
              }}
            >
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.4', maxWidth: '60%' }}>
                Launch this custom interview immediately in the candidate screen workspace simulator.
              </div>
              <button
                onClick={handleTryInterview}
                className="btn-primary"
                style={{ padding: '10px 20px', fontSize: '13px', whiteSpace: 'nowrap' }}
              >
                Try Interview as Candidate
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Share Modal Dialog */}
      {showShareModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(2, 1, 8, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="glass-panel animated-fadeInUp" style={{ padding: '30px', maxWidth: '480px', width: '90%' }}>
            <h4 style={{ fontSize: '20px', color: 'white', marginBottom: '10px' }}>Share Assessment Sandbox</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.5' }}>
              Copy the generated secure candidate sandbox link. Candidates who open this link will automatically start screening for the **{jobTitle}** role.
            </p>

            <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', marginBottom: '25px', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                {window.location.origin}/?role={encodeURIComponent(jobTitle || 'Custom-Role')}&lang={language}&custom=true
              </span>
              <button
                onClick={copyLinkToClipboard}
                style={{
                  background: copied ? 'var(--success-color)' : 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '6px 12px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  whiteSpace: 'nowrap'
                }}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <button onClick={() => setShowShareModal(false)} className="btn-secondary" style={{ width: '100%', padding: '10px 0', fontSize: '13px' }}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
