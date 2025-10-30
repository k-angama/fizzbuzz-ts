import { FizzBuzzFormatter } from "./rules/FizzBuzzFormatter"
import { BuzzRule, FizzBuzzRule, FizzRule } from "./rules/FizzBuzzStrategy"

/**
 * Generates the FizzBuzz sequence between two numbers.
 *
 * This function builds a formatter, registers all FizzBuzz rules,
 * and produces the formatted result as a single string.
 *
 * Rules applied:
 *  - FizzRule: numbers divisible by 3 → "Fizz"
 *  - BuzzRule: numbers divisible by 5 → "Buzz"
 *  - FizzBuzzRule: numbers divisible by both 3 and 5 → "FizzBuzz"
 *
 * Example:
 * ```ts
 * fizzBuzz(1, 5)
 * // → "1 2 Fizz 4 Buzz"
 * ```
 *
 * @param min - The starting number of the range.
 * @param max - The ending number of the range.
 * @returns A string containing the formatted FizzBuzz output.
 */
export const fizzBuzz = (min: number, max: number): string => {
    const formatter = new FizzBuzzFormatter()
    const fizzRule = new FizzRule()
    const buzzRule = new BuzzRule()
    const fizzBuzzRule = new FizzBuzzRule()
    formatter.addRules([buzzRule, fizzRule, fizzBuzzRule])
    return formatter.format(min, max)
}


