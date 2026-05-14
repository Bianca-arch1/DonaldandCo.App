import React, { useState, useRef } from 'react';
import Topbar from '../components/Topbar';
import '../components/shared.css';
import './Receipts.css';

const SAMPLE_EXTRACTIONS = [
  { vendor: 'Officeworks Bondi', amount: '148.50', gst: '13.50', date: '12/05/2025', category: 'Office expenses', description: 'Office supplies — stationery & printer paper' },
  { vendor: 'The Grill Restaurant', amount: '94.00', gst: '8.55', date: '10/05/2025', category: 'Meals & entertainment', description: 'Client lunch — business meeting' },
  { vendor: 'Adobe Creative Cloud', amount: '29.00', gst: '2.64', date: '01/05/2025', category: 'Office expenses', description: 'Monthly software subscription' },
  { vendor: 'BP Service Station', amount: '87.40', gst: '7.95', date: '09/05/2025', category: 'Motor vehicle', description: 'Fuel — work vehicle' },
  { vendor: 'Qantas Airways', amount: '520.00', gst: '47.27', date: '28/04/2025', category: 'Travel', description: 'Conference flights — Sydney to Melbourne' },
];

const SCAN_STEPS = [
  { pct: 18, label: 'Uploading receipt…' },
  { pct: 40, label: 'Analysing with AI…' },
  { pct: 65, label: 'Reading vendor & amount…' },
  { pct: 85, label: 'Extracting GST details…' },
  { pct: 100, label: 'Done — review below' },
];

const INITIAL_RECEIPTS = [
  { icon: 'ti-building', name: 'Office supplies', date: '12 May · Office', amount: '$148.50', status: 'Approved', statusClass: 'badge-ok' },
  { icon: 'ti-coffee', name: 'Client lunch', date: '10 May · Meals', amount: '$94.00', status: 'Pending', statusClass: 'badge-warn' },
  { icon: 'ti-device-laptop', name: 'Software sub.', date: '1 May · Office', amount: '$29.00', status: 'Approved', statusClass: 'badge-ok' },
  { icon: 'ti-plane', name: 'Conference travel', date: '28 Apr · Travel', amount: '$520.00', status: 'Approved', statusClass: 'badge-ok' },
  { icon: 'ti-book', name: 'CPD course', date: '20 Apr · Prof. dev', amount: '$450.00', status: 'Review', statusClass: 'badge-info' },
];

export default function Receipts() {
  const [scanning, setScanning] = useState(false);
  const [scanPct, setScanPct] = useState(0);
  const [scanLabel, setScanLabel] = useState('');
  const [previewSrc, setPreviewSrc] = useState(null);
  const [aiData, setAiData] = useState(null);
  const [form, setForm] = useState({});
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    setAiData(null);
    setSaved(false);
    if (file.type.startsWith('image/')) {
      const r = new FileReader();
      r.onload = (e) => setPreviewSrc(e.target.result);
      r.readAsDataURL(file);
    }
    setScanning(true);
    setScanPct(0);
    let i = 0;
    const run = () => {
      if (i >= SCAN_STEPS.length) {
        setTimeout(() => {
          setScanning(false);
          const sample = SAMPLE_EXTRACTIONS[Math.floor(Math.random() * SAMPLE_EXTRACTIONS.length)];
          setAiData(sample);
          setForm(sample);
        }, 350);
        return;
      }
      setScanPct(SCAN_STEPS[i].pct);
      setScanLabel(SCAN_STEPS[i].label);
      i++;
      setTimeout(run, 500);
    };
    run();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSave = () => {
    const newReceipt = {
      icon: 'ti-receipt',
      name: form.vendor,
      date: 'Just now · AI scanned',
      amount: `$${parseFloat(form.amount).toFixed(2)}`,
      status: 'Pending',
      statusClass: 'badge-warn',
    };
    setReceipts([newReceipt, ...receipts]);
    setAiData(null);
    setPreviewSrc(null);
    setSaved(true);
  };

  return (
    <div className="page">
      <Topbar title="Receipts" subtitle="AI scanner — auto-reads your receipts" actionLabel="Upload receipt" onAction={() => fileRef.current.click()} />
      <div className="page-content">
        <div className="two-col">
          <div>
            <div className="card">
              <div className="ctitle">AI receipt scanner</div>

              {/* Drop zone */}
              <div
                className={`drop-zone${scanning ? ' scanning' : ''}`}
                onClick={() => !scanning && fileRef.current.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
              >
                {!scanning && (
                  <div className="drop-inner">
                    <i className="ti ti-camera-up drop-icon" />
                    <div className="drop-txt">Tap or drag a receipt</div>
                    <div className="drop-sub">AI reads vendor, amount, date & GST automatically</div>
                  </div>
                )}
                {scanning && (
                  <div className="scan-state">
                    <div className="scan-label">{scanLabel}</div>
                    <div className="scan-progress"><div className="scan-bar" style={{ width: scanPct + '%' }} /></div>
                  </div>
                )}
              </div>

              <input type="file" ref={fileRef} accept="image/*,application/pdf" style={{ display: 'none' }} onChange={(e) => handleFile(e.target.files[0])} />

              {previewSrc && !scanning && <img src={previewSrc} alt="Receipt preview" className="preview-img" />}

              {/* AI result form */}
              {aiData && (
                <div className="ai-result">
                  <div className="ai-tag"><i className="ti ti-sparkles" /> Auto-filled by AI — please verify</div>
                  <div className="ai-confidence"><span className="conf-dot" /> High confidence extraction</div>
                  <div className="form-row" style={{ marginBottom: 10 }}>
                    <div className="form-group">
                      <label className="form-label">Vendor</label>
                      <input className="form-input" value={form.vendor || ''} onChange={e => setForm({ ...form, vendor: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Amount ($)</label>
                      <input className="form-input" value={form.amount || ''} onChange={e => setForm({ ...form, amount: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date</label>
                      <input className="form-input" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">GST ($)</label>
                      <input className="form-input" value={form.gst || ''} onChange={e => setForm({ ...form, gst: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select className="form-input" value={form.category || ''} onChange={e => setForm({ ...form, category: e.target.value })}>
                      <option>Office expenses</option>
                      <option>Motor vehicle</option>
                      <option>Meals & entertainment</option>
                      <option>Professional development</option>
                      <option>Travel</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <input className="form-input" value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />
                  </div>
                  <button className="btn btn-pri btn-full" onClick={handleSave}>
                    <i className="ti ti-check" /> Confirm & save
                  </button>
                </div>
              )}

              {saved && (
                <div className="save-confirm">
                  <i className="ti ti-circle-check" /> Receipt saved successfully
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="ctitle">All receipts</div>
            {receipts.map((r, i) => (
              <div className="item-row" key={i}>
                <div className="item-icon"><i className={`ti ${r.icon}`} /></div>
                <div className="item-info"><div className="item-name">{r.name}</div><div className="item-date">{r.date}</div></div>
                <div className="item-right"><div className="item-amount">{r.amount}</div><span className={`badge ${r.statusClass}`}>{r.status}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
