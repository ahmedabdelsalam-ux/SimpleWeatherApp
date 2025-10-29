var searchInput = document.getElementById("search");
var rowData = document.getElementById("rowData");
var loading = document.getElementById("loding");

window.addEventListener("load", function () {
  loading.classList.replace('d-none', 'd-flex');

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    alert("Geolocation is not supported by this browser.");
    getWeather("Cairo");
  }
});

function success(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  getWeatherByLocation(lat, lon);
}

function error() {
  alert("Please allow location access to get your weather.");
  getWeather("Cairo");
}

async function getWeatherByLocation(lat, lon) {
  try {
    var res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=e7cd7d255101454889e152909252910&q=${lat},${lon}&days=3`
    );
    var data = await res.json();
    display(data.forecast.forecastday, data.location);
  } catch (err) {
    console.error(err);
  } finally {
    loading.classList.replace('d-flex', 'd-none');
  }
}

async function getWeather(location) {
  loading.classList.replace('d-none', 'd-flex');
  try {
    var res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=e7cd7d255101454889e152909252910&q=${location}&days=3`
    );
    var data = await res.json();
    display(data.forecast.forecastday, data.location);
  } catch (err) {
    console.error(err);
  } finally {
    loading.classList.replace('d-flex', 'd-none');
  }
}

function display(days, location) {
  var crtona = "";

  for (let i = 0; i < days.length; i++) {
    let day = days[i];
    let date = new Date(day.date);
    let weekday = date.toLocaleDateString("en-US", { weekday: "long" });
    let month = date.toLocaleString("en-US", { month: "long" });
    let dayNum = date.getDate();

    crtona += `
      <div class="col-md-6 col-lg-4 text-light shadow rounded-3">
        <div class="w-100 date d-flex flex-wrap justify-content-between py-2 rounded-3">
          <span>${weekday}</span>
          <span>${dayNum} ${month}</span>
        </div>
        <div class="location p-3">${location.name}</div>
        <div class="num p-3">${day.day.avgtemp_c}<sub>o</sub>C</div>
        <div class="p-3">
          <img src="https:${day.day.condition.icon}" width="90" alt="">
        </div>
        <div class="custum p-3">${day.day.condition.text}</div>
      </div>
    `;
  }

  rowData.innerHTML = crtona;
}

searchInput.nextElementSibling.addEventListener("click", function () {
  getWeather(searchInput.value);
  searchInput.value = "";
});

document.addEventListener("keydown", function (e) {
  if (e.key == "Enter") {
    getWeather(searchInput.value);
    searchInput.value = "";
  }
});
