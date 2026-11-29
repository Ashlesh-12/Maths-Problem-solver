#include <iostream>
#include <iomanip>
#include <vector>
#include <string>
#include "tinyexpr.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 8) return 1;

    int Nx = stoi(argv[1]);
    int Ny = stoi(argv[2]);
    int n_iter = stoi(argv[3]);
    double x0 = stod(argv[4]);
    double y0 = stod(argv[5]);
    double h = stod(argv[6]);
    string expr_str = argv[7];
    
    int expected_args = 12 + 2*Nx + 2*Ny;
    if (argc < expected_args) {
        cout << "Error: Not enough arguments for a " << Nx << "x" << Ny << " inner grid.\n";
        return 1;
    }

    int idx = 8;
    vector<double> Top(Nx), Bottom(Nx), Left(Ny), Right(Ny);
    for (int i=0; i<Nx; i++) Top[i] = stod(argv[idx++]);
    for (int i=0; i<Nx; i++) Bottom[i] = stod(argv[idx++]);
    for (int i=0; i<Ny; i++) Left[i] = stod(argv[idx++]);
    for (int i=0; i<Ny; i++) Right[i] = stod(argv[idx++]);
    
    double TL = stod(argv[idx++]);
    double TR = stod(argv[idx++]);
    double BL = stod(argv[idx++]);
    double BR = stod(argv[idx++]);

    double x_val, y_val;
    te_variable vars[] = {{"x", &x_val}, {"y", &y_val}};
    int err;
    te_expr *expr = te_compile(expr_str.c_str(), vars, 2, &err);
    
    if (!expr) {
        cout << "Error: Could not parse expression '" << expr_str << "' at position " << err << "\n";
        return 1;
    }

    // Create 2D grid U of size (Ny+2) x (Nx+2)
    vector<vector<double>> U(Ny + 2, vector<double>(Nx + 2, 0.0));

    // Set boundaries
    for (int j=1; j<=Nx; j++) {
        U[0][j] = Top[j-1];
        U[Ny+1][j] = Bottom[j-1];
    }
    for (int i=1; i<=Ny; i++) {
        U[i][0] = Left[i-1];
        U[i][Nx+1] = Right[i-1];
    }
    U[0][0] = TL;
    U[0][Nx+1] = TR;
    U[Ny+1][0] = BL;
    U[Ny+1][Nx+1] = BR;

    // Precalculate f(x_i, y_j)
    vector<vector<double>> F(Ny + 2, vector<double>(Nx + 2, 0.0));
    for (int i = 1; i <= Ny; i++) {
        for (int j = 1; j <= Nx; j++) {
            // (x0, y0) is bottom-left corner
            x_val = x0 + j * h;
            y_val = y0 + (Ny + 1 - i) * h;
            F[i][j] = te_eval(expr);
        }
    }

    cout << "Elliptic PDE: Poisson Equation (" << Nx << "x" << Ny << " inner nodes)\n";
    cout << "======================================================\n\n";

    cout << "Step 1: Initialization\n";
    cout << "----------------------\n";
    cout << "Initializing all inner nodes to 0.\n\n";

    cout << "Step 2: Liebmann's Iteration Method for Poisson\n";
    cout << "-----------------------------------------------\n";
    cout << "Formula: u(i,j) = 1/4 * [ u(i-1,j) + u(i+1,j) + u(i,j-1) + u(i,j+1) - h^2 * f(x,y) ]\n\n";

    cout << fixed << setprecision(4);
    double h2 = h * h;

    for (int iter = 1; iter <= n_iter; iter++) {
        cout << "Iteration " << iter << ":\n";
        for (int i = 1; i <= Ny; i++) {
            for (int j = 1; j <= Nx; j++) {
                int k = (i - 1) * Nx + j;
                double f_val = F[i][j];
                U[i][j] = (U[i-1][j] + U[i+1][j] + U[i][j-1] + U[i][j+1] - h2 * f_val) / 4.0;
                cout << "u" << k << " = 1/4 * (" << U[i-1][j] << " + " << U[i+1][j] << " + " << U[i][j-1] << " + " << U[i][j+1] << " - " << h2 << "*(" << f_val << ")) = " << U[i][j] << "\n";
            }
        }
        cout << "\n";
    }

    te_free(expr);
    return 0;
}
