import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infoBox.css';

export default function InfoBox({info}){
    const IMG_URL = 'https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww';
    let HOT_URL = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29ufGVufDB8fDB8fHww';
    let COLD_URL = 'https://images.unsplash.com/photo-1608889174673-1f5f3c0f2f6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2now7xufGVufDB8fDB8fHww';
    let RAINY_URL = 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbnl8ZW58MHx8MHx8fDA%3D';
    return(
        <div className="InfoBox">
            {/* <h1>WeatherInfo - {info.weatherType}</h1> */}
            <div className='cardContainer'>
             <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={ info.humidity > 75 ? RAINY_URL : (info.temp > 25 ? HOT_URL : COLD_URL ) }
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.cityName} - {info.temp}°C
                    </Typography>
                    <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary' }}>
                        {/* <div>Humidity = {info.humidity} </div> */}
                        {/* <div>Min Temp = {info.temp_min} </div>
                        <div>Max Temp = {info.temp_max} </div>
                        <div>Pressure = {info.pressure} </div>
                        <div> 
                            <b>
                            <i>
                               The weather can be described as { info.weatherType} and feels like {info.feelsLike}
                            </i>
                            </b>

                            
                        </div> */}
                        <p>Humidity = { info.humidity}</p>
                        <p>Min Temp = { info.temp_min}°C</p>
                        <p>Max Temp = { info.temp_max}°C</p>
                        <p>Pressure = { info.pressure} hPa</p>
                        <p>
                            <b>
                            <i>
                               The weather can be described as { info.weatherType} and feels like {info.feelsLike}°C
                            </i>
                            </b>
                        </p>
                    </Typography>
                </CardContent>
                </Card>
            </div>
        </div>
    );
}