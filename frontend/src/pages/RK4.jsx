import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RK4() {
  const [x0, setX0] = useState("0");
  const [y0, setY0] = useState("1");
  const [h, setH] = useState("0.1");
  const [xn, setXn] = useState("0.5");
  const [expr, setExpr] = useState("x*y");
  
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const computedN = Math.round((parseFloat(xn) - parseFloat(x0)) / parseFloat(h));
      const res = await axios.post('http://localhost:3001/api/m4/rk4', {
        x0: parseFloat(x0),
        y0: parseFloat(y0),
        h: parseFloat(h),
        n: computedN,
        expr
      });
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>4th Order Runge-Kutta (RK4) Method</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Expression for y' = f(x, y)</label>
          <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Initial X (x0)</label>
          <input type="number" step="any" value={x0} onChange={(e) => setX0(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Initial Y (y0)</label>
          <input type="number" step="any" value={y0} onChange={(e) => setY0(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Step size (h)</label>
          <input type="number" step="any" min="0.0001" value={h} onChange={(e) => setH(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Target X</label>
          <input type="number" step="any" value={xn} onChange={(e) => setXn(e.target.value)} required />
        </div>
        
        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Evaluating...' : 'Solve'}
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
