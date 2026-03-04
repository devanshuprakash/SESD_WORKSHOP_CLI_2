import chalk from "chalk";
import { Command } from "commander";
import { randomUUID } from "crypto";

export class UUIDCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("uuid")
            .description("Generate a random UUID v4")
            .option("-c, --count <number>", "Number of UUIDs to generate", "1")
            .action((options) => {
                const count = parseInt(options.count, 10);

                if (isNaN(count) || count < 1 || count > 50) {
                    console.log(chalk.red("Error: Count must be a number between 1 and 50."));
                    return;
                }

                for (let i = 0; i < count; i++) {
                    console.log(chalk.magenta(randomUUID()));
                }
            });
    }
}
