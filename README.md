# Playwright TypeScript Automation Framework

Проект автоматизации тестирования веб-приложений с использованием TypeScript, Playwright и паттерна Page Object Model (POM).

## Структура проекта

```
├── pages/                         # Page Objects
│   ├── main-page.ts               # Основная страница приложения
│   └── ...                        # Другие страницы
├── tests/                         # Тесты и фикстуры
│   ├── fixtures.ts                # Пользовательские фикстуры
│   └── pages-transitions.spec.ts  # Тесты переходов между страницами
├── playwright.config.ts           # Конфигурация Playwright
└── ...                            # Другие файлы
```

## Технологии

- **TypeScript** - строгая типизация и улучшенная поддержка IDE
- **Playwright** - кросс-браузерное тестирование
- **Page Object Model** - паттерн для организации тестов
- **Custom Fixtures** - расширенные фикстуры для удобства тестирования

## Установка

1. Установите зависимости:
```bash
npm install
```

2. Установите браузеры для Playwright:
```bash
npx playwright install
```

## Основные компоненты

### Page Objects (`pages/main-page.ts`)
Классы, инкапсулирующие взаимодействие с элементами страницы. Каждая страница представлена отдельным классом с методами для действий и проверок.

### Фикстуры (`tests/fixtures.ts`)
Расширенные фикстуры Playwright для предоставления готовых Page Objects в тесты.

### Тесты (`tests/pages-transitions.spec.ts`)
Файлы с тестовыми сценариями, использующие Page Objects и фикстуры.

## Запуск тестов

### Запуск всех тестов
```bash
npx playwright test
```

### Запуск конкретного теста
```bash
npx playwright test pages-transitions.spec.ts
```

### Запуск тестов в конкретном браузере
```bash
npx playwright test --project webkit
```

### Запуск с отладкой
```bash
npx playwright test --debug
```

### Запуск с видео записью
```bash
npx playwright test --video=on
```

### Запуск тестов в режиме UI
```bash
npx playwright test --ui
```

## Генерация отчетов

Playwright автоматически генерирует отчеты после прогона тестов:

**HTML отчет**: 
```bash
npx playwright show-report
```

## Конфигурация

Основные настройки находятся в `playwright.config.ts`:

- `browsers`: Chrome, Firefox, WebKit
- `viewport`: размер окна браузера
- `screenshot`: настройки скриншотов
- `video`: настройки записи видео
- `timeout`: таймауты тестов
