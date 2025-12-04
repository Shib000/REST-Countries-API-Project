const countriesContainer = document.querySelector(".countries-container");
const urlParams = new URLSearchParams(window.location.search).get("name");
if (!urlParams) {
  window.location.href = "index.html";
}
const flagImg = document.querySelector(".country-details img");
const countryName = document.querySelector(".country-details h2");
const nativeName = document.querySelector(".native-name");
const population = document.querySelector(".population");
const region = document.querySelector(".region");
const subRegion = document.querySelector(".sub-region");
const capital = document.querySelector(".capital");
const topLevelDomain = document.querySelector(".top-domain");
const currencies = document.querySelector(".currencies");
const languages = document.querySelector(".languages");
const borderCountries = document.querySelector(".border-countries");
const backButton = document.querySelector(".back-btn");
const themeChanger = document.querySelector(".theme-changer");
const themeIcon = document.querySelector("i");
if (urlParams) {
  fetch(`https://restcountries.com/v3.1/name/${urlParams}?fullText=true`)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data[0]);
      flagImg.src = data[0].flags.svg;
      countryName.innerText = data[0].name.common;
      population.innerText = data[0].population.toLocaleString("en-IN");
      region.innerText = data[0].region;
      topLevelDomain.innerText = data[0].tld.join(", ");

      // languages.innerText = data[0].languages.join(', ')

      if (data[0].name.nativeName) {
        const nativeNames = Object.values(data[0].name.nativeName).map(
          (native) => native.common
        );
        nativeName.innerText = nativeNames;
      } else {
        nativeName.innerText = data[0].name.common;
      }

      if (data[0].currencies) {
        currencies.innerText = Object.values(data[0].currencies)
          .map((currencies) => currencies.name)
          .join(", ");
      } else {
        `${data[0].name.common}Currencies`;
      }
      if (data[0].subregion) {
        subRegion.innerText = data[0].subregion;
      } else {
        subRegion.innerText = data[0].region;
      }
      if (data[0].languages) {
        languages.innerText = Object.values(data[0].languages).join(", ");
      }
      if (data[0].capital?.[0]) {
        capital.innerText = data[0].capital?.[0];
      }

      if (data[0].borders) {
        data[0].borders.forEach((border) => {
          fetch(`https://restcountries.com/v3.1/alpha/${border}`)
            .then((res) => res.json())
            .then(([borderCountry]) => {
              // console.log(borderCountry)
              const borderCountryTag = document.createElement("a");
              borderCountryTag.innerText = borderCountry.name.common;
              borderCountryTag.href = `country.html?name=${borderCountry.name.common}`;
              borderCountries.append(borderCountryTag);
            });
        });
      }
      backButton.addEventListener("click", () => {
        history.back();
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
    });
}
