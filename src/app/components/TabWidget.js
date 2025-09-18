"use client";

import { useState } from "react";

const styles = `
  .tab-widget-container { font-family: Arial, sans-serif; width: 100%; margin-top: 20px; background-color: #f5f5f5; border-radius: 8px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
  .tab-menu { display: flex; border-bottom: 2px solid #e0e0e0; margin-bottom: 20px; flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .tab-item { padding: 15px 20px; cursor: pointer; font-weight: bold; color: #555; transition: all 0.3s ease; white-space: nowrap; border-bottom: 3px solid transparent; }
  .tab-item.active { color: #d13a64; border-bottom: 3px solid #d13a64; }
  .tab-item:hover { background-color: #e0e0e0; }
  .tab-content { min-height: 200px; }
  .tab-pane { display: none; }
  .tab-pane.active { display: block; }
`;

export function TabWidget({ tabs }) {
  if (!tabs || tabs.length === 0) return null;
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? null);

  return (
    <div className="tab-widget-container">
      <style jsx>{styles}</style>

      <div className="tab-menu">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div className="tab-content">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab-pane ${activeTab === tab.id ? "active" : ""}`}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
