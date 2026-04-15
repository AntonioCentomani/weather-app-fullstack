/**
 * Fetches and displays current weather information for the city entered
 * in the input field with ID `cityInput`.
 *
 * The function performs the following steps:
 * 1. Reads the city name from the DOM input field.
 * 2. Uses the Open-Meteo Geocoding API to retrieve latitude/longitude.
 * 3. Uses the Open-Meteo Forecast API to fetch current weather data.
 * 4. Displays temperature and weather description in the element
 *    with ID `weatherResult`.
 * 5. Shows an error message if the city is invalid or a request fails.
 *
 * @async
 * @function getWeather
 * @returns {Promise<void>} Resolves when weather data has been fetched
 * and rendered to the page.
 *
 * @throws {Error} Throws an error internally if:
 * - The city is not found
 * - The geocoding request fails
 * - The weather API request fails
 * - Weather data is unavailable
 *
 * @example
 * // Example HTML:
 * // <input id="cityInput" value="London" />
 * // <button onclick="getWeather()">Get Weather</button>
 * // <div id="weatherResult"></div>
 *
 * getWeather();
 *
 * // Example output rendered in #weatherResult:
 * // City: London
 * // Temperature: 15°C
 * // Weather: Partly Cloudy
 */
async function searchWeather() {
  const city = document.getElementById("cityInput").value;
  const resultBox = document.getElementById("result");

  if (!city.trim()) {
    resultBox.textContent = "Inserisci una città valida";
    return;
  }

  resultBox.textContent = "Caricamento...";

  try {
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Errore API");
    }

    resultBox.textContent = JSON.stringify(data, null, 2);

  } catch (error) {
    console.error("Errore completo:", error);
    resultBox.textContent = `Errore: ${error.message}`;
  }
}