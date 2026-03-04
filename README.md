# 🛠️ SESD Workshop CLI Toolkit

A powerful Node.js command-line interface (CLI) built with **TypeScript** and **Commander.js**. Features **20 commands**, **5 API integrations**, colorful chalk output, input validation, and flags/options — all structured using **Object-Oriented Programming**.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or above)

## Setup & Installation

```bash
# Clone the repository
git clone git@github.com:devanshuprakash/SESD_WORKSHOP_CLI_2.git
cd SESD_Workshop_2

# Install dependencies
npm install

# Run any command
npm run dev -- <command>
```

## 📋 Available Commands

### 🗣️ General Utilities

| Command | Description | Example |
|---------|-------------|---------|
| `greet <name>` | Greet someone with a colorful message | `npm run dev -- greet "Alice" --loud` |
| `time` | Get the current date and time | `npm run dev -- time --utc` |
| `uuid` | Generate random UUID(s) | `npm run dev -- uuid --count 5` |
| `random [min] [max]` | Generate a random number | `npm run dev -- random 10 50` |
| `countdown <seconds>` | Animated countdown timer | `npm run dev -- countdown 10` |

### 📝 Text Tools

| Command | Description | Example |
|---------|-------------|---------|
| `b64encode <text>` | Encode text to Base64 | `npm run dev -- b64encode "Hello World"` |
| `b64decode <text>` | Decode Base64 to text | `npm run dev -- b64decode "SGVsbG8gV29ybGQ="` |
| `reverse <text>` | Reverse a string | `npm run dev -- reverse "hello"` |
| `uppercase <text>` | Convert to uppercase | `npm run dev -- uppercase "hello world"` |
| `lowercase <text>` | Convert to lowercase | `npm run dev -- lowercase "HELLO WORLD"` |
| `wordcount <text>` | Count words in a string | `npm run dev -- wordcount "the quick brown fox"` |

### 🔐 Security & Crypto

| Command | Description | Example |
|---------|-------------|---------|
| `password [length]` | Generate a random password | `npm run dev -- password 20` |
| `hash <text>` | Hash text (md5/sha256/sha512) | `npm run dev -- hash "secret" --algo sha512` |

### 📄 File Utilities

| Command | Description | Example |
|---------|-------------|---------|
| `fileinfo <filename>` | Display file information | `npm run dev -- fileinfo package.json` |

### 🎨 Fun & Visual

| Command | Description | Example |
|---------|-------------|---------|
| `color <hex>` | Display color info from hex | `npm run dev -- color "#ff5733"` |

### 🌐 API-Powered Commands

| Command | API Used | Example |
|---------|----------|---------|
| `joke` | [Official Joke API](https://official-joke-api.appspot.com) | `npm run dev -- joke` |
| `quote` | [DummyJSON Quotes](https://dummyjson.com/quotes) | `npm run dev -- quote` |
| `weather <city>` | [wttr.in](https://wttr.in) | `npm run dev -- weather "London" --units imperial` |
| `github <username>` | [GitHub Users API](https://api.github.com) | `npm run dev -- github "octocat"` |
| `trivia` | [Open Trivia DB](https://opentdb.com) | `npm run dev -- trivia --difficulty hard` |

## 🚩 Flags & Options

Many commands support optional flags:

- `greet --loud` — Greet in uppercase
- `time --utc` — Show UTC time instead of local
- `uuid --count 5` — Generate multiple UUIDs
- `password --no-symbols --no-numbers` — Control character sets
- `hash --algo md5` — Choose hash algorithm (md5, sha256, sha512)
- `weather --units imperial` — Switch temperature units
- `trivia --difficulty easy` — Set trivia difficulty
- `--version` / `-v` — Show CLI version
- `--help` / `-h` — Show help for any command

## 🏗️ Project Structure

```
SESD_Workshop_2/
├── index.ts                  # Entry point — registers all commands
├── cli_engine/
│   └── cli_engine.ts         # CLI Engine class (OOP core)
├── commands/
│   ├── greetcommand.ts       # Greet command
│   ├── joke_command.ts       # Joke API command
│   ├── time_command.ts       # Time command
│   ├── base64_encode_command.ts
│   ├── base64_decode_command.ts
│   ├── uuid_command.ts
│   ├── reverse_command.ts
│   ├── uppercase_command.ts
│   ├── lowercase_command.ts
│   ├── wordcount_command.ts
│   ├── random_number_command.ts
│   ├── quote_command.ts      # Quote API command
│   ├── weather_command.ts    # Weather API command
│   ├── github_command.ts     # GitHub API command
│   ├── trivia_command.ts     # Trivia API command
│   ├── password_command.ts
│   ├── hash_command.ts
│   ├── fileinfo_command.ts
│   ├── countdown_command.ts
│   └── color_command.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🧱 OOP Design

Every command is a **class** with:
- A `private program: Command` property
- A `constructor(program: Command)` that receives the commander instance
- A `register()` method that defines the command, its description, options, and action handler
- Additional private methods for logic (validation, formatting, API calls, etc.)

The **`CLI_Engine`** class manages command registration and program execution.

## 💻 Development

To add a new command:

1. Create a new file in `commands/` (e.g., `mycommand.ts`)
2. Export a class following the existing pattern
3. Import and register it in `index.ts`

## 📦 Dependencies

- **[commander](https://www.npmjs.com/package/commander)** — CLI framework
- **[chalk](https://www.npmjs.com/package/chalk)** — Terminal colors
- **[axios](https://www.npmjs.com/package/axios)** — HTTP client for API calls

## 📜 License

ISC
# SESD_WORKSHOP_CLI_2
