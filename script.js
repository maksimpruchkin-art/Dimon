// Получение элементов DOM
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImage = document.getElementById('removeImage');
const questionSection = document.getElementById('questionSection');
const questionInput = document.getElementById('questionInput');
const askButton = document.getElementById('askButton');
const chatHistory = document.getElementById('chatHistory');

let currentImage = null;

// Обработка клика на зону загрузки
dropZone.addEventListener('click', () => {
    fileInput.click();
});

// Обработка выбора файла
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageUpload(file);
    }
});

// Обработка перетаскивания файлов
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageUpload(file);
    }
});

// Функция загрузки изображения
function handleImageUpload(file) {
    const reader = new FileReader();
    
    reader.onload = (e) => {
        currentImage = e.target.result;
        previewImg.src = currentImage;
        dropZone.style.display = 'none';
        imagePreview.style.display = 'block';
        questionSection.style.display = 'block';
        
        // Добавляем приветственное сообщение
        if (chatHistory.children.length === 0) {
            addMessage('answer', '✅ Изображение успешно загружено! Теперь вы можете задать любой вопрос об этом изображении.');
        }
        
        questionInput.focus();
    };
    
    reader.readAsDataURL(file);
}

// Удаление изображения
removeImage.addEventListener('click', () => {
    currentImage = null;
    previewImg.src = '';
    fileInput.value = '';
    imagePreview.style.display = 'none';
    dropZone.style.display = 'block';
    questionSection.style.display = 'none';
    chatHistory.innerHTML = '';
    questionInput.value = '';
});

// Добавление сообщения в чат
function addMessage(type, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const label = document.createElement('div');
    label.className = 'message-label';
    label.innerHTML = type === 'question' ? '❓ Ваш вопрос:' : '💬 Ответ:';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(label);
    messageDiv.appendChild(contentDiv);
    chatHistory.appendChild(messageDiv);
    
    // Прокрутка к последнему сообщению
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Функция генерации ответа (демо-версия)
function generateAnswer(question) {
    // Это демонстрационная версия, которая генерирует базовые ответы
    // В реальном приложении здесь был бы API-запрос к AI модели для анализа изображения
    
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('что') && (lowerQuestion.includes('изображен') || lowerQuestion.includes('картинк') || lowerQuestion.includes('фото'))) {
        return 'Для точного анализа изображения необходимо подключить AI-модель обработки изображений (например, GPT-4 Vision, Claude с Vision API или Google Vision API). Эта демо-версия показывает интерфейс приложения.';
    }
    
    if (lowerQuestion.includes('цвет') || lowerQuestion.includes('окрас')) {
        return 'Чтобы определить цвета на изображении, подключите API для анализа изображений. Интерфейс готов к интеграции с любым AI-сервисом.';
    }
    
    if (lowerQuestion.includes('размер') || lowerQuestion.includes('разрешение')) {
        const img = new Image();
        img.src = currentImage;
        return `Размер загруженного изображения: ${img.naturalWidth} × ${img.naturalHeight} пикселей. Для содержательного анализа необходимо подключить AI-модель.`;
    }
    
    if (lowerQuestion.includes('текст') || lowerQuestion.includes('надпис') || lowerQuestion.includes('написан')) {
        return 'Для распознавания текста на изображении можно использовать OCR API (Tesseract.js, Google Cloud Vision) или AI-модели с поддержкой изображений.';
    }
    
    // Общий ответ
    return `Вы спросили: "${question}"\n\nЭто демонстрационный интерфейс. Для реального анализа изображений необходимо интегрировать AI API (GPT-4 Vision, Claude 3, Google Vision или другие сервисы). Приложение полностью готово к интеграции - нужно только добавить API ключ и соответствующий код запроса в функцию generateAnswer().`;
}

// Обработка отправки вопроса
function askQuestion() {
    const question = questionInput.value.trim();
    
    if (!question) {
        return;
    }
    
    if (!currentImage) {
        alert('Сначала загрузите изображение!');
        return;
    }
    
    // Добавляем вопрос
    addMessage('question', question);
    
    // Очищаем поле ввода
    questionInput.value = '';
    
    // Показываем индикатор загрузки
    askButton.disabled = true;
    const originalContent = askButton.innerHTML;
    askButton.innerHTML = '<div class="loading"></div>';
    
    // Имитация задержки ответа
    setTimeout(() => {
        const answer = generateAnswer(question);
        addMessage('answer', answer);
        
        // Восстанавливаем кнопку
        askButton.disabled = false;
        askButton.innerHTML = originalContent;
        questionInput.focus();
    }, 1000);
}

// Обработчики событий для отправки вопроса
askButton.addEventListener('click', askQuestion);

questionInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        askQuestion();
    }
});

// Автоматическая подстройка высоты textarea
questionInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});
