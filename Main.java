public class Main{
    public static void main(String[] args) {
        int[][] a = {
            {9, 3, 3},
            {0, 11, 6}
        };
        int[][] b = {
            {5, 8},
            {9, 9},
            {7, 0}
        };
        int rowsA = a.length;
        int colsA = a[0].length;
        int colsB = b[0].length;
        int[][] product = new int[rowsA][colsB]; 
        for (int i = 0; i < rowsA; i++) {
            for (int j = 0; j < colsB; j++) {
                for (int k = 0; k < colsA; k++) {
                    product[i][j] += a[i][k] * b[k][j];
                }
            }
        }
        for (int[] row : product) {
            for (int val : row) {
                System.out.print(val + " ");
            }
            System.out.println();
        }
    }
}