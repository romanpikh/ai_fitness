# AI Fitness - MVP Features

## Активні функції (MVP)

### ✅ Основні сторінки:
1. **Login/Register** (`login.html`, `register.html`) - Авторизація
2. **Dashboard** (`app.html`) - Головна панель
3. **Chat** (`chat.html`) - AI тренер (головна фіча)
4. **Workout Logger** (`workout-logger.html`) - Логування тренувань
5. **Nutrition Tracker** (`nutrition.html`) - Відстеження харчування
6. **Profile** (`profile.html`) - Профіль користувача

### 🎯 Quick Actions на Dashboard:
- 💬 Ask AI Coach
- 🏋️ Log Workout
- 🥗 Nutrition Tracker

---

## Закоментовані функції (для майбутнього)

### 📦 Готові до використання (просто розкоментувати):

#### 1. **Workout Timer** (`timer.html`)
- Секундомір для тренувань
- Таймер відпочинку
- HIIT інтервальний таймер
- **Як увімкнути:** Розкоментувати в `app.html` рядки з `timer.html`

#### 2. **Training Calendar** (`calendar.html`)
- Календар тренувань
- Відстеження серії днів
- Візуалізація прогресу
- **Як увімкнути:** Розкоментувати в `app.html` рядки з `calendar.html`

#### 3. **Workout Plans** (`workout-plans.html`)
- 8 готових програм тренувань
- Різні цілі (маса, схуднення, сила)
- Відстеження активної програми
- **Як увімкнути:** Розкоментувати в `app.html` рядки з `workout-plans.html`

#### 4. **Workout History** (`workout-history.html`)
- Історія всіх тренувань
- Статистика та аналітика
- Повтор тренувань
- **Як увімкнути:** Розкоментувати в `app.html` рядки з `workout-history.html`

#### 5. **Exercise Library** (`exercises.html`)
- База з 18+ вправ
- Детальні інструкції
- Фільтрація по категоріях
- **Як увімкнути:** Розкоментувати в `app.html` рядки з `exercises.html`

#### 6. **Progress Tracker** (`progress.html`)
- Відстеження ваги
- Виміри тіла
- Графіки прогресу
- **Як увімкнути:** Розкоментувати в `app.html` рядки з `progress.html`

---

## Як увімкнути додаткові функції

### Крок 1: Відкрити `app.html`

### Крок 2: Знайти секцію Quick Actions (близько рядка 84)

### Крок 3: Розкоментувати потрібні кнопки
```html
<!-- TODO: MVP - Future features to uncomment later -->
<!--
<button class="action-btn" onclick="window.location.href='timer.html'">
    <span class="action-icon">⏱️</span>
    <span>Workout Timer</span>
</button>
-->
```

Просто видалити `<!--` та `-->` навколо потрібної кнопки.

### Крок 4: (Опціонально) Додати табу в навігацію
```html
<!-- TODO: MVP - Uncomment when ready to add more features -->
<!-- <button class="tab" onclick="showTab('workout')">Workouts</button> -->
```

---

## Структура файлів

### HTML сторінки:
```
frontend/
├── index.html          # Landing page
├── login.html          # ✅ MVP - Авторизація
├── register.html       # ✅ MVP - Реєстрація
├── app.html            # ✅ MVP - Dashboard
├── chat.html           # ✅ MVP - AI Chat
├── workout-logger.html # ✅ MVP - Логування тренувань
├── nutrition.html      # ✅ MVP - Харчування
├── profile.html        # ✅ MVP - Профіль
├── timer.html          # 📦 Готово - Timer
├── calendar.html       # 📦 Готово - Calendar
├── workout-plans.html  # 📦 Готово - Plans
├── workout-history.html # 📦 Готово - History
├── exercises.html      # 📦 Готово - Exercises
└── progress.html       # 📦 Готово - Progress
```

### JavaScript модулі:
```
frontend/js/
├── config.js           # ✅ Конфігурація API
├── ui.js               # ✅ UI хелпери
├── api.js              # ✅ API calls
├── dashboard.js        # ✅ Dashboard логіка
├── workout-logger.js   # ✅ Логування тренувань
├── nutrition-tracker.js # ✅ Харчування
├── profile.js          # ✅ Профіль
├── timer.js            # 📦 Timer
├── calendar.js         # 📦 Calendar
├── workout-plans.js    # 📦 Plans
├── workout-history.js  # 📦 History
├── exercises.js        # 📦 Exercises
└── progress-tracker.js # 📦 Progress
```

---

## Backend Integration

### ✅ MVP Endpoints (потрібні):
- `POST /auth/register` - Реєстрація
- `POST /auth/login` - Авторизація
- `POST /chat` - AI чат (головна фіча!)
- `GET/POST /workouts` - Тренування
- `GET/POST /nutrition` - Харчування
- `GET/POST /profile` - Профіль

### 📦 Future Endpoints (можна додати пізніше):
- `GET/POST /progress` - Прогрес
- `GET /workout-plans` - Плани тренувань

---

## Пріоритети розвитку

1. **Фаза 1 (MVP)** ✅ - Поточний стан
   - Авторизація
   - Dashboard
   - AI Chat
   - Базове логування

2. **Фаза 2** 📦
   - Workout History
   - Exercise Library
   - Workout Timer

3. **Фаза 3** 📦
   - Training Calendar
   - Progress Tracker
   - Workout Plans

---

## Нотатки для розробки

- Всі закоментовані функції **повністю готові** до використання
- Просто розкоментувати потрібні блоки в `app.html`
- Всі JS модулі вже підключені та працюють
- Всі сторінки мають єдиний дизайн
- Mock дані є для всіх функцій (для тестування без backend)
