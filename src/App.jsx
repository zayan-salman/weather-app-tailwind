
import { useState } from 'react'
import axios from "axios"

function App() {
  const [weatherdata, setWeather] = useState()

  const getweather = async (event) => {
    event.preventDefault()
    const city = event.target.children[0].value

    const response = await axios(
      `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${city}`,
    )

    console.log(response);
    setWeather(response.data.current)
  }

  return (
    <>
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-5">

        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Weather App
        </h1>

        <form onSubmit={getweather} className="flex gap-2 mb-6">

          <input
            type="text"
            placeholder="Enter city name"
            className="border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
          />

          <button className="bg-blue-500 text-white px-5 py-3 rounded-lg hover:bg-blue-600">
            Check Weather
          </button>

        </form>

        <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm text-center space-y-4">

          <div className="text-xl font-semibold text-gray-700">
            Temperature: {weatherdata?.temp_c} °C
          </div>

          <div className="text-xl font-semibold text-gray-700">
            Wind: {weatherdata?.wind_kph} km/h
          </div>

          <div className="text-xl font-semibold text-gray-700">
            Humidity: {weatherdata?.humidity}%
          </div>

        </div>

      </div>
    </>
  )
}

export default App
