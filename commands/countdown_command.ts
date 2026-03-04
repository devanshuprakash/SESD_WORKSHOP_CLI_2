import chalk from "chalk";
import { Command } from "commander";

export class CountdownCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("countdown <seconds>")
            .description("Start an animated countdown timer in the terminal")
            .action(async (seconds) => {
                await this.startCountdown(seconds);
            });
    }

    async startCountdown(input: string) {
        const seconds = parseInt(input, 10);

        if (isNaN(seconds) || seconds < 1) {
            console.log(chalk.red("Error: Please provide a positive integer for seconds."));
            return;
        }

        if (seconds > 3600) {
            console.log(chalk.red("Error: Maximum countdown is 3600 seconds (1 hour)."));
            return;
        }

        console.log(chalk.cyan.bold("⏳ Countdown started!\n"));

        for (let i = seconds; i > 0; i--) {
            process.stdout.write(chalk.yellow.bold(`\r   ⏱  ${i} second${i !== 1 ? "s" : ""} remaining...  `));
            await this.sleep(1000);
        }

        process.stdout.write("\r" + " ".repeat(50) + "\r");
        console.log(chalk.green.bold("   🎉 Time's up!\n"));
    }

    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
