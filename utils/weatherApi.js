const API_KEY = "a5f7105788ba476b9df173643263101";

export const getWeather = async (city) => {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=a5f7105788ba476b9df173643263101&q=${city}&aqi=no`
  );

  return await response.json();
};

// https://api.weatherapi.com/v1/current.json?key=a5f7105788ba476b9df173643263101&q=paris&aqi=no
