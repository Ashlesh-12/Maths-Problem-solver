import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Heat() {
  const [c2, setC2] = useState(1);
  const [L, setL] = useState(1);
  const [h, setH] = useState(0.2);
  const [targetT, setTargetT] = useState(0.1);
  const [u0, setU0] = useState(0);
  const [uL, setUL] = useState(0);
  const [expr, setExpr] = useState("sin(3.14159265 * x)");
  
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { 
        c2: parseFloat(c2), L: parseFloat(L), h: parseFloat(h), 
        targetT: parseFloat(targetT), u0: parseFloat(u0), uL: parseFloat(uL), 
        expr 
      };
      const res = await axios.post('http://localhost:3001/api/m5/heat', payload);
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>1D Heat Equation (Bender-Schmidt)</h2>
      <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
        Solves ∂u/∂t = c² ∂²u/∂x² using the Bender-Schmidt explicit method (λ = 1/2). 
        The time step k is automatically calculated as k = h² / (2c²).
      </p>
      
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label>Coefficient c²</label>
            <input type="number" step="any" value={c2} onChange={(e) => setC2(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Length L</label>
            <input type="number" step="any" value={L} onChange={(e) => setL(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Space Step (h)</label>
            <input type="number" step="any" value={h} onChange={(e) => setH(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Target Time (T)</label>
            <input type="number" step="any" min="0" value={targetT} onChange={(e) => setTargetT(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Left Boundary u(0, t)</label>
            <input type="number" step="any" value={u0} onChange={(e) => setU0(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Right Boundary u(L, t)</label>
            <input type="number" step="any" value={uL} onChange={(e) => setUL(e.target.value)} required />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Initial Condition f(x) for u(x, 0)</label>
            <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} required />
            <small style={{ color: 'var(--text-muted)' }}>Example: sin(3.14159 * x) or a polynomial like x*(1-x)</small>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Solving...' : 'Solve Heat Equation'}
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
