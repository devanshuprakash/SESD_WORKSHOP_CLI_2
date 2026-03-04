import chalk from "chalk";
import { Command } from "commander";

export class ColorCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("color <hex>")
            .description("Display color information from a hex code")
            .action((hex) => {
                this.showColor(hex);
            });
    }

    showColor(hex: string) {
        // normalize: remove leading # if present
        let cleanHex = hex.replace(/^#/, "");

        // accept 3-char shorthand (e.g. "f00" -> "ff0000")
        if (cleanHex.length === 3) {
            cleanHex = cleanHex.split("").map((c: string) => c + c).join("");
        }

        if (!/^[0-9a-fA-F]{6}$/.test(cleanHex)) {
            console.log(chalk.red("Error: Invalid hex color. Use format like #ff5733 or ff5733."));
            return;
        }

        const r = parseInt(cleanHex.substring(0, 2), 16);
        const g = parseInt(cleanHex.substring(2, 4), 16);
        const b = parseInt(cleanHex.substring(4, 6), 16);

        const fullHex = `#${cleanHex.toUpperCase()}`;
        const swatch = chalk.bgHex(fullHex)("       ");

        console.log(chalk.cyan.bold(`\n🎨 Color Info: ${fullHex}`));
        console.log(`   Swatch:  ${swatch}`);
        console.log(chalk.white(`   RGB:     rgb(${r}, ${g}, ${b})`));
        console.log(chalk.white(`   Red:     ${r}`));
        console.log(chalk.white(`   Green:   ${g}`));
        console.log(chalk.white(`   Blue:    ${b}\n`));
    }
}
