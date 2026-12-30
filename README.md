# Previsão do Tempo 🌦️
 ### 🚀 [Acesse o projeto ao vivo aqui!](https://previsaotemporeact.onrender.com) 

Este projeto é uma aplicação web que permite aos usuários consultar a previsão do tempo atual e de 5 dias para uma cidade específica. A aplicação utiliza a API do OpenWeatherMap para fornecer os dados climáticos e foi construída com React no front-end e Node.js no back-end.

## Funcionalidades 🛠️

- Exibe o clima atual de uma cidade 🌍.
- Exibe a previsão do tempo para os próximos 5 dias 📅.
- Mostra informações como temperatura, umidade, pressão, sensação térmica e hora local 🌡️💧🌬️.
- Interface simples e interativa 🎨.

## Tecnologias Utilizadas ⚙️

- **Front-end**: React ⚛️
- **Back-end**: Node.js, Express 🚀
- **API**: OpenWeatherMap API 🌦️
- **Outras bibliotecas**: Axios (para requisições HTTP), i18n-iso-countries (para tradução de países) 🌐

## Como executar localmente ▶️

1. Crie uma chave gratuita em [openweathermap.org](https://openweathermap.org/api).
2. Em `back-end/`, copie `.env.example` para `.env` e preencha `API_KEY`.
3. Instale e inicie o back-end: `cd back-end && npm install && npm start` (porta 5000).
4. Em outro terminal, inicie o front-end: `cd front-end && npm install && npm run dev`.
5. Acesse o endereço mostrado pelo Vite (o `/api` é encaminhado ao back-end).

A chave da API fica só no servidor. O front-end chama `/api/clima` e `/api/clima5dias`, e o Express consulta o OpenWeatherMap.

## Capturas de Tela 📸

### Tela Inicial

Esta é a tela inicial onde o usuário pode digitar o nome de uma cidade e buscar pela previsão do tempo.

![Tela Inicial](https://github.com/user-attachments/assets/0744ae60-8f74-4e59-ad61-7a9cb4907329)


### Previsão do Tempo Atual

Aqui está a exibição da previsão do tempo para a cidade pesquisada, mostrando informações como temperatura, sensação térmica, umidade e mais.

![Previsão do Tempo Atual](https://github.com/user-attachments/assets/c62d5f65-1429-46c3-82aa-a4d74d444ac6)

### Previsão de 5 Dias

Esta tela exibe a previsão do tempo para os próximos 5 dias, com as temperaturas mínimas e máximas de cada dia.

![Previsão de 5 Dias](https://github.com/user-attachments/assets/349ef351-a9ba-4f1f-9a1c-0de45379b05f)
