import { describe, it, expect } from 'vitest';
import {Outcome} from "../src/outcome.js";

describe('Outcome', () => {

    it('has failed when accuracy < 50%', () => {
        const outcome1 = new Outcome(0);
        const outcome2 = new Outcome(49);

        expect(outcome1.hasFailed()).toBe(true);
        expect(outcome1.hasSucceeded()).toBe(false);
        expect(outcome1.hasMastered()).toBe(false);

        expect(outcome2.hasFailed()).toBe(true);
        expect(outcome2.hasSucceeded()).toBe(false);
        expect(outcome2.hasMastered()).toBe(false);
    })

    it('has succeeded when accuracy >= 50%', () => {
        const outcome1 = new Outcome(50);
        const outcome2 = new Outcome(99);

        expect(outcome1.hasFailed()).toBe(false);
        expect(outcome1.hasSucceeded()).toBe(true);
        expect(outcome1.hasMastered()).toBe(false);

        expect(outcome2.hasFailed()).toBe(false);
        expect(outcome2.hasSucceeded()).toBe(true);
        expect(outcome2.hasMastered()).toBe(false);
    })

    it('has mastered when accuracy = 100%', () => {
        const outcome = new Outcome(100);

        expect(outcome.hasFailed()).toBe(false);
        expect(outcome.hasSucceeded()).toBe(true);
        expect(outcome.hasMastered()).toBe(true);
    })

})