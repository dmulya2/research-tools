// ================== ВИДАЛЕННЯ КОМЕНТАРІВ З GOOGLE SHEETS ==================

/**
 * Видаляє всі коментарі з активного аркуша
 */
function clearAllNotesFromSheet() {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const lastRow = sheet.getLastRow();
    const lastColumn = sheet.getLastColumn();
    
    if (lastRow === 0 || lastColumn === 0) {
      SpreadsheetApp.getUi().alert('ℹ️ Інформація', 'Аркуш порожній', SpreadsheetApp.getUi().ButtonSet.OK);
      return;
    }
    
    // Очищаємо всі коментарі з використаної області
    const range = sheet.getRange(1, 1, lastRow, lastColumn);
    range.clearNote();
    
    SpreadsheetApp.getUi().alert(
      '✅ Успіх', 
      `Всі коментарі видалено з аркуша "${sheet.getName()}"\nОброблено область: ${lastRow} рядків × ${lastColumn} стовпців`,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
    
  } catch (error) {
    SpreadsheetApp.getUi().alert(
      '❌ Помилка', 
      'Не вдалося видалити коментарі: ' + error.message,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  }
}

/**
 * Видаляє коментарі з вибраного діапазону
 */
function clearNotesFromSelection() {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const range = sheet.getActiveRange();
    
    if (!range) {
      SpreadsheetApp.getUi().alert('⚠️ Увага', 'Будь ласка, виберіть діапазон комірок', SpreadsheetApp.getUi().ButtonSet.OK);
      return;
    }
    
    // Очищаємо коментарі з вибраного діапазону
    range.clearNote();
    
    const rangeNotation = range.getA1Notation();
    SpreadsheetApp.getUi().alert(
      '✅ Успіх', 
      `Коментарі видалено з діапазону: ${rangeNotation}`,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
    
  } catch (error) {
    SpreadsheetApp.getUi().alert(
      '❌ Помилка', 
      'Не вдалося видалити коментарі: ' + error.message,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  }
}

/**
 * Видаляє коментарі з конкретного стовпця
 */
function clearNotesFromColumn() {
  try {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt(
      '🗑️ Видалення коментарів зі стовпця',
      'Введіть номер стовпця (наприклад: 2) або букву (наприклад: B):',
      ui.ButtonSet.OK_CANCEL
    );

    if (response.getSelectedButton() === ui.Button.OK) {
      const input = response.getResponseText().trim();
      let columnNum;
      
      // Перевіряємо чи це число або буква
      if (isNaN(input)) {
        // Якщо буква, конвертуємо в номер стовпця
        columnNum = input.toUpperCase().charCodeAt(0) - 64;
      } else {
        columnNum = parseInt(input);
      }
      
      if (columnNum < 1 || columnNum > 26) {
        ui.alert('❌ Помилка', 'Некоректний номер стовпця (1-26 або A-Z)', ui.ButtonSet.OK);
        return;
      }

      const sheet = SpreadsheetApp.getActiveSheet();
      const lastRow = sheet.getLastRow();
      
      if (lastRow === 0) {
        ui.alert('ℹ️ Інформація', 'Аркуш порожній', ui.ButtonSet.OK);
        return;
      }
      
      // Очищаємо коментарі зі стовпця
      const range = sheet.getRange(1, columnNum, lastRow, 1);
      range.clearNote();
      
      const columnLetter = String.fromCharCode(64 + columnNum);
      ui.alert(
        '✅ Успіх', 
        `Коментарі видалено зі стовпця ${columnLetter} (${lastRow} комірок)`,
        ui.ButtonSet.OK
      );
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert(
      '❌ Помилка', 
      'Не вдалося видалити коментарі: ' + error.message,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  }
}

/**
 * Видаляє коментарі з всіх аркушів у файлі
 */
function clearNotesFromAllSheets() {
  try {
    const ui = SpreadsheetApp.getUi();
    const response = ui.alert(
      '⚠️ Підтвердження',
      'Ви впевнені, що хочете видалити ВСІ коментарі з УСІХ аркушів файлу?\n\nЦю дію не можна буде скасувати!',
      ui.ButtonSet.YES_NO
    );

    if (response === ui.Button.YES) {
      const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
      const sheets = spreadsheet.getSheets();
      let totalCleared = 0;
      
      sheets.forEach(sheet => {
        const lastRow = sheet.getLastRow();
        const lastColumn = sheet.getLastColumn();
        
        if (lastRow > 0 && lastColumn > 0) {
          const range = sheet.getRange(1, 1, lastRow, lastColumn);
          range.clearNote();
          totalCleared += (lastRow * lastColumn);
        }
      });
      
      ui.alert(
        '✅ Успіх', 
        `Коментарі видалено з усіх аркушів!\n\nАркушів оброблено: ${sheets.length}\nКомірок очищено: ${totalCleared}`,
        ui.ButtonSet.OK
      );
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert(
      '❌ Помилка', 
      'Не вдалося видалити коментарі: ' + error.message,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  }
}

/**
 * Показує діалог з вибором дій для видалення коментарів
 */
function showClearNotesDialog() {
  try {
    const html = HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
        <head>
          <base target="_top">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
              min-height: 100vh;
              padding: 20px;
            }
            
            .container {
              background: white;
              border-radius: 20px;
              box-shadow: 0 25px 50px rgba(0,0,0,0.15);
              max-width: 600px;
              margin: 0 auto;
              overflow: hidden;
            }
            
            .header {
              background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
              color: white;
              padding: 30px;
              text-align: center;
            }
            
            .header h2 {
              font-size: 28px;
              margin-bottom: 10px;
              font-weight: 700;
            }
            
            .header p {
              opacity: 0.9;
              font-size: 16px;
            }
            
            .content {
              padding: 30px;
            }
            
            .warning-box {
              background: linear-gradient(135deg, #fff3cd, #ffeaa7);
              border: 1px solid #ffc107;
              border-radius: 12px;
              padding: 20px;
              margin-bottom: 25px;
              text-align: center;
            }
            
            .warning-box h4 {
              color: #856404;
              margin-bottom: 10px;
              font-size: 18px;
            }
            
            .warning-box p {
              color: #856404;
              line-height: 1.6;
            }
            
            .actions-grid {
              display: grid;
              gap: 15px;
              margin-bottom: 30px;
            }
            
            .action-button {
              display: flex;
              align-items: center;
              gap: 15px;
              padding: 20px;
              background: #f8f9fa;
              border: 2px solid #e9ecef;
              border-radius: 12px;
              cursor: pointer;
              transition: all 0.3s ease;
              text-decoration: none;
              color: inherit;
            }
            
            .action-button:hover {
              border-color: #ff6b6b;
              transform: translateY(-2px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.1);
            }
            
            .action-icon {
              font-size: 24px;
              width: 40px;
              text-align: center;
            }
            
            .action-content {
              flex: 1;
            }
            
            .action-title {
              font-weight: 600;
              font-size: 16px;
              margin-bottom: 5px;
              color: #2c3e50;
            }
            
            .action-description {
              color: #6c757d;
              font-size: 14px;
              line-height: 1.4;
            }
            
            .button-group {
              display: flex;
              gap: 15px;
              justify-content: center;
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
            
            .btn-secondary {
              background: #6c757d;
              color: white;
            }
            
            .btn-secondary:hover {
              background: #5a6268;
              transform: translateY(-2px);
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>🗑️ Видалення коментарів</h2>
              <p>Оберіть область для очищення заміток</p>
            </div>
            
            <div class="content">
              <div class="warning-box">
                <h4>⚠️ Увага!</h4>
                <p>Видалення коментарів є незворотною дією. Переконайтеся, що ви не втратите важливу інформацію.</p>
              </div>
              
              <div class="actions-grid">
                <div class="action-button" onclick="runAction('selection')">
                  <div class="action-icon">📋</div>
                  <div class="action-content">
                    <div class="action-title">Вибраний діапазон</div>
                    <div class="action-description">Видалити коментарі тільки з виділених комірок</div>
                  </div>
                </div>
                
                <div class="action-button" onclick="runAction('column')">
                  <div class="action-icon">📊</div>
                  <div class="action-content">
                    <div class="action-title">Один стовпець</div>
                    <div class="action-description">Видалити коментарі з вказаного стовпця</div>
                  </div>
                </div>
                
                <div class="action-button" onclick="runAction('sheet')">
                  <div class="action-icon">📄</div>
                  <div class="action-content">
                    <div class="action-title">Весь аркуш</div>
                    <div class="action-description">Видалити всі коментарі з поточного аркуша</div>
                  </div>
                </div>
                
                <div class="action-button" onclick="runAction('allSheets')" style="border-color: #dc3545;">
                  <div class="action-icon">🔥</div>
                  <div class="action-content">
                    <div class="action-title">Всі аркуші файлу</div>
                    <div class="action-description">Видалити всі коментарі з усіх аркушів (обережно!)</div>
                  </div>
                </div>
              </div>
              
              <div class="button-group">
                <button class="btn btn-secondary" onclick="google.script.host.close()">
                  ❌ Скасувати
                </button>
              </div>
            </div>
          </div>
          
          <script>
            function runAction(action) {
              let functionName;
              
              switch(action) {
                case 'selection':
                  functionName = 'clearNotesFromSelection';
                  break;
                case 'column':
                  functionName = 'clearNotesFromColumn';
                  break;
                case 'sheet':
                  functionName = 'clearAllNotesFromSheet';
                  break;
                case 'allSheets':
                  functionName = 'clearNotesFromAllSheets';
                  break;
                default:
                  alert('Невідома дія');
                  return;
              }
              
              google.script.run
                .withSuccessHandler(function() {
                  google.script.host.close();
                })
                .withFailureHandler(function(error) {
                  alert('Помилка: ' + error.message);
                })
                [functionName]();
            }
          </script>
        </body>
      </html>
    `).setWidth(600).setHeight(500);

    SpreadsheetApp.getUi().showModalDialog(html, '🗑️ Видалення коментарів');
    
  } catch (error) {
    SpreadsheetApp.getUi().alert(
      '❌ Помилка', 
      'Не вдалося відкрити діалог: ' + error.message,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  }
}

// ================== ІНТЕГРАЦІЯ В МЕНЮ ==================

