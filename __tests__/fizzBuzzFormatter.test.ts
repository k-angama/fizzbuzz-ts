import { FizzBuzzFormatter } from "../src/core/rules/FizzBuzzFormatter"
import { BuzzRule, FizzBuzzRule, FizzBuzzStrategy, FizzRule } from "../src/core/rules/FizzBuzzStrategy"

describe('FizzBuzzFormatter', () => {

    describe("Rule management", () => {
        test('Should start with no rules when initialized', ()=> {
            const formatter = new FizzBuzzFormatter()
            
            expect(formatter.rules.length).toBe(0)
        })

        test('Should correctly add rules', ()=> {
            const formatter = new FizzBuzzFormatter()
            const fizzRule = new FizzRule()
            const buzzRule = new BuzzRule()
            const rules: FizzBuzzStrategy[]  = [buzzRule, fizzRule]

            formatter.addRules(rules)

            expect(formatter.rules.length).toBe(2)
            expect(formatter.rules).toEqual(rules)
        })

        test("should sort rules by priority in descending order", () => {
            const formatter = new FizzBuzzFormatter()
            const fizzRule = new FizzRule()
            fizzRule.priority = 2
            const buzzRule = new BuzzRule()
            buzzRule.priority = 2
            const fizzBuzzRule = new FizzBuzzRule()
            fizzBuzzRule.priority = 1

            formatter.addRules([fizzRule, buzzRule, fizzBuzzRule])

            const priorities = formatter.rules.map(rule => rule.priority)
            expect(priorities).toEqual([1, 2, 2])
        })
    })
    
    describe("Formatting logic", () => {
        test("Should correctly format a range using FizzRule only", ()=> {
            const formatter = new FizzBuzzFormatter()
            const fizzRule = new FizzRule()
            const buzzRule = new BuzzRule()

            formatter.addRules([buzzRule, fizzRule])

            expect(formatter.format(1, 3)).toBe("1 2 Fizz")
        })

        test("should correctly format a range using Fizz and Buzz rules", () => {
            const formatter = new FizzBuzzFormatter()
            const fizzRule = new FizzRule()
            const buzzRule = new BuzzRule()

            formatter.addRules([buzzRule, fizzRule])

            expect(formatter.format(1, 5)).toBe("1 2 Fizz 4 Buzz")
        })

        test("should correctly apply all rules including FizzBuzzRule", ()=> {
            const formatter = new FizzBuzzFormatter()
            const fizzBuzzRule = new FizzBuzzRule()
            const fizzRule = new FizzRule()
            const buzzRule = new BuzzRule()

            formatter.addRules([buzzRule, fizzRule, fizzBuzzRule])

            expect(formatter.format(10, 28)).toBe("Buzz 11 Fizz 13 14 FizzBuzz 16 17 Fizz 19 Buzz Fizz 22 23 Fizz Buzz 26 Fizz 28")
        })
    })
})