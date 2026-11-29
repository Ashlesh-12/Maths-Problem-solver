import React, { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Poisson() {
  const [Nx, setNx] = useState(2);
  const [Ny, setNy] = useState(2);
  const [nIter, setNIter] = useState(3);
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(0);
  const [h, setH] = useState(1);
  const [expr, setExpr] = useState("-10*(x^2 + y^2 + 10)");
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const [vals, setVals] = useState({
    TL: '0', TR: '0', BL: '0', BR: '0',
    T_1: '0', T_2: '0', T_3: '0',
    B_1: '0', B_2: '0', B_3: '0',
    L_1: '0', L_2: '0', L_3: '0',
    R_1: '0', R_2: '0', R_3: '0'
  });

  const handleChange = (e) => {
    setVals({ ...vals, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const Top = Array.from({length: Nx}, (_, i) => parseFloat(vals[`T_${i+1}`] || 0));
      const Bottom = Array.from({length: Nx}, (_, i) => parseFloat(vals[`B_${i+1}`] || 0));
      const Left = Array.from({length: Ny}, (_, i) => parseFloat(vals[`L_${i+1}`] || 0));
      const Right = Array.from({length: Ny}, (_, i) => parseFloat(vals[`R_${i+1}`] || 0));
      
      const payload = {
        Nx, Ny, n_iter: parseInt(nIter),
        x0: parseFloat(x0), y0: parseFloat(y0), h: parseFloat(h),
        expr,
        Top, Bottom, Left, Right,
        TL: parseFloat(vals.TL || 0),
        TR: parseFloat(vals.TR || 0),
        BL: parseFloat(vals.BL || 0),
        BR: parseFloat(vals.BR || 0)
      };
      
      const res = await axios.post('http://localhost:3001/api/m5/poisson', payload);
      setOutput(res.data.output);
    } catch (error) {
      setOutput(error.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  const inputStyle = { width: '100%', minWidth: '60px', padding: '0.5rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '0.25rem' };
  const cellStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '0.25rem', fontWeight: 'bold' };

  const gridItems = [];
  
  // Top Row
  gridItems.push(<input key="TL" name="TL" value={vals.TL || ''} onChange={handleChange} style={inputStyle} title="Top-Left" required />);
  for (let j = 1; j <= Nx; j++) {
    gridItems.push(<input key={`T_${j}`} name={`T_${j}`} value={vals[`T_${j}`] || ''} onChange={handleChange} style={inputStyle} title={`Top ${j}`} required />);
  }
  gridItems.push(<input key="TR" name="TR" value={vals.TR || ''} onChange={handleChange} style={inputStyle} title="Top-Right" required />);

  // Middle Rows
  for (let i = 1; i <= Ny; i++) {
    gridItems.push(<input key={`L_${i}`} name={`L_${i}`} value={vals[`L_${i}`] || ''} onChange={handleChange} style={inputStyle} title={`Left ${i}`} required />);
    for (let j = 1; j <= Nx; j++) {
      let u_idx = (i - 1) * Nx + j;
      gridItems.push(<div key={`u_${u_idx}`} style={cellStyle}>u{u_idx}</div>);
    }
    gridItems.push(<input key={`R_${i}`} name={`R_${i}`} value={vals[`R_${i}`] || ''} onChange={handleChange} style={inputStyle} title={`Right ${i}`} required />);
  }

  // Bottom Row
  gridItems.push(<input key="BL" name="BL" value={vals.BL || ''} onChange={handleChange} style={inputStyle} title="Bottom-Left" required />);
  for (let j = 1; j <= Nx; j++) {
    gridItems.push(<input key={`B_${j}`} name={`B_${j}`} value={vals[`B_${j}`] || ''} onChange={handleChange} style={inputStyle} title={`Bottom ${j}`} required />);
  }
  gridItems.push(<input key="BR" name="BR" value={vals.BR || ''} onChange={handleChange} style={inputStyle} title="Bottom-Right" required />);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Poisson Equation</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
          <label>Inner Nodes in X (Nx)</label>
          <input type="number" min="1" max="10" value={Nx} onChange={(e) => setNx(parseInt(e.target.value) || 1)} />
        </div>
        <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
          <label>Inner Nodes in Y (Ny)</label>
          <input type="number" min="1" max="10" value={Ny} onChange={(e) => setNy(parseInt(e.target.value) || 1)} />
        </div>
        <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
          <label>Number of Iterations</label>
          <input type="number" min="1" value={nIter} onChange={(e) => setNIter(parseInt(e.target.value) || 1)} />
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="form-group" style={{ flex: 2, minWidth: '150px' }}>
          <label>Expression f(x, y)</label>
          <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} required />
        </div>
        <div className="form-group" style={{ flex: 1, minWidth: '80px' }}>
          <label>Bottom-Left X (x0)</label>
          <input type="number" step="any" value={x0} onChange={(e) => setX0(e.target.value)} required />
        </div>
        <div className="form-group" style={{ flex: 1, minWidth: '80px' }}>
          <label>Bottom-Left Y (y0)</label>
          <input type="number" step="any" value={y0} onChange={(e) => setY0(e.target.value)} required />
        </div>
        <div className="form-group" style={{ flex: 1, minWidth: '80px' }}>
          <label>Grid Spacing (h)</label>
          <input type="number" step="any" value={h} onChange={(e) => setH(e.target.value)} required />
        </div>
      </div>

      <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>The grid updates automatically based on Nx and Ny. Enter the boundary values below:</p>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Nx + 2}, 1fr)`, gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto' }}>
          {gridItems}
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <button type="submit" className="btn" disabled={loading}>
            <Play size={18} />
            {loading ? 'Solving...' : 'Solve Poisson'}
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
