import { fizzBuzz } from '../fizzbuzz'
import { InputHandler } from './InputHandler'

/**
 * Represents the result of a FizzBuzz application execution.
 * This structure allows the caller to easily handle success
 * or error cases in a consistent way.
 */
export interface ApplicationResult {
    success: boolean
    output?: string
    min?: number
    max?: number
    error?: string
}

export class FizzBuzzApplication {

    /**
     * Creates a new FizzBuzz application using InputHandler.
     * @param inputHandler - The input handler responsible for getting user input.
     */
    constructor(private inputHandler: InputHandler){}

    /**
     * Runs the FizzBuzz application.
     * Requests input from the user, validates it, executes the fizzBuzz logic,
     * and returns a structured result.
     *
     * @returns A Promise resolving to an ApplicationResult object.
     *
     * Example:
     * ```ts
     * const inputHandler = new InputHandlerImpl()
     * const app = new FizzBuzzApplication(inputHandler)
     * const result = await app.run()
     *
     * if (result.success) console.log(result.output)
     * else console.error(result.error)
     * ```
     */
    async run(): Promise<ApplicationResult> {
        try {
            const min = await this.inputHandler.question("Enter minimum number: ")
            const max = await this.inputHandler.question("Enter maximum number: ")

            if (isNaN(min) || isNaN(max)) {
                return {
                    success: false,
                    error: 'Please enter valid numbers'
                }
            }

            if (min > max) {
                return {
                    success: false,
                    error: 'Minimum must be less than or equal to maximum'
                }
            }
            
            const output = fizzBuzz(min, max)
            return {
                success: true,
                output,
                min,
                max
            }

        } catch (error) {
            return {
                success: false,
                error: `An unexpected error occurred: ${error}`
            }
        } finally {
            this.inputHandler.close()
        }
    }

}