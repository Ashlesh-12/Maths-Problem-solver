const express = require('express');
const cors = require('cors');
const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const solversDir = path.join(__dirname, 'exe');

// Utility to run a C++ solver
function runSolver(executableName, args, res) {
    const exePath = path.join(solversDir, executableName + '.exe');
    if (!fs.existsSync(exePath)) {
        return res.status(500).json({ error: `Executable ${executableName}.exe not found. Please compile the C++ code first.` });
    }

    // args must be an array of strings
    execFile(exePath, args, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error executing ${executableName}:`, error);
            if (stdout.trim().length > 0) {
                // If C++ printed a validation error to stdout before exiting with code 1
                return res.status(400).json({ error: stdout });
            }
            return res.status(500).json({ error: error.message, stderr });
        }
        res.json({ output: stdout });
    });
}

// Module 1: Fixed Point Iteration
app.post('/api/m1/fixed-point', (req, res) => {
    const { x0, tol, maxIter, expr } = req.body;
    const args = [x0, tol, maxIter, expr];
    runSolver('m1_fixed_point', args, res);
});

// Module 1: Gauss-Jordan
app.post('/api/m1/gauss-jordan', (req, res) => {
    // Expects { n, matrix } where matrix is 1D array of n*(n+1) elements
    const { n, matrix } = req.body;
    const args = [n, ...matrix];
    runSolver('m1_gauss_jordan', args, res);
});

// Module 1: Gauss-Jacobi
app.post('/api/m1/gauss-jacobi', (req, res) => {
    const { n, maxIter, tol, matrix } = req.body; // matrix has n*(n+1) elements
    const args = [n, maxIter, tol, ...matrix];
    runSolver('m1_gauss_jacobi', args, res);
});

// Module 2
app.post('/api/m2/parabolafit', (req, res) => {
    const { n, x, y } = req.body; // x and y are arrays
    const args = [n, ...x, ...y];
    runSolver('m2_parabolafit', args, res);
});

// Lagrange moved to Module 2 syllabus logically, but route can stay /api/m3/lagrange or be moved.
// Let's keep it as /api/m3/lagrange since frontend hits that, but we'll remove the old M2 ones.


// Module 2: Curve Fitting & Interpolation
app.post('/api/m2/linefit', (req, res) => {
    const { n, x, y } = req.body;
    runSolver('m2_linefit', [n, ...x, ...y], res);
});
app.post('/api/m2/lagrange', (req, res) => {
    const { n, x, y, xp } = req.body;
    runSolver('m2_lagrange', [n, ...x, ...y, xp], res);
});

// Module 3
app.post('/api/m3/trapezoidal', (req, res) => {
    const { expr, a, b, n } = req.body;
    runSolver('m3_trapezoidal', [expr, a, b, n], res);
});
app.post('/api/m3/simpson', (req, res) => {
    const { expr, a, b, n } = req.body;
    runSolver('m3_simpson', [expr, a, b, n], res);
});
app.post('/api/m3/double-integral', (req, res) => {
    const { expr, x0, x1, y0, y1, h, k } = req.body;
    runSolver('m3_double_integral', [expr, x0, x1, y0, y1, h, k], res);
});

// Module 4
app.post('/api/m4/euler', (req, res) => {
    const { x0, y0, h, n, expr } = req.body;
    runSolver('m4_euler', [x0, y0, h, n, expr], res);
});
app.post('/api/m4/rk4', (req, res) => {
    const { x0, y0, h, n, expr } = req.body;
    runSolver('m4_rk4', [x0, y0, h, n, expr], res);
});
app.post('/api/m4/adams', (req, res) => {
    const { x0, y0, h, n, expr } = req.body;
    runSolver('m4_adams', [x0, y0, h, n, expr], res);
});

// Module 5
app.post('/api/m5/laplace', (req, res) => {
    const { Nx, Ny, n_iter, Top, Bottom, Left, Right, TL, TR, BL, BR } = req.body;
    const args = [Nx, Ny, n_iter, ...Top, ...Bottom, ...Left, ...Right, TL, TR, BL, BR];
    runSolver('m5_laplace', args, res);
});
app.post('/api/m5/poisson', (req, res) => {
    const { Nx, Ny, n_iter, x0, y0, h, expr, Top, Bottom, Left, Right, TL, TR, BL, BR } = req.body;
    const args = [Nx, Ny, n_iter, x0, y0, h, expr, ...Top, ...Bottom, ...Left, ...Right, TL, TR, BL, BR];
    runSolver('m5_poisson', args, res);
});
app.post('/api/m5/heat', (req, res) => {
    const { c2, L, h, targetT, u0, uL, expr } = req.body;
    runSolver('m5_heat', [c2, L, h, targetT, u0, uL, expr], res);
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
