import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FixedPoint() {
  const [x0, setX0] = useState("0");
  const [tol, setTol] = useState("0.0001");
  const [maxIter, setMaxIter] = useState("100");
  const [expr, setExpr] = useState("cos(x)"); // for g(x) = cos(x)
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/m1/fixed-point', {
        x0: parseFloat(x0),
        tol: parseFloat(tol),
        maxIter: parseInt(maxIter),
        expr: expr
      });
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Fixed-Point Iteration Method</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Expression for g(x)</label>
          <input 
            type="text" 
            value={expr} 
            onChange={(e) => setExpr(e.target.value)}
            placeholder="e.g., cos(x) or 0.5 + x^3"
            required 
          />
          <small style={{ color: 'var(--text-muted)' }}>Enter any math expression using x, e.g., cos(x), sin(x), exp(x), x^2 + 1</small>
        </div>
        
        <div className="form-group">
          <label>Initial Guess (x0)</label>
          <input type="number" step="any" value={x0} onChange={(e) => setX0(e.target.value)} required />
        </div>
        
        <div className="form-group">
          <label>Tolerance</label>
          <input type="number" step="any" value={tol} onChange={(e) => setTol(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Max Iterations</label>
          <input type="number" value={maxIter} onChange={(e) => setMaxIter(e.target.value)} required />
        </div>

        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Solving...' : 'Solve Equation'}
          </button>
        </div>
      </form>

      {output && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="output-container" style={{ marginTop: '2rem' }}>
          <pre>{output}</pre>
        </motion.div>
      )}
    </motion.div>
  );
}
