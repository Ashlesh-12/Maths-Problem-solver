#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>
#include <string>
#include "tinyexpr.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 8) {
        cout << "Error: Not enough arguments.\n";
        return 1;
    }
    
    double c2 = stod(argv[1]);
    double L = stod(argv[2]);
    double h = stod(argv[3]);
    double T = stod(argv[4]);
    double u0 = stod(argv[5]);
    double uL = stod(argv[6]);
    string expr_str = argv[7];
    
    // Bender-Schmidt requires k = h^2 / (2 * c^2)
    double k = (h * h) / (2.0 * c2);
    
    int nt = round(T / k);
    int nx = round(L / h);
    
    double x_val;
    te_variable vars[] = {{"x", &x_val}};
    int err;
    te_expr *expr = te_compile(expr_str.c_str(), vars, 1, &err);
    if (!expr) {
        cout << "Error: Could not parse expression '" << expr_str << "' at position " << err << "\n";
        return 1;
    }
    
    cout << "1D Heat Equation - Bender-Schmidt Method\n";
    cout << "========================================\n\n";
    cout << "Given c^2 = " << c2 << ", h = " << h << "\n";
    cout << "For Bender-Schmidt, we set lambda = k*c^2 / h^2 = 1/2\n";
    cout << "Therefore, time step k = h^2 / (2*c^2) = " << k << "\n\n";
    cout << "Formula: u(x, t+k) = 1/2 * [ u(x-h, t) + u(x+h, t) ]\n\n";
    
    vector<double> u(nx + 1);
    
    // Evaluate initial condition
    for (int i = 0; i <= nx; i++) {
        x_val = i * h;
        u[i] = te_eval(expr);
    }
    // ensure boundary values match user inputs
    u[0] = u0; 
    u[nx] = uL;

    cout << fixed << setprecision(4);
    cout << "Initial row (t = 0):\n";
    for (int i=0; i<=nx; i++) {
        cout << "u(" << i*h << ", 0) = " << u[i] << "\n";
    }
    cout << "\n";
    
    vector<double> u_new(nx + 1, 0);
    u_new[0] = u0;
    u_new[nx] = uL;

    cout << "Iterations:\n";
    for (int t = 1; t <= nt; t++) {
        double current_t = t * k;
        cout << "Step " << t << " (t = " << current_t << "):\n";
        cout << "-----------------------\n";
        
        for (int i = 1; i < nx; i++) {
            u_new[i] = 0.5 * (u[i-1] + u[i+1]);
            cout << "u(" << i*h << ", " << current_t << ") = 1/2 * [" << u[i-1] << " + " << u[i+1] << "] = " << u_new[i] << "\n";
        }
        cout << "\n";
        
        for (int i = 1; i < nx; i++) u[i] = u_new[i];
    }
    
    te_free(expr);
    return 0;
}
