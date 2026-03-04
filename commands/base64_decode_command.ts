import chalk from "chalk";
import { Command } from "commander";

export class Base64DecodeCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("b64decode <encodedText>")
            .description("Decode a Base64 string back to normal text")
            .action((encodedText) => {
                try {
                    const decoded = Buffer.from(encodedText, 'base64').toString('utf-8');

                    // basic validation: re-encode and compare
                    const reEncoded = Buffer.from(decoded).toString('base64');
                    if (reEncoded !== encodedText) {
                        console.log(chalk.yellow("⚠ Warning: Input may not be valid Base64."));
                    }

                    console.log(chalk.green.bold("Decoded: ") + chalk.white(decoded));
                } catch {
                    console.log(chalk.red("Error: Invalid Base64 string provided."));
                }
            });
    }
}
