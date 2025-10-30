import * as readline from 'readline'

/**
 * The InputHandler interface defines the contract for user input handling.
 */
export interface InputHandler {

    /**
     * Prompts the user for input and returns the numeric answer as a Promise.
     * @param query - The message to display to the user ("Enter a number: ").
     * @returns A Promise resolving to a number entered by the user.
     */
    question(query: string): Promise<number>

    /**
     * Closes the input interface.
     * Should always be called when input is no longer needed
     * to prevent hanging readline sessions.
     */
    close(): void
}


/**
 * The InputHandlerImpl class provides a concrete implementation
 * of the InputHandler interface using readline.
 *
 * It allows interactive user input from the terminal.
 */
export class InputHandlerImpl implements InputHandler  {
    private rl: readline.Interface

    /**
     * Creates a new readline interface for handling user input.
     */
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        })
    }

    /**
     * Asks a question to the user via the terminal and parses the input as a number.
     * @param query - The question text displayed to the user.
     * @returns A Promise that resolves with the numeric value of the user's input.
     *
     * Example:
     * ```ts
     * const inputHandler = new InputHandlerImpl()
     * const value = await inputHandler.question("Enter a number: ")
     * console.log(value) // -> 42
     * ```
     */
    async question(query: string): Promise<number> {
        return new Promise((resolve) => {
            this.rl.question(query, (answer) => {
                const number = parseInt(answer)
                resolve(number)
            })
        })
    }

    /**
     * Closes the readline interface to free up system resources.
     * Should be called once all input operations are complete.
     */
    close(): void  {
        this.rl.close()
    }

}