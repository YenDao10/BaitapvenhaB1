(function () {
  "use strict";

  function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
  }

  var countries = [
    new Country("Bahamas", "BS", "Nassau", 401283),
    new Country("Canada", "CA", "Ottawa", 40097761),
    new Country("Germany", "DE", "Berlin", 84607016),
    new Country("Spain", "ES", "Madrid", 47519628),
    new Country("United Kingdom", "GB", "London", 68350000),
    new Country("Ghana", "GH", "Accra", 34121985),
    new Country("Greece", "GR", "Athens", 10341277),
    new Country("Hungary", "HU", "Budapest", 9584627),
    new Country("Italy", "IT", "Rome", 58870762),
    new Country("United States", "US", "Washington, D.C.", 340110988)
  ];

  var output = document.createElement("main");
  var heading = document.createElement("h1");
  var table = document.createElement("table");
  var header = document.createElement("tr");

  output.className = "country-list";
  heading.textContent = "Countries";
  table.border = "1";

  ["Flag", "Country", "Capital", "Population"].forEach(function (label) {
    var cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = label;
    header.appendChild(cell);
  });
  table.appendChild(header);

  countries.forEach(function (country) {
    var row = document.createElement("tr");
    var flagCell = document.createElement("td");
    var flag = document.createElement("img");
    var nameCell = document.createElement("td");
    var capitalCell = document.createElement("td");
    var populationCell = document.createElement("td");

    flag.src = new URL("../flags/" + country.iso + ".png", document.currentScript.src).href;
    flag.alt = country.iso + " flag";
    flag.width = 32;
    flag.height = 20;
    flagCell.appendChild(flag);
    nameCell.textContent = country.name;
    capitalCell.textContent = country.capital;
    populationCell.textContent = country.population.toLocaleString();
    row.appendChild(flagCell);
    row.appendChild(nameCell);
    row.appendChild(capitalCell);
    row.appendChild(populationCell);
    table.appendChild(row);
  });

  output.appendChild(heading);
  output.appendChild(table);
  document.body.appendChild(output);
})();
