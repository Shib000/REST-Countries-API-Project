const countriesContainer = document.querySelector(".countries-container");
const filterByRegion = document.querySelector(".Filter-by-region");
const searchInput = document.querySelector(".search-container input");
const themeChanger = document.querySelector(".theme-changer");
const themeIcon = document.querySelector("i");

let allCountriesData;
fetch(
  "https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population"
)
  .then((res) => res.json())
  .then((data) => {
    renderCountries(data);
    allCountriesData = data;
  })
  .catch((error) => console.log("Error fetching countries:", error));

filterByRegion.addEventListener("change", (e) => {
  fetch(`https://restcountries.com/v3.1/region/${filterByRegion.value}`)
    .then((res) => res.json())
    .then(renderCountries);
});

function renderCountries(data) {
  countriesContainer.innerHTML = "";
  data.forEach((country) => {
    // console.log(country);
    const countryCard = document.createElement("a");
    countryCard.classList.add("country-card");
    countryCard.href = `./country.html?name=${country.name.common}`;
    // console.log(countryCard);

    // const cardImg = document.createElement('img')
    // cardImg.src = "https://flagcdn.com/is.svg";
    // countryCard.append(cardImg)

    const cardHtml = `
 <img src="${country.flags.svg}" alt="${country.name.common}flag">
            <div class="card-text">
                <h3 class="card-title">${country.name.common}</h3>
                <p><b>Population:</b>&nbsp;${country.population.toLocaleString(
                  "en-IN"
                )}</p>
                <p><b>Region:</b>&nbsp;${country.region}</p>
                <p><b>Capital:</b>&nbsp;${country.capital?.[0]}</p>
            </div>
`;

    countryCard.innerHTML = cardHtml;
    countriesContainer.append(countryCard);
  });
}

searchInput.addEventListener("input", (e) => {
  const filterCountries = allCountriesData.filter((country) =>
    country.name.common.toLowerCase().includes(e.target.value.toLowerCase())
  );
  renderCountries(filterCountries);
});

themeChanger.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    themeChanger.innerHTML = `<i class="fa-regular fa-sun"></i>&nbsp;&nbsp;Light Mode`;
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
    themeChanger.innerHTML = `<i class="fa-regular fa-moon"></i>&nbsp;&nbsp;Dark Mood</p>`;
  }
});
