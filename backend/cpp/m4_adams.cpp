#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>
#include <string>
#include "tinyexpr.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 6) return 1;
    
    double x0 = stod(argv[1]);
    double y0 = stod(argv[2]);
    double h = stod(argv[3]);
    int n = stoi(argv[4]);
    string expr_str = argv[5];
    
    double x_val, y_val;
    te_variable vars[] = {{"x", &x_val}, {"y", &y_val}};
    int err;
    te_expr *expr = te_compile(expr_str.c_str(), vars, 2, &err);
    
    if (!expr) {
        cout << "Error: Could not parse expression at position " << err << "\n";
        return 1;
    }

    auto f = [&](double x_in, double y_in) {
        x_val = x_in;
        y_val = y_in;
        return te_eval(expr);
    };
    
    cout << "Adams-Bashforth Predictor-Corrector Method\n";
    cout << "Step |      x      |      y      \n";
    cout << "---------------------------------\n";
    
    vector<double> x(n + 1), y(n + 1);
    x[0] = x0; y[0] = y0;
    cout << setw(4) << 0 << " | " << fixed << setprecision(6) << setw(11) << x[0] << " | " << setw(11) << y[0] << "\n";
    
    // Bootstrap with RK4 for first 3 steps
    for (int i = 1; i <= 3 && i <= n; i++) {
        double k1 = h * f(x[i-1], y[i-1]);
        double k2 = h * f(x[i-1] + h / 2.0, y[i-1] + k1 / 2.0);
        double k3 = h * f(x[i-1] + h / 2.0, y[i-1] + k2 / 2.0);
        double k4 = h * f(x[i-1] + h, y[i-1] + k3);
        
        y[i] = y[i-1] + (k1 + 2 * k2 + 2 * k3 + k4) / 6.0;
        x[i] = x[i-1] + h;
        cout << setw(4) << i << " | " << setw(11) << x[i] << " | " << setw(11) << y[i] << "\n";
    }
    
    for (int i = 3; i < n; i++) {
        double f0 = f(x[i], y[i]);
        double f1 = f(x[i-1], y[i-1]);
        double f2 = f(x[i-2], y[i-2]);
        double f3 = f(x[i-3], y[i-3]);
        
        // Predictor
        double yp = y[i] + h / 24.0 * (55 * f0 - 59 * f1 + 37 * f2 - 9 * f3);
        x[i+1] = x[i] + h;
        
        // Corrector
        double fp = f(x[i+1], yp);
        y[i+1] = y[i] + h / 24.0 * (9 * fp + 19 * f0 - 5 * f1 + f2);
        
        cout << setw(4) << i+1 << " | " << setw(11) << x[i+1] << " | " << setw(11) << y[i+1] << "\n";
    }
    
    te_free(expr);
    return 0;
}
