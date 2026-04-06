var todaysWeather = {
  temperature: {
    high: 37,
    low: 26
  },
  conditions: "sunny",
  astronomy: {
    sunrise: "5:47 AM",
    sunset: "6:03 PM"
  }
}

console.log(`Today's high temperature: ${todaysWeather.temperature.high}°C`);
console.log(`Today's low temperature: ${todaysWeather.temperature.low}°C`);
console.log(`Today's conditions: ${todaysWeather.conditions}`);
console.log(`Sunrise time: ${todaysWeather.astronomy.sunrise}`);
console.log(`Sunset time: ${todaysWeather.astronomy.sunset}`);

console.log(`It's ${todaysWeather.conditions} today with a high temperature of ${todaysWeather.temperature.high}°C and a low of ${todaysWeather.temperature.low}°C. Sunrise is at ${todaysWeather.astronomy.sunrise} and sunset is at ${todaysWeather.astronomy.sunset}.`);
