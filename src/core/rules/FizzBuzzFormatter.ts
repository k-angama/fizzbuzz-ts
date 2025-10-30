import { FizzBuzzStrategy } from "./FizzBuzzStrategy";

/**
 * The FizzBuzzFormatter class is responsible for applying a list of
 * FizzBuzz rules (strategies) to a numeric range and producing the final output string.
 *
 * Each rule is evaluated in order of its priority.
 *
 * Example:
 *  - Rules: [FizzRule, BuzzRule, FizzBuzzRule]
 *  - Input: 1 to 5
 *  - Output: "1 2 Fizz 4 Buzz"
 */
export class FizzBuzzFormatter {

    rules: FizzBuzzStrategy[] = []

    /**
     * Adds one or more rules to the formatter and sorts them by priority.
     * @param rules - Array of FizzBuzz rules to add.
     */
    addRules(rules: FizzBuzzStrategy[]) {
        this.rules.push(...rules)
        this.sortRulesByPriority()
    }

    /**
     * Formats a numeric range by applying all available rules to each number.
     * @param min - The starting number of the range.
     * @param max - The ending number of the range.
     * @returns A space-separated string containing the formatted result.
     *
     * Example:
     *  format(1, 5) → "1 2 Fizz 4 Buzz"
     */
    format(min: number, max: number): string {
        let result = "";
        for (let index = min; index <= max; index++) {
            result += this.applyRules(index) + " ";
        }
        return result.trim()
    }

    private applyRules(number: number): string {
        return this.rules.find(
            (rule) => rule.rule(number) 
        )?.value ?? number.toString()
    }

    private sortRulesByPriority(): void {
        this.rules = this.rules.sort(
            (ruleA, ruleB) => ruleA.priority - ruleB.priority
        )
    }

}