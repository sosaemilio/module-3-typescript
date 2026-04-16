import { MathDataProcessor } from '../src/MathDataProcessor';
import { describe, it, expect } from '@jest/globals';

describe('MathDataProcessor', () => {
    
    it('should correctly calculate Fibonacci numbers', () => {
        const processor = new MathDataProcessor();
        expect(processor.calculateFibonacci(0)).toBe(0);
        expect(processor.calculateFibonacci(1)).toBe(1);
        expect(processor.calculateFibonacci(5)).toBe(5);
        expect(processor.calculateFibonacci(7)).toBe(13);
    });

    it('should throw an error for negative numbers', () => {
        const processor = new MathDataProcessor();
        // Wrapping the call in a function allows Jest to catch the thrown error
        expect(() => processor.calculateFibonacci(-1)).toThrow("Cannot calculate Fibonacci for negative number: -1");
    });
});