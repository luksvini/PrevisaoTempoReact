import { useState, useRef } from 'react'
import { fetchWeather, fetchWeather5Days } from '../api/api'
import './App.css'
import WeatherInformations from './components/WeatherInformations/WeatherInformations'
import WeatherInformations5Days from './components/WeatherInformations5Days/WeatherInformations5Days'

function App() {
  const [weather, setWeather] = useState(null)
  const [weather5Days, setWeather5Days] = useState(null)
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef()

  async function searchCity(){
    const city = inputRef.current.value.trim()
    if (!city){
      setError("Por favor, digite o nome de uma cidade")
      return
    }

    setLoading(true);
    setError(null);

    try {
      // As duas consultas são independentes, então rodam ao mesmo tempo
      const [clima, previsao] = await Promise.all([
        fetchWeather(city),
        fetchWeather5Days(city),
      ])
      setWeather(clima.data)
      setWeather5Days(previsao.data)
    } catch (error) {
      setWeather(null)
      setWeather5Days(null)
      if (error.response?.status === 404) {
        setError("Cidade não encontrada. Verifique o nome e tente novamente.")
      } else {
        setError("Não foi possível buscar os dados agora. Tente novamente em instantes.")
      }
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='container'>
      <h1>Previsão do tempo</h1>
      <input ref={inputRef}
      type='text'
      placeholder='Digite o nome da cidade'
      />
      <button onClick={searchCity} disabled={loading}>
        {loading ? 'Carregando...' : "Buscar"}
      </button> 

      {error && <p className="error-message">{error}</p>}
      {weather && !loading && <WeatherInformations weather={weather} />}
      {weather5Days && !loading && <WeatherInformations5Days weather5Days={weather5Days} />}
    </div>
  )
}

export default App
