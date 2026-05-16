import { describe, it, expect } from 'vitest';
import { createRabbit } from '../src/zadanie5v8';

describe('Rabbit structure (variant 8)', () => {
    it('should create a rabbit with correct age', () => {
        const rabbit = createRabbit('Муся', 3, 2.5);
        expect(rabbit.getAge()).toBe(3);
    });

    it('should update age correctly', () => {
        const rabbit = createRabbit('Муся', 3, 2.5);
        rabbit.setAge(5);
        expect(rabbit.getAge()).toBe(5);
    });

    it('should not set negative age', () => {
        const rabbit = createRabbit('Муся', 3, 2.5);
        rabbit.setAge(-10);
        expect(rabbit.getAge()).toBe(3);
    });
});