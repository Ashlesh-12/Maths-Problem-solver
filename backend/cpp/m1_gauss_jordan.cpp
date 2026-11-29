#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>

using namespace std;

void printMatrix(const vector<vector<double>>& matrix) {
    for (const auto& row : matrix) {
        for (double val : row) {
            cout << fixed << setprecision(4) << setw(10) << val << " ";
        }
        cout << "\n";
    }
    cout << "\n";
}

int main(int argc, char* argv[]) {
    if (argc < 2) {
        cout << "Error: Not enough arguments.\n";
        return 1;
    }

    int n = stoi(argv[1]);
    if (argc < 2 + n * (n + 1)) {
        cout << "Error: Matrix elements missing.\n";
        return 1;
    }

    vector<vector<double>> matrix(n, vector<double>(n + 1));
    int idx = 2;
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j <= n; ++j) {
            matrix[i][j] = stod(argv[idx++]);
        }
    }

    cout << "Gauss-Jordan Method\n";
    cout << "-------------------\n";
    cout << "Initial Matrix:\n";
    printMatrix(matrix);

    for (int i = 0; i < n; ++i) {
        // Partial pivoting
        int maxRow = i;
        for (int k = i + 1; k < n; ++k) {
            if (abs(matrix[k][i]) > abs(matrix[maxRow][i])) {
                maxRow = k;
            }
        }

        if (maxRow != i) {
            swap(matrix[i], matrix[maxRow]);
            cout << "Swapped row " << i + 1 << " and row " << maxRow + 1 << "\n";
            printMatrix(matrix);
        }

        if (abs(matrix[i][i]) < 1e-14) {
            cout << "Error: System is singular or nearly singular.\n";
            return 1;
        }

        // Normalize pivot row
        double pivot = matrix[i][i];
        for (int j = i; j <= n; ++j) {
            matrix[i][j] /= pivot;
        }
        cout << "Normalized row " << i + 1 << ":\n";
        printMatrix(matrix);

        // Eliminate other rows
        for (int k = 0; k < n; ++k) {
            if (k != i) {
                double factor = matrix[k][i];
                for (int j = i; j <= n; ++j) {
                    matrix[k][j] -= factor * matrix[i][j];
                }
            }
        }
        cout << "Eliminated column " << i + 1 << " for other rows:\n";
        printMatrix(matrix);
    }

    cout << "-------------------\n";
    cout << "Solution:\n";
    for (int i = 0; i < n; ++i) {
        cout << "x" << i + 1 << " = " << fixed << setprecision(6) << matrix[i][n] << "\n";
    }

    return 0;
}
