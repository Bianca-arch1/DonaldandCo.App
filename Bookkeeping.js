import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import '../components/shared.css';

const INITIAL_ENTRIES = [
  { date: '12 May', desc: 'Office supplies', cat: 'Office', gst: '$13.50', amount: '$148.50', status: 'Approved', cls: 'badge-ok' },
  { date: '10 May', desc: 'Client lunch', cat: 'Meals', gst: '$8.55', amount: '$94.00', status: 'Pending', cls: 'badge-warn' },
  { date: '1 May', desc: 'Xero subscription', cat: 'Software', gst: '$2.64', amount: '$29.00', status: 'Approved', cls: 'badge-ok' },
  { date: '28 Apr', desc: 'Conference flights', cat: 'Travel', gst: '$47.27', amount: '$520.00', status: 'Approved', cls: 'badge-ok' },
  { date: '20 Apr', desc: 'CPD course', cat: 'Prof. dev', gst: '$40.91', amount: '$450.00', status: 'Review', cls: 'badge-info' },
];

export default function Bookkeeping() {
  const [entries] = useState(INITIAL_ENTRIES);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ desc: '', cat: 'Office expenses', amount: '', gst: '', date: '' });

  const handleExport = () => {
    const rows = [['Date', 'Description', 'Category', 'GST', 'Amount', 'Status']];
    entries.forEach(e => rows.push([e.date, e.desc, e.cat, e.gst, e.amount, e.status]));
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'donald-co-expenses.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <Topbar title="Bookkeeping" subtitle="Expense ledger · FY 2024–25" actionLabel="Add entry" onAction={() => setShowAdd(!showAdd)} />
      <div className="page-content">
        <div className="stat-grid stat-grid-3">
          <div className="stat"><div className="lbl">Total income</div><div className="val">$42,800</div><div className="sub">FY 2024–25</div></div>
          <div className="stat"><div className="lbl">Total expenses</div><div className="val">$8,420</div><div className="sub">Tax deductible</div></div>
          <div className="stat"><div className="lbl">Net profit</div><div className="val">$34,380</div><div className="sub">Before tax</div></div>
        </div>

        {showAdd && (
          <div className="card">
            <div className="ctitle">New entry</div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Description</label>
                <input className="form-input" placeholder="e.g. Office supplies" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input" value={form.cat} onChange={e => setForm({ ...form, cat: e.target.value })}>
                  <option>Office expenses</option><option>Motor vehicle</option><option>Meals & entertainment</option>
                  <option>Professional development</option><option>Travel</option><option>Software</option><option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Amount ($)</label>
                <input className="form-input" type="number" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-pri" onClick={() => setShowAdd(false)}><i className="ti ti-check" /> Save entry</button>
              <button className="btn" onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        )}

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div className="ctitle" style={{ margin: 0 }}>Expense ledger</div>
            <button className="btn" style={{ fontSize: 11 }} onClick={handleExport}><i className="ti ti-download" /> Export CSV</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="tbl">
              <thead>
                <tr><th>Date</th><th>Description</th><th>Category</th><th>GST</th><th style={{ textAlign: 'right' }}>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                {entries.map((e, i) => (
                  <tr key={i}>
                    <td>{e.date}</td><td>{e.desc}</td><td>{e.cat}</td><td>{e.gst}</td>
                    <td style={{ textAlign: 'right' }}>{e.amount}</td>
                    <td><span className={`badge ${e.cls}`}>{e.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
