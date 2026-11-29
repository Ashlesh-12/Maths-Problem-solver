import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DoubleIntegral() {
  const [expr, setExpr] = useState("x*y");
  const [x0, setX0] = useState("0");
  const [x1, setX1] = useState("1");
  const [y0, setY0] = useState("0");
  const [y1, setY1] = useState("1");
  const [h, setH] = useState("0.25");
  const [k, setK] = useState("0.25");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/m3/double-integral', {
        expr,
        x0: parseFloat(x0),
        x1: parseFloat(x1),
        y0: parseFloat(y0),
        y1: parseFloat(y1),
        h: parseFloat(h),
        k: parseFloat(k)
      });
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Double Integral (Trapezoidal Rule)</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Expression for f(x, y)</label>
          <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>X Lower Limit (x0)</label>
          <input type="number" step="any" value={x0} onChange={(e) => setX0(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>X Upper Limit (x1)</label>
          <input type="number" step="any" value={x1} onChange={(e) => setX1(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Y Lower Limit (y0)</label>
          <input type="number" step="any" value={y0} onChange={(e) => setY0(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Y Upper Limit (y1)</label>
          <input type="number" step="any" value={y1} onChange={(e) => setY1(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Step size in X (h)</label>
          <input type="number" step="any" min="0.0001" value={h} onChange={(e) => setH(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Step size in Y (k)</label>
          <input type="number" step="any" min="0.0001" value={k} onChange={(e) => setK(e.target.value)} required />
        </div>
        
        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Evaluating...' : 'Evaluate Double Integral'}
          </button>
        </div>
      </form>

      {output && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="output-container" style={{ marginTop: '2rem', overflowX: 'auto' }}>
          <pre style={{ whiteSpace: 'pre' }}>{output}</pre>
        </motion.div>
      )}
    </motion.div>
  );
}
