// Import the class from our other file
import { MathDataProcessor } from './MathDataProcessor';

async function runProgram() {
    console.log("=== Starting Application ===");
    
    // I intentionally include a negative number (-2) to trigger Exception Handling
    const processor = new MathDataProcessor([7, -2, 4]); 
    
    try {
        await processor.fetchExternalData(false); 
        processor.displayProcessedData();
    } catch (error: any) {
        console.error(`Error: ${error.message}`);
    }
    
    console.log("\n=== Application Finished ===");
}

runProgram();