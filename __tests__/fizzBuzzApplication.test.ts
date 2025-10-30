import { FizzBuzzApplication } from "../src/core/application/FizzBuzzApplication"

describe("FizzBuzzApplication", () => {

    test("Should return success result for valid input range", async () => {
        const fakeInputHandler = {
            question: async (query: string) => query.includes("minimum") ? 1 : 5,
            close: () => {}
        }

        const app = new FizzBuzzApplication(fakeInputHandler)
        const result = await app.run()

        expect(result).toEqual({
            success: true,
            output: "1 2 Fizz 4 Buzz",
            min: 1,
            max: 5
        })
    })

    test("Should return error when min > max", async () => {
        const fakeInputHandler = {
        question: async (q: string) => q.includes("minimum") ? 10 : 5,
        close: () => {}
        }

        const app = new FizzBuzzApplication(fakeInputHandler)
        const result = await app.run()

        expect(result.success).toBe(false)
        expect(result.error).toBe("Minimum must be less than or equal to maximum")
    })

    test("Should return error when inputs are not valid numbers", async () => {
        const fakeInputHandler = {
        question: async () => NaN,
        close: () => {}
        }

        const app = new FizzBuzzApplication(fakeInputHandler)
        const result = await app.run()

        expect(result.success).toBe(false)
        expect(result.error).toBe("Please enter valid numbers")
    })

    test("Should return generic error when an exception occurs", async () => {
        const fakeInputHandler = {
        question: async () => { throw new Error("Simulated crash") },
        close: jest.fn()
        }

        const app = new FizzBuzzApplication(fakeInputHandler)
        const result = await app.run()

        expect(result.success).toBe(false)
        expect(result.error).toContain("An unexpected error occurred:")
        expect(fakeInputHandler.close).toHaveBeenCalled()
    })

})