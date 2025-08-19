import { useState } from 'react';
import bgimage from './assets/Media/bgimage.jpg'
import './App.css';
import Button from 'react-bootstrap/Button';



function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null)

  const fetchWeather = () => {

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=87d6e25716eb9076727fc20a1d959565`)
      .then(res => res.json())
      .then(result => {
        setWeather(result);
      })
  };

  return (
    <>
      <div className="" style={{ width: "100%", height: "100vh", backgroundImage: `url(${bgimage})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className='d-flex justify-content-center'>
          <h1 className=" p-2 mt-3 fake-bold" style={{ backgroundColor: "rgba(80, 104, 141, 0.36)", borderRadius: "25px", textAlign: "center", padding: "10px 20px", fontWeight:"bolder" }}>Weather In</h1>
        </div>
        <div className='container'>
          <div className='d-flex' style={{ height: "40px" }}>
            <input
              onChange={(e) => setCity(e.target.value)}
              placeholder='Which City?'
              type="text"
              className="form-control text-muted form-rounded p-3 shadow-sm bold-input" style={{ fontWeight: "bold"}} />
            
            <Button onClick={fetchWeather} className='ms-3 fw-bold' variant="outline-info">Search</Button>
          </div>
        </div>
        { weather && (
          <div className='container mt-4 p-3' style={{ width: "50%", textAlign: "center", backdropFilter: "blur(8px)", backgroundColor: "rgba(255, 255, 255, 0.18)", borderRadius: "10px" }}>
            <h1 className='fw-bold'>{weather.name} , {weather.sys.country} </h1>
            <div>
              <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" srcset="" />
            </div>
            <h5 className='fw-bold'>{weather.weather[0].main} - {weather.weather[0].description}</h5>
            <h1>{(weather.main.temp - 273.15).toFixed(2)}&deg;C</h1>
            <p>Feels Like : {(weather.main.feels_like - 273.15).toFixed(2)}&deg;C</p>
            <hr />
            <div className='d-flex justify-content-evenly'>
              <div>
                <p><span className='fw-bold'>Humidity :</span> {weather.main.humidity} %</p>
                <p><span className='fw-bold'>Clouds :</span> {weather.clouds.all} %</p>
              </div>
              <div>
                <p><span className='fw-bold'>Wind :</span> {weather.wind.speed} m/s</p>
                <p><span className='fw-bold'>Coordinates :</span> {weather.coord.lat} , {weather.coord.lon}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;

