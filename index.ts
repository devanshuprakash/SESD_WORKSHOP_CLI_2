#!/usr/bin/env node
import { Command } from 'commander';
import { CLI_Engine } from './cli_engine/cli_engine';
import { JokeCommand } from './commands/joke_command';
import { Greet } from './commands/greetcommand';
import { TimeCommand } from './commands/time_command';
import { Base64EncodeCommand } from './commands/base64_encode_command';
import { Base64DecodeCommand } from './commands/base64_decode_command';
import { UUIDCommand } from './commands/uuid_command';
import { ReverseCommand } from './commands/reverse_command';
import { UppercaseCommand } from './commands/uppercase_command';
import { LowercaseCommand } from './commands/lowercase_command';
import { WordCountCommand } from './commands/wordcount_command';
import { RandomNumberCommand } from './commands/random_number_command';
import { QuoteCommand } from './commands/quote_command';
import { WeatherCommand } from './commands/weather_command';
import { GithubCommand } from './commands/github_command';
import { TriviaCommand } from './commands/trivia_command';
import { PasswordCommand } from './commands/password_command';
import { HashCommand } from './commands/hash_command';
import { FileInfoCommand } from './commands/fileinfo_command';
import { CountdownCommand } from './commands/countdown_command';
import { ColorCommand } from './commands/color_command';

const cli = new CLI_Engine();
cli.registerCommand([
    Greet,
    JokeCommand,
    TimeCommand,
    Base64EncodeCommand,
    Base64DecodeCommand,
    UUIDCommand,
    ReverseCommand,
    UppercaseCommand,
    LowercaseCommand,
    WordCountCommand,
    RandomNumberCommand,
    QuoteCommand,
    WeatherCommand,
    GithubCommand,
    TriviaCommand,
    PasswordCommand,
    HashCommand,
    FileInfoCommand,
    CountdownCommand,
    ColorCommand
]);
cli.run();