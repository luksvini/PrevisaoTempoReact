// Servidor Express: expõe a API do clima e serve o front-end (build do React)
import express from 'express'
import cors from 'cors'
import axios from 'axios'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config()

const __dirname = path.resolve()

const app = express()
// Em hospedagens como o Render a porta vem da variável PORT; localmente usa 5000
const PORT = process.env.PORT || 5000

// A chave da API fica somente no servidor (variável de ambiente), nunca no front-end
const API_KEY = process.env.API_KEY
const OWM_BASE_URL = process.env.OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5'

if (!API_KEY) {
    console.warn('Atenção: a variável de ambiente API_KEY não foi definida.')
}

app.use(cors())
app.use(express.json())

// Busca dados no OpenWeatherMap e traduz os erros para respostas claras
const buscarNoOpenWeather = (endpoint) => async (request, response) => {
    const cidade = String(request.query.cidade ?? '').trim()

    if (!cidade) {
        return response.status(400).json({ erro: 'Informe o nome da cidade' })
    }

    try {
        // O axios codifica os parâmetros (acentos, espaços e caracteres especiais)
        const resposta = await axios.get(`${OWM_BASE_URL}/${endpoint}`, {
            params: { q: cidade, appid: API_KEY, lang: 'pt_br', units: 'metric' },
            timeout: 10000,
        })
        response.json(resposta.data)
    } catch (error) {
        // Cidade inexistente: a API do clima responde 404, e repassamos 404 ao front-end
        if (error.response?.status === 404) {
            return response.status(404).json({ erro: 'Cidade não encontrada' })
        }
        // Qualquer outra falha (chave inválida, limite de uso, API fora do ar)
        console.error('Erro ao consultar o OpenWeatherMap:', error.response?.status ?? error.code ?? error.message)
        response.status(502).json({ erro: 'Erro ao buscar dados do serviço de clima. Tente novamente.' })
    }
}

app.get('/api/clima', buscarNoOpenWeather('weather'))
app.get('/api/clima5dias', buscarNoOpenWeather('forecast'))

app.use(express.static(path.join(__dirname, '../front-end/dist')))

app.get('*', (request, response) => {
    response.sendFile(path.join(__dirname, '../front-end/dist/index.html'))
})

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor está escutando na porta ${PORT}`)
})
