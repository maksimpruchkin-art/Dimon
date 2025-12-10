# 📸 Загрузка фото и вопросы

Простое веб-приложение для загрузки изображений и задания вопросов о них.

## 🚀 Как использовать

1. Откройте файл `index.html` в любом современном браузере
2. Загрузите изображение одним из способов:
   - Перетащите файл в область загрузки
   - Нажмите "Выберите файл" и выберите изображение
3. Задайте любой вопрос об изображении в текстовом поле
4. Нажмите "Спросить" или Enter для отправки вопроса

## ✨ Возможности

- 🖼️ Загрузка изображений (JPG, PNG, GIF, WebP)
- 🎨 Современный и красивый интерфейс
- 💬 Чат-интерфейс для вопросов и ответов
- 📱 Адаптивный дизайн (работает на мобильных устройствах)
- 🎭 Плавные анимации и переходы
- 🗑️ Возможность удалить изображение и загрузить новое

## 🔧 Техническая информация

Приложение состоит из:
- `index.html` - основная структура страницы
- `style.css` - стили и анимации
- `script.js` - логика работы приложения

## 💡 Интеграция с AI

Это демо-версия интерфейса. Для реального анализа изображений необходимо интегрировать один из AI-сервисов:

- **GPT-4 Vision API** (OpenAI)
- **Claude 3 Vision** (Anthropic)
- **Google Cloud Vision API**
- **Azure Computer Vision**

### Пример интеграции с OpenAI GPT-4 Vision:

```javascript
async function generateAnswer(question) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer YOUR_API_KEY'
        },
        body: JSON.stringify({
            model: "gpt-4-vision-preview",
            messages: [
                {
                    role: "user",
                    content: [
                        { type: "text", text: question },
                        { type: "image_url", image_url: { url: currentImage } }
                    ]
                }
            ]
        })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
}
```

## 📝 Лицензия

Свободное использование для любых целей.
