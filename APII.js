const apiKey = "YOUR_API_KEY";

document.getElementById("getWeather").addEventListener("click", () => {
  const location = document.getElementById("location").value;
  if (location === "") {
    alert("Please enter a city name");
    return;
  }

  fetch(
    `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      document.getElementById(
        "city"
      ).innerText = `Location: ${data.location.name}, ${data.location.country}`;
      document.getElementById(
        "temp"
      ).innerText = `Temperature: ${data.current.temp_c} °C`;
      document.getElementById(
        "condition"
      ).innerText = `Condition: ${data.current.condition.text}`;
    })
    .catch((error) => {
      console.error(error);
      alert("Could not fetch weather data. Please check the city name.");
    });
});
