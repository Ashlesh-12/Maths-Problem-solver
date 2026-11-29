#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 4) return 1;
    
    int n = stoi(argv[1]);
    int maxIter = stoi(argv[2]);
    double tol = stod(argv[3]);
    
    vector<vector<double>> a(n, vector<double>(n));
    vector<double> b(n);
    vector<double> x(n, 0);
    
    int idx = 4;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            a[i][j] = stod(argv[idx++]);
        }
        b[i] = stod(argv[idx++]);
    }
    
    cout << "Gauss-Jacobi Method\n";
    cout << "Iter | ";
    for (int i = 0; i < n; i++) cout << "x" << i+1 << "         | ";
    cout << "\n--------------------------------------------------------\n";
    
    vector<double> x_new(n, 0);
    for (int iter = 1; iter <= maxIter; iter++) {
        double maxDiff = 0;
        for (int i = 0; i < n; i++) {
            double sum = b[i];
            for (int j = 0; j < n; j++) {
                if (i != j) sum -= a[i][j] * x[j];
            }
            if (abs(a[i][i]) < 1e-14) {
                cout << "Error: Zero diagonal element.\n";
                return 1;
            }
            x_new[i] = sum / a[i][i];
            maxDiff = max(maxDiff, abs(x_new[i] - x[i]));
        }
        
        cout << setw(4) << iter << " | ";
        for (int i = 0; i < n; i++) cout << fixed << setprecision(6) << setw(10) << x_new[i] << " | ";
        cout << "\n";
        
        x = x_new;
        if (maxDiff < tol) {
            cout << "--------------------------------------------------------\n";
            cout << "Converged in " << iter << " iterations.\n";
            return 0;
        }
    }
    cout << "--------------------------------------------------------\n";
    cout << "Did not converge.\n";
    return 0;
}
