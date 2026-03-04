import chalk from "chalk";
import { Command } from "commander";
import * as fs from "fs";
import * as path from "path";

export class FileInfoCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("fileinfo <filename>")
            .description("Display information about a file")
            .action((filename) => {
                this.showFileInfo(filename);
            });
    }

    private formatBytes(bytes: number): string {
        if (bytes === 0) return "0 Bytes";
        const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return parseFloat((bytes / Math.pow(1024, i)).toFixed(2)) + " " + sizes[i];
    }

    showFileInfo(filename: string) {
        const filePath = path.resolve(filename);

        if (!fs.existsSync(filePath)) {
            console.log(chalk.red(`Error: File "${filename}" not found.`));
            return;
        }

        const stats = fs.statSync(filePath);
        const ext = path.extname(filePath) || "none";
        const isDir = stats.isDirectory();

        console.log(chalk.cyan.bold(`\n📄 File Info: ${path.basename(filePath)}`));
        console.log(chalk.white(`   Path:      ${filePath}`));
        console.log(chalk.white(`   Type:      ${isDir ? "Directory" : "File"}`));
        console.log(chalk.yellow(`   Size:      ${this.formatBytes(stats.size)}`));
        console.log(chalk.white(`   Extension: ${ext}`));
        console.log(chalk.green(`   Created:   ${stats.birthtime.toLocaleString()}`));
        console.log(chalk.green(`   Modified:  ${stats.mtime.toLocaleString()}`));
        console.log(chalk.blue(`   Readable:  ${stats.mode & fs.constants.R_OK ? "Yes" : "No"}`));
        console.log(chalk.blue(`   Writable:  ${stats.mode & fs.constants.W_OK ? "Yes" : "No"}\n`));
    }
}
