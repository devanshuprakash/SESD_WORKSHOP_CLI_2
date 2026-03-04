import axios from "axios";
import chalk from "chalk";
import { Command } from "commander";

export class GithubCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("github <username>")
            .description("Fetch GitHub user profile info")
            .action(async (username) => {
                await this.fetchUser(username);
            });
    }

    async fetchUser(username: string) {
        try {
            const res = await axios.get(`https://api.github.com/users/${encodeURIComponent(username)}`);
            const user = res.data;

            console.log(chalk.cyan.bold(`\n🐙 GitHub Profile: ${user.login}`));
            console.log(chalk.white(`   Name:         ${user.name || "N/A"}`));
            console.log(chalk.white(`   Bio:          ${user.bio || "N/A"}`));
            console.log(chalk.yellow(`   Public Repos: ${user.public_repos}`));
            console.log(chalk.green(`   Followers:    ${user.followers}`));
            console.log(chalk.green(`   Following:    ${user.following}`));
            console.log(chalk.blue(`   Location:     ${user.location || "N/A"}`));
            console.log(chalk.gray(`   Profile URL:  ${user.html_url}\n`));
        } catch (error: any) {
            if (error.response && error.response.status === 404) {
                console.log(chalk.red(`Error: GitHub user "${username}" not found.`));
            } else {
                console.log(chalk.red("Error: Could not fetch GitHub profile. Try again later."));
            }
        }
    }
}
