export class Outcome {

    private static readonly THRESHOLD = 50;

    readonly #brand = Symbol();

    constructor(
        readonly accuracy: number
    ) { }

    hasFailed(): boolean {
        return this.accuracy < Outcome.THRESHOLD;
    }

    hasSucceeded(): boolean {
        return this.accuracy >= Outcome.THRESHOLD;
    }

    hasMastered(): boolean {
        return this.accuracy === 100;
    }

}