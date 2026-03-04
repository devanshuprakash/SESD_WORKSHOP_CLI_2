import chalk from "chalk";
import { Command } from "commander";

export class Base64EncodeCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("b64encode <text>")
            .description("Encode a string to Base64")
            .action((text) => {
                const encoded = Buffer.from(text).toString('base64');
                console.log(chalk.green.bold("Encoded: ") + chalk.white(encoded));
            });
    }
}
