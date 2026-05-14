import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import '../components/shared.css';

const ATO_RATE = 0.88;

const INITIAL_TRIPS = [
  { from: 'Home', to: 'ATO Sydney', date: '13 May 2025', purpose: 'ATO lodgement', km: 42 },
  { from: 'Office', to: 'Client site', date: '11 May 2025', purpose: 'Client meeting', km: 18 },
  { from: 'Home', to: 'Training venue', date: '8 May 2025', purpose: 'CPD training', km: 27 },
  { from: 'Office', to: 'ASIC office', date: '5 May 2025', purpose: 'Compliance', km: 31 },
];

export default function KMTracker() {
  const [form, setForm] = useState({ from: '', to: '', km: '', date: '', purpose: '' });
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [saved, setSaved] = useState(false);

  const deduction = (parseFloat(form.km) || 0) * ATO_RATE;
  const totalKm = trips.reduce((s, t) => s + t.km, 0);
  const totalDeduction = totalKm * ATO_RATE;

  const handleLog = () => {
    if (!form.km || !form.from || !form.to) return;
    const newTrip = {
      from: form.from,
      to: form.to,
      date: form.date || 'Today',
      purpose: form.purpose || 'Work trip',
      km: parseFloat(form.km),
    };
    setTrips([newTrip, ...trips]);
    setForm({ from: '', to: '', km: '', date: '', purpose: '' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="page">
      <Topbar title="KM Tracker" subtitle={`ATO rate ${ATO_RATE * 100}c/km · FY 2024–25`} actionLabel="Log trip" onAction={handleLog} />
      <div className="page-content">
        <div className="two-col">
          <div className="card">
            <div className="ctitle">Log a trip</div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">From</label>
                <input className="form-input" placeholder="Start location" value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">To</label>
                <input className="form-input" placeholder="End location" value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Distance (km)</label>
                <input className="form-input" type="number" placeholder="0" value={form.km} onChange={e => setForm({ ...form, km: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Purpose</label>
              <input className="form-input" placeholder="e.g. Client meeting, ATO visit" value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} />
            </div>
            <div style={{ background: 'var(--s700)', border: '0.5px solid var(--ln2)', borderRadius: 7, padding: 12, marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--tx2)' }}>ATO rate 2024–25: 88c/km</div>
              <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--tx0)', marginTop: 4 }}>
                ${deduction.toFixed(2)} deduction
              </div>
            </div>
            <button className="btn btn-pri btn-full" onClick={handleLog}>
              <i className="ti ti-plus" /> Log trip
            </button>
            {saved && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--grn-tx)', background: 'var(--grn-bg)', borderRadius: 6, padding: '10px 12px', marginTop: 10 }}>
                <i className="ti ti-circle-check" /> Trip logged successfully
              </div>
            )}
          </div>

          <div className="card">
            <div className="ctitle">Trip history</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--tx2)' }}>FY 2024–25 total</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--s200)' }}>{totalKm} km · ${totalDeduction.toFixed(2)}</div>
            </div>
            {trips.map((t, i) => (
              <div className="item-row" key={i}>
                <i className="ti ti-map-pin" style={{ fontSize: 13, color: 'var(--tx2)', flexShrink: 0 }} />
                <div className="item-info">
                  <div className="item-name">{t.from} → {t.to}</div>
                  <div className="item-date">{t.date} · {t.purpose}</div>
                </div>
                <div className="item-right">
                  <div className="item-amount">{t.km} km</div>
                  <div style={{ fontSize: 11, color: 'var(--s200)' }}>${(t.km * ATO_RATE).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
