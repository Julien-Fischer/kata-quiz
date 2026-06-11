import {Outcome} from "./outcome.js";

export class Quiz {

    accuracy: number = 0;
    _cursor: number = 0;

    constructor(readonly questions: { label: string, answer: string }[]) { }

    send(answer: string): { label: string, correct: boolean } | Outcome {
        const question = this.questions[this._cursor];
        this.accuracy = question!.answer === answer ? this.accuracy + 1 : this.accuracy;
        this._cursor++;
        return this._cursor < this.questions.length ? {label: this.questions[this._cursor]!.label, correct: question!.answer === answer} : new Outcome(this.accuracy / this.questions.length * 100);
    }

}