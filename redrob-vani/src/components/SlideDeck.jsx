import React, { useState } from 'react';
import {
  WorkflowDiagram,
  AILogicDiagram,
  SystemArchitectureDiagram,
  DataContextDiagram,
  EcosystemIntegrationDiagram
} from './Diagrams';

export const SlideDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Cover
    {
      title: "AI Systems & Workflow Innovation Challenge",
      subtitle: "INDIA.RUNS Track 1 Ideathon Submission",
      content: (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <div style={{ display: 'inline-block', padding: '6px 12px', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '20px', color: 'var(--primary-color)', fontSize: '12px', fontWeight: 'bold', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            PROPOSED SOLUTION CONCEPT
          </div>
          <h2 style={{ fontSize: '42px', fontWeight: '800', fontFamily: 'var(--font-title)', marginBottom: '10px', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            REDROB VANI
          </h2>
          <h3 style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '40px', fontWeight: '500' }}>
            AI-Native Multi-Lingual Voice Pre-Screening & Adaptive Assessment System
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', maxWidth: '600px', margin: '0 auto', textAlign: 'left', borderTop: '1px solid var(--border-color)', paddingTop: '30px' }}>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Team Name:</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>Rocky's team</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Team Members:</div>
              <div style={{ fontSize: '15px', fontWeight: 'bold', lineHeight: '1.4' }}>Rakesh Nului</div>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Problem Statement:</div>
              <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.5' }}>
                Hiring at scale in India suffers from high candidate drop-offs, language exclusion in Tier 2/3 cities, and resume keyword spamming. Recruiter sourcing is manual, high-friction, and fails to identify actual capability.
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 2: Problem Definition
    {
      title: "1. Problem Definition",
      subtitle: "The hurdles of screening at scale in India",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '18px', color: 'var(--accent-color)', marginBottom: '15px' }}>The Recruitment Bottleneck</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <strong style={{ color: 'white', display: 'block', marginBottom: '4px' }}>What problem are you solving?</strong>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Traditional screening relies on keyword-stuffed resumes and rigid, cold Multiple Choice Question (MCQ) assessments. These result in high drop-offs (60%+) and fail to test soft skills, conversational competence, or contextual adaptation.
                </span>
              </div>
              <div>
                <strong style={{ color: 'white', display: 'block', marginBottom: '4px' }}>Who experiences this problem?</strong>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Recruiters and hiring managers sorting through thousands of profiles daily, and job seekers (especially in Tier 2/3 India) who have strong practical skills but lack the resume writing or English fluency to pass keyword ATS.
                </span>
              </div>
            </div>
          </div>
          
          <div style={{ background: 'rgba(236,72,153,0.02)', border: '1px solid rgba(236,72,153,0.1)', padding: '20px', borderRadius: '12px' }}>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '12px' }}>Why is the current approach insufficient?</h5>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.6' }}>
              <li><strong>ATS Keyword Obsession:</strong> Filters out non-traditional candidates and prioritizes credentials over competency.</li>
              <li><strong>High Dropout Rates:</strong> Boring 60-minute coding/MCQ tests alienate top-tier interactive talent.</li>
              <li><strong>Vernacular Barrier:</strong> Non-English speakers representing major target talent pools are immediately excluded.</li>
              <li><strong>Lack of Soft-Skill Capture:</strong> A static sheet cannot gauge client readiness, voice confidence, or real-time problem resolution.</li>
            </ul>
          </div>
        </div>
      )
    },
    // Slide 3: Opportunity & Vision
    {
      title: "2. Opportunity & Vision",
      subtitle: "Unlocking the potentials of India's talent pipeline",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)', padding: '20px', borderRadius: '12px' }}>
            <h4 style={{ fontSize: '17px', color: 'var(--primary-color)', marginBottom: '12px', fontWeight: 'bold' }}>Why is this an important opportunity?</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.6' }}>
              <li><strong>Demographic Dividend:</strong> India has over 500M+ young, mobile-first job seekers, heavily active in vernacular messaging (WhatsApp).</li>
              <li><strong>Voice-First Trend:</strong> Vernacular voice commands and audio notes have become the dominant mode of communication.</li>
              <li><strong>Recruitment Savings:</strong> Reducing pre-screening cycles by 90% translates to millions of engineering/recruiter hours saved.</li>
            </ul>
          </div>
          
          <div style={{ background: 'rgba(16,185,129,0.02)', border: '1px solid rgba(16,185,129,0.1)', padding: '20px', borderRadius: '12px' }}>
            <h4 style={{ fontSize: '17px', color: 'var(--success-color)', marginBottom: '12px', fontWeight: 'bold' }}>What future state are you enabling?</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.6' }}>
              <li><strong>Frictionless Sourcing:</strong> Candidates are engaged instantly in their preferred native language (e.g. Hindi, Tamil, Telugu).</li>
              <li><strong>Dynamic Evaluation:</strong> Assessment questions morph in real-time based on candidate answers to find their upper ceiling.</li>
              <li><strong>Verifiable Credentials:</strong> Top-performers receive cryptographic Redrob Accomplishment Badges, standardizing skill sets across the industry.</li>
            </ul>
          </div>
        </div>
      )
    },
    // Slide 4: Solution Overview
    {
      title: "3. Solution Overview",
      subtitle: "Introducing Redrob Vani: Voice-first Pre-screening & Adaptive Assessment",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '17px', color: 'white', marginBottom: '10px' }}>What is the proposed solution?</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '20px' }}>
              <strong>Redrob Vani</strong> is an AI-native conversational pre-screening voice bot. It automatically reaches out to candidates (via WhatsApp/SMS), launches a 5-minute interactive voice portal in their local Indian language, dynamically assesses competency, translates transcripts, and publishes accomplishments directly into Redrob's profile ecosystem.
            </p>

            <h4 style={{ fontSize: '17px', color: 'white', marginBottom: '10px' }}>Which existing Redrob capability does it build upon?</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Vani integrates directly with **Redrob's Talent Discovery Database** (to source profiles), feeds into **Redrob's Candidate Ranking Engine**, and issues verified **Redrob Accomplishment Badges** directly to user profiles, establishing a reliable, verified credential layer.
            </p>
          </div>

          <div style={{ background: 'rgba(236,72,153,0.03)', border: '1px solid rgba(236,72,153,0.15)', padding: '20px', borderRadius: '12px' }}>
            <h4 style={{ fontSize: '16px', color: 'var(--accent-color)', marginBottom: '12px', fontWeight: 'bold' }}>AI-Native vs. AI-Assisted</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', lineHeight: '1.5' }}>
              <div>
                <strong style={{ color: 'white' }}>AI-Assisted (Traditional):</strong>
                <div style={{ color: 'var(--text-secondary)' }}>Using an LLM to write questions, but hosting them in a static form where all candidates get the same 3 text questions.</div>
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
                <strong style={{ color: 'white' }}>AI-Native (Redrob Vani):</strong>
                <div style={{ color: 'var(--text-secondary)' }}>The entire conversation is a live audio loop managed by an orchestration agent. The agent dynamically generates questions based on previous answers, transcribes/translates native languages, and measures soft-skills directly from voice metrics.</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 5: User Journey / Workflow Diagram
    {
      title: "4. User Journey & Workflow",
      subtitle: "Frictionless voice interaction flow",
      content: (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '15px', textAlign: 'center' }}>
            Interactive flow from recruiter setup to WhatsApp outreach, voice screening, credentialing, and candidate ranking.
          </p>
          <WorkflowDiagram />
        </div>
      )
    },
    // Slide 6: AI Logic & Decision Flow
    {
      title: "5. AI Logic & Decision Flow",
      subtitle: "Multi-agent loop managing the candidate screening session",
      content: (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '15px', textAlign: 'center' }}>
            Real-time loop translating speech, scoring competencies against job rubrics, and dynamically adapting question difficulty.
          </p>
          <AILogicDiagram />
        </div>
      )
    },
    // Slide 7: System Architecture
    {
      title: "6. System Architecture",
      subtitle: "Scalable modular backend built on the Redrob infrastructure",
      content: (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '15px', textAlign: 'center' }}>
            Layered architecture from client endpoints to multi-agent orchestrator, speech services, and database persistence.
          </p>
          <SystemArchitectureDiagram />
        </div>
      )
    },
    // Slide 8: Data, Context & Intelligence Layer
    {
      title: "7. Data, Context & Intelligence",
      subtitle: "How information flows and context is injected",
      content: (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '15px', textAlign: 'center' }}>
            Flow of recruitment rubrics, candidate profiles, and live transcripts to fuel adaptive question generation.
          </p>
          <DataContextDiagram />
        </div>
      )
    },
    // Slide 9: Scalability & Technical Feasibility
    {
      title: "8. Scalability & Technical Feasibility",
      subtitle: "Deploying Vani at national scale",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '30px' }}>
          <div>
            <h4 style={{ fontSize: '17px', color: 'var(--primary-color)', marginBottom: '12px' }}>Implementation Strategy</h4>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '15px' }}>
              Vani uses **Gemini 1.5 Flash** for low-latency reasoning and multi-lingual translation, combined with **Whisper** for speech-to-text. The session state is managed via Redis memory storage, maintaining latency under 1.2 seconds.
            </p>
            <h4 style={{ fontSize: '17px', color: 'var(--success-color)', marginBottom: '10px' }}>Scaling the System</h4>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Audio chunks are streamed and transcribed in parallel. By running lightweight serverless APIs for TTS/STT, the system handles concurrent sessions with linear scaling costs.
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', padding: '20px', borderRadius: '12px' }}>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '12px' }}>Technical Challenges & Mitigations</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', lineHeight: '1.5' }}>
              <div>
                <strong style={{ color: 'white' }}>1. Indian Accents & Vernacular Slang:</strong>
                <div style={{ color: 'var(--text-secondary)' }}>Mitigation: Fine-tune transcription layers on Redrob's localized professional dataset containing regional terms and accents.</div>
              </div>
              <div>
                <strong style={{ color: 'white' }}>2. Low Network Bandwidth (3G/4G):</strong>
                <div style={{ color: 'var(--text-secondary)' }}>Mitigation: Support seamless degradation to voice-note recordings (async upload) or text fallback mode over standard SMS.</div>
              </div>
              <div>
                <strong style={{ color: 'white' }}>3. Real-time Audio Latency:</strong>
                <div style={{ color: 'var(--text-secondary)' }}>Mitigation: Implement voice activity detection (VAD) on client-side to minimize network payload.</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 10: Redrob Ecosystem Integration
    {
      title: "9. Redrob Ecosystem Integration",
      subtitle: "Strengthening the Redrob product network effects",
      content: (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '15px', textAlign: 'center' }}>
            Visual mapping of how Vani connects sourcing, verification, screening, badging, and ATS candidate ranking.
          </p>
          <EcosystemIntegrationDiagram />
        </div>
      )
    },
    // Slide 11: Impact & Success Metrics
    {
      title: "10. Impact & Success Metrics",
      subtitle: "Measurable improvements for recruiters and candidates",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '17px', color: 'white', marginBottom: '12px' }}>Key Expected Outcomes</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
              <div style={{ background: 'rgba(99,102,241,0.05)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(99,102,241,0.1)' }}>
                <div style={{ fontSize: '26px', fontWeight: '800', color: 'var(--primary-color)', fontFamily: 'var(--font-title)' }}>75%</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Reduction in Time-to-Screen</div>
              </div>
              <div style={{ background: 'rgba(236,72,153,0.05)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(236,72,153,0.1)' }}>
                <div style={{ fontSize: '26px', fontWeight: '800', color: 'var(--accent-color)', fontFamily: 'var(--font-title)' }}>3x</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Candidate Response Rates</div>
              </div>
              <div style={{ background: 'rgba(16,185,129,0.05)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.1)' }}>
                <div style={{ fontSize: '26px', fontWeight: '800', color: 'var(--success-color)', fontFamily: 'var(--font-title)' }}>90%</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Accurate Soft-skill Mapping</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '26px', fontWeight: '800', color: 'white', fontFamily: 'var(--font-title)' }}>₹0</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Additional Proctoring Overhead</div>
              </div>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', padding: '20px', borderRadius: '12px' }}>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '12px' }}>Value Proposition</h5>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.6' }}>
              <li><strong>For Candidates:</strong> Frictionless, accessible screening. No code assessments or typing. Complete evaluation naturally in local languages.</li>
              <li><strong>For Recruiters:</strong> Eliminates resume fraud. Focuses interviews on pre-vetted, high-potential candidates.</li>
              <li><strong>For Redrob:</strong> Creates an lock-in loop with verified badges and expands user base to non-English speaking markets.</li>
            </ul>
          </div>
        </div>
      )
    },
    // Slide 12: Future Roadmap
    {
      title: "11. Future Roadmap",
      subtitle: "Evolution of the Redrob Vani ecosystem over 2-3 years",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div style={{ background: 'rgba(99,102,241,0.03)', border: '1px solid rgba(99,102,241,0.1)', padding: '20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '11px', background: 'rgba(99,102,241,0.1)', color: 'var(--primary-color)', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', alignSelf: 'flex-start' }}>PHASE 1: 0-6 MONTHS</span>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', color: 'white' }}>Core Launch</h5>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Deploy Vani integration for English and Hindi on Redrob web dashboards. Core screening agent launch for technology and customer success roles.
            </p>
          </div>

          <div style={{ background: 'rgba(236,72,153,0.03)', border: '1px solid rgba(236,72,153,0.1)', padding: '20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '11px', background: 'rgba(236,72,153,0.1)', color: 'var(--accent-color)', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', alignSelf: 'flex-start' }}>PHASE 2: 6-18 MONTHS</span>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', color: 'white' }}>Interactive Roleplay</h5>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Introduce live client-simulation roleplays (e.g. handling a simulated angry customer voice agent). Expand to support 30+ regional languages.
            </p>
          </div>

          <div style={{ background: 'rgba(16,185,129,0.03)', border: '1px solid rgba(16,185,129,0.1)', padding: '20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '11px', background: 'rgba(16,185,129,0.1)', color: 'var(--success-color)', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', alignSelf: 'flex-start' }}>PHASE 3: 18-36 MONTHS</span>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', color: 'white' }}>Agentic Groups</h5>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Launch multi-candidate interactive panels and group discussions supervised by AI auditor agents. Seamless HR tech pipeline integrations.
            </p>
          </div>
        </div>
      )
    },
    // Slide 13: Voice Evaluation Pipeline
    {
      title: "12. Voice Evaluation Pipeline",
      subtitle: "Acoustic & Semantic Signal Processing in Redrob Vani",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '17px', color: 'var(--primary-color)', marginBottom: '12px' }}>Signal & Competency Processing Layers</h4>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '15px' }}>
              Redrob Vani splits evaluation into three distinct layers to ensure high reliability, zero regional accents bias, and low latency:
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.5' }}>
              <li><strong>Local Neural TTS Engine:</strong> Serving edge-synthesized regional voices (Mohan, Midhun, Aarohi) from local audio caches to bypass network latency and deliver highly fluent, human-like pronunciation.</li>
              <li><strong>Whisper Vernacular STT:</strong> Stream audio snippets in real-time to transcribe spoken languages into high-fidelity Unicode text, capturing localized Indian slang.</li>
              <li><strong>Gemini Translation & Rubric Matching:</strong> Translate transcripts into English and feed them to our evaluator models to score code design, technical accuracy, and domain competence against custom job rubrics.</li>
            </ul>
          </div>
          
          <div style={{ background: 'rgba(99,102,241,0.03)', border: '1px solid rgba(99,102,241,0.15)', padding: '20px', borderRadius: '12px' }}>
            <h5 style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '12px', color: 'white' }}>Key Metrics Tracked</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <div>
                <strong style={{ color: 'var(--accent-color)' }}>Speech Pace & Pause Analysis:</strong>
                <div style={{ color: 'var(--text-secondary)' }}>Identify Words Per Minute (WPM) and trace micro-hesitations to evaluate candidate confidence.</div>
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '8px' }}>
                <strong style={{ color: 'var(--success-color)' }}>Code Logic Consistency:</strong>
                <div style={{ color: 'var(--text-secondary)' }}>Check whether candidate answers contain logical flaws, invalid database strategies, or incorrect architectures.</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 14: Verification & Fraud Prevention
    {
      title: "13. Verification & Fraud Prevention",
      subtitle: "Securing the voice screening process",
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div style={{ background: 'rgba(236,72,153,0.02)', border: '1px solid rgba(236,72,153,0.1)', padding: '20px', borderRadius: '12px' }}>
            <h4 style={{ fontSize: '17px', color: 'var(--accent-color)', marginBottom: '12px', fontWeight: 'bold' }}>Active Fraud Mitigation</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.6' }}>
              <li><strong>Acoustic Fingerprinting:</strong> Hash voice frequency signatures during the call to verify that the same person is answering all questions, preventing proxy candidates.</li>
              <li><strong>Tab Activity Telemetry:</strong> Track browser focus events. If a candidate leaves the tab or switches apps to lookup answers, the proctoring engine flags suspicious activity.</li>
              <li><strong>Syntactic Plagiarism Check:</strong> Compare the candidate's transcribed code descriptions against common web answers and LLM responses in real-time.</li>
            </ul>
          </div>
          
          <div style={{ background: 'rgba(16,185,129,0.02)', border: '1px solid rgba(16,185,129,0.1)', padding: '20px', borderRadius: '12px' }}>
            <h4 style={{ fontSize: '17px', color: 'var(--success-color)', marginBottom: '12px', fontWeight: 'bold' }}>Cryptographic Credentialing</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'var(--text-secondary)', paddingLeft: '15px', lineHeight: '1.6' }}>
              <li><strong>Redrob Accomplishment Badges:</strong> Upon passing, a cryptographic hash representing the candidate's scores and language is written to the Redrob Verification Registry.</li>
              <li><strong>Sovereign Credentials:</strong> Candidates can share their unique verification URL on LinkedIn or resumes. Recruiters can verify authenticity with one click.</li>
              <li><strong>Zero-Trust Sourcing:</strong> Let hiring managers filter candidates directly by verified badges, bypassing resume vetting entirely.</li>
            </ul>
          </div>
        </div>
      )
    }
  ];

  const handleNextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '520px' }}>
      {/* Slide Content wrapper */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: '800', color: 'white', fontFamily: 'var(--font-title)' }}>
            {slides[currentSlide].title}
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '2px' }}>
            {slides[currentSlide].subtitle}
          </p>
        </div>

        <div className="animated-fadeInUp" key={currentSlide} style={{ minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {slides[currentSlide].content}
        </div>
      </div>

      {/* Slide Navigation controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {slides.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: currentSlide === idx ? 'var(--primary-color)' : 'rgba(255,255,255,0.1)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={handlePrevSlide}
            disabled={currentSlide === 0}
            className="btn-secondary"
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              opacity: currentSlide === 0 ? 0.4 : 1,
              cursor: currentSlide === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            ← Previous
          </button>
          <button
            onClick={handleNextSlide}
            disabled={currentSlide === slides.length - 1}
            className="btn-primary"
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              opacity: currentSlide === slides.length - 1 ? 0.4 : 1,
              cursor: currentSlide === slides.length - 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};
