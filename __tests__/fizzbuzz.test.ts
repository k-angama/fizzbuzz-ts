import { fizzBuzz } from "../src/core/fizzbuzz"

describe("FizzBuzz function", () => {

    describe("Single number evaluation", () => {

        test("should return '1' when input is 1", ()=> {
            const result = fizzBuzz(1, 1)
            expect(result).toBe("1")
        })

        test("Should return '2' when input is 2", ()=> {
            const result = fizzBuzz(2, 2)
            expect(result).toBe("2")
        })

        test("Should return 'Fizz' when input is divisible by 3 (3)", ()=> {
            const result = fizzBuzz(3, 3)
            expect(result).toBe("Fizz")
        })

        test("Should return 'Fizz' when input is divisible by 3 (12)", ()=> {
            const result = fizzBuzz(12, 12)
            expect(result).toBe("Fizz")
        })

        test("Should return 'Buzz' when input is divisible by 5 (5)", ()=> {
            const result = fizzBuzz(5, 5)
            expect(result).toBe("Buzz")
        })

        test("Should return 'Buzz' when input is divisible by 5 (10)", ()=> {
            const result = fizzBuzz(10, 10)
            expect(result).toBe("Buzz")
        })

        test("Should return 'FizzBuzz' when input is divisible by both 3 and 5 (15)", ()=> {
            const result = fizzBuzz(15, 15)
            expect(result).toBe("FizzBuzz")
        })

        test("Should return 'FizzBuzz' when input is divisible by both 3 and 5 (30)", ()=> {
            const result = fizzBuzz(30, 30)
            expect(result).toBe("FizzBuzz")
        })

    })
    
    describe("Range evaluation", () => {

        test("Should return '1 2' for numbers between 1 and 2", ()=> {
            const result = fizzBuzz(1, 2)
            expect(result).toBe("1 2")
        })

        test("Should return '1 2 Fizz' for numbers between 1 and 3", ()=> {
            const result = fizzBuzz(1, 3)
            expect(result).toBe("1 2 Fizz")
        })

        test("Should return '1 2 Fizz 4 Buzz' for numbers between 1 and 5", ()=> {
            const result = fizzBuzz(1, 5)
            expect(result).toBe("1 2 Fizz 4 Buzz")
        })

        test("Should return the correct full sequence for numbers between 1 and 15", ()=> {
            const result = fizzBuzz(1, 15)
            expect(result).toBe("1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz")
        })

    })

})



