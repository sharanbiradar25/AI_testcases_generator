import React, { useState } from 'react';
import './Generator.css';

export default function Generator() {
  const [jiraReq, setJiraReq] = useState('');
  const [provider, setProvider] = useState('openai');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setOutput('');
      
      const configRaw = localStorage.getItem('llm_configs');
      if (!configRaw) {
         setOutput('Error: No configurations found. Please setup Settings first.');
         return;
      }
      const configs = JSON.parse(configRaw);
      const providerConfig = configs[provider];
      
      if (!providerConfig) {
         setOutput(`Error: No config found for provider ${provider}.`);
         return;
      }

      const res = await fetch('http://localhost:3001/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requirements: jiraReq,
          providerConfig: { ...providerConfig, providerId: provider }
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed.');
      
      if (data.result) {
        setOutput(data.result);
        
        // Save to History
        const historyRaw = localStorage.getItem('testcase_history');
        const historyList = historyRaw ? JSON.parse(historyRaw) : [];
        historyList.unshift({
          id: Date.now().toString(),
          timestamp: Date.now(),
          provider: provider,
          requirements: jiraReq,
          output: data.result
        });
        localStorage.setItem('testcase_history', JSON.stringify(historyList));
      }
    } catch (err: any) {
      setOutput(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <h2>Generate Test Cases</h2>
        <p>Paste your Jira requirements below to automatically structure them into tests.</p>
      </div>
      
      <div className="generator-container">
        <div className="glass-panel input-section">
          <h3>Jira Requirements Input</h3>
          <textarea 
            placeholder="Paste your Jira description, acceptance criteria, or epic here..."
            value={jiraReq}
            onChange={(e) => setJiraReq(e.target.value)}
          />
          <div className="generation-controls">
            <select className="provider-select" value={provider} onChange={e => setProvider(e.target.value)}>
              <option value="openai">OpenAI (gpt-4o)</option>
              <option value="claude">Claude 3 (opus)</option>
              <option value="gemini">Gemini (1.5 Pro)</option>
              <option value="ollama">Ollama (local)</option>
              <option value="lmstudio">LM Studio (local)</option>
              <option value="grok">xAI Grok</option>
            </select>
            <button className="primary-button generate-btn" onClick={handleGenerate} disabled={loading || !jiraReq}>
              {loading ? 'Generating...' : 'Generate Tests ✨'}
            </button>
          </div>
        </div>
        
        <div className="glass-panel output-section">
          <h3>Generated Output</h3>
          {loading ? (
             <div className="output-placeholder">
               <p>Generating tests using {provider}...</p>
               <div className="skeleton-line"></div>
               <div className="skeleton-line"></div>
               <div className="skeleton-line short"></div>
             </div>
          ) : output ? (
             <div className="output-result">
                <pre>{output}</pre>
             </div>
          ) : (
             <div className="output-placeholder">
               <p>Your generated functional, non-functional, and API test cases will appear here.</p>
             </div>
          )}
        </div>
      </div>
    </>
  );
}
