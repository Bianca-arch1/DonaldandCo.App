import React from 'react';
import Topbar from '../components/Topbar';
import '../components/shared.css';

const recentReceipts = [
  { icon: 'ti-building', name: 'Office supplies', date: '12 May 2025', amount: '$148.50', status: 'Approved', statusClass: 'badge-ok' },
  { icon: 'ti-coffee', name: 'Client lunch', date: '10 May 2025', amount: '$94.00', status: 'Pending', statusClass: 'badge-warn' },
  { icon: 'ti-device-laptop', name: 'Software sub.', date: '1 May 2025', amount: '$29.00', status: 'Approved', statusClass: 'badge-ok' },
];

const recentTrips = [
  { route: 'Home → ATO Sydney', date: '13 May 2025', km: '42 km', deduction: '$36.96' },
  { route: 'Office → Client', date: '11 May 2025', km: '18 km', deduction: '$15.84' },
  { route: 'Home → Training', date: '8 May 2025', km: '27 km', deduction: '$23.76' },
];

const breakdown = [
  { label: 'Motor vehicle', amount: '$1,091', pct: 38 },
  { label: 'Office expenses', amount: '$2,340', pct: 62 },
  { label: 'Meals & entertain.', amount: '$820', pct: 24 },
  { label: 'Professional dev.', amount: '$450', pct: 16 },
];

export default function Dashboard() {
  return (
    <div className="page">
      <Topbar title="Dashboard" subtitle="FY 2024–25 · Good morning, Donald" actionLabel="New entry" />
      <div className="page-content">

        <div className="stat-grid stat-grid-4">
          <div className="stat"><div className="lbl">Total expenses</div><div className="val">$8,420</div><div className="sub">↑ 12% this quarter</div></div>
          <div className="stat"><div className="lbl">KMs logged</div><div className="val">1,240</div><div className="sub">$1,091 deduction</div></div>
          <div className="stat"><div className="lbl">Receipts uploaded</div><div className="val">34</div><div className="sub">3 pending review</div></div>
          <div className="stat"><div className="lbl">GST claimable</div><div className="val">$765</div><div className="sub">BAS due Jul 28</div></div>
        </div>

        <div className="two-col">
          <div className="card">
            <div className="ctitle">Recent receipts</div>
            {recentReceipts.map((r, i) => (
              <div className="item-row" key={i}>
                <div className="item-icon"><i className={`ti ${r.icon}`} /></div>
                <div className="item-info"><div className="item-name">{r.name}</div><div className="item-date">{r.date}</div></div>
                <div className="item-right"><div className="item-amount">{r.amount}</div><span className={`badge ${r.statusClass}`}>{r.status}</span></div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="ctitle">Recent trips</div>
            {recentTrips.map((t, i) => (
              <div className="item-row" key={i}>
                <i className="ti ti-map-pin" style={{ fontSize: 14, color: 'var(--tx2)', flexShrink: 0 }} />
                <div className="item-info"><div className="item-name">{t.route}</div><div className="item-date">{t.date}</div></div>
                <div className="item-right"><div className="item-amount">{t.km}</div><div style={{ fontSize: 11, color: 'var(--s200)' }}>{t.deduction}</div></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="ctitle">Expense breakdown</div>
          <div className="breakdown-grid">
            {breakdown.map((b, i) => (
              <div key={i}>
                <div style={{ fontSize: 11, color: 'var(--tx2)', marginBottom: 3 }}>{b.label}</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--tx0)' }}>{b.amount}</div>
                <div className="pbar"><div className="pfill" style={{ width: b.pct + '%' }} /></div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
