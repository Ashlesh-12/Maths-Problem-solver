const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'frontend', 'src', 'pages');

const template = (name, endpoint, extraFields) => `import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ${name}() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("{}");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = JSON.parse(input);
      const res = await axios.post('http://localhost:3001/api/${endpoint}', data);
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>${name}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <div className="form-group">
          <label>JSON Input for ${endpoint}</label>
          <textarea 
            rows="5"
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}
            required 
          />
          <small style={{ color: 'var(--text-muted)' }}>{${JSON.stringify(extraFields)}}</small>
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
`;

const pages = [
  { name: 'GaussJacobi', endpoint: 'm2/gauss-jacobi', extra: 'Expects { n, maxIter, tol, matrix: [flat array of n*(n+1)] }' },
  { name: 'GaussSeidel', endpoint: 'm2/gauss-seidel', extra: 'Expects { n, maxIter, tol, matrix: [flat array of n*(n+1)] }' },
  { name: 'MatrixInversion', endpoint: 'm2/matrix-inversion', extra: 'Expects { n, matrix: [flat array of n*n] }' },
  
  { name: 'Lagrange', endpoint: 'm3/lagrange', extra: 'Expects { n, x: [...], y: [...], xp }' },
  { name: 'CubicSpline', endpoint: 'm3/spline', extra: 'Expects { n, x: [...], y: [...] }' },
  { name: 'LineFit', endpoint: 'm3/linefit', extra: 'Expects { n, x: [...], y: [...] }' },
  
  { name: 'Euler', endpoint: 'm4/euler', extra: 'Expects { x0, y0, h, n, expr }' },
  { name: 'RK4', endpoint: 'm4/rk4', extra: 'Expects { x0, y0, h, n, expr }' },
  { name: 'Adams', endpoint: 'm4/adams', extra: 'Expects { x0, y0, h, n, expr }' },
  
  { name: 'BVP', endpoint: 'm5/bvp', extra: 'Expects { a, b, alpha, beta, n }' },
  { name: 'Heat', endpoint: 'm5/heat', extra: 'Expects { L, T, alpha, nx, nt }' },
  { name: 'Wave', endpoint: 'm5/wave', extra: 'Expects { L, T, c, nx, nt }' },
];

pages.forEach(p => {
  const file = path.join(pagesDir, p.name + '.jsx');
  fs.writeFileSync(file, template(p.name, p.endpoint, p.extra));
});

console.log("Pages generated successfully.");
