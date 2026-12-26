
// Единицы по категориям 
const units = {
  temp: ['°C', '°F', 'K'],
  length: ['м', 'км', 'см', 'миля'],
  weight: ['кг', 'г', 'фунт']
};

// Ссылки на элементы 
const category = document.getElementById('category');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const inputVal = document.getElementById('input-val');
const result = document.getElementById('result');
const convertBtn = document.getElementById('convert');

function fillUnits() {
  const list = units[category.value];

  fromUnit.innerHTML = '';
  toUnit.innerHTML = '';

  for (let i = 0; i < list.length; i++) {
    const opt1 = document.createElement('option');
    opt1.value = list[i];
    opt1.textContent = list[i];
    fromUnit.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = list[i];
    opt2.textContent = list[i];
    toUnit.appendChild(opt2);
  }

  fromUnit.value = list[0];
  if (list.length > 1) {
    toUnit.value = list[1];
  } else {
    toUnit.value = list[0];
  }
}

function convertTemp(value, from, to) {
  let celsius;

  if (from === '°C') {
    celsius = value;
  } else if (from === '°F') {
    celsius = (value - 32) * 5 / 9;
  } else {
    celsius = value - 273.15;
  }

  if (to === '°C') return celsius;
  if (to === '°F') return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

// Перевод длины 
function convertLength(value, from, to) {
  let meters;

  if (from === 'м') meters = value;
  else if (from === 'км') meters = value * 1000;
  else if (from === 'см') meters = value / 100;
  else meters = value * 1609.34;

  if (to === 'м') return meters;
  if (to === 'км') return meters / 1000;
  if (to === 'см') return meters * 100;
  return meters / 1609.34;
}

// Перевод веса
function convertWeight(value, from, to) {
  let kg;

  if (from === 'кг') kg = value;
  else if (from === 'г') kg = value / 1000;
  else kg = value * 0.453592;

  if (to === 'кг') return kg;
  if (to === 'г') return kg * 1000;
  return kg / 0.453592;
}


function convert() {
  const value = parseFloat(inputVal.value);

  if (isNaN(value)) {
    result.value = 'Введите число';
    return;
  }

  let res;

  if (category.value === 'temp') {
    res = convertTemp(value, fromUnit.value, toUnit.value);
  } else if (category.value === 'length') {
    res = convertLength(value, fromUnit.value, toUnit.value);
  } else {
    res = convertWeight(value, fromUnit.value, toUnit.value);
  }

  result.value = res.toFixed(2) + ' ' + toUnit.value;
}

category.onchange = function () {
  fillUnits();
  result.value = '';
};

fromUnit.onchange = function () {
  result.value = '';
};

toUnit.onchange = function () {
  result.value = '';
};

convertBtn.onclick = function () {
  convert();
};

fillUnits();