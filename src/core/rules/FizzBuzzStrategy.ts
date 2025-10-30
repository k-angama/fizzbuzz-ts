/**
 * Defines the common interface for all FizzBuzz rules (strategies).
 * Each rule must define:
 *  - a `priority`: to decide which rule is applied first
 *  - a `rule()` method: returns true if the rule applies to the given number
 *  - a `value`: the text to display if the rule applies
 */
export interface FizzBuzzStrategy {
    priority: number
    rule(number: number): boolean
    get value(): string
}

/**
 * Rule for numbers divisible by 3.
 * Example: 3 → "Fizz", 6 → "Fizz"
 */
export class FizzRule implements FizzBuzzStrategy {
    priority: number = 2

    rule(number: number): boolean {
        return number % 3 === 0
    }

    get value(): string {
        return "Fizz"
    }
}

/**
 * Rule for numbers divisible by 5.
 * Example: 5 → "Buzz", 10 → "Buzz"
 */
export class BuzzRule implements FizzBuzzStrategy {
    priority: number = 2

    rule(number: number): boolean {
        return number % 5 === 0
    }
    get value(): string {
        return "Buzz"
    }
}

/**
 * Rule for numbers divisible by both 3 and 5.
 * Has higher priority (2) to ensure it is checked before Fizz or Buzz.
 * Example: 15 → "FizzBuzz", 30 → "FizzBuzz"
 */
export class FizzBuzzRule implements FizzBuzzStrategy {
    priority: number = 1

    rule(number: number): boolean {
        return number % 15 === 0
    }
    get value(): string {
        return "FizzBuzz"
    }
}
