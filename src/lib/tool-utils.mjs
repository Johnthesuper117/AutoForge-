export function formatJson(value) {
  return JSON.stringify(JSON.parse(value), null, 2);
}

export function countText(value) {
  const text = value.trim();
  return {
    words: text ? text.split(/\s+/).length : 0,
    characters: value.length,
    sentences: (text.match(/[.!?]+(?=\s|$)/g) || []).length,
    paragraphs: text ? text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).length : 0,
  };
}

const units = {
  Length: { Meters: 1, Kilometers: 1000, Miles: 1609.344, Feet: 0.3048 },
  Weight: { Grams: 1, Kilograms: 1000, Pounds: 453.59237, Ounces: 28.349523125 },
};

export function convertMeasurement(value, from, to, type) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) throw new Error("Enter a valid number.");
  if (type === "Temperature") {
    const toCelsius = {
      Celsius: amount,
      Fahrenheit: (amount - 32) * (5 / 9),
      Kelvin: amount - 273.15,
    };
    const celsius = toCelsius[from];
    if (celsius === undefined) throw new Error("Choose a valid temperature unit.");
    const converted = {
      Celsius: celsius,
      Fahrenheit: celsius * (9 / 5) + 32,
      Kelvin: celsius + 273.15,
    }[to];
    if (converted === undefined) throw new Error("Choose a valid temperature unit.");
    return converted;
  }
  const category = units[type];
  if (!category || !category[from] || !category[to]) {
    throw new Error("Choose compatible units.");
  }
  return (amount * category[from]) / category[to];
}
