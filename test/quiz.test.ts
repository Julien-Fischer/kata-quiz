import { describe, it, expect } from 'vitest';
import {Quiz} from "../src/quiz.js";
import {Outcome} from "../src/outcome.js";

describe('Quiz', () => {

    it('should send the next question', () => {
        const quiz = new Quiz([
            { label: 'Question 1', answer: 'Answer 1' },
            { label: 'Question 2', answer: 'Answer 2' }
        ]);

        expect(quiz.send('Any answer')).toMatchObject({label: 'Question 2'});
    })

    it('should return outcome when no more questions', () => {
        const quiz = new Quiz([
            { label: 'Question 1', answer: 'Answer 1' }
        ]);

        expect(quiz.send('Any answer')).toBeInstanceOf(Outcome);
    })

    it('evaluates answers', () => {
        const quiz = new Quiz([
            { label: 'Question 1', answer: 'Answer 1' },
            { label: 'Question 2', answer: 'Answer 2' },
            { label: 'Question 3', answer: 'Answer 3' }
        ]);

        expect(quiz.send('Answer 1')).toMatchObject({correct: true});
        expect(quiz.send('Wrong Answer')).toMatchObject({correct: false});
    })

    it('has failed when result < 50%', () => {
        const quiz = new Quiz([
            { label: 'Question 1', answer: 'Answer 1' },
            { label: 'Question 2', answer: 'Answer 2' },
            { label: 'Question 3', answer: 'Answer 3' }
        ]);

        quiz.send('wrong answer');
        quiz.send('wrong answer');
        const outcome = quiz.send('wrong answer');

        if (!(outcome instanceof Outcome)) {
            throw new Error('Quiz is not over');
        }
        expect(outcome.hasFailed()).toBe(true);
    })

    it('has succeeded when result >= 50%', () => {
        const quiz = new Quiz([
            { label: 'Question 1', answer: 'Answer 1' },
            { label: 'Question 2', answer: 'Answer 2' },
            { label: 'Question 3', answer: 'Answer 3' }
        ]);

        quiz.send('Answer 1');
        quiz.send('Answer 2');
        const outcome = quiz.send('wrong answer');

        if (!(outcome instanceof Outcome)) {
            throw new Error('Quiz is not over');
        }
        expect(outcome.hasSucceeded()).toBe(true);
    })

    it('has mastered when result === 100%', () => {
        const quiz = new Quiz([
            { label: 'Question 1', answer: 'Answer 1' },
            { label: 'Question 2', answer: 'Answer 2' },
            { label: 'Question 3', answer: 'Answer 3' }
        ]);

        quiz.send('Answer 1');
        quiz.send('Answer 2');
        const outcome = quiz.send('Answer 3');

        if (!(outcome instanceof Outcome)) {
            throw new Error('Quiz is not over');
        }
        expect(outcome.hasMastered()).toBe(true);
    })

});