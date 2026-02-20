const apiKey = "ec940a79d4f767a4fc39686235124e9c";

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if(city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if(data.cod !== 200) {
            alert("City not found!");
            return;
        }

        document.getElementById("weatherCard").style.display = "block";

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText = `Temperature: ${data.main.temp} °C`;
        document.getElementById("description").innerText = `Condition: ${data.weather[0].description}`;
        document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `Wind Speed: ${data.wind.speed} m/s`;
        document.getElementById("feelsLike").innerText = `Feels Like: ${data.main.feels_like} °C`;

        const icon = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;

    } catch(error) {
        alert("Error fetching data!");
        console.log(error);
    }
}
