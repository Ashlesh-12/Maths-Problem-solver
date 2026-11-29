import React, { useState } from 'react';
import axios from 'axios';
import { Play, Plus, Minus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Lagrange() {
  const [points, setPoints] = useState([
    { x: 5, y: 150 },
    { x: 7, y: 392 },
    { x: 11, y: 1452 },
    { x: 13, y: 2366 }
  ]);
  const [xp, setXp] = useState(9); // X value to interpolate
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const addPoint = () => {
    setPoints([...points, { x: 0, y: 0 }]);
  };

  const removePoint = (index) => {
    if (points.length <= 2) return;
    setPoints(points.filter((_, i) => i !== index));
  };

  const handlePointChange = (index, field, value) => {
    const newPoints = [...points];
    newPoints[index][field] = value === '' ? '' : parseFloat(value);
    setPoints(newPoints);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const xVals = points.map(p => Number(p.x) || 0);
      const yVals = points.map(p => Number(p.y) || 0);
      
      const res = await axios.post('http://localhost:3001/api/m2/lagrange', {
        n: points.length,
        x: xVals,
        y: yVals,
        xp: Number(xp)
      });
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Lagrange Interpolation</h2>
      
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Find the interpolated value of Y at a specific X point using a set of known data points.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ marginBottom: '2rem', maxWidth: '300px' }}>
          <label>X value to interpolate (Xp)</label>
          <input 
            type="number" 
            step="any" 
            value={xp} 
            onChange={(e) => setXp(e.target.value)} 
            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.2)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', color: 'white' }}
            required 
          />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 50px', gap: '1rem', marginBottom: '0.5rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>
            <div>X Value</div>
            <div>Y Value</div>
            <div></div>
          </div>
          
          {points.map((p, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 50px', gap: '1rem', marginBottom: '0.75rem' }}>
              <input
                type="number"
                step="any"
                value={p.x}
                onChange={(e) => handlePointChange(i, 'x', e.target.value)}
                style={{ width: '100%', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.2)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', color: 'white' }}
                required
              />
              <input
                type="number"
                step="any"
                value={p.y}
                onChange={(e) => handlePointChange(i, 'y', e.target.value)}
                style={{ width: '100%', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.2)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', color: 'white' }}
                required
              />
              <button 
                type="button" 
                onClick={() => removePoint(i)} 
                className="btn" 
                style={{ padding: '0', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.5)' }}
                disabled={points.length <= 2}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          
          <button type="button" onClick={addPoint} className="btn" style={{ marginTop: '0.5rem', background: 'transparent', border: '1px dashed var(--border-color)', color: 'var(--text-muted)' }}>
            <Plus size={18} /> Add Data Point
          </button>
        </div>

        <button type="submit" className="btn" disabled={loading}>
          <Play size={18} />
          {loading ? 'Interpolating...' : 'Interpolate'}
        </button>
      </form>

      {output && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="output-container" style={{ marginTop: '2rem' }}>
          <pre>{output}</pre>
        </motion.div>
      )}
    </motion.div>
  );
}
