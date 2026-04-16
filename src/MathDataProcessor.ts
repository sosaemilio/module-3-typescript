/**
 * Async Math & Data Processor
 * This class handles fetching a list of numbers and calculating their Fibonacci values.
 */
export class MathDataProcessor {
    // Attributes
    private numbersList: number[];

    // Constructor
    constructor(initialList: number[] = []) {
        this.numbersList = initialList;
    }

    // Method to simulate fetching data from an external source, with an option to simulate failure, only a simulation
    public async fetchExternalData(shouldFail: boolean = false): Promise<void> {
        console.log("Fetching external data..."); 
        
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (shouldFail) {
                    reject(new Error("Network request failed due to server timeout.")); 
                } else {
                    // This appends the same numnbers to the list, but in a real application, this would be dynamic data from an API
                    const fetchedNumbers = [5, 10, 3];
                    this.numbersList.push(...fetchedNumbers);
                    console.log("✅ Data fetched successfully.");
                    resolve();
                }
            }, 1500);
        });
    }

    // Method to calculate the Fibonacci number at position n using recursion, the function is intentionally public to allow testing of error handling with negative numbers
    public calculateFibonacci(n: number): number {
        if (n < 0) {
            throw new Error(`Cannot calculate Fibonacci for negative number: ${n}`); 
        }
        if (n === 0) return 0;
        if (n === 1) return 1;
        
        return this.calculateFibonacci(n - 1) + this.calculateFibonacci(n - 2); 
    }

    // Method to display the processed data, which includes error handling for negative numbers in the list
    public displayProcessedData(): void {
        console.log(`\n--- Processing List: [${this.numbersList.join(', ')}] ---`);
        
        for (const num of this.numbersList) {
            try {
                 const fibValue = this.calculateFibonacci(num);
                 console.log(`Fibonacci sequence at position ${num} is: ${fibValue}`);
            } catch (error: any) {
                 console.error(`❌ Error processing ${num}: ${error.message}`); 
            }
        }
    }
}