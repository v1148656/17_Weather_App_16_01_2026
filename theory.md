
---

# ⭐ Теория: async / await в JavaScript

`async` и `await` — это современный и удобный способ работать с асинхронным кодом в JavaScript. Они позволяют писать асинхронный код так, будто он синхронный — проще читать, легче отлаживать и понимать.

---

## 🔹 1. Что такое async?

Ключевое слово **async** ставится перед функцией:

```js
async function getData() {
  return 5;
}
```

Что важно:

* Функция **всегда возвращает Promise**, даже если внутри return обычное значение.
* То, что вы возвращаете, автоматически превращается в `Promise.resolve(value)`.

Пример:

```js
async function test() {
  return "Hello";
}

test().then(console.log); // Hello
```

---

## 🔹 2. Что такое await?

`await` можно использовать **только** внутри async-функции.

Он говорит JavaScript:

> “Подожди, пока этот Promise завершится, а потом продолжай выполнение”.

Пример:

```js
async function loadUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const user = await response.json();

  console.log(user);
}
```

Что делает `await`:

1. Останавливает функцию до выполнения Promise
2. Возвращает результат Promise
3. Не блокирует весь код — только конкретную async-функцию

---

## 🔹 3. async / await — это просто красивый синтаксис над Promise

Код на Promise:

```js
fetch(url)
  .then(res => res.json())
  .then(data => console.log(data));
```

То же самое с async / await:

```js
async function load() {
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);
}
```

---

## 🔹 4. Ошибки: try ... catch

В Promise мы ловим ошибки через `.catch()`:

```js
fetch(url)
  .then(...)
  .catch(err => console.log(err));
```

В async / await:

```js
async function loadData() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("Ошибка:", error);
  }
}
```

---

## 🔹 5. Параллельные запросы

Последовательное выполнение (медленно):

```js
const a = await fetch(url1);
const b = await fetch(url2);
```

Параллельное (быстрее):

```js
const [a, b] = await Promise.all([
  fetch(url1),
  fetch(url2)
]);
```

---

## 🔹 6. Где реально используется async / await?

* Получение данных с сервера (API)
* Работа с файлами (Node.js)
* Задержки (setTimeout через Promise)
* Долгие вычисления, которые должны выполняться "в фоне"

---

## 🔹 7. Мини-правила, которые нужно запомнить

| Правило                                        | Пояснение                |
| ---------------------------------------------- | ------------------------ |
| `async` делает функцию асинхронной             | возвращает Promise       |
| `await` можно использовать только внутри async | вне — ошибка             |
| `await` ждёт выполнения Promise                | возвращает его результат |
| используйте `try...catch`                      | чтобы ловить ошибки      |
| для параллельных задач — `Promise.all()`       | большой прирост скорости |

---