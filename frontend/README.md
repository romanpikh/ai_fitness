# AI Fitness Frontend - Організована Структура

Простий та організований фронтенд для AI Fitness додатку.

## 📁 Структура Проекту

```
frontend/
├── index.html              # Головний HTML файл
├── css/
│   ├── landing.css        # Стилі landing page
│   └── app.css            # Стилі додатку
├── js/
│   ├── config.js          # Конфігурація (API URL, state)
│   ├── ui.js              # UI helpers (toast, loading, tabs)
│   ├── api.js             # API виклики
│   ├── landing.js         # Landing page функції
│   ├── auth.js            # Автентифікація (login, register, logout)
│   ├── chat.js            # AI Chat функціонал
│   ├── workout.js         # Workout функціонал
│   ├── nutrition.js       # Nutrition функціонал
│   ├── progress.js        # Progress tracking
│   ├── subscription.js    # Premium підписка
│   └── app.js             # Головна ініціалізація
├── style.css              # (старий файл, можна видалити)
├── app.js                 # (старий файл, можна видалити)
└── README.md              # Ця документація
```

## 🚀 Швидкий Старт

### 1. Запустіть Backend
```bash
cd /Volumes/Untitled/projects/ai_fitness/ai_fitness_chat
python -m uvicorn app.main:app --reload
```

### 2. Запустіть Frontend
```bash
cd frontend
python -m http.server 8080
```

Відкрийте: http://localhost:8080

## 📝 Опис Файлів

### HTML
- **index.html** - Вся структура (landing page, auth модалі, app)

### CSS Files
- **css/landing.css** - Анімації, hero секція, features, stats
- **css/app.css** - Стилі для app (chat, tabs, cards, forms)

### JavaScript Files

#### Core
- **js/config.js** - API URL та глобальний state
- **js/ui.js** - showLoading(), hideLoading(), showToast(), showTab()
- **js/api.js** - apiCall() функція для всіх запитів
- **js/app.js** - init() функція, event listeners

#### Features
- **js/landing.js** - Показ/приховання landing page та модалів
- **js/auth.js** - Login, register, logout, showMainApp()
- **js/chat.js** - AI chat функціонал
- **js/workout.js** - CRUD для workout
- **js/nutrition.js** - CRUD для nutrition
- **js/progress.js** - CRUD для progress
- **js/subscription.js** - Premium функціонал

## 🔧 Як Модифікувати

### Змінити API URL
```javascript
// js/config.js
const API_BASE_URL = 'http://localhost:8000/api/v1';
```

### Додати Нову Функцію
1. Створіть новий файл: `js/myfeature.js`
2. Додайте функції
3. Підключіть в `index.html`:
```html
<script src="js/myfeature.js"></script>
```

### Змінити Стилі Landing Page
```css
/* css/landing.css */
.hero h1 {
    font-size: 5em; /* Змініть тут */
}
```

### Змінити Стилі App
```css
/* css/app.css */
.btn-primary {
    background: #667eea; /* Змініть тут */
}
```

## 📋 Порядок Завантаження JS

Важливо! Файли завантажуються в такому порядку:
1. config.js (глобальні змінні)
2. ui.js (UI helpers)
3. api.js (API функції)
4. landing.js (landing functions)
5. auth.js (використовує api.js та ui.js)
6. chat.js, workout.js, etc. (використовують api.js та ui.js)
7. app.js (ініціалізація останньою)

## 🎨 Переваги Нової Структури

✅ **Легко знайти код** - кожна функція в своєму файлі
✅ **Легко змінювати** - зміни в одному файлі не торкаються інших
✅ **Легко дебажити** - console помилки показують конкретний файл
✅ **Легко масштабувати** - додавайте нові файли без змін в старих
✅ **Легко читати** - невеликі файли простіше розуміти

## 🧹 Очистка

Можна видалити старі файли:
```bash
rm frontend/style.css
rm frontend/app.js
```

## 🐛 Debugging

Якщо щось не працює:
1. Відкрийте консоль (F12)
2. Подивіться в Network tab які файли не завантажились
3. Перевірте порядок підключення JS файлів в index.html
4. Перевірте чи запущений backend

## 📚 Документація API

Backend API docs: http://localhost:8000/docs

---

**Готово! Тепер фронтенд організований і легко підтримувати! 🎉**
