#include <iostream>
#include <iomanip>
#include <vector>
#include <string>

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 4) return 1;

    int Nx = stoi(argv[1]);
    int Ny = stoi(argv[2]);
    int n_iter = stoi(argv[3]);
    
    int expected_args = 8 + 2*Nx + 2*Ny;
    if (argc < expected_args) {
        cout << "Error: Not enough arguments for a " << Nx << "x" << Ny << " inner grid.\n";
        return 1;
    }

    int idx = 4;
    vector<double> Top(Nx), Bottom(Nx), Left(Ny), Right(Ny);
    for (int i=0; i<Nx; i++) Top[i] = stod(argv[idx++]);
    for (int i=0; i<Nx; i++) Bottom[i] = stod(argv[idx++]);
    for (int i=0; i<Ny; i++) Left[i] = stod(argv[idx++]);
    for (int i=0; i<Ny; i++) Right[i] = stod(argv[idx++]);
    
    double TL = stod(argv[idx++]);
    double TR = stod(argv[idx++]);
    double BL = stod(argv[idx++]);
    double BR = stod(argv[idx++]);

    // Create 2D grid U of size (Ny+2) x (Nx+2)
    // U[i][j] where i is row (0 to Ny+1), j is col (0 to Nx+1)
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

    cout << "Elliptic PDE: Laplace Equation (" << Nx << "x" << Ny << " inner nodes)\n";
    cout << "======================================================\n\n";

    if (Nx == 3 && Ny == 3) {
        cout << "Step 1: Initialization using standard and diagonal 5-point formulas\n";
        cout << "-------------------------------------------------------------------\n";
        
        U[2][2] = (U[0][2] + U[4][2] + U[2][0] + U[2][4]) / 4.0;
        cout << fixed << setprecision(4);
        cout << "u5 = 1/4 * (T2 + B2 + L2 + R2) = " << U[2][2] << "\n\n";

        cout << "To find u1, u3, u7, u9 using diagonal 5-point formula:\n";
        U[1][1] = (TL + U[0][2] + U[2][0] + U[2][2]) / 4.0;
        cout << "u1 = 1/4 * (TL + T2 + L2 + u5) = " << U[1][1] << "\n";
        
        U[1][3] = (U[0][2] + TR + U[2][2] + U[2][4]) / 4.0;
        cout << "u3 = 1/4 * (T2 + TR + u5 + R2) = " << U[1][3] << "\n";

        U[3][1] = (U[2][0] + U[2][2] + BL + U[4][2]) / 4.0;
        cout << "u7 = 1/4 * (L2 + u5 + BL + B2) = " << U[3][1] << "\n";

        U[3][3] = (U[2][2] + U[2][4] + U[4][2] + BR) / 4.0;
        cout << "u9 = 1/4 * (u5 + R2 + B2 + BR) = " << U[3][3] << "\n\n";

        cout << "To find u2, u4, u6, u8 using standard 5-point formula:\n";
        U[1][2] = (U[0][2] + U[2][2] + U[1][1] + U[1][3]) / 4.0;
        cout << "u2 = 1/4 * (T2 + u5 + u1 + u3) = " << U[1][2] << "\n";

        U[2][1] = (U[1][1] + U[3][1] + U[2][0] + U[2][2]) / 4.0;
        cout << "u4 = 1/4 * (u1 + u7 + L2 + u5) = " << U[2][1] << "\n";

        U[2][3] = (U[1][3] + U[3][3] + U[2][2] + U[2][4]) / 4.0;
        cout << "u6 = 1/4 * (u3 + u9 + u5 + R2) = " << U[2][3] << "\n";

        U[3][2] = (U[3][1] + U[3][3] + U[2][2] + U[4][2]) / 4.0;
        cout << "u8 = 1/4 * (u7 + u9 + u5 + B2) = " << U[3][2] << "\n\n";

    } else {
        cout << "Step 1: Initialization\n";
        cout << "----------------------\n";
        cout << "Initializing all inner nodes to 0 (default for arbitrary grid sizes).\n\n";
    }

    cout << "Step 2: Liebmann's Iteration Method\n";
    cout << "-----------------------------------\n";

    cout << fixed << setprecision(4);
    for (int iter = 1; iter <= n_iter; iter++) {
        cout << "Iteration " << iter << ":\n";
        for (int i = 1; i <= Ny; i++) {
            for (int j = 1; j <= Nx; j++) {
                int k = (i - 1) * Nx + j;
                U[i][j] = (U[i-1][j] + U[i+1][j] + U[i][j-1] + U[i][j+1]) / 4.0;
                cout << "u" << k << " = 1/4 * (" << U[i-1][j] << " + " << U[i+1][j] << " + " << U[i][j-1] << " + " << U[i][j+1] << ") = " << U[i][j] << "\n";
            }
        }
        cout << "\n";
    }

    return 0;
}
