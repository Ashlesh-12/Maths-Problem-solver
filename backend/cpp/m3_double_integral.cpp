#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>
#include <string>
#include "tinyexpr.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 8) return 1;
    
    string expr_str = argv[1];
    double x0 = stod(argv[2]);
    double x1 = stod(argv[3]);
    double y0 = stod(argv[4]);
    double y1 = stod(argv[5]);
    double h = stod(argv[6]);
    double k = stod(argv[7]);
    
    int nx = round((x1 - x0) / h);
    int ny = round((y1 - y0) / k);
    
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

    cout << "Double Integral (Trapezoidal Rule)\n";
    cout << "----------------------------------\n";
    cout << "hx = " << h << "  (nx = " << nx << ")\n";
    cout << "ky = " << k << "  (ny = " << ny << ")\n\n";

    cout << "Grid Values f(x, y):\n";
    cout << setw(8) << "y\\x |";
    for (int i = 0; i <= nx; i++) {
        cout << setw(10) << x0 + i * h;
    }
    cout << "\n--------";
    for (int i = 0; i <= nx; i++) cout << "----------";
    cout << "\n";

    for (int j = 0; j <= ny; j++) {
        cout << fixed << setprecision(2) << setw(5) << y0 + j * k << "  |";
        for (int i = 0; i <= nx; i++) {
            cout << fixed << setprecision(5) << setw(10) << f(x0 + i * h, y0 + j * k);
        }
        cout << "\n";
    }
    cout << "\n";
    
    double sum_corners = f(x0, y0) + f(x1, y0) + f(x0, y1) + f(x1, y1);
    
    double sum_edges = 0;
    for (int i = 1; i < nx; i++) {
        sum_edges += f(x0 + i*h, y0) + f(x0 + i*h, y1);
    }
    for (int j = 1; j < ny; j++) {
        sum_edges += f(x0, y0 + j*k) + f(x1, y0 + j*k);
    }
    
    double sum_interior = 0;
    for (int i = 1; i < nx; i++) {
        for (int j = 1; j < ny; j++) {
            sum_interior += f(x0 + i*h, y0 + j*k);
        }
    }
    
    double result = (h * k / 4.0) * (sum_corners + 2 * sum_edges + 4 * sum_interior);
    
    cout << fixed << setprecision(6);
    cout << "Sum Corners  : " << sum_corners << "\n";
    cout << "Sum Edges    : " << sum_edges << "\n";
    cout << "Sum Interior : " << sum_interior << "\n";
    cout << "\nIntegral value: " << result << "\n";
    
    te_free(expr);
    return 0;
}
