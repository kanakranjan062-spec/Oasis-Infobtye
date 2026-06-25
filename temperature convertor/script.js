function convertTemperature() {
  const temp = parseFloat(document.getElementById("temperatureInput").value);
  const from = document.getElementById("unitFrom").value;
  const to = document.getElementById("unitTo").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(temp)) {
    resultDiv.textContent = "Please enter a valid number!";
    return;
  }

  let result;

  // Convert from any to Celsius
  let celsius;
  if (from === "C") celsius = temp;
  else if (from === "F") celsius = (temp - 32) * (5 / 9);
  else if (from === "K") celsius = temp - 273.15;

  // Convert from Celsius to desired unit
  if (to === "C") result = celsius;
  else if (to === "F") result = (celsius * 9 / 5) + 32;
  else if (to === "K") result = celsius + 273.15;

  resultDiv.textContent = `${temp}°${from} = ${result.toFixed(2)}°${to}`;
}