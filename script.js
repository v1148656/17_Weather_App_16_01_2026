// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
const API_KEY = 'fa1e72ff893c6a4a5ed4077327e855b4';

// TODO
// При нажатии на кнопку getWeather нужно:
// 1. Считать информацию из input;
// 2. На основании написанного в input делать запрос для получения информации о погоде;
// 3. Отобразить полученную информацию о погоде в divInfo

// *Дополнительно:
// 1. Стилизовать приложение;
// 2. Добавить возможность получения погоды по геолокация; (navigator.geolocation)
// 3. Сохранять в localStorage историю запросов (сколько раз пользователь искал погоду в том или ином нас. пункте)

console.log(navigator.geolocation.getCurrentPosition((position) => {
    console.log("Широта: ", position.coords.latitude);
    console.log("Долгота: ", position.coords.longitude);
}));
