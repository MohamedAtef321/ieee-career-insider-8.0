import React, { useState, useEffect } from 'react';
import './App.css';

const App: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // YOUR GOOGLE APPS SCRIPT URL
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxCte2HgT1NJXHUkSvYf75ebYsi4sxstRUePMzQLQuW1mUFOkVMEiVfg-1okpCFP7BlnA/exec";

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const payload = {
      ...formData,
      isAnonymous,
      name: isAnonymous ? (formData.name || "Anonymous User") : formData.name,
      phone: isAnonymous ? "N/A" : formData.phone
    };

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      setSubmitted(true);
      setFormData({ name: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const aiTools = [
    { 
      name: 'Manus AI', 
      desc: 'The world\'s first general-purpose autonomous AI agent.', 
      link: 'https://manus.im',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/manus.svg' 
    },
    { 
      name: 'OpenClaw', 
      desc: 'Open-source personal AI teammate that lives on your machine.', 
      link: 'https://openclaw.ai',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openclaw.svg' 
    },
    { 
      name: 'DeepSeek', 
      desc: 'Ultra-efficient open-source LLMs with expert reasoning.', 
      link: 'https://www.deepseek.com/',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/deepseek-color.svg' 
    },
    { 
      name: 'Claude Code', 
      desc: 'Anthropic\'s powerful CLI for agentic coding tasks.', 
      link: 'https://www.anthropic.com/claude',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/claude-color.svg' 
    },
    { 
      name: 'Gemini CLI', 
      desc: 'Google\'s state-of-the-art AI directly in your terminal.', 
      link: 'https://ai.google.dev/',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/gemini-color.svg'
    },
    { 
      name: 'Trae AI', 
      desc: 'An adaptive AI IDE that understands your workflow.', 
      link: 'https://trae.ai/',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/trae.svg' 
    },
    { 
      name: 'Perplexity', 
      desc: 'AI-powered search engine that provides direct answers.', 
      link: 'https://www.perplexity.ai/',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/perplexity-color.svg' 
    },
    { 
      name: 'Mistral AI', 
      desc: 'High-performance open-weights models from Europe.', 
      link: 'https://mistral.ai/',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/mistral-color.svg' 
    },
    { 
      name: 'OpenCode', 
      desc: 'Advanced open-source AI platform for developers.', 
      link: 'https://github.com/anomalyco/opencode',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/opencode.svg'
    },
    { 
      name: 'Antigravity', 
      desc: 'Cutting-edge AI tools for rapid engineering.', 
      link: '#',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/antigravity.svg'
    },
    { 
      name: 'OpenAI Codex', 
      desc: 'The engine behind GitHub Copilot, optimized for code.', 
      link: 'https://openai.com/blog/openai-codex/',
      img: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openai-color.svg'
    },
    { 
      name: 'Google Colab', 
      desc: 'Jupyter notebook environment that requires no setup.', 
      link: 'https://colab.research.google.com/',
      img: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg'
    },
    { 
      name: 'ChatGPT', 
      desc: 'The world\'s leading conversational AI assistant.', 
      link: 'https://chat.openai.com/',
      img: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg'
    }
  ];

  return (
    <div className="app-container">
      {/* Theme Toggle */}
      <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
        <span className="material-symbols-outlined">
          {isDarkMode ? 'light_mode' : 'dark_mode'}
        </span>
        {isDarkMode ? 'Light' : 'Dark'}
      </button>

      {/* Header / Hero */}
      <header className="hero">
        <div className="hero-content">
          <div className="ieee-badge">IEEE</div>
          <h1>Career Insider 8.0</h1>
          <p className="subtitle">Crafting the Future of Engineering</p>
        </div>
      </header>

      <main className="content">
        {/* Slides Section */}
        <section className="section slides-section">
          <h2>
            <span className="material-symbols-outlined">present_to_all</span>
            Presentation Slides
          </h2>
          <div className="glass-card slides-card">
            <p>Access all session materials and architectural references.</p>
            <a 
              href="https://drive.google.com/your-slides-link" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cta-button"
            >
              <span className="material-symbols-outlined">add_to_drive</span>
              Google Drive Slides
            </a>
          </div>
        </section>

        {/* Personal Info */}
        <section className="section info-section">
          <h2>
            <span className="material-symbols-outlined">person</span>
            Personal Info
          </h2>
          <div className="card-grid">
            <a href="https://www.linkedin.com/in/mohamedatef321/" target="_blank" rel="noopener noreferrer" className="fancy-card linkedin">
              <div className="card-icon">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn" />
              </div>
              <div className="card-info">
                <h3>LinkedIn</h3>
                <p>Mohamed Atef</p>
              </div>
            </a>
            <a href="https://wa.me/201013424947" target="_blank" rel="noopener noreferrer" className="fancy-card whatsapp">
              <div className="card-icon">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
              </div>
              <div className="card-info">
                <h3>WhatsApp</h3>
                <p>+20 1013424947</p>
              </div>
            </a>
          </div>
        </section>

        {/* AI Tools Gallery */}
        <section className="section tools-section">
          <h2>
            <span className="material-symbols-outlined">smart_toy</span>
            Useful AI Tools
          </h2>
          <div className="tools-grid">
            {aiTools.map((tool, index) => (
              <a key={index} href={tool.link} target="_blank" rel="noopener noreferrer" className="fancy-card tool-card">
                <div className="card-icon">
                  <img src={tool.img} alt={tool.name} onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/60?text=AI'; }} />
                </div>
                <div className="card-info">
                  <h3>{tool.name}</h3>
                  <p>{tool.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Feedback Form */}
        <section className="section feedback-section">
          <h2>
            <span className="material-symbols-outlined">rate_review</span>
            Share Your Feedback
          </h2>
          <div className="glass-card form-container">
            <div className="form-options">
              <label className="switch-label">
                <input 
                  type="checkbox" 
                  checked={isAnonymous} 
                  onChange={() => {
                    setIsAnonymous(!isAnonymous);
                    setFormData({...formData, phone: ''});
                  }} 
                />
                <span className="slider"></span>
                Submit Anonymously
              </label>
            </div>
            
            <form onSubmit={handleSubmit} className="feedback-form">
              <div className="input-group">
                <span className="material-symbols-outlined">person</span>
                <input 
                  type="text" 
                  placeholder={isAnonymous ? "Display Name (Optional)" : "Full Name"} 
                  required={!isAnonymous}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              {!isAnonymous && (
                <div className="input-group fade-in">
                  <span className="material-symbols-outlined">call</span>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              )}

              <div className="input-group">
                <span className="material-symbols-outlined">chat_bubble</span>
                <textarea 
                  placeholder="Your thoughts and message..." 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="submit-button" disabled={isLoading}>
                <span className="material-symbols-outlined">{isLoading ? 'sync' : 'send'}</span>
                {submitted ? '✓ Received' : (isLoading ? 'Sending...' : 'Send Feedback')}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>made with love, mohamed atef</p>
      </footer>
    </div>
  );
};

export default App;
