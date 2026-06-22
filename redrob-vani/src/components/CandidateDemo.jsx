import React, { useState, useEffect, useRef } from 'react';

import QUESTIONS from './questions.json';

const LANGUAGES = [
  { code: 'en-IN', name: 'English (India)', native: 'English' },
  { code: 'hi-IN', name: 'Hindi (हिंदी)', native: 'हिंदी' },
  { code: 'ta-IN', name: 'Tamil (தமிழ்)', native: 'தமிழ்' },
  { code: 'te-IN', name: 'Telugu (తెలుగు)', native: 'తెలుగు' },
  { code: 'kn-IN', name: 'Kannada (ಕನ್ನಡ)', native: 'ಕನ್ನಡ' },
  { code: 'mr-IN', name: 'Marathi (मराठी)', native: 'मराठी' },
  { code: 'bn-IN', name: 'Bengali (বাংলা)', native: 'বাংলা' },
  { code: 'gu-IN', name: 'Gujarati (ગુજરાતી)', native: 'ગુજરાતી' },
  { code: 'ml-IN', name: 'Malayalam (മലയാളം)', native: 'മലയാളം' },
  { code: 'ur-IN', name: 'Urdu (اردو)', native: 'اردو' }
];

export const CandidateDemo = ({ onComplete, onLog, customInterview }) => {
  const [stage, setStage] = useState('select-lang'); // 'select-lang', 'ready', 'talking', 'listening', 'submitting', 'finished'
  const [selectedLang, setSelectedLang] = useState('en-IN');
  const [selectedGender, setSelectedGender] = useState('female');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [history, setHistory] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [voices, setVoices] = useState([]);
  
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // Stop synthesis on unmount and setup voice loader
  useEffect(() => {
    if (synthRef.current) {
      const loadVoices = () => {
        setVoices(synthRef.current.getVoices());
      };
      loadVoices();
      if (synthRef.current.onvoiceschanged !== undefined) {
        synthRef.current.onvoiceschanged = loadVoices;
      }
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      if (window.activeAudio) {
        window.activeAudio.pause();
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const getQuestions = () => {
    if (customInterview && customInterview.questions) {
      return customInterview.questions;
    }
    return QUESTIONS[selectedLang] || QUESTIONS['en-IN'];
  };

  const handleStart = () => {
    const langName = LANGUAGES.find(l => l.code === selectedLang)?.name || selectedLang;
    onLog?.(`[SYSTEM] Initializing assessment node. Selected Language: ${langName}`);
    setStage('talking');
    speakQuestion(0);
  };

  const speakQuestion = (index) => {
    setIsSpeaking(true);
    const text = getQuestions()[index];

    // Bypass loading local mp3 for custom interviews
    if (customInterview) {
      onLog?.(`[VANI VOX] Custom interview detected. Playing text via real-time browser TTS engine...`);
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      fallbackSpeechSynthesis(text, index);
      return;
    }

    const localAudioPath = `/audio/${selectedLang}_${selectedGender}_q${index}.mp3`;
    onLog?.(`[VANI TTS] Loading local neural audio asset for Question ${index + 1} (${selectedLang} - ${selectedGender})...`);
    
    // Stop any ongoing web speech synthesis
    if (synthRef.current) {
      synthRef.current.cancel();
    }

    // Stop active audio play if any
    if (window.activeAudio) {
      window.activeAudio.pause();
    }

    onLog?.(`[VANI TTS] Playing local file: ${localAudioPath}`);
    const audio = new Audio(localAudioPath);
    window.activeAudio = audio;

    audio.onended = () => {
      onLog?.(`[VANI TTS] Local audio playback complete.`);
      setIsSpeaking(false);
      startListening();
    };

    audio.onerror = (e) => {
      onLog?.(`[VANI WARNING] Local audio asset failed to load. Initializing standard system SpeechSynthesis fallback...`);
      fallbackSpeechSynthesis(text, index);
    };

    audio.play().catch(err => {
      onLog?.(`[VANI WARNING] Autoplay blocked or asset failed. Initializing standard system SpeechSynthesis fallback...`);
      fallbackSpeechSynthesis(text, index);
    });
  };

  const selectGenderedVoice = (allVoices, langPrefix, gender) => {
    const langVoices = allVoices.filter(v => 
      v.lang.toLowerCase().replace('_', '-').startsWith(langPrefix.toLowerCase())
    );

    if (langVoices.length === 0) return null;

    const femaleKeywords = ['female', 'woman', 'girl', 'heera', 'kalpana', 'zira', 'hazel', 'susan', 'haruka', 'ananya', 'swara', 'neerja', 'shruti', 'valluvar', 'priya', 'kiran', 'google'];
    const maleKeywords = ['male', 'man', 'boy', 'david', 'ravi', 'mark', 'george', 'hemant', 'sabarish', 'hari', 'microsoft'];

    let match = null;
    if (gender === 'female') {
      match = langVoices.find(v => {
        const nameLower = v.name.toLowerCase();
        return femaleKeywords.some(kw => nameLower.includes(kw));
      }) || langVoices.find(v => {
        const nameLower = v.name.toLowerCase();
        return !maleKeywords.some(kw => nameLower.includes(kw));
      });
    } else {
      match = langVoices.find(v => {
        const nameLower = v.name.toLowerCase();
        return maleKeywords.some(kw => nameLower.includes(kw));
      }) || langVoices.find(v => {
        const nameLower = v.name.toLowerCase();
        return !femaleKeywords.some(kw => nameLower.includes(kw));
      });
    }

    return match || langVoices[0];
  };

  const fallbackSpeechSynthesis = (text, index) => {
    const currentVoices = voices.length > 0 ? voices : synthRef.current.getVoices();
    const targetLangCode = selectedLang.split('-')[0];
    const matchingVoice = selectGenderedVoice(currentVoices, targetLangCode, selectedGender);

    let utterance;
    if (matchingVoice) {
      onLog?.(`[VANI VOX] Native voice engine found: '${matchingVoice.name}'. Speaking regional voice.`);
      utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = matchingVoice;
      utterance.lang = selectedLang;
    } else {
      // Use the provided text if custom, else fallback to standard english question
      const fallbackText = customInterview ? text : (QUESTIONS['en-IN'][index] || text);
      onLog?.(`[VANI VOX] Native voice engine not found. Synthesizing text: "${fallbackText.substring(0, 45)}..."`);
      utterance = new SpeechSynthesisUtterance(fallbackText);
      const englishVoice = selectGenderedVoice(currentVoices, 'en', selectedGender);
      if (englishVoice) {
        utterance.voice = englishVoice;
        utterance.lang = englishVoice.lang;
      }
    }
    
    utterance.onend = () => {
      setIsSpeaking(false);
      startListening();
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      startListening();
    };

    synthRef.current.speak(utterance);
  };

  const startListening = () => {
    setStage('listening');
    setTranscript('');
    setIsListening(true);
    onLog?.(`[VANI STT] Opening speech recognition input stream...`);
    
    // Initialize Web Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = true;
      rec.lang = selectedLang;

      rec.onresult = (event) => {
        const text = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        setTranscript(text);
        onLog?.(`[VANI STT] Live chunk: "${text}"`);
      };

      rec.onend = () => {
        setIsListening(false);
        onLog?.(`[VANI STT] Input stream closed.`);
      };

      recognitionRef.current = rec;
      rec.start();
    } else {
      // Fallback: Simulated user typing / speech simulation
      onLog?.(`[VANI SYSTEM] Web SpeechRecognition API not supported. Initializing simulated keyboard input stream...`);
      let phrases = [
        "Hello, I am Rakesh Nului, a passionate software developer. My core objectives are to build scalable, AI-native platforms and solve complex distributed systems problems. Redrob's mission to transform recruitment with AI aligns perfectly with my aspirations.",
        "I have a solid background in full-stack web development and database management. The most complex system I built was a microservices dashboard that processed real-time events using Kafka and Redis.",
        "If a critical database bug appears right before a client demo, my immediate step is to isolate the issue. Then, I would notify the team lead, roll back to the last stable state or apply a verified hotfix.",
        "When I disagree with a senior developer, I schedule a brief discussion to walk through our trade-offs. I present benchmarks or documentation to support my case. If they still prefer their approach, I respect their seniority.",
        "To scale under a 10x traffic spike, I would first check our APM logs to identify if CPU, memory, or database connections are the bottleneck. I would enable auto-scaling, increase database read-replicas, and introduce Redis caching.",
        "I balance clean code and deadlines by practicing incremental refactoring. I build a clean, modular foundation. If we must cut corners for a tight delivery, I document technical debt and schedule a refactoring sprint right after launch.",
        "For a credential leak, I would immediately revoke the compromised keys, rotate all credentials, purge git history using git-filter-repo, audit access logs, and conduct a retrospective to ensure it doesn't happen again.",
        "I continuously learn by reading research preprints on arXiv, building toy projects with new models, and participating in tech hackathons. I also follow newsletters and official documentation for framework updates.",
        "In my past experience, we had a bottleneck where UI tickets were blocked in QA. I collaborated with the PM to refine acceptance criteria and built automated E2E tests with Playwright, reducing the QA cycle significantly.",
        "I am excited about Redrob because they are pioneering AI-native assessments that solve candidate drops. AI will make recruitment completely bias-free and skills-first, matching candidates based on verified capability.",
        "To optimize API response time, I would trace database execution plans, implement query caching using Redis, optimize network payloads with compression, and minimize third-party API waits by moving them to background workers.",
        "When choosing between SQL and NoSQL, I analyze the schema flexibility and transaction requirements. SQL is perfect for ACID compliance and complex relationships, whereas NoSQL scales horizontally for semi-structured data.",
        "I build robust microservices by containerizing them in Docker and deploying on Kubernetes. This guarantees configuration consistency across development, testing, staging, and production environments.",
        "For CI/CD pipelines, I configure automatic syntax checks, security scans, unit tests, and canary deployment phases to safely deliver incremental changes without client-facing disruptions.",
        "I prevent common security vulnerabilities by strictly sanitizing and parameterizing all user inputs, enabling HTTPS-only communication, and configuring strict Content Security Policy headers on the frontend.",
        "To isolate memory leaks in production, I would generate heap dumps during load testing, analyze object retention paths using Chrome DevTools or memory profiling software, and ensure proper closure cleanup.",
        "I believe in maintaining a collaborative, positive team culture where code reviews are structured as constructive pair-programming lessons rather than critical gates.",
        "I write detailed, readable OpenAPI/Swagger documentation for all endpoint routes, and compile architecture guidelines to help new developers get up to speed quickly.",
        "When deadlines are exceptionally tight, I focus on building a robust, fully working minimal implementation. I clearly label future optimization sections with TODO comments to revisit during refactoring sprints.",
        "My career aspirations are to grow into a senior staff architect role where I can design high-throughput data platforms, mentor junior engineers, and champion modern dev standards."
      ];
      let phrase = phrases[currentQIndex] || "I believe the key to resolving this challenge is to break down requirements into clear sub-tasks, write clean modular logic, construct comprehensive test cases, and verify scalability under high concurrent user load.";
      let i = 0;
      const interval = setInterval(() => {
        if (i < phrase.length) {
          const char = phrase.charAt(i);
          setTranscript(prev => prev + char);
          i += 3; // speed up typing
        } else {
          clearInterval(interval);
          setIsListening(false);
          onLog?.(`[VANI SYSTEM] Simulated input stream completed.`);
        }
      }, 50);
    }
  };

  const handleNext = () => {
    const finalAnswer = transcript || "Simulated candidate response for testing purposes.";
    const currentQ = getQuestions()[currentQIndex];
    onLog?.(`[VANI EVALUATOR] Received response for Question ${currentQIndex + 1}. Evaluating candidate metrics...`);
    const newHistory = [...history, { question: currentQ, answer: finalAnswer }];
    setHistory(newHistory);

    if (currentQIndex < getQuestions().length - 1) {
      const nextIndex = currentQIndex + 1;
      setCurrentQIndex(nextIndex);
      setStage('talking');
      speakQuestion(nextIndex);
    } else {
      onLog?.(`[VANI CORE] Screening session completed. Packing transcripts...`);
      setStage('submitting');
      setTimeout(() => {
        setStage('finished');
        if (onComplete) {
          onComplete(newHistory, selectedLang, selectedGender);
        }
      }, 3000);
    }
  };

  return (
    <div style={{ padding: '30px', color: 'white', maxWidth: '650px', margin: '0 auto' }} className="glass-panel animated-fadeIn">
      {stage === 'select-lang' && (
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '15px', fontFamily: 'var(--font-title)' }}>Choose Assessment Language</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '14px' }}>
            Redrob Vani supports 30+ Indian languages. Select your preferred language to begin the interactive voice pre-screening.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '20px' }}>
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code)}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: selectedLang === lang.code ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                  background: selectedLang === lang.code ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                <span>{lang.name}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>{lang.native}</span>
              </button>
            ))}
          </div>

          <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginBottom: '25px', textAlign: 'left' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: 'white', textAlign: 'center' }}>Select AI Interviewer Voice Gender</div>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              {['female', 'male'].map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '8px',
                    border: selectedGender === g ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    background: selectedGender === g ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    textTransform: 'capitalize',
                    transition: 'all 0.2s',
                    flex: 1
                  }}
                >
                  {g === 'female' ? '👩 Female Voice' : '👨 Male Voice'}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setStage('ready')} className="btn-primary" style={{ width: '100%' }}>
            Proceed to Assessment Setup
          </button>
        </div>
      )}

      {stage === 'ready' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" x2="12" y1="19" y2="22"/>
            </svg>
          </div>
          <h3 style={{ fontSize: '22px', marginBottom: '10px', fontFamily: 'var(--font-title)' }}>Ready to Speak?</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
            We will conduct a comprehensive {getQuestions().length}-question screening evaluating deep technical, system design, and behavioral competency. Please make sure you are in a quiet room, enable microphone permissions, and answer naturally.
          </p>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '30px', textAlign: 'left' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '5px' }}>Job Role:</div>
            <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>
              {customInterview ? customInterview.jobTitle : "Software Engineer Intern / Associate"}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '5px' }}>Interview Language:</div>
            <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px' }}>{LANGUAGES.find(l => l.code === selectedLang)?.name}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '5px' }}>Voice Profile:</div>
            <div style={{ fontSize: '15px', fontWeight: '600', textTransform: 'capitalize' }}>{selectedGender} Voice</div>
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button onClick={() => setStage('select-lang')} className="btn-secondary" style={{ flex: 1 }}>Back</button>
            <button onClick={handleStart} className="btn-primary" style={{ flex: 2 }}>Start Interview</button>
          </div>
        </div>
      )}

      {(stage === 'talking' || stage === 'listening') && (
        <div>
          {/* Interview Progress Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-color)' }}>Redrob Vani Live Assessment</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Question {currentQIndex + 1} of {getQuestions().length}</div>
          </div>

          {/* AI Voice State Visualizer */}
          <div style={{ height: '140px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '30px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '20px', position: 'relative' }}>
            {stage === 'talking' ? (
              <>
                <div className="voice-pulse-container" style={{ display: 'flex', gap: '5px', height: '40px', alignItems: 'center', marginBottom: '15px' }}>
                  {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                    <div
                      key={bar}
                      style={{
                        width: '4px',
                        height: '100%',
                        background: 'var(--accent-gradient)',
                        borderRadius: '2px',
                        animation: 'voiceBar 1.2s ease-in-out infinite alternate',
                        animationDelay: `${bar * 0.15}s`
                      }}
                    />
                  ))}
                </div>
                <div style={{ color: 'var(--accent-color)', fontSize: '13px', fontWeight: '600', letterSpacing: '0.05em' }}>AI INTERVIEWER SPEAKING...</div>
              </>
            ) : (
              <>
                <div className="mic-glow" style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: isListening ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: isListening ? '2px solid var(--success-color)' : '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '15px',
                  animation: isListening ? 'pulse-glow 2s infinite' : 'none'
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isListening ? 'var(--success-color)' : 'var(--text-secondary)'} strokeWidth="2">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  </svg>
                </div>
                <div style={{ color: isListening ? 'var(--success-color)' : 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', letterSpacing: '0.05em' }}>
                  {isListening ? 'LISTENING (PLEASE SPEAK NOW)' : 'PROCESSING SPEECH...'}
                </div>
              </>
            )}

            <style>
              {`
                @keyframes voiceBar {
                  0% { height: 10%; }
                  100% { height: 100%; }
                }
              `}
            </style>
          </div>

          {/* Prompt */}
          <div style={{ minHeight: '80px', marginBottom: '25px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Interviewer Question:</div>
            <p style={{ fontSize: '17px', lineHeight: '1.5', fontWeight: '500', color: 'white' }}>
              {getQuestions()[currentQIndex]}
            </p>
          </div>

          {/* Transcript / Answer Area */}
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '15px', minHeight: '120px', marginBottom: '25px', position: 'relative' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '5px', textTransform: 'uppercase' }}>Speech-to-Text Transcript:</div>
            <p style={{ fontSize: '15px', lineHeight: '1.6', color: transcript ? 'white' : 'var(--text-muted)', fontStyle: transcript ? 'normal' : 'italic' }}>
              {transcript || "Speak or wait... your response will automatically transcribe here."}
            </p>
          </div>

          {/* Submit / Skip / Continue */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Powered by Redrob LLM Translate & Evaluation Pipeline
            </div>
            <button
              onClick={handleNext}
              disabled={isSpeaking}
              className="btn-primary"
              style={{
                background: isSpeaking ? 'var(--text-muted)' : 'var(--primary-gradient)',
                opacity: isSpeaking ? 0.6 : 1,
                cursor: isSpeaking ? 'not-allowed' : 'pointer'
              }}
            >
              {currentQIndex === getQuestions().length - 1 ? 'Finish & Analyze' : 'Next Question'}
            </button>
          </div>
        </div>
      )}

      {stage === 'submitting' && (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <div className="spinner" style={{
            width: '50px',
            height: '50px',
            border: '3px solid rgba(255, 255, 255, 0.1)',
            borderTop: '3px solid var(--primary-color)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px auto'
          }} />
          <h3 style={{ fontSize: '20px', marginBottom: '10px', fontFamily: 'var(--font-title)' }}>Syncing with Redrob Core...</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Transcribing voice dynamics, evaluating answers against JDs, and issuing accomplishment badges.
          </p>
          <style>
            {`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}
          </style>
        </div>
      )}

      {stage === 'finished' && (
        <div style={{ textAlign: 'center' }}>
          {/* Badge Showcase */}
          <div style={{ width: '130px', height: '130px', background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 80%)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', position: 'relative' }}>
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid rgba(255, 255, 255, 0.2)'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <span style={{ fontSize: '8px', textTransform: 'uppercase', color: 'white', fontWeight: 'bold', letterSpacing: '0.1em', marginTop: '6px' }}>VANI VERIFIED</span>
            </div>
            {/* Pulsing ring */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              right: '20px',
              bottom: '20px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '50%',
              animation: 'pulse-glow 2s infinite'
            }} />
          </div>

          <h3 style={{ fontSize: '24px', marginBottom: '10px', fontFamily: 'var(--font-title)', color: 'var(--success-color)' }}>Screening Complete!</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '25px', fontSize: '14px', lineHeight: '1.6' }}>
            Congratulations! You have completed the voice pre-screening. The Redrob system has evaluated your core competencies and published a verified **"Redrob Vani: {customInterview ? customInterview.jobTitle : "Software Engineering (Associate)"}"** badge to your profile.
          </p>

          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '15px', textAlign: 'left', marginBottom: '30px' }}>
            <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>Verified Accomplishment Badge Details:</div>
            <ul style={{ paddingLeft: '15px', color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.7' }}>
              <li><strong>Badge ID:</strong> RRV-SE-2026-92841</li>
              <li><strong>Job Role:</strong> {customInterview ? customInterview.jobTitle : "Software Engineer Intern / Associate"}</li>
              <li><strong>Core Skill:</strong> {customInterview ? customInterview.difficulty + " Competencies" : "System Design, Conflict Handling, Communication"}</li>
              <li><strong>Language Evaluated:</strong> {LANGUAGES.find(l => l.code === selectedLang)?.name}</li>
              <li><strong>Voice Profile:</strong> {selectedGender.toUpperCase()} Voice</li>
              <li><strong>Credentials Link:</strong> <span style={{ color: 'var(--primary-color)' }}>redrob.io/credentials/verify/RRV-SE-2026-92841</span></li>
            </ul>
          </div>

          <button onClick={() => setStage('select-lang')} className="btn-secondary" style={{ width: '100%' }}>
            Retake Assessment Simulator
          </button>
        </div>
      )}
    </div>
  );
};
