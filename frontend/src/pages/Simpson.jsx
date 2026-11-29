import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Simpson() {
  const [expr, setExpr] = useState("1/(1+x^2)");
  const [a, setA] = useState("0");
  const [b, setB] = useState("1");
  const [n, setN] = useState("6");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/m3/simpson', {
        expr,
        a: parseFloat(a),
        b: parseFloat(b),
        n: parseInt(n)
      });
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Simpson's 1/3rd Rule</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Expression for f(x)</label>
          <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Lower Limit (a)</label>
          <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Upper Limit (b)</label>
          <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} required />
        </div>
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Number of Subintervals (n must be even)</label>
          <input type="number" min="2" step="2" value={n} onChange={(e) => setN(e.target.value)} required />
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Evaluating...' : 'Evaluate Integral'}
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
