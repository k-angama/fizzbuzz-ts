import { InputHandlerImpl } from "./core/application/InputHandler"
import { FizzBuzzApplication } from "./core/application/FizzBuzzApplication"

async function main() {
    const inputHandler = new InputHandlerImpl()
    const terminal = new FizzBuzzApplication(inputHandler)
    const result  = await terminal.run()

    if (result.success) {
        console.log(`\n=== ✅ Result from ${result.min} to ${result.max} ===\n`)
        console.log(result.output)
        console.log('\n=== ✅ Result ===')
    } else {
        console.log(`\n❌ Error: ${result.error}`)
    }
}

 main()