# UI тесты Testboard

Учебный проект на JavaScript и Playwright Test для https://testboard.avito.com.
Реализована практика по архитектуре UI-тестов из PDF занятия 13.

## Сценарии

В `tests/practice/login.spec.js` находятся два обязательных независимых теста:

1. Отправка пустой формы входа: проверяются «Email обязателен» и «Пароль обязателен».
2. Вход через API: профиль открывается через меню, email в интерфейсе сравнивается с email учебного аккаунта из `.env`.

Каждый тест разделён на Arrange (подготовка), Act (действие) и Assert (проверки).
Гостевой сценарий использует `page`, сценарий профиля — `authedPage`.
Playwright создаёт отдельный контекст браузера для каждого теста.
Регистрация нового пользователя — дополнительное задание со звёздочкой и в этот набор не входит.

## Структура

```text
pages/
  basePage.js          # page текущего теста и открытие пути
  mainPage.js          # открытие формы входа и профиля через меню
  loginPopupPage.js    # локаторы и действия внутри попапа
  profilePage.js       # локатор email профиля
helpers/auth.js       # вход через API и установка сессии в localStorage
fixtures/auth.fixture.js  # подготовка authedPage через helper
configs/environment.js   # загрузка .env, baseURL и loadCredentials()
tests/practice/login.spec.js
```

Page Object хранят локаторы и действия; ожидаемые результаты и `expect` остаются в тестах.
Страницы наследуют `BasePage` и получают свою `page` через `super(page)`.
Фикстура авторизации запрашивается только тестом профиля. Пустая форма не требует аккаунта.
Исходный `tests/empty-login.spec.js` перенесён, чтобы сценарий не запускался дважды.

## Подготовка

Нужен Node.js версии 22.15 или новее.

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

В локальном `.env` укажите существующий учебный аккаунт:

```dotenv
BASE_URL=https://testboard.avito.com
E2E_USER_EMAIL=your-account@example.com
E2E_USER_PASSWORD=your-password
```

По умолчанию тесты используют Chromium Playwright. Если установлен Google Chrome, можно добавить `E2E_BROWSER_CHANNEL=chrome` в локальный `.env` и запускать те же команды без скачивания Chromium.

Адрес передаётся в `use.baseURL` из `configs/environment.js`.
Email и пароль проверяются при подготовке авторизованной страницы.
В Git включается только `.env.example`. Пароли, `.env`, сессии и результаты запусков исключены через `.gitignore`.
Не добавляйте содержимое `.env` или токены в логи и отчёты.

## Проверка независимости

```powershell
# Весь набор
npm test -- tests/practice

# Каждый тест отдельно
npm test -- tests/practice -g "пустая форма"
npm test -- tests/practice -g "вход через API"

# Весь набор три раза подряд
npm test -- tests/practice --repeat-each=3

# HTML-отчёт
npm run report
```

Для отладки добавьте `--headed`, `--debug` или `--ui` к команде запуска.
При ошибке screenshot и trace сохраняются в `test-results`; отчёт — в `playwright-report`.
Trace авторизованного теста может содержать данные сессии, поэтому храните результаты локально.

Материалы других этапов сохранены в `docs/`. Старое описание практики в `docs/02-architecture.md`
отличается от актуального PDF: здесь реализованы обязательные сценарии пустой формы и профиля с входом через API.
Лабораторная работа описана в `docs/03-laboratory.md`.
