const apiKey = "14a5bc8c64079dcc29fa11234015b979";

function getWeather() {
const city = document.getElementById("cityInput").value;

if (city === "") {
alert("Please enter city name");
return;
}
 const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

fetch(url)
.then(response => response.json())

.then(data => {
const temp = data.main.temp;
const weather = data.weather[0].description;
document.getElementById("result").innerHTML = `
        <h1>${city}</h1>
        <p>Temperature: ${temp}°C</p>
        <p>Weather: ${weather}</p>
      `;
})
.catch(() => {
document.getElementById("result").innerHTML = "Check Your Internat";
});
}



  
