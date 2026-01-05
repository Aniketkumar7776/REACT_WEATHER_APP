import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [WeatherInfo, setWeatherInfo] = useState({
    city: "WonderLand",
    feelsLike: 24.84,
    temp: 25.05,
    tempMin: 25.05,
    tempMax: 25.05,
    humidity: 47,
    weather: "haze",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  }

  return (
    <div style={{textAlign: "center"}}>
      <h2 style={{textDecorationLine: "underline"}}>React Based Weather App</h2>
      <SearchBox updateInfo={updateInfo}/>
      <br></br>
      <InfoBox info={WeatherInfo}/>
    </div>
  )
}