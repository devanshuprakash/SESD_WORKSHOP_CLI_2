import chalk from "chalk";
import { Command } from "commander";

export class RandomNumberCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("random [min] [max]")
            .description("Generate a random number between min and max (default 1-100)")
            .action((min, max) => {
                const minVal = min ? parseInt(min, 10) : 1;
                const maxVal = max ? parseInt(max, 10) : 100;

                if (isNaN(minVal) || isNaN(maxVal)) {
                    console.log(chalk.red("Error: min and max must be valid numbers."));
                    return;
                }

                if (minVal > maxVal) {
                    console.log(chalk.red("Error: min must be less than or equal to max."));
                    return;
                }

                const result = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
                console.log(chalk.cyan.bold("🎲 Random number: ") + chalk.yellow.bold(result.toString()));
            });
    }
}
