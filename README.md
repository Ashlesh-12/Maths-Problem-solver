# NumSolve

NumSolve is a web app for exploring numerical methods. It combines a React interface with a Node.js/Express API and C++ solver programs. Enter a method's inputs in the browser to run a solver and view its output.

## Methods

| Module | Methods |
| --- | --- |
| 1 — Roots and linear systems | Fixed-point iteration, Gauss-Jacobi, Gauss-Jordan |
| 2 — Curve fitting and interpolation | Linear fit, parabolic fit, Lagrange interpolation |
| 3 — Numerical integration | Trapezoidal rule, Simpson's 1/3 rule, double integral |
| 4 — Initial-value problems | Euler, fourth-order Runge-Kutta (RK4), Adams-Bashforth |
| 5 — Partial differential equations | Heat equation, Laplace equation, Poisson equation |

## Requirements

- Windows
- Node.js and npm
- GCC and G++ available on `PATH` (for building the C++ solvers)

## Getting started

Open PowerShell in the repository directory.

### 1. Install dependencies

```powershell
cd backend
npm ci
cd ..\frontend
npm ci
cd ..
```

### 2. Build the C++ solvers

The backend runs Windows `.exe` files from `backend\exe`. These generated executables are not tracked in Git, so build them after cloning (and whenever you change a solver):

```powershell
New-Item -ItemType Directory -Force backend\exe | Out-Null
gcc -c backend\cpp\tinyexpr.c -o backend\cpp\tinyexpr.o
if ($LASTEXITCODE -ne 0) { throw "Failed to compile tinyexpr.c" }

Get-ChildItem backend\cpp\*.cpp | ForEach-Object {
    $output = Join-Path backend\exe ($_.BaseName + ".exe")
    g++ $_.FullName backend\cpp\tinyexpr.o -o $output
    if ($LASTEXITCODE -ne 0) { throw "Failed to compile $($_.Name)" }
}
```

### 3. Start the app

Run the backend and frontend in separate PowerShell windows:

```powershell
# Terminal 1 — from the repository root
cd backend
npm start
```

```powershell
# Terminal 2 — from the repository root
cd frontend
npm run dev
```

Open the local URL printed by Vite, usually <http://localhost:5173>. The API listens on <http://localhost:3001>.

On Windows, you can alternatively run `start.bat` from the repository root to open both development servers in separate command windows. Make sure to install dependencies and build the solvers first.

## Development

Run the frontend linter from `frontend`:

```powershell
npm run lint
```

Create a production frontend build:

```powershell
npm run build
```

Frontend pages are in `frontend\src\pages`, API routes and solver execution are in `backend\server.js`, and C++ solver sources (including `tinyexpr`) are in `backend\cpp`.
