class InvalidURLError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidURLError";
  }
}

function fetchData(url) {
  let data;

  // Проверка на корректность URL
  try {
    new URL(url);
  } catch (e) {
    throw new InvalidURLError("Неверный формат URL: " + url);
  }

  const xhr = new XMLHttpRequest();

  try {
    xhr.open("GET", url, false); // Синхронный запрос
    xhr.send();

    if (xhr.status === 200) {
      try {
        data = JSON.parse(xhr.responseText);
      } catch (parseError) {
        console.error("Ошибка при парсинге JSON:", parseError);
      }
    } else {
      console.error("Ошибка при получении данных. Код статуса:", xhr.status);
    }
  } catch (networkError) {
    console.error("Ошибка при выполнении сетевого запроса:", networkError);
  }

  return data;
}

// Использование функции
try {
  const result = fetchData("https://api.example.com/data");
  console.log(result);
} catch (e) {
  if (e instanceof InvalidURLError) {
    console.error("Ошибка: неверный URL:", e.message);
  } else {
    console.error("Неожиданная ошибка:", e);
  }
}