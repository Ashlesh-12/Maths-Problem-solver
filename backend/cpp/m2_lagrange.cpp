#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 2) return 1;
    
    int n = stoi(argv[1]);
    vector<double> x(n), y(n);
    
    int idx = 2;
    for (int i = 0; i < n; i++) x[i] = stod(argv[idx++]);
    for (int i = 0; i < n; i++) y[i] = stod(argv[idx++]);
    
    double xp = stod(argv[idx]);
    
    double yp = 0;
    for (int i = 0; i < n; i++) {
        double p = 1;
        for (int j = 0; j < n; j++) {
            if (i != j) p = p * (xp - x[j]) / (x[i] - x[j]);
        }
        yp += p * y[i];
    }
    cout << "Lagrange Interpolation\n";
    cout << "Interpolated value at x = " << xp << " is y = " << yp << "\n";
    
    return 0;
}
