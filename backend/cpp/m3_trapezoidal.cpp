#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>
#include <string>
#include "tinyexpr.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 5) return 1;
    
    string expr_str = argv[1];
    double a = stod(argv[2]);
    double b = stod(argv[3]);
    int n = stoi(argv[4]);
    
    double x_val;
    te_variable vars[] = {{"x", &x_val}};
    int err;
    te_expr *expr = te_compile(expr_str.c_str(), vars, 1, &err);
    
    if (!expr) {
        cout << "Error: Could not parse expression at position " << err << "\n";
        return 1;
    }

    auto f = [&](double x_in) {
        x_val = x_in;
        return te_eval(expr);
    };

    double h = (b - a) / n;
    
    cout << "Trapezoidal Rule\n";
    cout << "----------------\n";
    cout << "h = " << h << "\n\n";

    cout << "  i  |      x      |      y=f(x) \n";
    cout << "---------------------------------\n";
    for (int i = 0; i <= n; i++) {
        double current_x = a + i * h;
        cout << setw(4) << i << " | " << fixed << setprecision(6) << setw(11) << current_x << " | " << setw(11) << f(current_x) << "\n";
    }
    cout << "\n";
    
    double sum = f(a) + f(b);
    cout << "y0 + yn = " << sum << "\n";
    
    double intermediate_sum = 0;
    for (int i = 1; i < n; i++) {
        intermediate_sum += f(a + i * h);
    }
    
    cout << "2 * Sum(y_i) = " << 2 * intermediate_sum << "\n";
    
    double result = (h / 2.0) * (sum + 2 * intermediate_sum);
    
    cout << "\nIntegral value: " << fixed << setprecision(6) << result << "\n";
    
    te_free(expr);
    return 0;
}
