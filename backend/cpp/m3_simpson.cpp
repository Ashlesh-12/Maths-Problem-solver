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
    
    if (n % 2 != 0) {
        cout << "Error: n must be even for Simpson's 1/3 rule.\n";
        return 1;
    }
    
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
    
    cout << "Simpson's 1/3rd Rule\n";
    cout << "--------------------\n";
    cout << "h = " << h << "\n\n";

    cout << "  i  |      x      |      y=f(x) \n";
    cout << "---------------------------------\n";
    for (int i = 0; i <= n; i++) {
        double current_x = a + i * h;
        cout << setw(4) << i << " | " << fixed << setprecision(6) << setw(11) << current_x << " | " << setw(11) << f(current_x) << "\n";
    }
    cout << "\n";
    
    double sum = f(a) + f(b);
    
    double odd_sum = 0;
    double even_sum = 0;
    
    for (int i = 1; i < n; i++) {
        if (i % 2 == 0) {
            even_sum += f(a + i * h);
        } else {
            odd_sum += f(a + i * h);
        }
    }
    
    cout << "y0 + yn = " << sum << "\n";
    cout << "4 * Sum(y_odd)  = " << 4 * odd_sum << "\n";
    cout << "2 * Sum(y_even) = " << 2 * even_sum << "\n";
    
    double result = (h / 3.0) * (sum + 4 * odd_sum + 2 * even_sum);
    
    cout << "\nIntegral value: " << fixed << setprecision(6) << result << "\n";
    
    te_free(expr);
    return 0;
}
