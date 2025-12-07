import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';


export default function SearchBox({updateWeatherInfo}) {

    let [city, setCity] = useState('');
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "b7d87a8936b46103bb6ccf13d044c9e6";

    let getWeatherInfo = async () =>{
        try{
             let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`); 
        let jsonResponse = await response.json();
        let result =  {
            temp:jsonResponse.main.temp,
            temp_min:jsonResponse.main.temp_min,
            temp_max:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            pressure:jsonResponse.main.pressure,
            feelsLike:jsonResponse.main.feels_like,
            weatherType:jsonResponse.weather[0].description,
            cityName:jsonResponse.name,
        }
        console.log(result);
        return result;
        }
        catch(err){
            throw err;
        }
       
    }


    let handleChange = (event ) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try{
            event.preventDefault();
            console.log("Searching weather for city:", city);
            setCity('');
            let newInfo = await getWeatherInfo();
            updateWeatherInfo(newInfo);
        }catch(err){
            setError(true);
        }
        
    }


  return (
    <div className='searchBox'>
        {/* <h3>Search for the weather</h3> */}
        <form action="" onSubmit={handleSubmit}>
            <TextField
                id="city"
                label="CityName"
                variant="outlined" 
                required 
                value={city}
                onChange={handleChange}
            />
             <br /><br />
                <Button variant="contained" type="submit" >Search</Button>
                { error && <p style={{color:'red'}}>Could not fetch weather data. Please try again.</p>}
        </form>
    </div>
  );
}