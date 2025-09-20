import { useEffect, useState } from 'react';
import './App.css';
import PropTypes from 'prop-types';

import searchIcon from './assets/search.jpg';
import clearIcon from './assets/clear.jpg';
import humidityIcon from './assets/humidity.png';
import snowIcon from './assets/snow.jpeg';
import windIcon from './assets/wind.jpeg';

import one_d from './assets/01d.jpeg';
import one_n from './assets/01n.jpeg';
import two_d from './assets/02d.jpeg';
import two_n from './assets/02n.jpeg';
import three_d from './assets/03d.jpeg';
import three_n from './assets/03n.jpeg';
import four_d from  './assets/04d.jpeg';
import four_n from './assets/04n.jpeg';
import nine_d from './assets/09d.jpeg';
import nine_n from './assets/09n.jpeg';
import ten_d from './assets/10d.jpeg';
import ten_n from './assets/10n.jpeg';
import ele_d from './assets/11d.jpeg';
import ele_n from './assets/11n.jpeg';
import thirt_d from './assets/13d.png';
import thirt_n from './assets/13n.jpeg';
import fifty_d from './assets/50d.jpeg';
import fifty_n from './assets/50n.jpeg';




const WeatherDetails = ({icon,temp,city,country,lat,log,humidity,wind}) =>{
 return(
   <>
        <div className='image'>
          <img src={icon} alt="Image"/>
        </div>
        <div className='temp'>
          {temp} °C
        </div>
        <div className='location'>{city}</div>
        <div className='country'>{country}</div>
        <div className='cord'>
          <div>
            <span className='lat'>latitude :</span>
            <span>{lat}</span>
          </div>
           <div>
            <span className='log'>longitude :</span>
            <span>{log}</span>
          </div>
        </div>
        <div className='data-container'>
            <div className='element'>
              <img src={humidityIcon} alt="humidity" className='icon' />
                <div className='data'>
                  <div className='humidity-percent'>{humidity}%</div>
                  <div className='text'>Humidity</div>
                </div>
            </div>
            <div className='element'>
                <img src={windIcon} alt="wind" className='icon' />
                  <div className='data'>
                   <div className='wind-percent'>{wind} Km/h</div>
                   <div className='text'>Wind Speed</div>
                  </div>
              
            </div>
        </div>
  </>
 );
};

WeatherDetails.propTypes = {
  icon:PropTypes.string.isRequired,
  temp:PropTypes.number.isRequired,
  city:PropTypes.string.isRequired,
  country:PropTypes.string.isRequired,
  humidity:PropTypes.number.isRequired,
  wind:PropTypes.number.isRequired,
  lat:PropTypes.number.isRequired,
  log:PropTypes.number.isRequired,
}
function App() {
  //state variables
  let api_key= "c2a0aea1cbf52eb7059746f0736b9dca";
  const [text,setText] = useState("London");//serachbar text

  const [icon,setIcon] = useState(snowIcon);
  const [temp,setTemp] = useState(0);
  const [city,setCity] = useState(""); //text which below the image
  const [country,setCountry] = useState("");
  const [lat,setLat] = useState(0);
  const [log,setLog] = useState(0);
  const [humidity,setHumidity] = useState(0);
  const [wind,setWind] = useState(0);

  const [cityNotFound,setCityNotFound] = useState(false);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);

const weatherIconMap = {
  "01d":one_d,
  "01n":one_n,
  "02d":two_d,
  "02n":two_n,
  "03d":three_d,
  "03n":three_n,
  "04d":four_d,
  "04n":four_n,
  "09d":nine_d,
  "09n":nine_n,
  "10d":ten_d,
  "10n":ten_n,
  "11d":ele_d,
  "11n":ele_n,
  "13d":thirt_d,
  "13n":thirt_n,
  "50d":fifty_d,
  "50n":fifty_n
};

const search = async() => {
  setLoading(true);
  let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;

  try{
        let res = await fetch(url);
        let data = await res.json();
        //console.log(data);
        if(data.cod ==="404"){
          console.error("City Not Found");
          setCityNotFound(true);
          setLoading(false);
          return;
        };

        setHumidity(data.main.humidity);
        setWind(data.wind.speed);
        setTemp(Math.floor(data.main.temp));
        setCity(data.name);
        setCountry(data.sys.country);
        setLat(data.coord.lat);
        setLog(data.coord.lon);
        const weatherIconCode = data.weather[0].icon;
        setIcon(weatherIconMap[weatherIconCode] || clearIcon);
        setCityNotFound(false);
  }
  catch(error){
        console.error("An error occured:", error.message);
        setError("An error occured while fetching weather data.");
  }
  finally{
        setLoading(false);
  }
};
const handleCity = (e) => {
  setText(e.target.value);
};
const handleKeyDown = (e) => {
  if(e.key === "Enter"){
    search();
  }
};

useEffect(function() {
  search();
},[]);
    return (
    <>
      <div className='container'>
        <div className='input-container'>
           <input type='text' className='cityInput' placeholder='SearchCity' onChange={handleCity} value={text} onKeyDown={handleKeyDown}  />
           <div className='search-icon' onClick={() =>search()}>
            <img src={searchIcon} alt="Search" />
           </div>
        </div>
          
        
        { loading && <div className='loading-message'>Loading...</div>}
        {error && <div className='error-message'>{error}</div>}
        {cityNotFound && <div className='city-not-found'> City Not Found</div>}
        { !loading && !cityNotFound && <WeatherDetails  icon={icon} temp={temp} city={city} country={country}
         lat={lat} log={log} humidity={humidity} wind={wind} />}

         <p className='copyright'>
               Designed by <span>Sudha Lux</span>
          </p>   
      </div>
    </>
  );
}

export default App;
