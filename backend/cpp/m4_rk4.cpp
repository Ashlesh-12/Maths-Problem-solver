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

    cout << "4th Order Runge-Kutta Method\n";
    cout << "=================================\n";
    
    double x = x0;
    double y = y0;
    
    cout << fixed << setprecision(6);
    cout << "Initial values:\n";
    cout << "x0 = " << x << "\n";
    cout << "y0 = " << y << "\n";
    cout << "h  = " << h << "\n\n";
    
    for (int i = 1; i <= n; i++) {
        cout << "Step " << i << ":\n";
        cout << "--------\n";
        
        double x_k1 = x;
        double y_k1 = y;
        double k1 = h * f(x_k1, y_k1);
        cout << "k1 = h * f(x, y)\n";
        cout << "   = " << h << " * f(" << x_k1 << ", " << y_k1 << ")\n";
        cout << "   = " << k1 << "\n\n";
        
        double x_k2 = x + h / 2.0;
        double y_k2 = y + k1 / 2.0;
        double k2 = h * f(x_k2, y_k2);
        cout << "k2 = h * f(x + h/2, y + k1/2)\n";
        cout << "   = " << h << " * f(" << x_k2 << ", " << y_k2 << ")\n";
        cout << "   = " << k2 << "\n\n";
        
        double x_k3 = x + h / 2.0;
        double y_k3 = y + k2 / 2.0;
        double k3 = h * f(x_k3, y_k3);
        cout << "k3 = h * f(x + h/2, y + k2/2)\n";
        cout << "   = " << h << " * f(" << x_k3 << ", " << y_k3 << ")\n";
        cout << "   = " << k3 << "\n\n";
        
        double x_k4 = x + h;
        double y_k4 = y + k3;
        double k4 = h * f(x_k4, y_k4);
        cout << "k4 = h * f(x + h, y + k3)\n";
        cout << "   = " << h << " * f(" << x_k4 << ", " << y_k4 << ")\n";
        cout << "   = " << k4 << "\n\n";
        
        double k = (k1 + 2 * k2 + 2 * k3 + k4) / 6.0;
        cout << "k = 1/6 * (k1 + 2*k2 + 2*k3 + k4)\n";
        cout << "  = 1/6 * (" << k1 << " + 2(" << k2 << ") + 2(" << k3 << ") + " << k4 << ")\n";
        cout << "  = " << k << "\n\n";
        
        y = y + k;
        x = x + h;
        
        cout << "New x = " << x << "\n";
        cout << "New y = " << y << "\n\n";
    }
    
    te_free(expr);
    return 0;
}
