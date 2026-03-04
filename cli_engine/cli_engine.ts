import { Command } from 'commander';

export class CLI_Engine {
  private program: Command;

  constructor() {
    this.program = new Command();
    this.program
      .name('mycli')
      .version('1.0.0', '-v, --version', 'Display the current version')
      .description('A powerful CLI toolkit with utility commands, text tools, and API integrations');
  }

  registerCommand(commands: any[]) {
    commands.forEach((cmdClass) => {
      const cmdInstance = new cmdClass(this.program);
      cmdInstance.register();
    });
  }

  run() {
    this.program.parse();
  }
}