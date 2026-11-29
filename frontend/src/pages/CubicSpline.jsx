import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CubicSpline() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("{}");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = JSON.parse(input);
      const res = await axios.post('http://localhost:3001/api/m3/spline', data);
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>CubicSpline</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <div className="form-group">
          <label>JSON Input for m3/spline</label>
          <textarea 
            rows="5"
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}
            required 
          />
          <small style={{ color: 'var(--text-muted)' }}>{"Expects { n, x: [...], y: [...] }"}</small>
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Solving...' : 'Solve'}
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
