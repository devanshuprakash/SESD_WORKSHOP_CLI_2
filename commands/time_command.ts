import chalk from "chalk";
import { Command } from "commander";

export class TimeCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("time")
            .description("Get the current local date and time")
            .option("--utc", "Show time in UTC instead of local timezone")
            .action((options) => {
                const now = new Date();

                if (options.utc) {
                    console.log(chalk.cyan.bold("🕐 UTC Time: ") + chalk.white(now.toUTCString()));
                } else {
                    console.log(chalk.cyan.bold("🕐 Local Time: ") + chalk.white(now.toLocaleString()));
                }
            });
    }
}
