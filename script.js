
let apiKey = '2dd3a0e0f9cfc837a3b7f0a2eb0395b0'

let cityName = document.getElementById('city')
let imagem = document.querySelector('.imagem')
let botao = document.getElementById('botaoClima')
let texto = document.getElementById('textoClima')
let valorTemp = document.getElementById('temp-value')
let descricao = document.getElementById('temp-desc')
let tempMax = document.getElementById('temp-max')
let tempMin = document.getElementById('temp-min')
let umidade = document.getElementById('umidade')
let vento = document.getElementById('vento')




async function mostrarTemp() {
   const resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${texto.value}&appid=${apiKey}&units=metric&lang=pt_br`)
   const data = await resposta.json()


   cityName.textContent =  `${data.name},${data.sys.country}`
   descricao.textContent = data.weather[0].description
   imagem.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
   valorTemp.innerHTML = `${Math.round(data.main.temp)}<sup>°C</sup>`
   tempMax.innerHTML = `${Math.round(data.main.temp_max)}<sup>°C</sup>`
   tempMin.innerHTML= `${Math.round(data.main.temp_min)}<sup>°C</sup>`
   umidade.textContent = `${Math.round(data.main.humidity)}%`
   vento.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`

}



botaoClima.addEventListener('click', () => {

   let infos = document.querySelector('.infos')
   let otherInfos = document.querySelector('.info')
   let container = document.querySelector('.container')

   infos.style.display = "block"
   otherInfos.style.display = "grid"
   container.style.height = "412px"

   mostrarTemp();

   texto.value = ""

})
