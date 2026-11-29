import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Calculator, Variable, FunctionSquare, LayoutDashboard, Activity, CheckSquare, Maximize2, Cpu, BarChart2 } from 'lucide-react';
import './App.css';

// Module 1
import FixedPoint from './pages/FixedPoint';
import GaussJordan from './pages/GaussJordan';

// Module 2
import GaussJacobi from './pages/GaussJacobi';
import ParabolaFit from './pages/ParabolaFit';
import LineFit from './pages/LineFit';
import Lagrange from './pages/Lagrange';

// Module 3
import Trapezoidal from './pages/Trapezoidal';
import Simpson from './pages/Simpson';
import DoubleIntegral from './pages/DoubleIntegral';

// Module 4
import Euler from './pages/Euler';
import RK4 from './pages/RK4';
import Adams from './pages/Adams';

// Module 5
import Heat from './pages/Heat';
import Laplace from './pages/Laplace';
import Poisson from './pages/Poisson';

function App() {
  const routes = [
    { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20} />, module: 0 },
    // M1
    { path: '/m1/fixed-point', name: 'Fixed-Point Iteration', icon: <FunctionSquare size={20} />, module: 1 },
    { path: '/m1/gauss-jacobi', name: 'Gauss-Jacobi Method', icon: <CheckSquare size={20} />, module: 1 },
    { path: '/m1/gauss-jordan', name: 'Gauss-Jordan Method', icon: <Calculator size={20} />, module: 1 },
    // M2
    { path: '/m2/linefit', name: 'Curve Fitting (Line)', icon: <BarChart2 size={20} />, module: 2 },
    { path: '/m2/parabolafit', name: 'Curve Fitting (Parabola)', icon: <BarChart2 size={20} />, module: 2 },
    { path: '/m2/lagrange', name: 'Lagrange Interpolation', icon: <Maximize2 size={20} />, module: 2 },
    // M3
    { path: '/m3/trapezoidal', name: 'Trapezoidal Rule', icon: <Activity size={20} />, module: 3 },
    { path: '/m3/simpson', name: 'Simpson\'s 1/3 Rule', icon: <Activity size={20} />, module: 3 },
    { path: '/m3/double-integral', name: 'Double Integral (Trapezoidal)', icon: <Activity size={20} />, module: 3 },
    // M4
    { path: '/m4/euler', name: 'Euler\'s Method', icon: <Cpu size={20} />, module: 4 },
    { path: '/m4/rk4', name: '4th Order RK', icon: <Cpu size={20} />, module: 4 },
    { path: '/m4/adams', name: 'Adams-Bashforth', icon: <Cpu size={20} />, module: 4 },
    // M5
    { path: '/m5/laplace', name: 'Laplace (Elliptic)', icon: <Activity size={20} />, module: 5 },
    { path: '/m5/poisson', name: 'Poisson Equation', icon: <Activity size={20} />, module: 5 },
    { path: '/m5/heat', name: '1D Heat (Bender-Schmidt)', icon: <Activity size={20} />, module: 5 },
  ];

  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar glass">
          <div className="sidebar-header">
            <h1>NumSolve</h1>
          </div>
          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={20} /> Dashboard
            </NavLink>

            {[1, 2, 3, 4, 5].map(m => (
              <div key={m}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ paddingLeft: '1rem', marginTop: '1rem' }}>Module {m}</label>
                </div>
                {routes.filter(r => r.module === m).map(route => (
                  <NavLink 
                    key={route.path} 
                    to={route.path} 
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  >
                    {route.icon}
                    {route.name}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <div className="glass" style={{ padding: '3rem', borderRadius: '1rem', textAlign: 'center' }}>
                <h2>Welcome to NumSolve</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
                  Select a numerical method from the sidebar to start solving equations and systems.
                </p>
              </div>
            } />
            <Route path="/m1/fixed-point" element={<FixedPoint />} />
            <Route path="/m1/gauss-jordan" element={<GaussJordan />} />
            <Route path="/m1/gauss-jacobi" element={<GaussJacobi />} />
            
            <Route path="/m2/linefit" element={<LineFit />} />
            <Route path="/m2/parabolafit" element={<ParabolaFit />} />
            <Route path="/m2/lagrange" element={<Lagrange />} />
            
            <Route path="/m3/trapezoidal" element={<Trapezoidal />} />
            <Route path="/m3/simpson" element={<Simpson />} />
            <Route path="/m3/double-integral" element={<DoubleIntegral />} />

            <Route path="/m3/linefit" element={<LineFit />} />
            
            <Route path="/m4/euler" element={<Euler />} />
            <Route path="/m4/rk4" element={<RK4 />} />
            <Route path="/m4/adams" element={<Adams />} />
            
            <Route path="/m5/laplace" element={<Laplace />} />
            <Route path="/m5/poisson" element={<Poisson />} />
            <Route path="/m5/heat" element={<Heat />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
