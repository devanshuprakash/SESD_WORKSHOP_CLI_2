import axios from "axios";
import chalk from "chalk";
import { Command } from "commander";

export class TriviaCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("trivia")
            .description("Get a random trivia question from Open Trivia DB")
            .option("-d, --difficulty <level>", "Difficulty: easy, medium, or hard")
            .action(async (options) => {
                await this.fetchTrivia(options.difficulty);
            });
    }

    private decodeHtml(text: string): string {
        return text
            .replace(/&quot;/g, '"')
            .replace(/&#039;/g, "'")
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&eacute;/g, "é")
            .replace(/&ntilde;/g, "ñ");
    }

    async fetchTrivia(difficulty?: string) {
        try {
            let url = "https://opentdb.com/api.php?amount=1&type=multiple";

            if (difficulty) {
                const valid = ["easy", "medium", "hard"];
                if (!valid.includes(difficulty.toLowerCase())) {
                    console.log(chalk.red("Error: Difficulty must be 'easy', 'medium', or 'hard'."));
                    return;
                }
                url += `&difficulty=${difficulty.toLowerCase()}`;
            }

            const res = await axios.get(url, { timeout: 10000 });
            const q = res.data.results[0];

            const question = this.decodeHtml(q.question);
            const correct = this.decodeHtml(q.correct_answer);
            const allAnswers = [...q.incorrect_answers.map((a: string) => this.decodeHtml(a)), correct];

            // shuffle answers
            for (let i = allAnswers.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
            }

            console.log(chalk.cyan.bold(`\n🧠 Trivia Time!`));
            console.log(chalk.gray(`   Category:   ${q.category}`));
            console.log(chalk.gray(`   Difficulty: ${q.difficulty}`));
            console.log(chalk.white.bold(`\n   ${question}\n`));

            allAnswers.forEach((ans, i) => {
                const label = String.fromCharCode(65 + i); // A, B, C, D
                if (ans === correct) {
                    console.log(chalk.green(`   ${label}. ${ans} ✓`));
                } else {
                    console.log(chalk.yellow(`   ${label}. ${ans}`));
                }
            });

            console.log(chalk.green.bold(`\n   ✅ Answer: ${correct}\n`));
        } catch {
            console.log(chalk.red("Error: Could not fetch trivia. Try again later."));
        }
    }
}
