// Get HTML elements
const category = document.getElementById("category");
const inputValue = document.getElementById("inputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");

// Conversion factors
const units = {
    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        millimeter: 0.001
    },

    weight: {
        kilogram: 1,
        gram: 0.001,
        milligram: 0.000001
    },

    temperature: {
        Celsius: 1,
        Fahrenheit: 1,
        Kelvin: 1
    },

    time: {
        second: 1,
        minute: 60,
        hour: 3600,
        day: 86400
    },

    speed: {
        "m/s": 1,
        "km/h": 1 / 3.6
    },

    area: {
        "square meter": 1,
        "square kilometer": 1000000,
        hectare: 10000
    },

    volume: {
        liter: 1,
        milliliter: 0.001
    },

    storage: {
        Byte: 1,
        KB: 1000,
        MB: 1000000,
        GB: 1000000000,
        TB: 1000000000000
    }
};

function updateUnits() {
    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    for (let unit in units[category.value]) {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    }

    toUnit.selectedIndex = 1;
    result.textContent = "0";
}

category.addEventListener("change", updateUnits);


function convert() {
    let value = Number(inputValue.value);
    let from = fromUnit.value;
    let to = toUnit.value;
    let selectedCategory = category.value;
    let answer;

    
    if (inputValue.value === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number";
        return;
    }

    
    if (selectedCategory === "temperature") {

        
        if (from === "Fahrenheit") {
            value = (value - 32) * 5 / 9;
        } else if (from === "Kelvin") {
            value = value - 273.15;
        }

        
        if (to === "Fahrenheit") {
            answer = (value * 9 / 5) + 32;
        } else if (to === "Kelvin") {
            answer = value + 273.15;
        } else {
            answer = value;
        }

    } else {

        
        answer = value * units[selectedCategory][from]
                 / units[selectedCategory][to];
    }

    result.textContent = Number(answer.toPrecision(10)) + " " + to;
}

document.getElementById("convertBtn")
    .addEventListener("click", convert);


document.getElementById("swapBtn")
    .addEventListener("click", function () {

        let temp = fromUnit.value;

        fromUnit.value = toUnit.value;
        toUnit.value = temp;

        if (inputValue.value !== "") {
            convert();
        }
    });

document.getElementById("resetBtn")
    .addEventListener("click", function () {

        inputValue.value = "";
        category.value = "length";

        updateUnits();
    });

updateUnits();