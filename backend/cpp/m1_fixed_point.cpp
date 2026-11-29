#include <iostream>
#include <cmath>
#include <iomanip>
#include <string>
#include "tinyexpr.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 5) {
        cout << "Error: Not enough arguments.\n";
        return 1;
    }

    double x0 = stod(argv[1]);
    double tol = stod(argv[2]);
    int maxIter = stoi(argv[3]);
    string expr_str = argv[4];

    double x;
    te_variable vars[] = {{"x", &x}};
    int err;
    te_expr *expr = te_compile(expr_str.c_str(), vars, 1, &err);

    if (!expr) {
        cout << "Error: Could not parse expression at position " << err << "\n";
        return 1;
    }

    cout << "Fixed-Point Iteration Method\n";
    cout << "----------------------------\n";
    cout << "Iteration |      x_i      |     g(x_i)    |   |x_{i+1}-x_i| \n";
    cout << "--------------------------------------------------------------\n";

    double x_curr = x0;
    for (int i = 1; i <= maxIter; ++i) {
        x = x_curr; // Set variable for tinyexpr
        double x_next = te_eval(expr);
        double diff = abs(x_next - x_curr);

        cout << setw(9) << i << " | " 
             << fixed << setprecision(6) << setw(13) << x_curr << " | "
             << setw(13) << x_next << " | "
             << setw(13) << diff << "\n";

        if (diff < tol) {
            cout << "--------------------------------------------------------------\n";
            cout << "Converged to root: " << x_next << " in " << i << " iterations.\n";
            te_free(expr);
            return 0;
        }
        x_curr = x_next;
    }

    cout << "--------------------------------------------------------------\n";
    cout << "Did not converge within " << maxIter << " iterations.\n";
    te_free(expr);
    return 0;
}
