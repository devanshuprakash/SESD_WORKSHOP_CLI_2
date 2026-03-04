import chalk from "chalk";
import { Command } from "commander";

export class PasswordCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("password [length]")
            .description("Generate a random secure password")
            .option("--no-uppercase", "Exclude uppercase letters")
            .option("--no-numbers", "Exclude numbers")
            .option("--no-symbols", "Exclude special symbols")
            .action((length, options) => {
                this.generatePassword(length, options);
            });
    }

    generatePassword(length: string | undefined, options: any) {
        const len = length ? parseInt(length, 10) : 16;

        if (isNaN(len) || len < 4 || len > 128) {
            console.log(chalk.red("Error: Password length must be a number between 4 and 128."));
            return;
        }

        let chars = "abcdefghijklmnopqrstuvwxyz";

        if (options.uppercase !== false) {
            chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }
        if (options.numbers !== false) {
            chars += "0123456789";
        }
        if (options.symbols !== false) {
            chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
        }

        if (chars.length === 0) {
            console.log(chalk.red("Error: At least one character set must be enabled."));
            return;
        }

        let password = "";
        for (let i = 0; i < len; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        console.log(chalk.green.bold("🔐 Generated Password:"));
        console.log(chalk.white.bold(`   ${password}`));
        console.log(chalk.gray(`   Length: ${len} characters`));
    }
}
