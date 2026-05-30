import React, { useState, useEffect } from 'react';
import './Settings.css';

interface ProviderConfig {
  apiKey: string;
  baseUrl?: string;
  model: string;
}

interface ProvidersState {
  openai: ProviderConfig;
  claude: ProviderConfig;
  gemini: ProviderConfig;
  ollama: ProviderConfig;
  lmstudio: ProviderConfig;
  grok: ProviderConfig;
}

const defaultState: ProvidersState = {
  openai: { apiKey: '', model: 'gpt-4o' },
  claude: { apiKey: '', model: 'claude-3-opus-20240229' },
  gemini: { apiKey: '', model: 'gemini-1.5-pro' },
  ollama: { apiKey: '', baseUrl: 'http://localhost:11434', model: 'gemma3:4b' },
  lmstudio: { apiKey: '', baseUrl: 'http://localhost:1234/v1', model: 'local-model' },
  grok: { apiKey: '', model: 'grok-1' },
};

export default function Settings() {
  const [configs, setConfigs] = useState<ProvidersState>(() => {
    const saved = localStorage.getItem('llm_configs');
    return saved ? JSON.parse(saved) : defaultState;
  });
  
  const [saveStatus, setSaveStatus] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('llm_configs', JSON.stringify(configs));
  }, [configs]);

  const handleChange = (provider: keyof ProvidersState, field: keyof ProviderConfig, value: string) => {
    setConfigs(prev => ({
      ...prev,
      [provider]: {
        ...prev[provider],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    setSaveStatus('Saved successfully!');
    setTimeout(() => setSaveStatus(''), 3000);
  };

  const providersList: {id: keyof ProvidersState, name: string, type: 'cloud' | 'local', icon: string}[] = [
    { id: 'openai', name: 'OpenAI', type: 'cloud', icon: '⚡' },
    { id: 'claude', name: 'Anthropic Claude', type: 'cloud', icon: '🧠' },
    { id: 'gemini', name: 'Google Gemini', type: 'cloud', icon: '✨' },
    { id: 'grok', name: 'xAI Grok', type: 'cloud', icon: '🌌' },
    { id: 'ollama', name: 'Ollama', type: 'local', icon: '🦙' },
    { id: 'lmstudio', name: 'LM Studio', type: 'local', icon: '💻' }
  ];

  return (
    <>
      <div className="page-header">
        <h2>Provider Configurations</h2>
        <p>Configure your LLM endpoints and API keys securely in local storage.</p>
      </div>

      <div className="settings-grid">
        {providersList.map((provider) => (
          <div key={provider.id} className="glass-panel provider-card">
            <div className="provider-header">
              <span className="provider-icon">{provider.icon}</span>
              <h3>{provider.name}</h3>
              <span className={`badge ${provider.type}`}>{provider.type}</span>
            </div>
            
            <div className="provider-form">
              <div className="form-group">
                <label>Model Name</label>
                <input 
                  type="text" 
                  value={configs[provider.id].model}
                  onChange={(e) => handleChange(provider.id, 'model', e.target.value)}
                  placeholder="e.g. gpt-4o"
                />
              </div>
              
              <div className="form-group">
                <label>API Key {provider.type === 'local' && '(Optional)'}</label>
                <input 
                  type="password" 
                  value={configs[provider.id].apiKey}
                  onChange={(e) => handleChange(provider.id, 'apiKey', e.target.value)}
                  placeholder="••••••••••••••••"
                />
              </div>

              {provider.type === 'local' && (
                <div className="form-group">
                  <label>Base URL</label>
                  <input 
                    type="text" 
                    value={configs[provider.id].baseUrl || ''}
                    onChange={(e) => handleChange(provider.id, 'baseUrl', e.target.value)}
                    placeholder="http://localhost:..."
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="settings-actions">
        <button className="primary-button" onClick={handleSave}>
          Save Configurations
        </button>
        {saveStatus && <span className="save-status">{saveStatus}</span>}
      </div>
    </>
  );
}
