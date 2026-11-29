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
    
    double sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (int i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
    }
    
    double denominator = n * sumX2 - sumX * sumX;
    if (abs(denominator) < 1e-14) {
        cout << "Error: Cannot fit line, denominator is zero.\n";
        return 1;
    }
    
    double m = (n * sumXY - sumX * sumY) / denominator;
    double c = (sumY * sumX2 - sumX * sumXY) / denominator;
    
    cout << "Curve Fitting (Straight Line: y = mx + c)\n";
    cout << "m = " << m << "\n";
    cout << "c = " << c << "\n";
    cout << "Equation: y = " << m << "x + " << c << "\n";
    
    return 0;
}
