import { useState } from 'react';
import './App.css';
import SearchBar from './components/searchBar';
import DisplayWeather from './components/displayWeather';

function App() {

  const API_KEY = "82a7570434ea65c4a36d563f3e36b218"
  const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?&q="

  const [weatherData, setweatherData] = useState(null);
  const [error, setError] = useState("");

  const checkWeather = async (city) => {
    setError('');
    try{
      const response = await fetch(`${BASE_URL}${city}&appid=${API_KEY}&units=metric`);

      if(!response.ok){
        if(response.status === 404){
          setError('City not found. Please try again later')
        }else{
          setError('Something went wrong. Please try again later')
        }
        setweatherData(null);
        return;
      }
      const data = await response.json();
      setweatherData(data)
    }catch(err){
      console.error("Fetch Error", err);
      setError('Fild to fetch data. Check your internet connection! try again later')
      setweatherData(null)
    }


  }
  return (
    <div className="box">
      <SearchBar onSearch={checkWeather}/>
      {error && <p className='error-message'>{error}</p>}
      {weatherData && <DisplayWeather weather={weatherData}/>}
    </div>
  );
}

export default App;
