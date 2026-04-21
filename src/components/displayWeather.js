import React from "react";

function DisplayWeather({weather}) {
    const cityDate =
  weather?.dt
    ? new Date((weather.dt + weather.timezone) * 1000)
        .toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })
    : "N/A";
    let weatherIconSrc = "";
    const weatherCondition = weather.weather[0].main.toLowerCase();

    if(weatherCondition.includes('clouds')){
        weatherIconSrc = './image/clouds.png'
    }else if(weatherCondition.includes('clear')){
        weatherIconSrc = './image/clear.png'
    }else if(weatherCondition.includes('rain')){
        weatherIconSrc = './image/rain.png'
    }else if(weatherCondition.includes('snow')){
        weatherIconSrc = './image/snow.png'
    }else if(weatherCondition.includes('mist')){
        weatherIconSrc = './image/mist.png'
    }else if(weatherCondition.includes('drizzle')){
        weatherIconSrc = './image/drizzle.png'
    }else{
        weatherIconSrc = './image/default.png'
    }

    return(
        <div className="weather">
            <p className="date">{cityDate}</p>
            <img src={weatherIconSrc} className="weather-icon" alt={weather.description} />
            <h1 className="temp">{weather.main.temp}°C</h1>
            <h2 className="city">{weather.name}</h2>

            <div>
                <img src="./image/humidity.png" className="weather-icon" alt=""/>
                <p className="humidity">{weather.main.humidity}%</p>
                <img src="./image/sea_level.png" className="sea-icon" alt="" />
                <p className="sea">{weather.main.sea_level}mb</p>
            </div>

        </div>
    )
}

export default DisplayWeather;