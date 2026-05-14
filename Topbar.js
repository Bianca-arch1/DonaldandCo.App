import React from 'react';
import './Topbar.css';

export default function Topbar({ title, subtitle, actionLabel, onAction }) {
  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        <div className="topbar-sub">{subtitle}</div>
      </div>
      <div className="topbar-actions">
        <button className="btn"><i className="ti ti-bell" /></button>
        {actionLabel && (
          <button className="btn btn-pri" onClick={onAction}>
            <i className="ti ti-plus" /> {actionLabel}
          </button>
        )}
      </div>
    </header>
  );
}
