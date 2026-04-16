"use strict";

function Country(title, capital, population, area){
    this.title = title || 'Unknown';
    this.capital = capital || 'Unknown';
    this.population = population || 0;
    this.area = area || 0;

    this.showCountry = function(){
        let countryInfo = '';
        for (const key in this) {
            if(typeof this[key] === 'function') continue;
            countryInfo += `${key} is ${this[key]} `;
        }
        return countryInfo;
    }
}

function showPropertiesCountry(country){
    for (const key in country) {
        if(typeof country[key] === 'function') continue;
        console.log(`${key} is ${country[key]}`)
    }
}

const ukraine = new Country('Ukraine', 'Kyiv', 38000000, 603628);
const poland = new Country('Poland', 'Warsaw', 37000000, 312696);

showPropertiesCountry(ukraine);
console.log(poland.showCountry());



