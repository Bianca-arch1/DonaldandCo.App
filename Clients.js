import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import '../components/shared.css';
import './Clients.css';

const INITIAL_CLIENTS = [
  { initials: 'SJ', name: 'Sarah Johnson', type: 'Sole trader', features: ['Receipts', 'KM Tracker'], status: '3 pending', statusCls: 'badge-warn' },
  { initials: 'MR', name: 'Michael Roberts', type: 'Company', features: ['Receipts', 'KM Tracker', 'Bookkeeping'], status: 'Up to date', statusCls: 'badge-ok' },
  { initials: 'TN', name: 'Tina Nguyen', type: 'Sole trader', features: ['Bookkeeping'], status: 'Form due', statusCls: 'badge-info' },
  { initials: 'DL', name: 'David Lee', type: 'Trust', features: ['Receipts', 'Bookkeeping'], status: '4 pending', statusCls: 'badge-warn' },
];

const FEATURE_OPTS = [
  { key: 'receipts', label: 'Receipt upload', icon: 'ti-receipt', desc: 'AI reads vendor, amount, date and GST automatically' },
  { key: 'km', label: 'KM tracker', icon: 'ti-car', desc: 'Auto-calculates ATO deductions at 88c/km' },
  { key: 'bookkeeping', label: 'Bookkeeping', icon: 'ti-report-money', desc: 'Expense ledger with GST tracking and summaries' },
];

function OnboardingModal({ onClose, onSave }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: 'Sole trader' });
  const [features, setFeatures] = useState({ receipts: true, km: true, bookkeeping: true });

  const toggleFt = (k) => setFeatures({ ...features, [k]: !features[k] });
  const allOn = Object.values(features).every(Boolean);
  const toggleAll = () => {
    const next = !allOn;
    setFeatures({ receipts: next, km: next, bookkeeping: next });
  };

  const enabledFeatures = FEATURE_OPTS.filter(f => features[f.key]).map(f => f.label);

  const handleSend = () => {
    onSave({ ...form, features: enabledFeatures });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-steps">
          {[1,2,3].map(n => <div key={n} className={`modal-step${step >= n ? ' on' : ''}`} />)}
        </div>

        {step === 1 && (
          <>
            <div className="modal-title">New client</div>
            <div className="modal-desc">Enter the client's details to create their account.</div>
            <div className="form-group"><label className="form-label">Full name</label><input className="form-input" placeholder="e.g. Sarah Johnson" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" type="tel" placeholder="04xx xxx xxx" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Entity type</label>
                <select className="form-input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option>Sole trader</option><option>Company</option><option>Trust</option><option>Partnership</option><option>Individual</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button className="btn" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
              <button className="btn btn-pri" style={{ flex: 2 }} onClick={() => setStep(2)}>Continue <i className="ti ti-arrow-right" /></button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="modal-title">Choose features</div>
            <div className="modal-desc">Select which tools this client can access. You can update these at any time.</div>
            <div className={`all-toggle${allOn ? ' on' : ''}`} onClick={toggleAll}>
              <div className="all-chk">{allOn && <i className="ti ti-check" />}</div>
              <span>Enable all features</span>
            </div>
            {FEATURE_OPTS.map(f => (
              <div key={f.key} className={`ft-row${features[f.key] ? ' on' : ''}`} onClick={() => toggleFt(f.key)}>
                <div className="ft-chk">{features[f.key] && <i className="ti ti-check" />}</div>
                <i className={`ti ${f.icon} ft-ic`} />
                <div><div className="ft-name">{f.label}</div><div className="ft-desc">{f.desc}</div></div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button className="btn" style={{ flex: 1 }} onClick={() => setStep(1)}><i className="ti ti-arrow-left" /> Back</button>
              <button className="btn btn-pri" style={{ flex: 2 }} onClick={() => setStep(3)}>Continue <i className="ti ti-arrow-right" /></button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="modal-title">Ready to send</div>
            <div className="modal-desc">Review and send the client their login invitation.</div>
            <div className="summary-box">
              <div className="summary-name">{form.name || 'New client'}</div>
              <div style={{ fontSize: 11, color: 'var(--tx2)', marginBottom: 8 }}>Features enabled</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {enabledFeatures.length > 0
                  ? enabledFeatures.map(f => <span key={f} className="badge badge-ok" style={{ fontSize: 11, padding: '3px 9px' }}>{f}</span>)
                  : <span style={{ fontSize: 12, color: 'var(--tx2)' }}>No features selected</span>
                }
              </div>
            </div>
            <div className="invite-note"><i className="ti ti-mail" /> A secure login link will be sent to the client with their enabled features.</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn" style={{ flex: 1 }} onClick={() => setStep(2)}><i className="ti ti-arrow-left" /> Back</button>
              <button className="btn btn-pri" style={{ flex: 2 }} onClick={handleSend}><i className="ti ti-send" /> Send invitation</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Clients() {
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [showModal, setShowModal] = useState(false);

  const handleSave = (newClient) => {
    const initials = newClient.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    setClients([{ initials, name: newClient.name, type: newClient.type, features: newClient.features, status: 'Invited', statusCls: 'badge-info' }, ...clients]);
  };

  return (
    <div className="page">
      <Topbar title="Clients" subtitle={`${clients.length} active clients`} actionLabel="Add client" onAction={() => setShowModal(true)} />
      <div className="page-content">
        <div className="stat-grid stat-grid-3">
          <div className="stat"><div className="lbl">Active clients</div><div className="val">{clients.length}</div><div className="sub">2 added this month</div></div>
          <div className="stat"><div className="lbl">Pending receipts</div><div className="val">7</div><div className="sub">Awaiting review</div></div>
          <div className="stat"><div className="lbl">Forms outstanding</div><div className="val">4</div><div className="sub">EOFY questionnaires</div></div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div className="ctitle" style={{ margin: 0 }}>Client list</div>
            <button className="btn btn-pri" style={{ fontSize: 11 }} onClick={() => setShowModal(true)}><i className="ti ti-user-plus" /> Add client</button>
          </div>
          {clients.map((c, i) => (
            <div className="client-row" key={i}>
              <div className="client-av">{c.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--tx0)' }}>{c.name}</div>
                <div style={{ fontSize: 11, color: 'var(--tx2)' }}>{c.type} · {c.features.join(', ')}</div>
              </div>
              <span className={`badge ${c.statusCls}`} style={{ marginRight: 8 }}>{c.status}</span>
              <button className="btn" style={{ fontSize: 11, padding: '4px 8px' }}>View</button>
            </div>
          ))}
        </div>
      </div>
      {showModal && <OnboardingModal onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  );
}
