// Функція для показу модального діалогу
function showWebsiteDomainCleanerDialog() {
  try {
    const html = HtmlService.createHtmlOutput(getDomainCleanerHtml())
      .setWidth(450)
      .setHeight(400);
    SpreadsheetApp.getUi().showModalDialog(html, '🧹 Очищення доменів сайтів');
  } catch (error) {
    console.error('❌ Помилка показу діалогу очищення доменів:', error.toString());
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Не вдалося показати діалог: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}

// Функція, що повертає HTML-контент для діалогу
function getDomainCleanerHtml() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          label { display: block; margin: 10px 0 5px; }
          input[type="text"] { width: 100%; padding: 8px; margin-bottom: 10px; }
          button { padding: 10px 20px; background: #4CAF50; color: white; border: none; cursor: pointer; }
          button:hover { background: #45a049; }
          #result { margin-top: 20px; color: green; }
          #error { margin-top: 20px; color: red; }
        </style>
      </head>
      <body>
        <h2>🧹 Налаштування очищення доменів</h2>
        
        <label for="sourceColumn">Стовпець з сайтами (наприклад, A, B):</label>
        <input type="text" id="sourceColumn" value="A" placeholder="Введіть літеру стовпця">
        
        <label>Опції очищення:</label>
        <input type="checkbox" id="removeProtocol" checked> Видалити протокол (http/https)<br>
        <input type="checkbox" id="removeWww" checked> Видалити www.<br>
        <input type="checkbox" id="removePathQuery" checked> Видалити шлях та параметри (/path?query)<br>
        <input type="checkbox" id="validateDomain"> Перевірити валідність домену (повільно для великих наборів)<br>
        
        <label>Місце збереження:</label>
        <input type="radio" id="overwrite" name="target" value="overwrite" checked> Перезаписати оригінальний стовпець<br>
        <input type="radio" id="newColumn" name="target" value="new"> Створити нову колонку
        <input type="text" id="targetColumn" placeholder="Літера нової колонки (наприклад, C)" style="display:none; margin-left:20px;">
        
        <button onclick="runCleaning()">Очистити</button>
        
        <div id="result"></div>
        <div id="error"></div>
        
        <script>
          // Показати/приховати input для нової колонки
          document.querySelectorAll('input[name="target"]').forEach(radio => {
            radio.addEventListener('change', function() {
              document.getElementById('targetColumn').style.display = this.value === 'new' ? 'inline' : 'none';
            });
          });
          
          // Виклик серверної функції
          function runCleaning() {
            const sourceColumn = document.getElementById('sourceColumn').value.toUpperCase();
            if (!sourceColumn.match(/^[A-Z]+$/)) {
              document.getElementById('error').innerText = 'Невірна літера стовпця';
              return;
            }
            
            const options = {
              removeProtocol: document.getElementById('removeProtocol').checked,
              removeWww: document.getElementById('removeWww').checked,
              removePathQuery: document.getElementById('removePathQuery').checked,
              validateDomain: document.getElementById('validateDomain').checked
            };
            
            let targetColumn = null;
            if (document.getElementById('newColumn').checked) {
              targetColumn = document.getElementById('targetColumn').value.toUpperCase();
              if (!targetColumn.match(/^[A-Z]+$/)) {
                document.getElementById('error').innerText = 'Невірна літера нової колонки';
                return;
              }
            }
            
            document.getElementById('result').innerText = 'Обробка...';
            document.getElementById('error').innerText = '';
            
            google.script.run.withSuccessHandler(function(result) {
              if (result.success) {
                document.getElementById('result').innerText = result.message;
              } else {
                document.getElementById('error').innerText = result.message;
              }
            }).withFailureHandler(function(error) {
              document.getElementById('error').innerText = 'Помилка: ' + error.message;
            }).processDomainCleaning(sourceColumn, options, targetColumn);
          }
        </script>
      </body>
    </html>
  `;
}

// Серверна функція для обробки очищення (викликається з клієнтського JS в HTML)
function processDomainCleaning(sourceColumn, options, targetColumn) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    if (!sheet) throw new Error('Не вдалося отримати активний аркуш');

    // Отримати дані з джерельного стовпця (всю колонку, ігноруючи заголовок якщо є)
    const colIndex = columnLetterToIndex(sourceColumn);
    const data = sheet.getDataRange().getValues();
    const cleanedData = [];

    // Обробка кожної клітинки
    for (let row = 0; row < data.length; row++) {
      let url = data[row][colIndex - 1] ? data[row][colIndex - 1].toString().trim() : '';
      if (!url) {
        cleanedData.push('');
        continue;
      }

      let originalUrl = url; // Для логування
      url = cleanUrl(url, options);

      // Опціональна перевірка валідності, якщо вибрано
      if (options.validateDomain) {
        const isValid = validateDomain(url);
        if (!isValid) {
          url = ''; // Або помітити як invalid, але за дефолтом очистити
          sheet.getRange(row + 1, colIndex).setNote('Invalid domain: ' + originalUrl);
        }
      }

      cleanedData.push(url);
    }

    // Визначити цільовий стовпець
    let targetColIndex = targetColumn ? columnLetterToIndex(targetColumn) : colIndex;

    // Записати очищені дані
    const targetRange = sheet.getRange(1, targetColIndex, cleanedData.length, 1);
    targetRange.setValues(cleanedData.map(value => [value]));

    return { success: true, message: '✅ Очищення завершено. Оброблено ' + cleanedData.length + ' рядків.' };

  } catch (error) {
    console.error('❌ Помилка очищення доменів:', error.toString());
    return { success: false, message: '❌ Помилка: ' + error.message };
  }
}

// Допоміжна функція для очищення URL за опціями
function cleanUrl(url, options) {
  url = url.toLowerCase(); // Завжди нормалізувати до lowercase

  if (options.removeProtocol) {
    url = url.replace(/^https?:\/\//i, '');
  }
  if (options.removeWww) {
    url = url.replace(/^www\./i, '');
  }
  if (options.removePathQuery) {
    url = url.replace(/\/.*$/i, '');
    url = url.replace(/\?.*$/i, '');
  }

  return url.trim();
}

// Допоміжна функція для перевірки валідності домену (HTTP запит, перевірка на 200-399 статус)
function validateDomain(domain) {
  try {
    if (!domain.startsWith('http')) {
      domain = 'https://' + domain;
    }
    const response = UrlFetchApp.fetch(domain, { muteHttpExceptions: true, validateHttpsCertificates: false });
    const code = response.getResponseCode();
    return code >= 200 && code < 400; // Валідний якщо не помилка
  } catch (error) {
    console.warn('Помилка перевірки домену:', error.toString());
    return false;
  }
}

// Допоміжна функція: конвертувати літеру стовпця в індекс (A=1, B=2, etc.)
function columnLetterToIndex(letter) {
  let index = 0;
  letter = letter.toUpperCase();
  for (let i = 0; i < letter.length; i++) {
    index = index * 26 + (letter.charCodeAt(i) - 64);
  }
  return index;
}

// Додаткова функція: експорт очищених доменів в новий аркуш
function exportCleanedDomains(sourceColumn) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const newSheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Очищені домени ' + new Date().toLocaleDateString());
  const data = sheet.getDataRange().getValues().map(row => [cleanUrl(row[columnLetterToIndex(sourceColumn) - 1], {
    removeProtocol: true,
    removeWww: true,
    removePathQuery: true
  })]);
  newSheet.getRange(1, 1, data.length, 1).setValues(data);
  return 'Експортовано в новий аркуш';
}

// Додаткова функція: масова нормалізація URL (додати протокол якщо немає)
function normalizeUrlsInColumn(column) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const colIndex = columnLetterToIndex(column);
  const data = sheet.getDataRange().getValues();
  for (let row = 0; row < data.length; row++) {
    let url = data[row][colIndex - 1] ? data[row][colIndex - 1].toString().trim() : '';
    if (url && !url.match(/^https?:\/\//i)) {
      url = 'https://' + url;
      sheet.getRange(row + 1, colIndex).setValue(url);
    }
  }
  return 'Нормалізація завершена';
}