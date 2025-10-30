import { BuzzRule, FizzBuzzRule, FizzRule } from "../src/core/rules/FizzBuzzStrategy"

describe("FizzBuzz rules", () => {

    describe("FizzRule", () => {
        test("Should return true for numbers divisible by 3 (e.g. 3) and value 'Fizz'", ()=> {
            const rule = new FizzRule()
            expect(rule.rule(3)).toBe(true)
            expect(rule.value).toBe("Fizz")
        })

        test("Should return false for numbers not divisible by 3 (e.g. 4)", () => {
            const rule = new FizzRule()
            expect(rule.rule(4)).toBe(false)
        })
    })

    describe("BuzzRule", () => {
        test("Should return true for numbers divisible by 5 (e.g. 5) and value 'Buzz'", ()=> {
            const rule = new BuzzRule()
            expect(rule.rule(5)).toBe(true)
            expect(rule.value).toBe("Buzz")
        })

        test("Should return false for numbers not divisible by 5 (e.g. 6)", () => {
            const rule = new BuzzRule()
            expect(rule.rule(6)).toBe(false)
        })
    })

    describe("FizzBuzzRule", () => {
        test("should return true for numbers divisible by both 3 and 5 (e.g. 15) and value 'FizzBuzz'", ()=> {
            const rule = new FizzBuzzRule()
            expect(rule.rule(15)).toBe(true)
            expect(rule.value).toBe("FizzBuzz")
        })

        test("should return false for numbers divisible by 3 only (e.g. 9)", () => {
            const rule = new FizzBuzzRule()
            expect(rule.rule(9)).toBe(false)
        })

        test("should return false for numbers divisible by 5 only (e.g. 10)", () => {
            const rule = new FizzBuzzRule()
            expect(rule.rule(10)).toBe(false)
        })
    })

})