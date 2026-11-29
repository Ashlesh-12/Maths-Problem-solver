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

    cout << "Euler's Method\n";
    cout << "Step |      x      |    old_y    |    dy/dx    | old_y + h*dy/dx = new_y\n";
    cout << "------------------------------------------------------------------------\n";
    
    double x = x0;
    double y = y0;
    
    for (int i = 0; i < n; i++) {
        double old_y = y;
        double dy_dx = f(x, y);
        y = old_y + h * dy_dx;
        cout << setw(4) << i << " | " << fixed << setprecision(6) 
             << setw(11) << x << " | " 
             << setw(11) << old_y << " | " 
             << setw(11) << dy_dx << " | " 
             << old_y << " + " << h << "*" << dy_dx << " = " << y << "\n";
        x = x + h;
    }
    cout << setw(4) << n << " | " << setw(11) << x << " | " << setw(11) << y << " | " << setw(11) << "-" << " | " << "-\n";
    
    te_free(expr);
    return 0;
}
