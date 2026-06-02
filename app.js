async function loadWeather(){

    const lat = 18.3723;
    const lon = -95.7545;

    const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min`;

    const res = await fetch(url);
    const data = await res.json();

    document.getElementById("city").innerHTML =
    "📍 Carlos A. Carrillo, Veracruz";

    document.getElementById("temp").innerHTML =
    Math.round(data.current.temperature_2m) + "°";

    document.getElementById("humidity").innerHTML =
    data.current.relative_humidity_2m + "%";

    document.getElementById("wind").innerHTML =
    data.current.wind_speed_10m + " km/h";

    document.getElementById("desc").innerHTML =
    "Clima actual";

    let forecastHTML = "";

    for(let i = 0; i < 12; i++){

        forecastHTML += `
        <div class="hour">
            <p>${data.hourly.time[i].substring(11,16)}</p>
            <h3>${Math.round(data.hourly.temperature_2m[i])}°</h3>
        </div>
        `;
    }

    document.getElementById("forecast").innerHTML =
    forecastHTML;

    let daysHTML = "";

    for(let i = 0; i < 7; i++){

        daysHTML += `
        <div class="day">
            <span>${data.daily.time[i]}</span>
            <span>
                ${Math.round(data.daily.temperature_2m_max[i])}°
                /
                ${Math.round(data.daily.temperature_2m_min[i])}°
            </span>
        </div>
        `;
    }

    document.getElementById("days").innerHTML =
    daysHTML;

    const ctx = document.getElementById("chart");

    new Chart(ctx,{
        type:"line",

        data:{
            labels:data.hourly.time
            .slice(0,12)
            .map(t => t.substring(11,16)),

            datasets:[{
                label:"Temperatura °C",

                data:data.hourly.temperature_2m
                .slice(0,12),

                tension:0.4,

                fill:true
            }]
        }
    });

}

loadWeather();