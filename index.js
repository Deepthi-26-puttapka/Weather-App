
// weather App
const form = document.querySelector('.weatherform');
const cityInput = document.querySelector('.cityinput');
const card = document.querySelector('.card');
const apiKey = "e2c1afead7d5035b1d506a938c7b0b7f"; // Replace with your OpenWeatherMap API key

form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent form from reloading the page
    const city = cityInput.value.trim();

    if (!city) {
        alert('Please enter a city name!');
        return;
    }

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
        const data = await response.json();

        if (data.cod === "404") {
            card.style.display = 'none';
            alert('City not found!');
            return;
        }

        // Populate card with weather data
        card.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Weather: ${data.weather[0].description}</p>
        `;
        card.style.display = 'block';
    } catch (error) {
        console.error(error);
        alert('Error fetching weather data!');
    }
});
