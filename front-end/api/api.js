// Chamadas ao back-end (Express). Em produção o front e o back usam o mesmo endereço,
// então o caminho relativo "/api" funciona; VITE_API_URL permite apontar para outro servidor.
import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL ?? "/api"

export const fetchWeather = (cidade) =>
  axios.get(`${API_URL}/clima`, { params: { cidade } })

export const fetchWeather5Days = (cidade) =>
  axios.get(`${API_URL}/clima5dias`, { params: { cidade } })
