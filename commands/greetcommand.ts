import chalk from 'chalk';
import { Command } from 'commander';

export class Greet {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("greet <name>")
            .description("Greet someone with a colorful message")
            .option("--loud", "Greet in uppercase")
            .action((name, options) => {
                this.sayHello(name, options.loud);
            });
    }

    sayHello(name: string, loud: boolean) {
        let greeting = `Hello, ${name}!`;
        let welcome = `Welcome to the CLI toolkit!`;

        if (loud) {
            greeting = greeting.toUpperCase();
            welcome = welcome.toUpperCase();
        }

        console.log(chalk.green.bold(greeting));
        console.log(chalk.blue(welcome));
        console.log(chalk.yellow('✨ Have a great day!'));
    }
}