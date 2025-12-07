import SearchBox from './SearchBox.jsx';
import InfoBox from './infoBox.jsx';
import { useState } from 'react';


export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        cityName:"Delhi",
        feelsLike: 14.5,
        humidity: 55,
        pressure: 1019,
        temp: 15.5,
        tem_max: 15.5,
        tem_min: 15.5,
        weatherType: "haze",
    });

    let updateWeatherInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }


  return (
    <div style={{textAlign:"center"}}>
      <h2>Weather App by Mukesh</h2>
        <SearchBox updateWeatherInfo= {updateWeatherInfo}/>
        <InfoBox  info = {weatherInfo}/>
    </div>
  );
}