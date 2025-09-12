# Painel de Clima
Uma aplicação web construída em **React** que consome a API da [Open Weather Map](https://openweathermap.org/), para informar a situação do tempo na cidade que o usuário deseja.
O objetivo é informar ao usuário como está o clima na cidade que ela gostaria de saber a respeito, então a aplicação apresenta a temperatura a descrição do clima com imagens, a umidade do ar e quantidade de nuvem.

[Acesse o Painel de Clima](https://painel-de-clima-opal.vercel.app/)

<br />

## 💻 Como Rodar Localmente
Siga os passos abaixo para rodar o projeto na sua máquina:

1. Clone este repositório:
   ```bash
   git clone https://github.com/GregoriNovaes/Painel-de-Clima.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd Painel-de-Clima
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Rode o projeto:
   ```bash
   npm run dev
   
<br />

## 🚀 Funcionalidades
- Mostra as informações do clima, como:
    - Descrição do tempo
    - Temperatura
    - Umidade do ar
    - Nuvens no céu

<br />

## 💭 Construção do Projeto 
- A aplicação faz a requisição para a API da Open Weather Map (foi utilizado uma função async/await).
- É retornado um objeto, contendo informação da cidade informada (temperatura, humidade, localização, etc...).
- Esse retorno é populado em tela, caso não seja encontrado a cidade, aparecerá uma mensagem comunicando.
- Ao pressionar 'Enter' a requisição já é feita, como também ao pressionar o botão de lupa.
- Imagem do clima muda com base na descrição

<br />

## ⚙️ Tecnologias Utilizadas
- ⚛️ React (Hooks: `useState`, `useEffect`)
- 🌦️ OpenWeatherMap API
- 📦 Vite

<br />

## 📚 Aprendizados
- `useState()` → para pegar o nome da cidade informada, o objeto de retorno e o caminho da imagem com base na descrição.
- `useEffect()` → para quando o objeto de retorno foi populado, atualizar a imagem automáticamente.
- `async/await` → para fazer o consumo da API.
- Varáveis de ambiente, pois para usar a API da Open Weather Map é necessário uma chave.

<br />

## 🎨 Imagens do Projeto

<img width="873" src="https://github.com/GregoriNovaes/Painel-de-Clima/blob/main/src/assets/Captura%20de%20Tela%202025-09-12%20%C3%A0s%2011.46.10.png" />
<img width="873" src="https://github.com/GregoriNovaes/Painel-de-Clima/blob/main/src/assets/Captura%20de%20Tela%202025-09-12%20%C3%A0s%2011.46.29.png" />

Design feito por mim no **Figma** 🚀