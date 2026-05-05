document.querySelector("#app").innerHTML = `
    <div id="weather-card" style="padding: 20px; border-radius: 15px; background: #f0f8ff; width: 250px; text-align: center; font-family: sans-serif;">
    <h2 id="city-name" style="margin: 0;">_____📍</h2>
    <h1 id="temp">--°C</h1>
    <p id="wind">Wind: -- km/h</p>
</div>
<div class=" mr-10">
  <button  onclick="setCityUrlBtn('mdy')">Mandalay</button>
  <button onclick="setCityUrlBtn('ygn')">Yangon</button>
</div>

<div class="search-container" style="margin-bottom: 20px;">
    <input type="text" id="city-input" placeholder="မြို့အမည် ရိုက်ပါ... (ဥပမာ- Pyin Oo Lwin)" style="padding: 10px; border-radius: 5px; border: 1px solid #ccc;">
    <button id="searchBtn" onclick="searchCity()">ရှာမယ်</button>
</div>

<div className="">
  <h3>လာမည့် ၅ ရက်စာ ခန့်မှန်းချက်</h3>
  <ul id="forecast_list"></ul>
</div>

<div>
  <h3>Search History List</h3>
  <ul id="search_history"></ul>
</div>
<div class="">
  <button id="previous_btn">Previous page</button>
  <div id="pages_buttons"></div>
  <button id="next_btn">Next page</button>
</div>


`;


// async function getWeatherData() {
//   console.log("weather dataယူနေတယ်...");

//   const url = 'https://api.open-meteo.com/v1/forecast?latitude=21.9747&longitude=96.0836&current_weather=true';
//   let response = await fetch(url);
//   let data = await response.json();

//   console.log("မန္တလေးအပူချိန် -", data.current_weather.temperature, data.current_weather_units.temperature);
//   console.log("လေတိုက်နှုန်း -", data.current_weather.windspeed, data.current_weather_units.windspeed);
// }

// getWeatherData();

const previous_btn = document.querySelector("#previous_btn");
const next_btn = document.querySelector("#next_btn");

let storedData = localStorage.getItem("allCities");
let search_history = ((storedData && storedData !== "undefined") ? JSON.parse(storedData) : []).filter(item=> item!== undefined && item !== null); 

let cityUrl = localStorage.getItem("cityUrl") || "latitude=21.9747&longitude=96.0836";
let savedCityName = localStorage.getItem("cityName") || "Mandalay";

// cityNameသတ်မှတ်တဲ့function
const setCityName =(name) =>{
    let cityNameElement = document.querySelector("#city-name");
    cityNameElement.innerText = name + " 📍";
}
// localStorage setItem
const setLocalstorage = (cityName,cityUrl)=>{
  localStorage.setItem("cityName",cityName);
  localStorage.setItem("cityUrl",cityUrl);
}

let currentPage = 1;
const totalItems = 3;

// search history listပြတဲ့ function
function updateUI(){
  const search_list = document.querySelector("#search_history");


  search_list.innerHTML = '';
  let startIndex = (currentPage - 1)* totalItems;
  let endIndex =   startIndex + totalItems;
  let showItems = search_history.slice(startIndex,endIndex);

  
 for (let i = 0; i < showItems.length; i++) {
    if(showItems[i]){
    let li = document.createElement("li");
    li.innerHTML = showItems[i];
    search_list.append(li);
    }
  }

  
 previous_btn.onclick = ()=>{
 currentPage--;updateUI();
  console.log(currentPage);
  };
  next_btn.onclick = ()=>{currentPage++; updateUI();};
  
  let currentBtn = document.querySelector("#page-btn-"+currentPage);
  renderButton();
  
}

// function renderButton(){
//   let totalPages = Math.ceil(search_history.length/ totalItems);
// const pages_buttons = document.querySelector("#pages_buttons");


//   pages_buttons.innerHTML = "";
//   let pages = [];
//   let range = 1;

//   for(let i=1;i<= totalPages;i++){
//     if(i ==1 || i == totalPages|| (i >= currentPage - range && i <= currentPage+range)){
//       pages.push(i);
//     }
//   }

//   let finalPages = [];
//   let prev = 0;


//   for(let p of pages){
//     if(prev){
//       if(p-prev == 2){
//         finalPages.push(p-1);
//       }else if(p-prev > 2){
//         finalPages.push("...");
//       }
//     }
//     finalPages.push(p);
//     prev = p;
//   }

//   finalPages.forEach(p=>{
//     if(p === "..."){
//       let dots = document.createElement("span");
//       dots.innerText = "...";
//       dots.style.padding = "0 10px";
//       pages_buttons.appendChild(dots);
//     }else{
//       let btn = document.createElement("button");
//       btn.innerText = p;
//       btn.onclick =() =>{
//         currentPage = p;
//         updateUI();
//         if(currentPage == p){
//           btn.style.backgroundColor = "#007bff"
//           btn.style.color = "#ffffff"
//         }
//       }
//       pages_buttons.appendChild(btn);

//     }
//   })

//   // let finalTotalPages = (totalPages=== 0)? 1: totalPages;

//   // previous_btn.onclick = () =>{
//   //   if(currentPage > 1){
//   //     currentPage --;
//   //     updateUI();
//   //   }
//   // }
//   // next_btn.onclick = () =>{
//   //   if(currentPage < finalTotalPages){
//   //     currentPage ++;
//   //     updateUI();
//   //   }
//   // }

//   // pages_buttons.innerHTML = ``;
//   // for (let i = 1; i <= totalPages; i++) {
//   //   let btn = document.createElement("button");
//   //   btn.innerText = i;

//   //   btn.onclick = () =>{
//   //     currentPage = i;
//   //     updateUI();
//   //   }
//   //   btn.id = "page-btn-" + i;

//   //   if(currentPage == i){
//   //     btn.style.backgroundColor = "#007bff";
//   //     btn.style.color = "white";
//   //   }

//   //   pages_buttons.append(btn);
    
//   // }
// }



function renderButton(){
  let totalPages = Math.ceil(search_history.length/totalItems);
  const pages_buttons = document.querySelector("#pages_buttons");

  // next_btnနဲ့previous_btn fun
  previous_btn.disabled = (currentPage === 1);
  next_btn.disabled = (currentPage === totalPages);



  pages_buttons.innerHTML = "";

  let pages = [];
  const range = 1;

  for(let i=1;i<= totalPages;i++){
     if(i === 1 || i === totalPages || i >= currentPage - range && i<= currentPage + range  ){
      pages.push(i);
     }
  }

  let finalPages = [];
let prev = 0;

for(let p of pages){
  if(prev){
    if(p- prev == 2){
      finalPages.push(p-1);
    }else if(p - prev > 2){
      finalPages.push("...");
    }
  }
  finalPages.push(p);
  prev = p;
}

finalPages.forEach(p=>{

  if(p === "..."){
    let dots = document.createElement("span");
    dots.innerText = "...";
    pages_buttons.appendChild(dots);
  }else{
    let button = document.createElement("button");
    button.innerText = p;
    button.onclick = () =>{
      currentPage = p;
      updateUI();
    };
    if(currentPage == p){
      button.style.backgroundColor = "#0095ff";
      button.style.color = "#ffffff";
    }
    pages_buttons.appendChild(button);
  }
})

}



  

updateUI();

// search boxရဲ့ feature
async function searchCity() {
  let cityNameInput =  document.querySelector("#city-input").value.trim()  ;
  // if(!cityNameInput ){return alert("မြို့နာမည် ရိုက်ထည့်ပေးပါ..")}
  let geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityNameInput|| savedCityName   }&count=1&language=en&format=json`;
let searchBtn = document.querySelector("#searchBtn");
searchBtn.innerText = "ရှာဖွေနေပါသည်...";
  try{
let response = await fetch(geoUrl);
  let data = await response.json();
  if(data.results && data.results.length >0){
    let result = data.results[0];
    let lat = result.latitude;
    let long = result.longitude;
    searchBtn.innerText = "ရှာမယ်";
    cityUrl = `latitude=${lat}&longitude=${long}`;
    setCityName(result.name);
    setLocalstorage(result.name, cityUrl);
    getWeatherData();
    // updateUI();
    // search history function
    if(search_history.includes(result.name) ){
    let index = search_history.findIndex(function checkName(name){return name == result.name});
      search_history.splice(index,1);
      search_history.unshift(result.name);
      localStorage.setItem("allCities",JSON.stringify(search_history));
      currentPage = 1;
      updateUI();
  renderButton();
    }else{
      search_history.unshift(result.name);
      localStorage.setItem("allCities",JSON.stringify(search_history));
      currentPage =1;
      updateUI();
  renderButton();
    }
  }
  else{
    alert(`${cityNameInput|| "မြို့အမည်"}ကိုရှာမတွေ့ဘူး စာလုံးပေါင်းစစ်ပေးပါ`)
    searchBtn.innerText = "ရှာမယ်";
  }
  }catch(error){
    console.log("GeoUrl error",error)
  }
}

searchCity();

// let pages =(search_history.length/ 3);
// console.log(pages);

// button တွေနဲ့ရှာတာ
window.setCityUrlBtn = (city) =>{
  if(city === 'mdy'){
    cityUrl = "latitude=21.9747&longitude=96.0836";
    getWeatherData();
    setCityName('Mandalay');
setLocalstorage('Mandalay',cityUrl);
    
    console.log(search_history);
  }
  if(city === 'ygn'){
    cityUrl = "latitude=16.8409&longitude=96.1735";
getWeatherData();
setCityName('Yangon');
setLocalstorage('Yangon',cityUrl);
  }
}

// enterနဲ့ tab feature
document.addEventListener("keydown",(e)=>{
  if(e.key === "Enter"){
    searchCity();
  }
  if(e.key === "Tab"){
    let searchInput = document.querySelector("#city-input");
    searchInput.focus();
    e.preventDefault();
  }
})

// weatherDataယူတဲ့နေရာ
async function getWeatherData() {
    const url = `https://api.open-meteo.com/v1/forecast?${cityUrl}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    try{
      let response = await fetch(url);
      if(!response.ok){
        throw new Error("မြို့နာမည်မှားနေခြင်း (သို့) apiအလုပ်မလုပ်ခြင်း")
      }
      let data = await response.json();
      const tempElement = document.querySelector("#temp");
      const wind = document.querySelector("#wind"); 
      const weatherCard = document.querySelector("#weather-card");
      const temp = data.current_weather.temperature;
      tempElement.innerText = data.current_weather.temperature + data.current_weather_units.temperature;
      wind.innerText = "လေတိုက်နှုန်း"+ data.current_weather.windspeed + data.current_weather_units.windspeed;
      if(temp >30){
        weatherCard.style.background = "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)";
        weatherCard.style.color = "#b71c1c";
      }else if(temp <=30 && temp >20){
        weatherCard.style.background = "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)";
        weatherCard.style.color = "#1b5e20";
      }else{
        weatherCard.style.background = "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)";
        weatherCard.style.color = "#0d47a1";
      }

       // 5day weather forecast_list
    const forecast_list = document.querySelector("#forecast_list");
    forecast_list.innerHTML = "";

    for(let i=1;i <= 5; i++){
      const time = data.daily.time[i];
      const temperatureMax = data.daily.temperature_2m_max[i];
      const temperatureMin = data.daily.temperature_2m_min[i];
      const forecast = document.createElement("li");

      forecast.innerHTML =  `📅 <b>${time}</b>: High:${temperatureMax}°C / Low:${temperatureMin}°C `

      forecast_list.appendChild(forecast);

    }
    }catch(error){
      console.log('errorတစ်ခုရှိတယ်'+ error);
    }
}

getWeatherData();