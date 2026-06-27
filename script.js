const button=document.getElementById("getWeatherBtn");
const input=document.getElementById("cityInput");
const res=document.getElementById("weatherInfo");

const BASE_URL="https://api.weatherapi.com/v1/current.json?key=b3469fd408d246b88c881545262706%20&"

async function getData(city) {
     data=await fetch(BASE_URL + `q=${city}`)
     return await data.json();
}

button.addEventListener("click",async()=>{
     let city=input.value;

     const result = await getData(city);

     res.innerHTML=`
        <h1>${result.location.name}, ${result.location.region}</h1>
        <h3>${result.location.localtime}</h3>
        <p>${result.current.temp_c}°C, Humidity: ${result.current.humidity}</p>
     `;

     console.log(result);

     

})