function showWebsiteValidationDialog() {
  var ui = SpreadsheetApp.getUi();
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 
  var headers = [];
  try {
    headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  } catch (e) {
    headers = ['Стовпець 1', 'Стовпець 2', 'Стовпець 3'];
  }
 
  var columnOptions = '';
  for (var i = 0; i < headers.length && i < 20; i++) {
    var header = headers[i] || ('Стовпець ' + (i + 1));
    columnOptions += '<option value="' + (i + 1) + '">' +
                    String.fromCharCode(65 + i) + ' - ' + header + '</option>';
  }
 
  var settings = getWebsiteValidationSettings();
 
  var htmlContent = `
<!DOCTYPE html>
<html>
<head>
<base target="_top">
<style>
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  margin: 0;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}
.container {
  background: white;
  border-radius: 20px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.15);
  max-width: 900px;
  margin: 0 auto;
  overflow: hidden;
}
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  text-align: center;
}
.header h2 {
  font-size: 24px;
  margin-bottom: 10px;
  font-weight: 700;
}
.content {
  padding: 30px;
}
.tabs {
  display: flex;
  margin-bottom: 25px;
  background: #f8f9fa;
  border-radius: 10px;
  padding: 4px;
}
.tab {
  flex: 1;
  padding: 12px 16px;
  text-align: center;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  color: #6c757d;
  transition: all 0.3s ease;
}
.tab.active {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}
.tab-content {
  display: none;
}
.tab-content.active {
  display: block;
}
.section {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  border-left: 4px solid #667eea;
}
.section h3 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 15px;
}
.form-group {
  margin-bottom: 15px;
}
.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}
.form-group select,
.form-group input {
  width: 100%;
  padding: 10px;
  border: 2px solid #e9ecef;
  border-radius: 6px;
  font-size: 14px;
  background: white;
}
.checkbox-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 10px;
}
.checkbox-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: white;
  border-radius: 6px;
  border: 2px solid #e9ecef;
  cursor: pointer;
  transition: all 0.2s ease;
}
.checkbox-item:hover {
  border-color: #667eea;
  background: #f8f9ff;
}
.checkbox-item input[type="checkbox"] {
  width: 16px;
  height: 16px;
  margin: 0;
}
.checkbox-item label {
  margin: 0;
  font-weight: 500;
  color: #495057;
  flex: 1;
  cursor: pointer;
}
.button-group {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 2px solid #e9ecef;
}
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}
.btn-secondary {
  background: #6c757d;
  color: white;
}
.btn-secondary:hover {
  background: #5a6268;
}
.slider-group {
  background: white;
  padding: 15px;
  border-radius: 8px;
  margin: 10px 0;
}
.slider-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-weight: 500;
}
.sensitivity-slider {
  width: 100%;
}
.info-box {
  background: linear-gradient(135deg, #e8f4f8, #d4e6f1);
  border: 1px solid #667eea;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 15px;
}
.info-box h4 {
  color: #2c3e50;
  margin-bottom: 8px;
  font-size: 14px;
}
.info-box p {
  color: #5a6c7d;
  line-height: 1.5;
  margin: 0;
  font-size: 13px;
}
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <h2>🌐 Валідація сайтів компаній</h2>
    <p>Аналіз відповідності назв компаній та веб-сайтів</p>
  </div>
 
  <div class="content">
    <div class="tabs">
      <button class="tab active" onclick="switchTab('basic')">📊 Основні</button>
      <button class="tab" onclick="switchTab('validation')">🔍 Валідація</button>
      <button class="tab" onclick="switchTab('advanced')">⚙️ Розширені</button>
    </div>
   
    <div id="basic" class="tab-content active">
      <div class="info-box">
        <h4>🎯 Розумна валідація</h4>
        <p>Система автоматично визначає відповідність між назвою компанії та її веб-сайтом, виявляє абревіатури, спеціальні домени та підозрілі невідповідності.</p>
      </div>
     
      <div class="section">
        <h3>📊 Налаштування стовпців</h3>
        <div class="form-row">
          <div class="form-group">
            <label for="companyColumn">Стовпець з назвами компаній:</label>
            <select id="companyColumn">${columnOptions}</select>
          </div>
          <div class="form-group">
            <label for="websiteColumn">Стовпець з веб-сайтами:</label>
            <select id="websiteColumn">${columnOptions}</select>
          </div>
        </div>
       
        <div class="form-row">
          <div class="form-group">
            <label for="startRow">Початковий рядок:</label>
            <input type="number" id="startRow" value="2" min="1">
          </div>
          <div class="form-group">
            <label for="endRow">Кінцевий рядок (0 = до кінця):</label>
            <input type="number" id="endRow" value="0" min="0">
          </div>
        </div>
      </div>
    </div>
   
    <div id="validation" class="tab-content">
      <div class="section">
        <h3>🔍 Типи перевірок</h3>
        <div class="checkbox-grid">
          <div class="checkbox-item" onclick="toggleCheck(this, 'checkExactMatch')">
            <input type="checkbox" id="checkExactMatch" checked>
            <label>🟢 Точний збіг назви і домену</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'checkAbbreviation')">
            <input type="checkbox" id="checkAbbreviation" checked>
            <label>🟢 Абревіатури та акроніми</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'checkPartialMatch')">
            <input type="checkbox" id="checkPartialMatch" checked>
            <label>🟡 Часткова відповідність</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'checkSpecialDomains')">
            <input type="checkbox" id="checkSpecialDomains" checked>
            <label>🔵 Спеціальні домени (.gov, .edu, .org)</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'checkGenericDomains')">
            <input type="checkbox" id="checkGenericDomains" checked>
            <label>🟠 Загальні сайти (LinkedIn, Facebook)</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'checkSuspiciousDomains')">
            <input type="checkbox" id="checkSuspiciousDomains" checked>
            <label>🔴 Підозрілі домени</label>
          </div>
        </div>
      </div>
     
      <div class="section">
        <h3>🎛️ Чутливість</h3>
        <div class="slider-group">
          <div class="slider-label">
            <span>Поріг часткового збігу:</span>
            <span id="similarityValue">${settings.similarityThreshold}%</span>
          </div>
          <input type="range" id="similarityThreshold" class="sensitivity-slider"
                 min="30" max="90" value="${settings.similarityThreshold}"
                 oninput="updateSlider('similarityValue', this.value + '%')">
        </div>
       
        <div class="slider-group">
          <div class="slider-label">
            <span>Мін. довжина абревіатур:</span>
            <span id="abbreviationValue">${settings.minAbbreviationLength}</span>
          </div>
          <input type="range" id="minAbbreviationLength" class="sensitivity-slider"
                 min="2" max="6" value="${settings.minAbbreviationLength}"
                 oninput="updateSlider('abbreviationValue', this.value)">
        </div>
      </div>
    </div>
   
    <div id="advanced" class="tab-content">
      <div class="section">
        <h3>⚙️ Додаткові опції</h3>
        <div class="checkbox-grid">
          <div class="checkbox-item" onclick="toggleCheck(this, 'ignoreWww')">
            <input type="checkbox" id="ignoreWww" checked>
            <label>Ігнорувати "www" у порівнянні</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'ignoreLegalEntities')">
            <input type="checkbox" id="ignoreLegalEntities" checked>
            <label>Ігнорувати юр. форми (Ltd, Inc, Corp)</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'caseSensitive')">
            <input type="checkbox" id="caseSensitive">
            <label>Чутливість до регістру</label>
          </div>
          <div class="checkbox-item" onclick="toggleCheck(this, 'highlightChanges')">
            <input type="checkbox" id="highlightChanges" checked>
            <label>Підсвічувати результати кольорами</label>
          </div>
        </div>
      </div>
    </div>
   
    <div class="button-group">
      <button class="btn btn-primary" onclick="runValidation()">🚀 Запустити валідацію</button>
      <button class="btn btn-secondary" onclick="google.script.host.close()">❌ Скасувати</button>
    </div>
  </div>
</div>
<script>
function switchTab(tabName) {
  var contents = document.querySelectorAll('.tab-content');
  var tabs = document.querySelectorAll('.tab');
 
  for (var i = 0; i < contents.length; i++) {
    contents[i].classList.remove('active');
  }
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove('active');
  }
 
  document.getElementById(tabName).classList.add('active');
  event.target.classList.add('active');
}
function toggleCheck(item, checkboxId) {
  var checkbox = document.getElementById(checkboxId);
  if (checkbox) {
    checkbox.checked = !checkbox.checked;
  }
}
function updateSlider(valueId, value) {
  var element = document.getElementById(valueId);
  if (element) {
    element.textContent = value;
  }
}
function gatherSettings() {
  return {
    companyColumn: parseInt(document.getElementById('companyColumn').value) || 1,
    websiteColumn: parseInt(document.getElementById('websiteColumn').value) || 2,
    startRow: parseInt(document.getElementById('startRow').value) || 2,
    endRow: parseInt(document.getElementById('endRow').value) || 0,
   
    checkExactMatch: document.getElementById('checkExactMatch').checked,
    checkAbbreviation: document.getElementById('checkAbbreviation').checked,
    checkPartialMatch: document.getElementById('checkPartialMatch').checked,
    checkSpecialDomains: document.getElementById('checkSpecialDomains').checked,
    checkGenericDomains: document.getElementById('checkGenericDomains').checked,
    checkSuspiciousDomains: document.getElementById('checkSuspiciousDomains').checked,
   
    similarityThreshold: parseInt(document.getElementById('similarityThreshold').value) || 70,
    minAbbreviationLength: parseInt(document.getElementById('minAbbreviationLength').value) || 2,
   
    ignoreWww: document.getElementById('ignoreWww').checked,
    ignoreLegalEntities: document.getElementById('ignoreLegalEntities').checked,
    caseSensitive: document.getElementById('caseSensitive').checked,
    highlightChanges: document.getElementById('highlightChanges').checked,
   
    colors: {
      perfectMatch: '#00FF00',
      abbreviation: '#90EE90',
      partialMatch: '#FFFF00',
      specialDomain: '#87CEEB',
      genericDomain: '#FFA500',
      suspicious: '#C00000',
      restrictedDomain: '#800000',
      empty: '#D3D3D3',
      invalid: '#FF69B4'
    }
  };
}
function runValidation() {
  var settings = gatherSettings();
 
  if (!settings.companyColumn || !settings.websiteColumn) {
    alert('⚠️ Будь ласка, виберіть стовпці з компаніями та сайтами');
    return;
  }
 
  if (settings.companyColumn === settings.websiteColumn) {
    alert('⚠️ Стовпці компаній та сайтів повинні бути різними');
    return;
  }
 
  if (settings.startRow < 1) {
    alert('⚠️ Початковий рядок повинен бути не менше 1');
    return;
  }
 
  google.script.run
    .withSuccessHandler(function(result) {
      if (result && result.success) {
        alert('✅ Валідація завершена успішно!\\n\\nПеревірено: ' +
              (result.stats ? result.stats.total : 'N/A') + ' записів');
      } else {
        alert('✅ Валідація завершена!');
      }
      google.script.host.close();
    })
    .withFailureHandler(function(error) {
      alert('❌ Помилка валідації: ' + error.message);
    })
    .validateWebsitesWithEnhancedSettings(settings);
}
</script>
</body>
</html>`;
  var html = HtmlService.createHtmlOutput(htmlContent)
    .setWidth(900)
    .setHeight(700);
 
  ui.showModalDialog(html, '🌐 Валідація сайтів компаній');
}
function getWebsiteValidationSettings() {
  var defaultSettings = {
    similarityThreshold: 70,
    minAbbreviationLength: 2,
    colors: {
      perfectMatch: '#00FF00',
      abbreviation: '#90EE90',
      partialMatch: '#FFFF00',
      specialDomain: '#87CEEB',
      genericDomain: '#FFA500',
      suspicious: '#C00000',
      restrictedDomain: '#800000',
      empty: '#D3D3D3',
      invalid: '#FF69B4'
    }
  };
 
  try {
    var stored = PropertiesService.getScriptProperties().getProperty('websiteValidationSettings');
    if (stored) {
      var settings = JSON.parse(stored);
      return Object.assign(defaultSettings, settings);
    }
  } catch (error) {
    console.warn('Помилка завантаження налаштувань:', error);
  }
 
  return defaultSettings;
}
function saveWebsiteValidationSettings(settings) {
  try {
    PropertiesService.getScriptProperties().setProperty('websiteValidationSettings', JSON.stringify(settings));
    return { success: true };
  } catch (error) {
    throw new Error('Помилка збереження налаштувань: ' + error.message);
  }
}
function validateWebsitesWithEnhancedSettings(settings) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var lastRow = sheet.getLastRow();
   
    if (lastRow < settings.startRow) {
      throw new Error("Немає даних для валідації у вказаному діапазоні");
    }
   
    var endRow = settings.endRow > 0 ? Math.min(settings.endRow, lastRow) : lastRow;
    var rowCount = endRow - settings.startRow + 1;
   
    var companyRange = sheet.getRange(settings.startRow, settings.companyColumn, rowCount, 1);
    var websiteRange = sheet.getRange(settings.startRow, settings.websiteColumn, rowCount, 1);
   
    var companies = companyRange.getValues();
    var websites = websiteRange.getValues();
    var backgrounds = websiteRange.getBackgrounds();
   
    var stats = {
      total: 0,
      perfectMatch: 0,
      abbreviation: 0,
      partialMatch: 0,
      specialDomain: 0,
      genericDomain: 0,
      suspicious: 0,
      restrictedDomain: 0,
      empty: 0,
      invalid: 0,
      issues: []
    };
   
    for (var i = 0; i < companies.length; i++) {
      var companyName = companies[i][0];
      var website = websites[i][0];
      var rowNumber = settings.startRow + i;
     
      stats.total++;
     
      var validationResult = validateCompanyWebsite(companyName, website, settings);
     
      stats[validationResult.type]++;
     
      if (settings.highlightChanges) {
        backgrounds[i][0] = settings.colors[validationResult.type] || null;
      }
     
      if (validationResult.type === 'suspicious' || validationResult.type === 'genericDomain' || validationResult.type === 'invalid' || validationResult.type === 'restrictedDomain') {
        stats.issues.push({
          row: rowNumber,
          company: companyName,
          website: website,
          type: validationResult.type,
          reason: validationResult.reason
        });
      }
    }
   
    if (settings.highlightChanges) {
      websiteRange.setBackgrounds(backgrounds);
    }
   
    saveWebsiteValidationStats(stats);
   
    showValidationResults(stats);
   
    return { success: true, stats: stats };
   
  } catch (error) {
    console.error('Помилка валідації:', error);
    throw new Error('Помилка валідації: ' + error.message);
  }
}
function validateCompanyWebsite(companyName, website, settings) {
  if (!companyName || !website || companyName === '' || website === '') {
    return {
      type: 'empty',
      reason: 'Порожнє значення'
    };
  }
 
  var company = String(companyName).trim();
  var site = String(website).trim();
 
  if (!settings.caseSensitive) {
    company = company.toLowerCase();
    site = site.toLowerCase();
  }
 
  if (!isValidUrl(site)) {
    return {
      type: 'invalid',
      reason: 'Некоректний формат URL',
      details: 'URL не відповідає стандартному формату'
    };
  }
 
  site = site.replace(/^https?:\/\//, '');
  if (settings.ignoreWww) {
    site = site.replace(/^www\./, '');
  }
 
  var domain = site.split('/')[0];
  var domainName = domain.replace(/\.[^.]+(\.[^.]+)?$/, '');
 
  var companyWords = company.split(/\s+/).filter(word => word.length > 0);
  var cleanCompanyWords = companyWords.map(word => {
    if (settings.ignoreLegalEntities) {
      word = word.replace(/\b(inc|incorporated|corp|corporation|ltd|limited|llc|company|co|group|holdings|plc|gmbh|sas|sarl|spa|ag|sa|bv|nv|товариство|тов|тзов)\b/gi, '');
    }
    return word.replace(/[^a-z0-9а-яіїєґ]/gi, '').trim();
  }).filter(word => word.length > 0);
 
  var cleanCompany = cleanCompanyWords.join('');
  var cleanDomainName = domainName.replace(/[^a-z0-9а-яіїєґ]/gi, '');
 
  if (/\.(ru|su|by)$/i.test(domain)) {
    return {
      type: 'restrictedDomain',
      reason: 'Рестрикт домен (.ru, .su, .by)',
      details: 'Виявлено домен, пов\'язаний з РФ або Білоруссю'
    };
  }
 
  if (settings.checkSpecialDomains && /\.(gov|edu|org|mil|int)(\.[a-z]{2})?$/i.test(domain)) {
    return {
      type: 'specialDomain',
      reason: 'Спеціальний домен',
      details: 'Домени .gov, .edu, .org, .mil, .int зазвичай належать установам'
    };
  }
 
  if (settings.checkGenericDomains) {
    var genericDomains = ['linkedin', 'facebook', 'twitter', 'instagram', 'youtube', 'google', 'gmail', 'yahoo', 'hotmail', 'outlook', 'aol', 'icloud', 'yandex', 'mailru', 'wikipedia', 'blogspot', 'wordpress', 'wix', 'squarespace', 'tiktok', 'pinterest', 'reddit', 'tumblr', 'vimeo', 'flickr'];
    for (var i = 0; i < genericDomains.length; i++) {
      if (cleanDomainName.includes(genericDomains[i])) {
        return {
          type: 'genericDomain',
          reason: 'Загальний сайт замість корпоративного',
          details: 'Виявлено: ' + genericDomains[i]
        };
      }
    }
  }
 
  if (settings.checkExactMatch && cleanCompany === cleanDomainName) {
    return {
      type: 'perfectMatch',
      reason: 'Точний збіг назви та домену',
      details: 'Назва компанії повністю співпадає з доменом'
    };
  }
 
  if (settings.checkAbbreviation) {
    var words = companyWords.filter(function(w) {
      return w.length >= settings.minAbbreviationLength;
    });
   
    if (words.length > 1) {
      var abbreviation = words.map(function(w) { return w[0]; }).join('');
      if (!settings.caseSensitive) abbreviation = abbreviation.toLowerCase();
      if (abbreviation === cleanDomainName) {
        return {
          type: 'abbreviation',
          reason: 'Абревіатура з перших літер',
          details: 'Домен: ' + abbreviation.toUpperCase() + ' з слів: ' + words.join(', ')
        };
      }
    }
   
    var capitalAbbrev = company.replace(/[^A-ZА-ЯІЇЄҐ]/g, '');
    if (capitalAbbrev.length >= settings.minAbbreviationLength && capitalAbbrev.toLowerCase() === cleanDomainName) {
      return {
        type: 'abbreviation',
        reason: 'Абревіатура з великих літер',
        details: 'Виявлено акронім: ' + capitalAbbrev
      };
    }
  }
 
  if (settings.checkPartialMatch) {
    if (cleanDomainName.includes(cleanCompany) || cleanCompany.includes(cleanDomainName)) {
      return {
        type: 'partialMatch',
        reason: 'Часткова відповідність',
        details: 'Знайдено співпадіння частин назви'
      };
    }
   
    if (cleanCompanyWords.length > 0 && (cleanCompanyWords[0] === cleanDomainName || cleanCompanyWords[cleanCompanyWords.length - 1] === cleanDomainName)) {
      return {
        type: 'partialMatch',
        reason: 'Співпадіння ключового слова',
        details: 'Домен відповідає першому або останньому слову назви'
      };
    }
   
    var matchedWords = cleanCompanyWords.filter(word => cleanDomainName.includes(word));
    var matchRatio = matchedWords.length / cleanCompanyWords.length;
    if (matchRatio >= 0.5) {
      return {
        type: 'partialMatch',
        reason: 'Співпадіння ключових слів (' + Math.round(matchRatio * 100) + '%)',
        details: 'Знайдено слова: ' + matchedWords.join(', ')
      };
    }
   
    var maxSimilarity = 0;
    cleanCompanyWords.forEach(word => {
      var sim = calculateSimilarity(word, cleanDomainName);
      if (sim > maxSimilarity) maxSimilarity = sim;
    });
    if (maxSimilarity >= settings.similarityThreshold / 100) {
      return {
        type: 'partialMatch',
        reason: 'Висока схожість ключового слова (' + Math.round(maxSimilarity * 100) + '%)',
        details: 'Найвища схожість серед слів назви'
      };
    }
   
    var similarity = calculateSimilarity(cleanCompany, cleanDomainName);
    if (similarity >= settings.similarityThreshold / 100) {
      return {
        type: 'partialMatch',
        reason: 'Висока схожість (' + Math.round(similarity * 100) + '%)',
        details: 'Алгоритмічна схожість назв'
      };
    }
  }
 
  if (settings.checkSuspiciousDomains) {
    return {
      type: 'suspicious',
      reason: 'Відсутність очевидної відповідності',
      details: 'Не вдалося встановити зв\'язок між назвою компанії та доменом'
    };
  } else {
    return {
      type: 'partialMatch',
      reason: 'Невизначена відповідність (відвідключено перевірку підозрілих)',
      details: ''
    };
  }
}
function isValidUrl(string) {
  try {
    var urlPattern = /^(https?:\/\/)?(([\da-z\.-]+)\.)+([a-z\.]{2,6})([\/\w \.-]*)*\/?$/i;
    return urlPattern.test(string);
  } catch (error) {
    return false;
  }
}
function calculateSimilarity(str1, str2) {
  if (str1.length === 0 || str2.length === 0) return 0;
 
  var longer = str1.length > str2.length ? str1 : str2;
  var shorter = str1.length > str2.length ? str2 : str1;
 
  if (longer.length === 0) return 1.0;
 
  var editDistance = getEditDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}
function getEditDistance(str1, str2) {
  var matrix = [];
 
  for (var i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
 
  for (var j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
 
  for (var i = 1; i <= str2.length; i++) {
    for (var j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
 
  return matrix[str2.length][str1.length];
}
function showValidationResults(stats) {
  var message = "✅ Валідацію сайтів завершено!\n\n" +
    "📊 Результати (" + stats.total + " записів):\n\n";
 
  if (stats.perfectMatch > 0) {
    message += "🟢 Точний збіг: " + stats.perfectMatch + " (" + Math.round(stats.perfectMatch/stats.total*100) + "%)\n";
  }
  if (stats.abbreviation > 0) {
    message += "🟢 Абревіатури: " + stats.abbreviation + " (" + Math.round(stats.abbreviation/stats.total*100) + "%)\n";
  }
  if (stats.partialMatch > 0) {
    message += "🟡 Часткова відповідність: " + stats.partialMatch + " (" + Math.round(stats.partialMatch/stats.total*100) + "%)\n";
  }
  if (stats.specialDomain > 0) {
    message += "🔵 Спеціальні домени: " + stats.specialDomain + " (" + Math.round(stats.specialDomain/stats.total*100) + "%)\n";
  }
  if (stats.genericDomain > 0) {
    message += "🟠 Загальні сайти: " + stats.genericDomain + " (" + Math.round(stats.genericDomain/stats.total*100) + "%)\n";
  }
  if (stats.suspicious > 0) {
    message += "🔴 Підозрілі: " + stats.suspicious + " (" + Math.round(stats.suspicious/stats.total*100) + "%)\n";
  }
  if (stats.restrictedDomain > 0) {
    message += "🇷🇺 Рестрикт домени: " + stats.restrictedDomain + " (" + Math.round(stats.restrictedDomain/stats.total*100) + "%)\n";
  }
  if (stats.empty > 0) {
    message += "⚪ Порожні: " + stats.empty + " (" + Math.round(stats.empty/stats.total*100) + "%)\n";
  }
  if (stats.invalid > 0) {
    message += "🔴 Некоректні URL: " + stats.invalid + " (" + Math.round(stats.invalid/stats.total*100) + "%)\n";
  }
 
  if (stats.issues.length > 0) {
    message += "\n⚠️ Виявлено " + stats.issues.length + " проблем для перевірки.";
  }
 
  SpreadsheetApp.getUi().alert("🌐 Результати валідації сайтів", message, SpreadsheetApp.getUi().ButtonSet.OK);
}
function saveWebsiteValidationStats(stats) {
  try {
    PropertiesService.getScriptProperties().setProperty('lastWebsiteValidationStats', JSON.stringify({
      stats: stats,
      date: new Date().toLocaleString('uk-UA'),
      timestamp: new Date().toISOString()
    }));
  } catch (error) {
    console.warn('Помилка збереження статистики:', error);
  }
}
function showWebsiteValidationStats() {
  var stats = PropertiesService.getScriptProperties().getProperty('lastWebsiteValidationStats');
  if (stats) {
    var data = JSON.parse(stats);
    var s = data.stats;
   
    var message = '📊 Статистика останньої валідації сайтів\n\n' +
      '📅 Дата: ' + data.date + '\n\n' +
      '📝 Всього перевірено: ' + s.total + '\n\n';
   
    if (s.perfectMatch > 0) message += '🟢 Точний збіг: ' + s.perfectMatch + ' (' + Math.round(s.perfectMatch/s.total*100) + '%)\n';
    if (s.abbreviation > 0) message += '🟢 Абревіатури: ' + s.abbreviation + ' (' + Math.round(s.abbreviation/s.total*100) + '%)\n';
    if (s.partialMatch > 0) message += '🟡 Часткова відповідність: ' + s.partialMatch + ' (' + Math.round(s.partialMatch/s.total*100) + '%)\n';
    if (s.specialDomain > 0) message += '🔵 Спеціальні домени: ' + s.specialDomain + ' (' + Math.round(s.specialDomain/s.total*100) + '%)\n';
    if (s.genericDomain > 0) message += '🟠 Загальні сайти: ' + s.genericDomain + ' (' + Math.round(s.genericDomain/s.total*100) + '%)\n';
    if (s.suspicious > 0) message += '🔴 Підозрілі: ' + s.suspicious + ' (' + Math.round(s.suspicious/s.total*100) + '%)\n';
    if (s.restrictedDomain > 0) message += '🇷🇺 Рестрикт домени: ' + s.restrictedDomain + ' (' + Math.round(s.restrictedDomain/s.total*100) + '%)\n';
    if (s.empty > 0) message += '⚪ Порожні: ' + s.empty + ' (' + Math.round(s.empty/s.total*100) + '%)\n';
    if (s.invalid > 0) message += '🔴 Некоректні URL: ' + s.invalid + ' (' + Math.round(s.invalid/s.total*100) + '%)\n';
   
    if (s.issues && s.issues.length > 0) {
      message += '\n⚠️ Проблем виявлено: ' + s.issues.length;
    }
   
    SpreadsheetApp.getUi().alert('📊 Статистика валідації сайтів', message, SpreadsheetApp.getUi().ButtonSet.OK);
  } else {
    SpreadsheetApp.getUi().alert('ℹ️ Валідація сайтів ще не виконувалась');
  }
}
function changeWebsiteHighlightColors() {
  var settings = getWebsiteValidationSettings();
  var ui = SpreadsheetApp.getUi();
 
  var colorHtml = `
<!DOCTYPE html>
<html>
<head>
<base target="_top">
<style>
body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
.container { background: white; padding: 25px; border-radius: 10px; max-width: 600px; margin: 0 auto; }
h2 { color: #1a73e8; text-align: center; margin-bottom: 20px; }
.color-item { display: flex; align-items: center; gap: 15px; margin: 15px 0; padding: 10px; border-radius: 5px; background: #f9f9f9; }
.color-preview { width: 40px; height: 40px; border-radius: 5px; border: 2px solid #ddd; cursor: pointer; }
.color-info { flex: 1; }
.color-title { font-weight: bold; margin-bottom: 5px; }
.color-description { font-size: 12px; color: #666; }
.color-input { display: none; }
.button-group { text-align: center; margin-top: 20px; }
.btn { padding: 10px 20px; margin: 5px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; }
.btn-primary { background: #1a73e8; color: white; }
.btn-secondary { background: #666; color: white; }
</style>
</head>
<body>
<div class="container">
  <h2>🎨 Налаштування кольорів</h2>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.perfectMatch}" onclick="document.getElementById('perfectMatch').click()"></div>
    <div class="color-info">
      <div class="color-title">🟢 Точний збіг</div>
      <div class="color-description">Назва компанії точно відповідає домену</div>
    </div>
    <input type="color" id="perfectMatch" class="color-input" value="${settings.colors.perfectMatch}" onchange="updatePreview(this)">
  </div>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.abbreviation}" onclick="document.getElementById('abbreviation').click()"></div>
    <div class="color-info">
      <div class="color-title">🟢 Абревіатура</div>
      <div class="color-description">Домен є абревіатурою назви компанії</div>
    </div>
    <input type="color" id="abbreviation" class="color-input" value="${settings.colors.abbreviation}" onchange="updatePreview(this)">
  </div>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.partialMatch}" onclick="document.getElementById('partialMatch').click()"></div>
    <div class="color-info">
      <div class="color-title">🟡 Часткова відповідність</div>
      <div class="color-description">Часткове співпадіння між назвою та доменом</div>
    </div>
    <input type="color" id="partialMatch" class="color-input" value="${settings.colors.partialMatch}" onchange="updatePreview(this)">
  </div>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.specialDomain}" onclick="document.getElementById('specialDomain').click()"></div>
    <div class="color-info">
      <div class="color-title">🔵 Спеціальний домен</div>
      <div class="color-description">Урядові, освітні домени (.gov, .edu, .org)</div>
    </div>
    <input type="color" id="specialDomain" class="color-input" value="${settings.colors.specialDomain}" onchange="updatePreview(this)">
  </div>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.genericDomain}" onclick="document.getElementById('genericDomain').click()"></div>
    <div class="color-info">
      <div class="color-title">🟠 Загальний сайт</div>
      <div class="color-description">LinkedIn, Facebook та інші соц. мережі</div>
    </div>
    <input type="color" id="genericDomain" class="color-input" value="${settings.colors.genericDomain}" onchange="updatePreview(this)">
  </div>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.suspicious}" onclick="document.getElementById('suspicious').click()"></div>
    <div class="color-info">
      <div class="color-title">🔴 Підозрілий</div>
      <div class="color-description">Повна невідповідність назви та домену</div>
    </div>
    <input type="color" id="suspicious" class="color-input" value="${settings.colors.suspicious}" onchange="updatePreview(this)">
  </div>
 
  <div class="color-item">
    <div class="color-preview" style="background-color: ${settings.colors.restrictedDomain}" onclick="document.getElementById('restrictedDomain').click()"></div>
    <div class="color-info">
      <div class="color-title">🇷🇺 Рестрикт домен</div>
      <div class="color-description">Домени .ru, .su, .by</div>
    </div>
    <input type="color" id="restrictedDomain" class="color-input" value="${settings.colors.restrictedDomain}" onchange="updatePreview(this)">
  </div>
 
  <div class="button-group">
    <button class="btn btn-primary" onclick="saveColors()">💾 Зберегти</button>
    <button class="btn btn-secondary" onclick="google.script.host.close()">❌ Скасувати</button>
  </div>
</div>
<script>
function updatePreview(input) {
  var preview = input.parentElement.querySelector('.color-preview');
  preview.style.backgroundColor = input.value;
}
function saveColors() {
  var colors = {
    perfectMatch: document.getElementById('perfectMatch').value,
    abbreviation: document.getElementById('abbreviation').value,
    partialMatch: document.getElementById('partialMatch').value,
    specialDomain: document.getElementById('specialDomain').value,
    genericDomain: document.getElementById('genericDomain').value,
    suspicious: document.getElementById('suspicious').value,
    restrictedDomain: document.getElementById('restrictedDomain').value,
    empty: '#D3D3D3',
    invalid: '#FF69B4'
  };
 
  google.script.run
    .withSuccessHandler(function() {
      alert('✅ Кольори збережено!');
      google.script.host.close();
    })
    .withFailureHandler(function(error) {
      alert('❌ Помилка: ' + error.message);
    })
    .saveWebsiteColorsEnhanced(colors);
}
</script>
</body>
</html>`;
  var html = HtmlService.createHtmlOutput(colorHtml).setWidth(600).setHeight(550);
  ui.showModalDialog(html, '🎨 Налаштування кольорів');
}
function saveWebsiteColorsEnhanced(colors) {
  try {
    var settings = getWebsiteValidationSettings();
    settings.colors = colors;
    saveWebsiteValidationSettings(settings);
    return { success: true };
  } catch (error) {
    throw new Error('Помилка збереження кольорів: ' + error.message);
  }
}
function clearWebsiteHighlighting() {
  try {
    var ui = SpreadsheetApp.getUi();
    var response = ui.prompt(
      '🧹 Очищення підсвітки',
      'Введіть номер стовпця для очищення (наприклад: 3):',
      ui.ButtonSet.OK_CANCEL
    );
    if (response.getSelectedButton() === ui.Button.OK) {
      var columnNum = parseInt(response.getResponseText().trim());
     
      if (isNaN(columnNum) || columnNum < 1) {
        ui.alert('❌ Помилка', 'Некоректний номер стовпця', ui.ButtonSet.OK);
        return;
      }
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      var lastRow = sheet.getLastRow();
     
      if (lastRow >= 2) {
        var range = sheet.getRange(2, columnNum, lastRow - 1, 1);
        range.setBackground(null);
       
        ui.alert('✅ Успіх', 'Підсвітку очищено', ui.ButtonSet.OK);
      } else {
        ui.alert('ℹ️ Інформація', 'Немає даних для очищення', ui.ButtonSet.OK);
      }
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Не вдалося очистити: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}
function quickWebsiteValidation() {
  try {
    var ui = SpreadsheetApp.getUi();
    var response = ui.prompt(
      '⚡ Швидка валідація',
      'Введіть номери стовпців (компанія, сайт, наприклад: 2,3):',
      ui.ButtonSet.OK_CANCEL
    );
    if (response.getSelectedButton() === ui.Button.OK) {
      var columns = response.getResponseText().trim().split(',');
     
      if (columns.length !== 2) {
        ui.alert('❌ Помилка', 'Введіть два номери стовпців через кому', ui.ButtonSet.OK);
        return;
      }
     
      var companyCol = parseInt(columns[0].trim());
      var websiteCol = parseInt(columns[1].trim());
     
      if (isNaN(companyCol) || isNaN(websiteCol) || companyCol < 1 || websiteCol < 1) {
        ui.alert('❌ Помилка', 'Некоректні номери стовпців', ui.ButtonSet.OK);
        return;
      }
      var settings = getWebsiteValidationSettings();
      settings.companyColumn = companyCol;
      settings.websiteColumn = websiteCol;
      settings.startRow = 2;
      settings.endRow = 0;
      settings.checkExactMatch = true;
      settings.checkAbbreviation = true;
      settings.checkPartialMatch = true;
      settings.checkSpecialDomains = true;
      settings.checkGenericDomains = true;
      settings.checkSuspiciousDomains = true;
      settings.highlightChanges = true;
      var result = validateWebsitesWithEnhancedSettings(settings);
      if (result.success) {
        ui.alert('✅ Швидка валідація завершена', 'Перевірено: ' + result.stats.total + ' записів', ui.ButtonSet.OK);
      }
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Швидка валідація не вдалась: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}