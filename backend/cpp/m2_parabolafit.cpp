#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>

using namespace std;

// Solves 3x3 linear system using Cramer's rule or simple elimination
void solve3x3(double m[3][4], double& a, double& b, double& c) {
    // Gauss-Jordan elimination on 3x3
    for (int i = 0; i < 3; i++) {
        // Pivot
        double pivot = m[i][i];
        for (int j = 0; j < 4; j++) m[i][j] /= pivot;
        
        for (int k = 0; k < 3; k++) {
            if (k != i) {
                double factor = m[k][i];
                for (int j = 0; j < 4; j++) {
                    m[k][j] -= factor * m[i][j];
                }
            }
        }
    }
    a = m[0][3];
    b = m[1][3];
    c = m[2][3];
}

int main(int argc, char* argv[]) {
    if (argc < 2) return 1;
    
    int n = stoi(argv[1]);
    if (argc < 2 + 2 * n) return 1;
    
    vector<double> x(n), y(n);
    double sumX = 0, sumX2 = 0, sumX3 = 0, sumX4 = 0;
    double sumY = 0, sumXY = 0, sumX2Y = 0;
    
    for (int i = 0; i < n; i++) {
        x[i] = stod(argv[2 + i]);
        y[i] = stod(argv[2 + n + i]);
        
        double x2 = x[i] * x[i];
        double x3 = x2 * x[i];
        double x4 = x3 * x[i];
        
        sumX += x[i];
        sumX2 += x2;
        sumX3 += x3;
        sumX4 += x4;
        
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2Y += x2 * y[i];
    }
    
    // Normal equations for y = a + bx + cx^2
    // n*a + sumX*b + sumX2*c = sumY
    // sumX*a + sumX2*b + sumX3*c = sumXY
    // sumX2*a + sumX3*b + sumX4*c = sumX2Y
    
    double matrix[3][4] = {
        {(double)n, sumX, sumX2, sumY},
        {sumX, sumX2, sumX3, sumXY},
        {sumX2, sumX3, sumX4, sumX2Y}
    };
    
    double a, b, c;
    solve3x3(matrix, a, b, c);
    
    cout << "Curve Fitting (Second Degree Parabola)\n";
    cout << "--------------------------------------\n";
    cout << "Equation: y = a + bx + cx^2\n\n";
    
    cout << "Normal Equations:\n";
    cout << fixed << setprecision(2);
    cout << n << "a + " << sumX << "b + " << sumX2 << "c = " << sumY << "\n";
    cout << sumX << "a + " << sumX2 << "b + " << sumX3 << "c = " << sumXY << "\n";
    cout << sumX2 << "a + " << sumX3 << "b + " << sumX4 << "c = " << sumX2Y << "\n\n";
    
    cout << "Calculated Coefficients:\n";
    cout << fixed << setprecision(6);
    cout << "a = " << a << "\n";
    cout << "b = " << b << "\n";
    cout << "c = " << c << "\n\n";
    
    cout << "Final Equation:\n";
    cout << "y = " << a << (b >= 0 ? " + " : " - ") << abs(b) << "x" 
         << (c >= 0 ? " + " : " - ") << abs(c) << "x^2\n";
    
    return 0;
}
