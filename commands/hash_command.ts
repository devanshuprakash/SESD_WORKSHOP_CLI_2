import chalk from "chalk";
import { Command } from "commander";
import { createHash } from "crypto";

export class HashCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("hash <text>")
            .description("Hash a string using a specified algorithm")
            .option("-a, --algo <algorithm>", "Hash algorithm: md5, sha256, sha512", "sha256")
            .action((text, options) => {
                this.hashText(text, options.algo);
            });
    }

    hashText(text: string, algo: string) {
        const validAlgos = ["md5", "sha256", "sha512"];

        if (!validAlgos.includes(algo.toLowerCase())) {
            console.log(chalk.red(`Error: Unsupported algorithm "${algo}". Use: ${validAlgos.join(", ")}`));
            return;
        }

        const hash = createHash(algo.toLowerCase()).update(text).digest("hex");

        console.log(chalk.cyan.bold(`🔒 Hash (${algo.toUpperCase()}):`));
        console.log(chalk.white(`   ${hash}`));
    }
}
