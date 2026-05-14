import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const LogoIcon = () => (
  <svg width="30" height="26" viewBox="0 0 32 28" fill="none">
    <polyline points="1,27 10,5 19,27" stroke="#5a7fa0" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
    <rect x="14" y="10" width="3" height="17" rx="0.5" fill="#3d5f84"/>
    <rect x="19" y="15" width="3" height="12" rx="0.5" fill="#3d5f84"/>
    <rect x="24" y="19" width="3" height="8" rx="0.5" fill="#2d4a6b"/>
    <polyline points="24,27 24,22 28,27" stroke="#5a7fa0" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
  </svg>
);

export default function Sidebar({ isAdmin, onToggleRole }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <LogoIcon />
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-name">Donald & Co.</span>
            <span className="sidebar-logo-sub">Accounting Services</span>
          </div>
        </div>
        <div className="sidebar-tagline">Numbers made simple</div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">Overview</div>
        <NavLink to="/dashboard" className={({isActive}) => 'nav-item' + (isActive ? ' active' : '')}>
          <i className="ti ti-layout-dashboard" /> Dashboard
        </NavLink>

        <div className="nav-section">Tools</div>
        <NavLink to="/receipts" className={({isActive}) => 'nav-item' + (isActive ? ' active' : '')}>
          <i className="ti ti-receipt" /> Receipts
        </NavLink>
        <NavLink to="/km" className={({isActive}) => 'nav-item' + (isActive ? ' active' : '')}>
          <i className="ti ti-car" /> KM Tracker
        </NavLink>
        <NavLink to="/bookkeeping" className={({isActive}) => 'nav-item' + (isActive ? ' active' : '')}>
          <i className="ti ti-report-money" /> Bookkeeping
        </NavLink>

        {isAdmin && (
          <>
            <div className="nav-section">Admin</div>
            <NavLink to="/clients" className={({isActive}) => 'nav-item' + (isActive ? ' active' : '')}>
              <i className="ti ti-users" /> Clients
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <button className="role-btn" onClick={onToggleRole}>
          <span className="role-dot" style={{ background: isAdmin ? '#5a7fa0' : '#8aaec8' }} />
          {isAdmin ? 'Admin view' : 'Client view'}
        </button>
      </div>
    </aside>
  );
}
