import React, { useState } from 'react';
import axios from 'axios';
import { Play, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MatrixInversion() {
  const [n, setN] = useState(3);
  const [matrix, setMatrix] = useState([
    [1, 2, 3],
    [0, 1, 4],
    [5, 6, 0]
  ]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const updateN = (newN) => {
    if (newN < 2 || newN > 10) return;
    const newMatrix = Array(newN).fill(0).map((_, i) => 
      Array(newN).fill(0).map((_, j) => (matrix[i] && matrix[i][j]) || 0)
    );
    setN(newN);
    setMatrix(newMatrix);
  };

  const handleMatrixChange = (i, j, val) => {
    const newMatrix = [...matrix];
    newMatrix[i][j] = val === '' ? '' : parseFloat(val);
    setMatrix(newMatrix);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const flatMatrix = matrix.flat().map(val => Number(val) || 0);
      const res = await axios.post('http://localhost:3001/api/m2/matrix-inversion', {
        n,
        matrix: flatMatrix
      });
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Matrix Inversion Method</h2>
      
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <label style={{ color: 'var(--text-muted)' }}>Matrix Size (n x n):</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button type="button" onClick={() => updateN(n - 1)} className="btn" style={{ padding: '0.5rem' }}><Minus size={16} /></button>
          <span style={{ fontSize: '1.25rem', width: '2rem', textAlign: 'center' }}>{n}</span>
          <button type="button" onClick={() => updateN(n + 1)} className="btn" style={{ padding: '0.5rem' }}><Plus size={16} /></button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
          <label style={{ display: 'block', marginBottom: '1rem', color: 'var(--text-muted)' }}>Enter Matrix A</label>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 100px)`, gap: '0.5rem' }}>
            {matrix.map((row, i) => (
              <React.Fragment key={i}>
                {row.map((val, j) => (
                  <div key={`${i}-${j}`} style={{ position: 'relative' }}>
                    <input
                      type="number"
                      step="any"
                      value={val}
                      onChange={(e) => handleMatrixChange(i, j, e.target.value)}
                      style={{ 
                        width: '100%', 
                        padding: '0.5rem',
                        background: 'rgba(0, 0, 0, 0.2)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '0.25rem',
                        color: 'var(--text-main)'
                      }}
                      required
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <button type="submit" className="btn" disabled={loading}>
          <Play size={18} />
          {loading ? 'Inverting...' : 'Invert Matrix'}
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
