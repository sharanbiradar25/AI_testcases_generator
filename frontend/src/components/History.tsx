import React, { useState, useEffect } from 'react';
import './History.css';

interface HistoryItem {
  id: string;
  timestamp: number;
  provider: string;
  requirements: string;
  output: string;
}

export default function History() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem('testcase_history');
    if (raw) {
      setHistory(JSON.parse(raw));
    }
  }, []);

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      localStorage.removeItem('testcase_history');
      setHistory([]);
      setSelectedItem(null);
    }
  };

  return (
    <div className="history-page">
      <div className="page-header">
        <h2>Generation History</h2>
        <p>Review your previously generated test cases.</p>
        {history.length > 0 && (
          <button className="primary-button clear-btn" onClick={clearHistory}>
            Clear History
          </button>
        )}
      </div>

      <div className="history-container">
        {history.length === 0 ? (
          <div className="glass-panel empty-state">
            <p>No history yet. Go generate some test cases!</p>
          </div>
        ) : (
          <div className="history-layout">
            <div className="glass-panel history-list">
              {history.map((item) => (
                <div 
                  key={item.id} 
                  className={`history-card ${selectedItem?.id === item.id ? 'selected' : ''}`}
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="card-header">
                    <span className="provider-badge">{item.provider}</span>
                    <span className="timestamp">{new Date(item.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="req-preview">{item.requirements.substring(0, 60)}...</p>
                </div>
              ))}
            </div>

            <div className="glass-panel history-detail">
              {selectedItem ? (
                <div className="detail-content">
                  <h3>Requirements</h3>
                  <div className="detail-box">{selectedItem.requirements}</div>
                  
                  <h3>Generated Tests</h3>
                  <div className="detail-box output">
                    <pre>{selectedItem.output}</pre>
                  </div>
                </div>
              ) : (
                <div className="empty-selection">
                  <p>Select an item from the list to view its details.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
