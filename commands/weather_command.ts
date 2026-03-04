import axios from "axios";
import chalk from "chalk";
import { Command } from "commander";

export class WeatherCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("weather <city>")
            .description("Get current weather for a city using wttr.in API")
            .option("-u, --units <type>", "Temperature units: metric or imperial", "metric")
            .action(async (city, options) => {
                await this.fetchWeather(city, options.units);
            });
    }

    async fetchWeather(city: string, units: string) {
        try {
            const unitParam = units === "imperial" ? "u" : "m";
            const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1&${unitParam}`;
            const res = await axios.get(url, { timeout: 10000 });

            const current = res.data.current_condition[0];
            const tempC = current.temp_C;
            const tempF = current.temp_F;
            const desc = current.weatherDesc[0].value;
            const humidity = current.humidity;
            const windSpeed = current.windspeedKmph;
            const feelsLikeC = current.FeelsLikeC;
            const feelsLikeF = current.FeelsLikeF;

            const temp = units === "imperial" ? `${tempF}°F` : `${tempC}°C`;
            const feelsLike = units === "imperial" ? `${feelsLikeF}°F` : `${feelsLikeC}°C`;

            console.log(chalk.cyan.bold(`\n🌤  Weather in ${city}`));
            console.log(chalk.white(`   Condition:   ${desc}`));
            console.log(chalk.yellow(`   Temperature: ${temp}`));
            console.log(chalk.yellow(`   Feels Like:  ${feelsLike}`));
            console.log(chalk.blue(`   Humidity:    ${humidity}%`));
            console.log(chalk.green(`   Wind Speed:  ${windSpeed} km/h\n`));
        } catch {
            console.log(chalk.red("Error: Could not fetch weather. Check the city name and try again."));
        }
    }
}
