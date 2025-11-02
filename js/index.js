let input = document.getElementById("search");
let search = document.getElementById("submit");
let tarm;
input.addEventListener("input", () => {
  tarm = input.value;
});

search.addEventListener("click", () => {
  getapi(tarm);
});

let data;
async function getapi(tarm) {
  let response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=97ee13a4c64f471ba3b02938253010&q=${tarm}&days=3`
  );
  data = await response.json();

  displayToday();
  displayNextDay();
  displatAfterTo();
}

function displayToday() {
  let cartona = `<div class="header d-flex justify-content-between">
                <div class="day">${new Date(
                  data.location.localtime
                ).toLocaleString("en-us", { weekday: "long" })}</div>
                <div class="date">${new Date(
                  data.location.localtime
                ).toLocaleDateString("en-us", {
                  day: "numeric",
                  month: "long",
                })}  </div>
              </div>
              <div class="forecast-content">
                <div class="loction">${data.location.name}</div>
                <div class="degree">
                  <div class="num">${data.current.temp_c}<sub>°</sub>c</div>
                </div>
                <div class="forecast-icon">
                  <img src="https:${
                    data.current.condition.icon
                  }" width="90" alt="" />
                  <div class="custom my-4">${data.current.condition.text}</div>
                  <span class="px-1"
                    ><img
                      src="./img/icon-umberella@2x.png"
                      width="21"
                      height="21"
                      alt=""
                    />${data.current.humidity}%</span
                  >
                  <span class="px-1"
                    ><img
                      src="./img/icon-wind@2x.png"
                      width="21"
                      height="21"
                      alt=""
                    />
                    ${data.current.wind_kph}km/h</span
                  >
                  <span class="px-1"
                    ><img
                      src="./img/icon-compass@2x.png"
                      width="21"
                      height="21"
                      alt=""
                    />
                    ${data.current.wind_dir}</span
                  >
                </div>
              </div>`;

  document.getElementById("today").innerHTML = cartona;
}

function displayNextDay() {
  let tomorrow = data.forecast.forecastday[1];
  let cartona = `<div class="header text-center">
                <div class="day">${new Date(tomorrow.date).toLocaleString(
                  "en-us",
                  { weekday: "long" }
                )}</div>
              </div>
              <div class="forecast-content text-center">
                <div
                  class="forecast-icon mb-4"
                >
                  <img  src="https:${
                    tomorrow.day.condition.icon
                  }" width="48 " alt="${tomorrow.day.condition.text}" />
                </div>
                <div class="degree">
                  <div class="num m-0 p-0">${
                    tomorrow.day.maxtemp_c
                  }<sub>°</sub>c</div>
                </div>
                <small>${tomorrow.day.mintemp_c}<sub>°</sub></small>
                <div class="custom ">${tomorrow.day.condition.text}</div>
              </div>`;
  document.getElementById("next").innerHTML = cartona;
}
function displatAfterTo() {
  let afterTomorrow = data.forecast.forecastday[2];

  let cartona = `<div class="header text-center">
                <div class="day">${new Date(afterTomorrow.date).toLocaleString(
                  "en-us",
                  { weekday: "long" }
                )}</div>
              </div>
              <div class="forecast-content text-center">
                <div
                  class="forecast-icon mb-4"
                >
                  <img  src="https:${
                    afterTomorrow.day.condition.icon
                  }" width="48 " alt="${afterTomorrow.day.condition.text}" />
                </div>
                <div class="degree">
                  <div class="num m-0 p-0">${
                    afterTomorrow.day.maxtemp_c
                  }<sub>°</sub>c</div>
                </div>
                <small>${afterTomorrow.day.mintemp_c}<sub>°</sub></small>
                <div class="custom ">${afterTomorrow.day.condition.text}</div>
              </div>`;
  document.getElementById("afterto").innerHTML = cartona;
}
getapi("london");
