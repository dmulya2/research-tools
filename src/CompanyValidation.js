// Головна функція для показу діалогу валідації компаній
function showCompanyValidationDialog() {
  var ui = SpreadsheetApp.getUi();
  
  // Отримуємо збережені кольори
  var uppercaseColor = PropertiesService.getScriptProperties().getProperty('companyUppercaseColor') || '#FF0000';
  var suspiciousColor = PropertiesService.getScriptProperties().getProperty('companySuspiciousColor') || '#FFA500';
  
  var html = HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background-color: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 3px 6px rgba(0,0,0,0.1);
          }
          h2 {
            color: #1a73e8;
            margin-top: 0;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .form-group {
            margin-bottom: 20px;
          }
          label {
            display: block;
            margin-bottom: 8px;
            font-weight: bold;
            color: #333;
          }
          select, input {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 14px;
            box-sizing: border-box;
          }
          select:focus, input:focus {
            outline: none;
            border-color: #1a73e8;
            box-shadow: 0 0 0 2px rgba(26, 115, 232, 0.1);
          }
          .checkbox-group {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-top: 8px;
          }
          .checkbox-item {
            display: flex;
            align-items: center;
            padding: 8px;
            background-color: #f8f9fa;
            border-radius: 5px;
            transition: background-color 0.2s;
          }
          .checkbox-item:hover {
            background-color: #e8f0fe;
          }
          .checkbox-item input {
            width: auto;
            margin-right: 10px;
          }
          .checkbox-item label {
            margin-bottom: 0;
            font-weight: normal;
            cursor: pointer;
          }
          .button-group {
            margin-top: 25px;
            text-align: center;
            display: flex;
            gap: 10px;
            justify-content: center;
          }
          button {
            background-color: #1a73e8;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 5px;
            font-size: 14px;
            cursor: pointer;
            transition: background-color 0.2s;
          }
          button:hover {
            background-color: #1557b0;
          }
          button.cancel {
            background-color: #666;
          }
          button.cancel:hover {
            background-color: #555;
          }
          .info {
            background-color: #e8f0fe;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
            font-size: 14px;
            color: #1967d2;
            line-height: 1.5;
          }
          .color-preview {
            display: flex;
            gap: 15px;
            margin-top: 10px;
            padding: 10px;
            background-color: #f8f9fa;
            border-radius: 5px;
          }
          .color-box {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .color-sample {
            width: 30px;
            height: 30px;
            border-radius: 4px;
            border: 1px solid #ddd;
          }
          .divider {
            height: 1px;
            background-color: #e0e0e0;
            margin: 20px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>🏢 Налаштування валідації компаній</h2>
          
          <div class="info">
            ℹ️ Ця функція перевіряє назви компаній та виділяє їх різними кольорами в залежності від виявлених проблем або особливостей написання.
          </div>
          
          <div class="form-group">
            <label for="column">Оберіть стовпець з назвами компаній:</label>
            <select id="column">
              <option value="1">A - Стовпець A</option>
              <option value="2" selected>B - Стовпець B</option>
              <option value="3">C - Стовпець C</option>
              <option value="4">D - Стовпець D</option>
              <option value="5">E - Стовпець E</option>
              <option value="6">F - Стовпець F</option>
              <option value="7">G - Стовпець G</option>
              <option value="8">H - Стовпець H</option>
              <option value="9">I - Стовпець I</option>
              <option value="10">J - Стовпець J</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="startRow">Початковий рядок (пропустити заголовок):</label>
            <input type="number" id="startRow" value="2" min="1">
          </div>
          
          <div class="divider"></div>
          
          <div class="form-group">
            <label>Що перевіряти та виділяти:</label>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="checkUppercase" checked>
                <label for="checkUppercase">🔴 Компанії ВЕЛИКИМИ ЛІТЕРАМИ (підозріло для LinkedIn)</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="checkSuspicious" checked>
                <label for="checkSuspicious">🟠 Підозрілі назви (цифри, спецсимволи, короткі)</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="checkPlaceholders" checked>
                <label for="checkPlaceholders">🟡 Плейсхолдери (Company, N/A, TBD тощо)</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="checkEmpty" checked>
                <label for="checkEmpty">⚪ Порожні або невалідні клітинки</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="validateFormat" checked>
                <label for="validateFormat">🔵 Перевірка формату (кількість слів, довжина)</label>
              </div>
            </div>
          </div>
          
          <div class="color-preview">
            <div class="color-box">
              <div class="color-sample" style="background-color: ${uppercaseColor}"></div>
              <span>Великі літери</span>
            </div>
            <div class="color-box">
              <div class="color-sample" style="background-color: ${suspiciousColor}"></div>
              <span>Підозрілі</span>
            </div>
          </div>
          
          <div class="button-group">
            <button onclick="runValidation()">🚀 Запустити валідацію</button>
            <button class="cancel" onclick="google.script.host.close()">❌ Скасувати</button>
          </div>
        </div>
        
        <script>
          function runValidation() {
            var settings = {
              column: parseInt(document.getElementById('column').value),
              startRow: parseInt(document.getElementById('startRow').value),
              checkUppercase: document.getElementById('checkUppercase').checked,
              checkSuspicious: document.getElementById('checkSuspicious').checked,
              checkPlaceholders: document.getElementById('checkPlaceholders').checked,
              checkEmpty: document.getElementById('checkEmpty').checked,
              validateFormat: document.getElementById('validateFormat').checked
            };
            
            google.script.run
              .withSuccessHandler(function() {
                google.script.host.close();
              })
              .withFailureHandler(function(error) {
                alert('Помилка: ' + error.message);
              })
              .validateCompaniesWithSettings(settings);
          }
        </script>
      </body>
    </html>
  `)
  .setWidth(500)
  .setHeight(650);
  
  ui.showModalDialog(html, '🏢 Валідація назв компаній');
}

// Функція валідації компаній з налаштуваннями
function validateCompaniesWithSettings(settings) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Отримуємо кольори з налаштувань
  var colors = {
    uppercase: PropertiesService.getScriptProperties().getProperty('companyUppercaseColor') || '#FF0000',
    suspicious: PropertiesService.getScriptProperties().getProperty('companySuspiciousColor') || '#FFA500',
    placeholder: PropertiesService.getScriptProperties().getProperty('companyPlaceholderColor') || '#FFFF00',
    empty: PropertiesService.getScriptProperties().getProperty('companyEmptyColor') || '#D3D3D3',
    invalid: PropertiesService.getScriptProperties().getProperty('companyInvalidColor') || '#FFB6C1'
  };
  
  var lastRow = sheet.getLastRow();
  if (lastRow < settings.startRow) {
    SpreadsheetApp.getUi().alert("⚠️ Немає даних для валідації у вказаному діапазоні.");
    return;
  }
  
  var range = sheet.getRange(settings.startRow, settings.column, lastRow - settings.startRow + 1, 1);
  var values = range.getValues();
  var backgrounds = range.getBackgrounds();
  
  // Статистика
  var stats = {
    total: 0,
    uppercase: 0,
    suspicious: 0,
    placeholder: 0,
    empty: 0,
    invalid: 0,
    valid: 0
  };
  
  // Плейсхолдери для компаній
  var placeholders = [
    "COMPANY", "CORPORATION", "CORP", "INC", "LLC", "LTD", "GMBH", "ORGANIZATION",
    "N/A", "NA", "NONE", "NULL", "TBD", "TBA", "UNKNOWN", "PENDING",
    "КОМПАНІЯ", "ОРГАНІЗАЦІЯ", "ПІДПРИЄМСТВО", "ТОВ", "ПП", "ФОП",
    "YOUR COMPANY", "COMPANY NAME", "EMPLOYER", "WORKPLACE", "BUSINESS"
  ];
  
  for (var i = 0; i < values.length; i++) {
    var companyName = values[i][0];
    var validationResult = validateCompanyName(companyName, settings, placeholders);
    
    stats.total++;
    
    // Встановлюємо колір в залежності від результату
    if (validationResult.type === 'valid') {
      stats.valid++;
      // Очищаємо колір якщо він був встановлений раніше
      backgrounds[i][0] = null;
    } else {
      stats[validationResult.type]++;
      backgrounds[i][0] = colors[validationResult.type];
    }
  }
  
  range.setBackgrounds(backgrounds);
  
  // Зберігаємо статистику
  PropertiesService.getScriptProperties().setProperty('lastCompanyValidationStats', JSON.stringify({
    stats: stats,
    date: new Date().toLocaleString('uk-UA')
  }));
  
  // Показуємо результати
  var message = "✅ Валідацію компаній завершено!\n\n" +
    "📊 Результати:\n" +
    "• Всього перевірено: " + stats.total + "\n" +
    "• Валідні: " + stats.valid + " ✓\n";
  
  if (stats.uppercase > 0) message += "• ВЕЛИКІ ЛІТЕРИ: " + stats.uppercase + " 🔴\n";
  if (stats.suspicious > 0) message += "• Підозрілі: " + stats.suspicious + " 🟠\n";
  if (stats.placeholder > 0) message += "• Плейсхолдери: " + stats.placeholder + " 🟡\n";
  if (stats.empty > 0) message += "• Порожні: " + stats.empty + " ⚪\n";
  if (stats.invalid > 0) message += "• Невалідні: " + stats.invalid + " 🔵\n";
  
  SpreadsheetApp.getUi().alert(message);
}

// Функція перевірки назви компанії
function validateCompanyName(nameInput, settings, placeholders) {
  // Перевірка на порожні значення
  if (nameInput === null || nameInput === undefined || nameInput === '') {
    if (settings.checkEmpty) {
      return { type: 'empty', reason: 'Порожнє значення' };
    }
    return { type: 'valid' };
  }
  
  var name = String(nameInput).trim();
  
  // Перевірка на плейсхолдери
  if (settings.checkPlaceholders) {
    var nameUpper = name.toUpperCase();
    for (var i = 0; i < placeholders.length; i++) {
      if (nameUpper === placeholders[i]) {
        return { type: 'placeholder', reason: 'Плейсхолдер' };
      }
    }
  }
  
  // Перевірка на ВЕЛИКІ ЛІТЕРИ
  if (settings.checkUppercase) {
    if (name === name.toUpperCase() && name !== name.toLowerCase()) {
      // Перевіряємо чи це не просто абревіатура (2-5 літер)
      var lettersOnly = name.replace(/[^a-zA-Zа-яА-ЯіІїЇєЄґҐ]/g, '');
      if (lettersOnly.length > 5) {
        return { type: 'uppercase', reason: 'Всі великі літери' };
      }
    }
  }
  
  // Перевірка на підозрілі назви
  if (settings.checkSuspicious) {
    // Занадто короткі (менше 2 символів)
    if (name.length < 2) {
      return { type: 'suspicious', reason: 'Занадто коротка назва' };
    }
    
    // Містить тільки цифри
    if (/^\d+$/.test(name)) {
      return { type: 'suspicious', reason: 'Тільки цифри' };
    }
    
    // Занадто багато цифр
    var digitCount = (name.match(/\d/g) || []).length;
    if (digitCount > name.length / 2) {
      return { type: 'suspicious', reason: 'Занадто багато цифр' };
    }
    
    // Занадто багато спецсимволів
    var specialCount = (name.match(/[^a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9\s\-&.,]/g) || []).length;
    if (specialCount > 3) {
      return { type: 'suspicious', reason: 'Занадто багато спецсимволів' };
    }
    
    // Повторювані символи
    if (/(.)\1{4,}/.test(name)) {
      return { type: 'suspicious', reason: 'Повторювані символи' };
    }
    
    // Email або URL
    if (/@|\.com|\.org|http|www\./i.test(name)) {
      return { type: 'suspicious', reason: 'Схоже на email або URL' };
    }
  }
  
  // Перевірка формату
  if (settings.validateFormat) {
    // Занадто довга назва (більше 100 символів)
    if (name.length > 100) {
      return { type: 'invalid', reason: 'Занадто довга назва' };
    }
    
    // Занадто багато слів (більше 10)
    var words = name.split(/\s+/).filter(function(w) { return w.length > 0; });
    if (words.length > 10) {
      return { type: 'invalid', reason: 'Занадто багато слів' };
    }
    
    // Неправильні символи на початку/кінці
    if (/^[^\w\dа-яА-ЯіІїЇєЄґҐ]|[^\w\dа-яА-ЯіІїЇєЄґҐ.]$/.test(name)) {
      return { type: 'invalid', reason: 'Неправильні символи на початку/кінці' };
    }
  }
  
  return { type: 'valid' };
}

// Зміна кольорів підсвітки для компаній
function changeCompanyHighlightColors() {
  var ui = SpreadsheetApp.getUi();
  
  var html = HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
          }
          .color-group {
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          label {
            width: 150px;
            font-weight: bold;
          }
          input[type="color"] {
            width: 50px;
            height: 30px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
          button {
            margin-top: 20px;
            padding: 10px 20px;
            background-color: #1a73e8;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
          button:hover {
            background-color: #1557b0;
          }
        </style>
      </head>
      <body>
        <h3>🎨 Налаштування кольорів для валідації компаній</h3>
        
        <div class="color-group">
          <label>Великі літери:</label>
          <input type="color" id="uppercase" value="${PropertiesService.getScriptProperties().getProperty('companyUppercaseColor') || '#FF0000'}">
        </div>
        
        <div class="color-group">
          <label>Підозрілі назви:</label>
          <input type="color" id="suspicious" value="${PropertiesService.getScriptProperties().getProperty('companySuspiciousColor') || '#FFA500'}">
        </div>
        
        <div class="color-group">
          <label>Плейсхолдери:</label>
          <input type="color" id="placeholder" value="${PropertiesService.getScriptProperties().getProperty('companyPlaceholderColor') || '#FFFF00'}">
        </div>
        
        <div class="color-group">
          <label>Порожні:</label>
          <input type="color" id="empty" value="${PropertiesService.getScriptProperties().getProperty('companyEmptyColor') || '#D3D3D3'}">
        </div>
        
        <div class="color-group">
          <label>Невалідні:</label>
          <input type="color" id="invalid" value="${PropertiesService.getScriptProperties().getProperty('companyInvalidColor') || '#FFB6C1'}">
        </div>
        
        <button onclick="saveColors()">💾 Зберегти</button>
        
        <script>
          function saveColors() {
            var colors = {
              uppercase: document.getElementById('uppercase').value,
              suspicious: document.getElementById('suspicious').value,
              placeholder: document.getElementById('placeholder').value,
              empty: document.getElementById('empty').value,
              invalid: document.getElementById('invalid').value
            };
            
            google.script.run
              .withSuccessHandler(function() {
                google.script.host.close();
              })
              .saveCompanyColors(colors);
          }
        </script>
      </body>
    </html>
  `)
  .setWidth(400)
  .setHeight(350);
  
  ui.showModalDialog(html, '🎨 Налаштування кольорів');
}

// Збереження кольорів
function saveCompanyColors(colors) {
  PropertiesService.getScriptProperties().setProperty('companyUppercaseColor', colors.uppercase);
  PropertiesService.getScriptProperties().setProperty('companySuspiciousColor', colors.suspicious);
  PropertiesService.getScriptProperties().setProperty('companyPlaceholderColor', colors.placeholder);
  PropertiesService.getScriptProperties().setProperty('companyEmptyColor', colors.empty);
  PropertiesService.getScriptProperties().setProperty('companyInvalidColor', colors.invalid);
  
  SpreadsheetApp.getUi().alert('✅ Кольори успішно збережено!');
}

// Показ статистики компаній
function showCompanyValidationStats() {
  var stats = PropertiesService.getScriptProperties().getProperty('lastCompanyValidationStats');
  if (stats) {
    var data = JSON.parse(stats);
    var s = data.stats;
    
    var message = '📊 Статистика останньої валідації компаній\n\n' +
      '📅 Дата: ' + data.date + '\n\n' +
      '📝 Всього перевірено: ' + s.total + '\n' +
      '✅ Валідних: ' + s.valid + ' (' + Math.round(s.valid/s.total*100) + '%)\n';
    
    if (s.uppercase > 0) message += '🔴 ВЕЛИКІ ЛІТЕРИ: ' + s.uppercase + ' (' + Math.round(s.uppercase/s.total*100) + '%)\n';
    if (s.suspicious > 0) message += '🟠 Підозрілі: ' + s.suspicious + ' (' + Math.round(s.suspicious/s.total*100) + '%)\n';
    if (s.placeholder > 0) message += '🟡 Плейсхолдери: ' + s.placeholder + ' (' + Math.round(s.placeholder/s.total*100) + '%)\n';
    if (s.empty > 0) message += '⚪ Порожні: ' + s.empty + ' (' + Math.round(s.empty/s.total*100) + '%)\n';
    if (s.invalid > 0) message += '🔵 Невалідні: ' + s.invalid + ' (' + Math.round(s.invalid/s.total*100) + '%)\n';
    
    SpreadsheetApp.getUi().alert(message);
  } else {
    SpreadsheetApp.getUi().alert('ℹ️ Валідація компаній ще не виконувалась');
  }
}

// --- ЗАГАЛЬНІ ФУНКЦІЇ ---

// Очищення всієї підсвітки
function clearAllHighlighting() {
  var ui = SpreadsheetApp.getUi();
  var response = ui.alert(
    '🧹 Очищення підсвітки',
    'Ви впевнені, що хочете очистити ВСЮ підсвітку на аркуші?',
    ui.ButtonSet.YES_NO
  );
  
  if (response == ui.Button.YES) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var range = sheet.getDataRange();
    range.setBackground(null);
    ui.alert('✅ Всю підсвітку очищено!');
  }
}

// Загальна довідка
function showGeneralHelp() {
  var ui = SpreadsheetApp.getUi();
  var html = HtmlService.createHtmlOutput(`
    <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
      <h2 style="color: #1a73e8;">📖 Довідка по системі валідації</h2>
      
      <h3>🎯 Можливості системи:</h3>
      <ul>
        <li><strong>Валідація імен та прізвищ</strong> - перевірка на правильність написання, титули, приставки</li>
        <li><strong>Валідація компаній</strong> - перевірка на підозрілі назви, формат, плейсхолдери</li>
      </ul>
      
      <h3>🏢 Валідація компаній виділяє:</h3>
      <ul>
        <li>🔴 <strong>Червоний</strong> - компанії ВЕЛИКИМИ ЛІТЕРАМИ</li>
        <li>🟠 <strong>Помаранчевий</strong> - підозрілі назви (багато цифр, спецсимволів)</li>
        <li>🟡 <strong>Жовтий</strong> - плейсхолдери (Company, N/A, TBD)</li>
        <li>⚪ <strong>Сірий</strong> - порожні клітинки</li>
        <li>🔵 <strong>Блакитний</strong> - невалідний формат</li>
      </ul>
      
      <h3>💡 Корисні поради:</h3>
      <ul>
        <li>Використовуйте підменю для доступу до специфічних функцій</li>
        <li>Налаштовуйте кольори під свої потреби</li>
        <li>Перевіряйте статистику для аналізу результатів</li>
        <li>Регулярно очищайте старі підсвітки перед новою валідацією</li>
      </ul>
      
      <h3>⚡ Швидкий старт:</h3>
      <ol>
        <li>Оберіть тип валідації в меню</li>
        <li>Вкажіть стовпець та налаштування</li>
        <li>Запустіть валідацію</li>
        <li>Перегляньте результати в статистиці</li>
      </ol>
    </div>
  `)
  .setWidth(650)
  .setHeight(600);
  
  ui.showModalDialog(html, '📖 Довідка по валідації');
}