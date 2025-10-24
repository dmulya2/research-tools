
// ================== EMAIL + WEBSITE ВАЛІДАЦІЯ ==================
const EMAIL_WEBSITE_VALIDATION_VERSION = '2.1.0';
const DEFAULT_EMAIL_VALIDATION_RULES = {
  invalidFormat: {
    name: 'Невірний формат email',
    enabled: true,
    color: '#FF6B6B',
    description: 'Перевіряє базовий формат email адреси',
    severity: 'critical'
  },
  missingAtSymbol: {
    name: 'Відсутній символ @',
    enabled: true,
    color: '#EF5350',
    description: 'Email повинен містити рівно один символ @',
    severity: 'critical'
  },
  invalidDomain: {
    name: 'Невірний домен',
    enabled: true,
    color: '#E53935',
    description: 'Домен не відповідає стандартам',
    severity: 'error'
  },
  suspiciousDomain: {
    name: 'Підозрілий домен',
    enabled: true,
    color: '#FB8C00',
    description: 'Домен виглядає підозріло (числа, дивні символи)',
    severity: 'warning'
  },
  personalEmail: {
    name: 'Особиста пошта',
    enabled: true,
    color: '#2196F3',
    description: 'Використовується безкоштовний email сервіс (Gmail, Yahoo тощо)',
    severity: 'info'
  },
  suspiciousTLD: {
    name: 'Підозрілий TLD',
    enabled: true,
    color: '#FF5722',
    description: 'Домен з TLD .ru або .by (російський/білоруський)',
    severity: 'warning'
  },
  multipleDots: {
    name: 'Множинні крапки',
    enabled: true,
    color: '#FF9800',
    description: 'Послідовні крапки в email (.., ...)',
    severity: 'error'
  },
  invalidCharacters: {
    name: 'Заборонені символи',
    enabled: true,
    color: '#F57C00',
    description: 'Містить недозволені символи',
    severity: 'error'
  },
  tooManyErrors: {
    name: 'Багато помилок',
    enabled: true,
    color: '#D32F2F',
    description: 'Email містить множинні помилки',
    severity: 'critical'
  }
};
const DEFAULT_WEBSITE_VALIDATION_RULES = {
  invalidFormat: {
    name: 'Невірний формат URL',
    enabled: true,
    color: '#9C27B0',
    description: 'URL не відповідає стандартному формату',
    severity: 'error'
  },
  invalidDomain: {
    name: 'Невірний домен сайту',
    enabled: true,
    color: '#673AB7',
    description: 'Домен сайту має проблеми',
    severity: 'error'
  },
  missingProtocol: {
    name: 'Відсутній протокол',
    enabled: true,
    color: '#3F51B5',
    description: 'URL без http:// або https://',
    severity: 'info'
  }
};
const DEFAULT_DOMAIN_COMPARISON_RULES = {
  domainMismatch: {
    name: 'Домени не співпадають',
    enabled: true,
    color: '#F44336',
    description: 'Домен email та сайту повністю різні',
    severity: 'error'
  },
  subdomainMismatch: {
    name: 'Часткова невідповідність',
    enabled: true,
    color: '#FFB300',
    description: 'Домени схожі, але є відмінності (субдомени)',
    severity: 'warning'
  },
  domainMatch: {
    name: 'Домени співпадають',
    enabled: true,
    color: '#4CAF50',
    description: 'Домен email та сайту співпадають',
    severity: 'success'
  }
};
const PERSONAL_EMAIL_DOMAINS = [
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'live.com', 'msn.com',
  'icloud.com', 'me.com', 'aol.com', 'mac.com', 'protonmail.com', 'yandex.com',
  'mail.ru', 'rambler.ru', 'inbox.ru', 'list.ru', 'bk.ru', 'zoho.com',
  'fastmail.com', 'tutanota.com', 'mail.com', 'gmx.com', 'web.de'
];
const SUSPICIOUS_TLDS = ['.ru', '.by', '.su'];
function extractMainDomain(input) {
  if (!input) return '';
  let domain = '';
  if (input.includes('@')) {
    domain = input.split('@').pop();
  }
  else {
    try {
      let url = input;
      if (!url.match(/^https?:\/\//)) {
        url = 'http://' + url;
      }
    
      const urlObj = new URL(url);
      domain = urlObj.hostname;
    } catch (e) {
      domain = input.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0].split('?')[0];
    }
  }
  domain = domain.replace(/^www\./, '').toLowerCase().trim();
  const domainParts = domain.split('.');
  if (domainParts.length >= 2) {
    return domainParts.slice(-2).join('.');
  }
  return domain;
}
function compareDomains(emailDomain, websiteDomain) {
  if (!emailDomain || !websiteDomain) {
    return { match: 'unknown', similarity: 0 };
  }
  const email = extractMainDomain(emailDomain);
  const website = extractMainDomain(websiteDomain);
  if (!email || !website) {
    return { match: 'unknown', similarity: 0 };
  }
  if (email === website) {
    return { match: 'exact', similarity: 100 };
  }
  if (email.includes(website) || website.includes(email)) {
    const similarity = Math.max(email.length, website.length) / Math.min(email.length, website.length) * 60;
    return { match: 'partial', similarity: Math.round(similarity) };
  }
  const similarity = calculateDomainSimilarity(email, website);
  if (similarity > 70) {
    return { match: 'similar', similarity: similarity };
  } else if (similarity > 40) {
    return { match: 'partial', similarity: similarity };
  } else {
    return { match: 'different', similarity: similarity };
  }
}
function calculateDomainSimilarity(domain1, domain2) {
  if (domain1 === domain2) return 100;
  const longer = domain1.length > domain2.length ? domain1 : domain2;
  const shorter = domain1.length > domain2.length ? domain2 : domain1;
  if (longer.length === 0) return 100;
  const editDistance = levenshteinDistance(longer, shorter);
  return Math.round(((longer.length - editDistance) / longer.length) * 100);
}
function levenshteinDistance(str1, str2) {
  const matrix = [];
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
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
function validateEmailField(email, rules) {
  const emailStr = String(email || '').trim().toLowerCase();
  if (!emailStr) {
    return { isValid: false, reason: 'invalidFormat', message: 'Email не може бути порожнім', severity: 'critical' };
  }
  let errorCount = 0;
  const errors = [];
  const improvedEmailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  if (!improvedEmailRegex.test(emailStr)) {
    errorCount++;
    errors.push('Невірний формат');
  }
  const atCount = (emailStr.match(/@/g) || []).length;
  if (atCount !== 1) {
    errorCount++;
    errors.push('Неправильна кількість символів @');
  }
  if (rules.multipleDots && rules.multipleDots.enabled) {
    if (/\.{2,}/.test(emailStr)) {
      errorCount++;
      errors.push('Послідовні крапки');
    }
  }
  if (rules.invalidCharacters && rules.invalidCharacters.enabled) {
    const forbiddenChars = /[<>()[\]\\,;:\s"]/;
    if (forbiddenChars.test(emailStr)) {
      errorCount++;
      errors.push('Заборонені символи');
    }
  }
  if (emailStr.includes('@')) {
    const domain = emailStr.split('@').pop();
  
    if (rules.invalidDomain && rules.invalidDomain.enabled) {
      if (!domain || domain.length < 4 || !domain.includes('.')) {
        errorCount++;
        errors.push('Невірний домен');
      }
    }
  
    if (rules.suspiciousDomain && rules.suspiciousDomain.enabled) {
      if (/\d{3,}/.test(domain) || /[^a-zA-Z0-9.-]/.test(domain)) {
        errorCount++;
        errors.push('Підозрілий домен');
      }
    }

    if (rules.personalEmail && rules.personalEmail.enabled) {
      const isPersonal = PERSONAL_EMAIL_DOMAINS.some(personalDomain => domain.endsWith(personalDomain));
      if (isPersonal) {
        errorCount++;
        errors.push('Особиста пошта');
      }
    }

    if (rules.suspiciousTLD && rules.suspiciousTLD.enabled) {
      const isSuspiciousTLD = SUSPICIOUS_TLDS.some(tld => domain.endsWith(tld));
      if (isSuspiciousTLD) {
        errorCount++;
        errors.push('Підозрілий TLD (RU/BY)');
      }
    }
  }

  if (emailStr.length > 254) {
    errorCount++;
    errors.push('Занадто довгий email');
  }

  if (rules.tooManyErrors && rules.tooManyErrors.enabled && errorCount >= 3) {
    return {
      isValid: false,
      reason: 'tooManyErrors',
      message: `Множинні помилки (${errorCount}): ${errors.join(', ')}`,
      severity: 'critical',
      errorCount: errorCount
    };
  }
  if (errorCount > 0) {
    const firstError = errors[0];
    let reason = 'invalidFormat';
    let severity = 'error';
  
    if (firstError.includes('@')) reason = 'missingAtSymbol';
    else if (firstError.includes('домен')) reason = 'invalidDomain';
    else if (firstError.includes('підозрілий') && firstError.includes('TLD')) { reason = 'suspiciousTLD'; severity = 'warning'; }
    else if (firstError.includes('підозрілий')) { reason = 'suspiciousDomain'; severity = 'warning'; }
    else if (firstError.includes('особиста')) { reason = 'personalEmail'; severity = 'info'; }
    else if (firstError.includes('крапки')) reason = 'multipleDots';
    else if (firstError.includes('символи')) reason = 'invalidCharacters';
    else if (firstError.includes('довгий')) reason = 'invalidFormat';
  
    return {
      isValid: false,
      reason: reason,
      message: firstError,
      severity: severity,
      errorCount: errorCount
    };
  }
  return { isValid: true };
}
function validateWebsiteField(website, rules) {
  const websiteStr = String(website || '').trim();
  if (!websiteStr) {
    return { isValid: false, reason: 'invalidFormat', message: 'URL не може бути порожнім', severity: 'error' };
  }
  if (rules.missingProtocol && rules.missingProtocol.enabled) {
    if (!websiteStr.match(/^https?:\/\//)) {
      return {
        isValid: false,
        reason: 'missingProtocol',
        message: 'Відсутній протокол (http:// або https://)',
        severity: 'info'
      };
    }
  }
  try {
    let url = websiteStr;
    if (!url.match(/^https?:\/\//)) {
      url = 'http://' + url;
    }
  
    const urlObj = new URL(url);
  
    if (rules.invalidDomain && rules.invalidDomain.enabled) {
      const hostname = urlObj.hostname;
      if (!hostname || hostname.length < 4 || !hostname.includes('.')) {
        return {
          isValid: false,
          reason: 'invalidDomain',
          message: 'Невірний домен сайту',
          severity: 'error'
        };
      }
    }

    const suspiciousTLDMatch = SUSPICIOUS_TLDS.some(tld => hostname.endsWith(tld));
    if (suspiciousTLDMatch) {
      return {
        isValid: false,
        reason: 'suspiciousTLD',
        message: 'Підозрілий TLD сайту (RU/BY)',
        severity: 'warning'
      };
    }

    const isPersonalDomain = PERSONAL_EMAIL_DOMAINS.some(personalDomain => hostname.endsWith(personalDomain));
    if (isPersonalDomain) {
      return {
        isValid: false,
        reason: 'personalEmail',
        message: 'Сайт на особистому домені (Gmail тощо)',
        severity: 'info'
      };
    }
  
  } catch (error) {
    return {
      isValid: false,
      reason: 'invalidFormat',
      message: 'Невірний формат URL',
      severity: 'error'
    };
  }
  return { isValid: true };
}
function validateEmailWebsitePair(email, website, emailRules, websiteRules, domainRules) {
  const emailResult = validateEmailField(email, emailRules);
  const websiteResult = validateWebsiteField(website, websiteRules);
  if (!emailResult.isValid && emailResult.severity === 'critical') {
    return {
      isValid: false,
      field: 'email',
      result: emailResult
    };
  }
  if (!websiteResult.isValid && websiteResult.severity === 'error') {
    return {
      isValid: false,
      field: 'website',
      result: websiteResult
    };
  }
  if (email && website) {
    const domainComparison = compareDomains(email, website);
  
    let domainColor = '#4CAF50';
    let domainSeverity = 'success';
    let domainMessage = `Домени співпадають (${domainComparison.similarity}%)`;
    let domainReason = 'domainMatch';
  
    if (domainComparison.match === 'different') {
      domainColor = '#F44336';
      domainSeverity = 'error';
      domainMessage = `Домени не співпадають (схожість: ${domainComparison.similarity}%)`;
      domainReason = 'domainMismatch';
    } else if (domainComparison.match === 'partial' || domainComparison.match === 'similar') {
      domainColor = '#FFB300';
      domainSeverity = 'warning';
      domainMessage = `Часткова невідповідність доменів (схожість: ${domainComparison.similarity}%)`;
      domainReason = 'subdomainMismatch';
    }
  
    return {
      isValid: domainComparison.match === 'exact',
      domainComparison: domainComparison,
      result: {
        isValid: domainComparison.match === 'exact',
        reason: domainReason,
        message: domainMessage,
        severity: domainSeverity,
        color: domainColor,
        similarity: domainComparison.similarity
      }
    };
  }
  if (!emailResult.isValid) {
    return {
      isValid: false,
      field: 'email',
      result: emailResult
    };
  }
  if (!websiteResult.isValid) {
    return {
      isValid: false,
      field: 'website',
      result: websiteResult
    };
  }
  return { isValid: true };
}
function validateEmailWebsiteColumns(sheet, emailColumn, websiteColumn, startRow, rowCount, rules) {
  try {
    const emailRange = sheet.getRange(startRow, emailColumn, rowCount, 1);
    const websiteRange = sheet.getRange(startRow, websiteColumn, rowCount, 1);
  
    const emailValues = emailRange.getValues();
    const websiteValues = websiteRange.getValues();
  
    const emailBackgrounds = emailRange.getBackgrounds();
    const websiteBackgrounds = websiteRange.getBackgrounds();
  
    let processed = 0;
    let valid = 0;
    const problems = {};
    const severityCount = { critical: 0, error: 0, warning: 0, info: 0, success: 0 };
  
    Object.keys(rules.email).forEach(key => problems[key] = 0);
    Object.keys(rules.website).forEach(key => problems[key] = 0);
    Object.keys(rules.domain).forEach(key => problems[key] = 0);
  
    for (let i = 0; i < emailValues.length; i++) {
      const emailValue = emailValues[i][0];
      const websiteValue = websiteValues[i][0];
      const rowNumber = startRow + i;
    
      processed++;
    
      const validationResult = validateEmailWebsitePair(
        emailValue,
        websiteValue,
        rules.email,
        rules.website,
        rules.domain
      );
    
      if (validationResult.isValid) {
        valid++;
      
        emailBackgrounds[i][0] = null;
        websiteBackgrounds[i][0] = null;
      } else {
        const result = validationResult.result;
        const field = validationResult.field;
      
        if (result && result.reason) {
          const rule = rules.email[result.reason] || rules.website[result.reason] || rules.domain[result.reason];
        
          if (rule && rule.enabled) {
            const color = result.color || rule.color;
            const severity = result.severity || rule.severity || 'warning';
          
            if (!field || field === 'email') {
              emailBackgrounds[i][0] = color;
            }
            if (!field || field === 'website') {
              websiteBackgrounds[i][0] = color;
            }
            if (!field || field === 'domain') {
              emailBackgrounds[i][0] = color;
              websiteBackgrounds[i][0] = color;
            }
          
            problems[result.reason]++;
            severityCount[severity]++;
          }
        }
      }
    }
  
    emailRange.setBackgrounds(emailBackgrounds);
    websiteRange.setBackgrounds(websiteBackgrounds);
  
    return { processed, valid, problems, severityCount };
  
  } catch (error) {
    console.error('Помилка валідації email+website стовпців:', error);
    throw new Error(`Помилка валідації стовпців: ${error.message}`);
  }
}
function runEmailWebsiteValidationWithSettings(userSettings) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
    if (!sheet) {
      throw new Error('Не вдалося отримати активний аркуш');
    }
  
    const lastRow = sheet.getLastRow();
    if (lastRow < userSettings.startRow) {
      throw new Error('Початковий рядок більше ніж кількість рядків в аркуші');
    }
  
    const endRow = userSettings.endRow > 0 ? Math.min(userSettings.endRow, lastRow) : lastRow;
    const rowCount = endRow - userSettings.startRow + 1;
  
    const result = validateEmailWebsiteColumns(
      sheet,
      userSettings.emailColumn,
      userSettings.websiteColumn,
      userSettings.startRow,
      rowCount,
      {
        email: userSettings.emailRules,
        website: userSettings.websiteRules,
        domain: userSettings.domainRules
      }
    );
  
    saveEmailWebsiteValidationSettings({
      emailRules: userSettings.emailRules,
      websiteRules: userSettings.websiteRules,
      domainRules: userSettings.domainRules,
      version: EMAIL_WEBSITE_VALIDATION_VERSION
    });
  
    const stats = {
      timestamp: new Date().toISOString(),
      processedPairs: result.processed,
      validPairs: result.valid,
      invalidPairs: result.processed - result.valid,
      problemStats: result.problems,
      severityStats: result.severityCount,
      rowRange: `${userSettings.startRow}-${endRow}`,
      columns: `${String.fromCharCode(64 + userSettings.emailColumn)}, ${String.fromCharCode(64 + userSettings.websiteColumn)}`,
      qualityScore: Math.round((result.valid / result.processed) * 100)
    };
  
    try {
      PropertiesService.getScriptProperties().setProperty('lastEmailWebsiteValidationStats', JSON.stringify(stats));
    } catch (saveError) {
      console.warn('Не вдалося зберегти статистику:', saveError);
    }
  
    return { success: true, stats: stats };
  
  } catch (error) {
    console.error('Помилка Email+Website валідації:', error);
    throw new Error('Помилка валідації: ' + error.message);
  }
}
function getEmailWebsiteValidationSettings() {
  try {
    const properties = PropertiesService.getScriptProperties();
    const stored = properties.getProperty('emailWebsiteValidationSettings');
  
    if (stored && stored !== 'null' && stored !== 'undefined') {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          return {
            version: parsed.version || EMAIL_WEBSITE_VALIDATION_VERSION,
            emailRules: parsed.emailRules || { ...DEFAULT_EMAIL_VALIDATION_RULES },
            websiteRules: parsed.websiteRules || { ...DEFAULT_WEBSITE_VALIDATION_RULES },
            domainRules: parsed.domainRules || { ...DEFAULT_DOMAIN_COMPARISON_RULES }
          };
        }
      } catch (parseError) {
        console.error('Помилка парсингу налаштувань email+website:', parseError);
        properties.deleteProperty('emailWebsiteValidationSettings');
      }
    }
  
    return createDefaultEmailWebsiteSettings();
  
  } catch (error) {
    console.error('Помилка отримання налаштувань email+website:', error);
    return createDefaultEmailWebsiteSettings();
  }
}
function createDefaultEmailWebsiteSettings() {
  return {
    version: EMAIL_WEBSITE_VALIDATION_VERSION,
    emailRules: JSON.parse(JSON.stringify(DEFAULT_EMAIL_VALIDATION_RULES)),
    websiteRules: JSON.parse(JSON.stringify(DEFAULT_WEBSITE_VALIDATION_RULES)),
    domainRules: JSON.parse(JSON.stringify(DEFAULT_DOMAIN_COMPARISON_RULES)),
    lastModified: new Date().toISOString()
  };
}
function saveEmailWebsiteValidationSettings(settings) {
  try {
    if (!settings || typeof settings !== 'object') {
      throw new Error('Налаштування повинні бути об\'єктом');
    }
  
    const validSettings = {
      version: EMAIL_WEBSITE_VALIDATION_VERSION,
      emailRules: settings.emailRules || DEFAULT_EMAIL_VALIDATION_RULES,
      websiteRules: settings.websiteRules || DEFAULT_WEBSITE_VALIDATION_RULES,
      domainRules: settings.domainRules || DEFAULT_DOMAIN_COMPARISON_RULES,
      lastModified: new Date().toISOString()
    };
  
    const properties = PropertiesService.getScriptProperties();
    const settingsJson = JSON.stringify(validSettings);
    properties.setProperty('emailWebsiteValidationSettings', settingsJson);
  
    return true;
  } catch (error) {
    console.error('Помилка збереження налаштувань email+website:', error);
    return false;
  }
}
function getLastEmailWebsiteValidationStats() {
  try {
    const properties = PropertiesService.getScriptProperties();
    const stored = properties.getProperty('lastEmailWebsiteValidationStats');
  
    if (!stored || stored === 'null' || stored === 'undefined') {
      return null;
    }
  
    try {
      const parsed = JSON.parse(stored);
      return (parsed && typeof parsed === 'object') ? parsed : null;
    } catch (parseError) {
      console.error('Помилка парсингу статистики:', parseError);
      properties.deleteProperty('lastEmailWebsiteValidationStats');
      return null;
    }
  } catch (error) {
    console.error('Помилка отримання статистики:', error);
    return null;
  }
}
function showEmailWebsiteValidationDialog() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getActiveSheet();
    const ui = SpreadsheetApp.getUi();
    const lastColumn = sheet.getLastColumn();
    if (lastColumn === 0) {
      ui.alert('❌ Помилка', 'Аркуш порожній або не містить даних', ui.ButtonSet.OK);
      return;
    }
  
    const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
    const columnOptions = headers.map((header, index) => {
      if (header && String(header).trim() !== '') {
        return `<option value="${index + 1}">${String.fromCharCode(65 + index)} - ${header}</option>`;
      }
      return '';
    }).filter(option => option !== '').join('');
    if (!columnOptions) {
      ui.alert('❌ Помилка', 'Не знайдено стовпців з заголовками', ui.ButtonSet.OK);
      return;
    }
    const settings = getEmailWebsiteValidationSettings();
    const html = HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
        <head>
          <base target="_top">
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; line-height: 1.4; }
            .container { max-width: 900px; margin: 0 auto; }
            .header { text-align: center; margin-bottom: 30px; }
            .form-section { background: #f8f9fa; padding: 20px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #007bff; }
            .form-group { margin-bottom: 15px; }
            .form-row { display: flex; gap: 15px; }
            .form-row .form-group { flex: 1; }
            label { display: block; margin-bottom: 5px; font-weight: bold; color: #333; }
            select, input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
            .rules-container { max-height: 300px; overflow-y: auto; border: 1px solid #ddd; border-radius: 4px; padding: 15px; background: white; }
            .rule-item { display: flex; align-items: center; justify-content: space-between; padding: 10px; margin: 5px 0; border-radius: 4px; background: #f8f9fa; }
            .rule-info { flex: 1; }
            .rule-name { font-weight: bold; color: #333; }
            .rule-desc { font-size: 0.85em; color: #666; margin-top: 3px; }
            .rule-controls { display: flex; align-items: center; gap: 10px; }
            .color-indicator { width: 20px; height: 20px; border-radius: 3px; border: 1px solid #ccc; }
            .severity-badge { padding: 2px 8px; border-radius: 12px; font-size: 0.8em; font-weight: bold; }
            .severity-critical { background: #ff6b6b; color: white; }
            .severity-error { background: #ef5350; color: white; }
            .severity-warning { background: #ffa726; color: white; }
            .severity-info { background: #42a5f5; color: white; }
            .severity-success { background: #4caf50; color: white; }
            .btn { padding: 12px 24px; margin: 5px; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }
            .btn-primary { background: #007bff; color: white; }
            .btn-success { background: #28a745; color: white; }
            .btn-secondary { background: #6c757d; color: white; }
            .btn-warning { background: #ffc107; color: #212529; }
            .btn:hover { opacity: 0.9; transform: translateY(-1px); }
            .btn:active { transform: translateY(0); }
            .checkbox-container { display: flex; align-items: center; gap: 8px; }
            .checkbox-container input[type="checkbox"] { width: auto; margin: 0; }
            .domain-legend { background: #e8f5e8; padding: 15px; border-radius: 6px; margin: 15px 0; }
            .legend-item { display: flex; align-items: center; margin: 5px 0; }
            .legend-color { width: 15px; height: 15px; margin-right: 10px; border-radius: 3px; }
            .action-buttons { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #eee; }
            .tabs { display: flex; margin-bottom: 20px; }
            .tab { padding: 10px 20px; background: #f1f1f1; border: 1px solid #ddd; cursor: pointer; }
            .tab.active { background: #007bff; color: white; }
            .tab-content { display: none; }
            .tab-content.active { display: block; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>📧🌐 Email + Website Валідація</h2>
              <p>Розумне порівняння доменів та валідація форматів</p>
            </div>
          
            <div class="form-section">
              <h3>📊 Налаштування діапазону</h3>
              <div class="form-row">
                <div class="form-group">
                  <label for="emailColumn">Стовпець з Email:</label>
                  <select id="emailColumn">
                    <option value="0">Оберіть стовпець...</option>
                    ${columnOptions}
                  </select>
                </div>
                <div class="form-group">
                  <label for="websiteColumn">Стовпець з Website:</label>
                  <select id="websiteColumn">
                    <option value="0">Оберіть стовпець...</option>
                    ${columnOptions}
                  </select>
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
          
            <div class="domain-legend">
              <h4>🎨 Система кольорів для порівняння доменів:</h4>
              <div class="legend-item">
                <div class="legend-color" style="background: #4CAF50;"></div>
                <span><strong>Зелений:</strong> Домени повністю співпадають (example@company.com ↔ https://company.com)</span>
              </div>
              <div class="legend-item">
                <div class="legend-color" style="background: #FFB300;"></div>
                <span><strong>Жовтий:</strong> Часткова невідповідність, схожі домени (example@company.com ↔ https://shop.company.com)</span>
              </div>
              <div class="legend-item">
                <div class="legend-color" style="background: #F44336;"></div>
                <span><strong>Червоний:</strong> Домени повністю різні (example@company.com ↔ https://different.net)</span>
              </div>
            </div>
          
            <div class="tabs">
              <div class="tab active" onclick="switchTab('email')">📧 Email правила</div>
              <div class="tab" onclick="switchTab('website')">🌐 Website правила</div>
              <div class="tab" onclick="switchTab('domain')">🔗 Порівняння доменів</div>
            </div>
          
            <div id="email-tab" class="tab-content active">
              <div class="form-section">
                <h3>📧 Правила валідації Email</h3>
                <div class="rules-container">
                  ${Object.entries(settings.emailRules).map(([key, rule]) => `
                    <div class="rule-item">
                      <div class="rule-info">
                        <div class="rule-name">${rule.name}</div>
                        <div class="rule-desc">${rule.description}</div>
                      </div>
                      <div class="rule-controls">
                        <span class="severity-badge severity-${rule.severity || 'warning'}">${(rule.severity || 'warning').toUpperCase()}</span>
                        <div class="color-indicator" style="background-color: ${rule.color}"></div>
                        <div class="checkbox-container">
                          <input type="checkbox" id="email_rule_${key}" ${rule.enabled ? 'checked' : ''}>
                          <label for="email_rule_${key}">Увімкнено</label>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          
            <div id="website-tab" class="tab-content">
              <div class="form-section">
                <h3>🌐 Правила валідації Website</h3>
                <div class="rules-container">
                  ${Object.entries(settings.websiteRules).map(([key, rule]) => `
                    <div class="rule-item">
                      <div class="rule-info">
                        <div class="rule-name">${rule.name}</div>
                        <div class="rule-desc">${rule.description}</div>
                      </div>
                      <div class="rule-controls">
                        <span class="severity-badge severity-${rule.severity || 'warning'}">${(rule.severity || 'warning').toUpperCase()}</span>
                        <div class="color-indicator" style="background-color: ${rule.color}"></div>
                        <div class="checkbox-container">
                          <input type="checkbox" id="website_rule_${key}" ${rule.enabled ? 'checked' : ''}>
                          <label for="website_rule_${key}">Увімкнено</label>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          
            <div id="domain-tab" class="tab-content">
              <div class="form-section">
                <h3>🔗 Правила порівняння доменів</h3>
                <div class="rules-container">
                  ${Object.entries(settings.domainRules).map(([key, rule]) => `
                    <div class="rule-item">
                      <div class="rule-info">
                        <div class="rule-name">${rule.name}</div>
                        <div class="rule-desc">${rule.description}</div>
                      </div>
                      <div class="rule-controls">
                        <span class="severity-badge severity-${rule.severity || 'warning'}">${(rule.severity || 'warning').toUpperCase()}</span>
                        <div class="color-indicator" style="background-color: ${rule.color}"></div>
                        <div class="checkbox-container">
                          <input type="checkbox" id="domain_rule_${key}" ${rule.enabled ? 'checked' : ''}>
                          <label for="domain_rule_${key}">Увімкнено</label>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          
            <div class="action-buttons">
              <button class="btn btn-success" onclick="runValidation()">🚀 Запустити валідацію</button>
              <button class="btn btn-primary" onclick="previewValidation()">👁️ Попередній перегляд</button>
              <button class="btn btn-warning" onclick="resetToDefaults()">🔄 Скинути до дефолту</button>
              <button class="btn btn-secondary" onclick="google.script.host.close()">❌ Закрити</button>
            </div>
          </div>
        
          <script>
            function switchTab(tabName) {
              document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
              });
              document.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
              });
            
              document.getElementById(tabName + '-tab').classList.add('active');
              event.target.classList.add('active');
            }
          
            function gatherSettings() {
              const emailColumn = parseInt(document.getElementById('emailColumn').value) || 0;
              const websiteColumn = parseInt(document.getElementById('websiteColumn').value) || 0;
              const startRow = parseInt(document.getElementById('startRow').value) || 2;
              const endRow = parseInt(document.getElementById('endRow').value) || 0;
            
              try {
                const emailRules = ${JSON.stringify(settings.emailRules || DEFAULT_EMAIL_VALIDATION_RULES)};
                const websiteRules = ${JSON.stringify(settings.websiteRules || DEFAULT_WEBSITE_VALIDATION_RULES)};
                const domainRules = ${JSON.stringify(settings.domainRules || DEFAULT_DOMAIN_COMPARISON_RULES)};
              
                if (emailRules && typeof emailRules === 'object') {
                  Object.keys(emailRules).forEach(key => {
                    const checkbox = document.getElementById('email_rule_' + key);
                    if (checkbox) {
                      emailRules[key].enabled = checkbox.checked;
                    }
                  });
                }
              
                if (websiteRules && typeof websiteRules === 'object') {
                  Object.keys(websiteRules).forEach(key => {
                    const checkbox = document.getElementById('website_rule_' + key);
                    if (checkbox) {
                      websiteRules[key].enabled = checkbox.checked;
                    }
                  });
                }
              
                if (domainRules && typeof domainRules === 'object') {
                  Object.keys(domainRules).forEach(key => {
                    const checkbox = document.getElementById('domain_rule_' + key);
                    if (checkbox) {
                      domainRules[key].enabled = checkbox.checked;
                    }
                  });
                }
              
                return {
                  emailColumn: emailColumn,
                  websiteColumn: websiteColumn,
                  startRow: startRow,
                  endRow: endRow,
                  emailRules: emailRules || {},
                  websiteRules: websiteRules || {},
                  domainRules: domainRules || {}
                };
              } catch (e) {
                console.error('Помилка збору налаштувань:', e);
                alert('❌ Помилка при зборі налаштувань');
                return null;
              }
            }
          
            function runValidation() {
              try {
                const validationSettings = gatherSettings();
              
                if (!validationSettings) {
                  return;
                }
              
                if (validationSettings.emailColumn === 0 || validationSettings.websiteColumn === 0) {
                  alert('⚠️ Будь ласка, виберіть обидва стовпці (Email та Website)');
                  return;
                }
              
                if (validationSettings.emailColumn === validationSettings.websiteColumn) {
                  alert('⚠️ Email та Website стовпці повинні бути різними');
                  return;
                }
              
                if (validationSettings.startRow < 1) {
                  alert('⚠️ Початковий рядок повинен бути не менше 1');
                  return;
                }
              
                google.script.run
                  .withSuccessHandler(function(result) {
                    try {
                      const stats = result.stats;
                      let message = '✅ Email+Website валідацію завершено!\\n\\n';
                      message += '📊 РЕЗУЛЬТАТИ:\\n';
                      message += \`• Оброблено пар: \${stats.processedPairs || 0}\\n\`;
                      message += \`• Валідних: \${stats.validPairs || 0}\\n\`;
                      message += \`• Невалідних: \${stats.invalidPairs || 0}\\n\`;
                      message += \`• Якість даних: \${stats.qualityScore || 0}%\\n\\n\`;
                    
                      if (stats.severityStats) {
                        message += '🚨 ЗА РІВНЕМ СЕРЙОЗНОСТІ:\\n';
                        if (stats.severityStats.critical > 0) message += \`• 🔴 Критичні: \${stats.severityStats.critical}\\n\`;
                        if (stats.severityStats.error > 0) message += \`• ❌ Помилки: \${stats.severityStats.error}\\n\`;
                        if (stats.severityStats.warning > 0) message += \`• ⚠️ Попередження: \${stats.severityStats.warning}\\n\`;
                        if (stats.severityStats.info > 0) message += \`• ℹ️ Інформаційні: \${stats.severityStats.info}\\n\`;
                        if (stats.severityStats.success > 0) message += \`• ✅ Валідні: \${stats.severityStats.success}\\n\`;
                      }
                    
                      message += '\\n🎨 КОЛЬОРИ:\\n';
                      message += '• 🔴 Червоний = домени не співпадають\\n';
                      message += '• 🟡 Жовтий = часткова невідповідність\\n';
                      message += '• 🟢 Зелений = домени співпадають\\n';
                    
                      alert(message);
                      google.script.host.close();
                    } catch (e) {
                      console.error('Помилка обробки результату:', e);
                      alert('✅ Валідацію завершено! Перевірте підсвітку на аркуші.');
                      google.script.host.close();
                    }
                  })
                  .withFailureHandler(function(error) {
                    console.error('Помилка валідації:', error);
                    alert('❌ Помилка валідації: ' + (error.message || error.toString()));
                  })
                  .runEmailWebsiteValidationWithSettings(validationSettings);
              } catch (e) {
                console.error('Помилка запуску валідації:', e);
                alert('❌ Помилка запуску валідації: ' + e.message);
              }
            }
          
            function previewValidation() {
              alert('👁️ Попередній перегляд буде реалізований в наступній версії');
            }
          
            function resetToDefaults() {
              if (confirm('🔄 Скинути всі налаштування до значень за замовчуванням?')) {
                google.script.run
                  .withSuccessHandler(function() {
                    alert('✅ Налаштування скинуто до дефолту');
                    google.script.host.close();
                  })
                  .withFailureHandler(function(error) {
                    alert('❌ Помилка: ' + error.message);
                  })
                  .resetEmailWebsiteValidationSettings();
              }
            }
          </script>
        </body>
      </html>
    `).setWidth(900).setHeight(750);
    ui.showModalDialog(html, '📧🌐 Email + Website Валідація');
  
  } catch (error) {
    console.error('Помилка показу діалогу email+website:', error);
    SpreadsheetApp.getUi().alert(
      '❌ Помилка',
      'Не вдалося відкрити діалог валідації: ' + error.message,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  }
}
function quickEmailWebsiteValidation() {
  try {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt(
      '⚡ Швидка валідація Email+Website',
      'Введіть номери стовпців через кому (наприклад: 2,3 для стовпців B і C):\\nПерший - Email, другий - Website:',
      ui.ButtonSet.OK_CANCEL
    );
    if (response.getSelectedButton() === ui.Button.OK) {
      const input = response.getResponseText().trim();
      if (!input) {
        ui.alert('❌ Помилка', 'Не введено номери стовпців', ui.ButtonSet.OK);
        return;
      }
      const columns = input.split(',').map(col => parseInt(col.trim())).filter(col => !isNaN(col) && col > 0);
      if (columns.length < 2) {
        ui.alert('❌ Помилка', 'Потрібно вказати два стовпці (Email та Website)', ui.ButtonSet.OK);
        return;
      }
      const settings = getEmailWebsiteValidationSettings();
      const validationSettings = {
        emailColumn: columns[0],
        websiteColumn: columns[1],
        startRow: 2,
        endRow: 0,
        emailRules: settings.emailRules,
        websiteRules: settings.websiteRules,
        domainRules: settings.domainRules
      };
      const result = runEmailWebsiteValidationWithSettings(validationSettings);
      if (result.success) {
        ui.alert(
          '✅ Швидка валідація завершена',
          `Оброблено: ${result.stats.processedPairs} пар\\nВалідних: ${result.stats.validPairs}\\nЯкість: ${result.stats.qualityScore}%\\n\\n🎨 Перевірте кольори:\\n🔴 = домени не співпадають\\n🟡 = часткова невідповідність\\n🟢 = домени співпадають`,
          ui.ButtonSet.OK
        );
      }
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Швидка валідація не вдалась: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}
function createDomainReport() {
  try {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt(
      '📊 Звіт по доменах',
      'Введіть номери стовпців Email та Website через кому (наприклад: 2,3):',
      ui.ButtonSet.OK_CANCEL
    );
    if (response.getSelectedButton() === ui.Button.OK) {
      const input = response.getResponseText().trim();
      const columns = input.split(',').map(col => parseInt(col.trim())).filter(col => !isNaN(col) && col > 0);
    
      if (columns.length < 2) {
        ui.alert('❌ Помилка', 'Потрібно вказати два стовпці', ui.ButtonSet.OK);
        return;
      }
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      const lastRow = sheet.getLastRow();
      const emailRange = sheet.getRange(2, columns[0], lastRow - 1, 1);
      const websiteRange = sheet.getRange(2, columns[1], lastRow - 1, 1);
    
      const emailValues = emailRange.getValues();
      const websiteValues = websiteRange.getValues();
    
      const domainStats = {
        exact: 0,
        partial: 0,
        different: 0,
        invalid: 0,
        personal: 0,
        suspiciousTLD: 0,
        examples: { exact: [], partial: [], different: [] }
      };
    
      for (let i = 0; i < emailValues.length; i++) {
        const email = emailValues[i][0];
        const website = websiteValues[i][0];
      
        if (email && website) {
          const comparison = compareDomains(email, website);
          const emailDomain = extractMainDomain(email);
          const isPersonal = PERSONAL_EMAIL_DOMAINS.some(d => emailDomain.endsWith(d));
          const isSuspicious = SUSPICIOUS_TLDS.some(tld => emailDomain.endsWith(tld));
        
          if (isPersonal) domainStats.personal++;
          if (isSuspicious) domainStats.suspiciousTLD++;
        
          if (comparison.match === 'exact') {
            domainStats.exact++;
            if (domainStats.examples.exact.length < 3) {
              domainStats.examples.exact.push(`${email} ↔ ${website}`);
            }
          } else if (comparison.match === 'partial' || comparison.match === 'similar') {
            domainStats.partial++;
            if (domainStats.examples.partial.length < 3) {
              domainStats.examples.partial.push(`${email} ↔ ${website} (${comparison.similarity}%)`);
            }
          } else {
            domainStats.different++;
            if (domainStats.examples.different.length < 3) {
              domainStats.examples.different.push(`${email} ↔ ${website}`);
            }
          }
        } else {
          domainStats.invalid++;
        }
      }
    
      const total = domainStats.exact + domainStats.partial + domainStats.different;
      let report = `📊 ЗВІТ ПО ДОМЕНАХ\\n\\n`;
      report += `📈 СТАТИСТИКА:\\n`;
      report += `• ✅ Точні відповідності: ${domainStats.exact} (${Math.round(domainStats.exact/total*100)}%)\\n`;
      report += `• ⚠️ Часткові відповідності: ${domainStats.partial} (${Math.round(domainStats.partial/total*100)}%)\\n`;
      report += `• ❌ Різні домени: ${domainStats.different} (${Math.round(domainStats.different/total*100)}%)\\n`;
      report += `• 🚫 Невалідні записи: ${domainStats.invalid}\\n`;
      report += `• 📧 Особисті пошти: ${domainStats.personal}\\n`;
      report += `• ⚠️ RU/BY TLD: ${domainStats.suspiciousTLD}\\n\\n`;
    
      if (domainStats.examples.exact.length > 0) {
        report += `✅ ПРИКЛАДИ ТОЧНИХ ВІДПОВІДНОСТЕЙ:\\n`;
        domainStats.examples.exact.forEach(example => report += `• ${example}\\n`);
        report += `\\n`;
      }
    
      if (domainStats.examples.partial.length > 0) {
        report += `⚠️ ПРИКЛАДИ ЧАСТКОВИХ ВІДПОВІДНОСТЕЙ:\\n`;
        domainStats.examples.partial.forEach(example => report += `• ${example}\\n`);
        report += `\\n`;
      }
    
      if (domainStats.examples.different.length > 0) {
        report += `❌ ПРИКЛАДИ РІЗНИХ ДОМЕНІВ:\\n`;
        domainStats.examples.different.forEach(example => report += `• ${example}\\n`);
      }
    
      ui.alert('📊 Звіт по доменах', report, ui.ButtonSet.OK);
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Не вдалося створити звіт: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}
function clearEmailWebsiteHighlighting() {
  try {
    const ui = SpreadsheetApp.getUi();
    const response = ui.alert(
      '🧹 Очищення підсвітки Email+Website',
      'Очистити підсвітку з поточного аркуша?',
      ui.ButtonSet.YES_NO
    );
  
    if (response === ui.Button.YES) {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      const range = sheet.getDataRange();
    
      range.setBackground(null);
    
      ui.alert('✅ Успіх', 'Підсвітку Email+Website очищено!', ui.ButtonSet.OK);
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Не вдалося очистити: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}
function resetEmailWebsiteValidationSettings() {
  try {
    const properties = PropertiesService.getScriptProperties();
    properties.deleteProperty('emailWebsiteValidationSettings');
    properties.deleteProperty('lastEmailWebsiteValidationStats');
  
    return true;
  } catch (error) {
    console.error('Помилка скидання налаштувань email+website:', error);
    return false;
  }
}
function showEmailWebsiteValidationHelp() {
  const message = `📧🌐 ДОВІДКА EMAIL + WEBSITE ВАЛІДАЦІЇ
🎯 ОСНОВНА ФУНКЦІЯ:
Одночасна валідація email адрес та веб-сайтів з розумним порівнянням доменів
🎨 СИСТЕМА КОЛЬОРІВ:
🔴 ЧЕРВОНИЙ - домени повністю різні
   Приклад: john@company.com ↔ https://different.net
🟡 ЖОВТИЙ - часткова невідповідність доменів
   Приклади:
   • john@company.com ↔ https://shop.company.com
   • john@company.com ↔ https://company.org
🟢 ЗЕЛЕНИЙ - домени повністю співпадають
   Приклад: john@company.com ↔ https://company.com
🔵 СИНИЙ - Особиста пошта (Gmail, Yahoo)
🟠 ПОМАРАНЧЕВИЙ - RU/BY TLD (підозрілий)
📧 EMAIL ПРАВИЛА:
• Невірний формат (відсутність @, неправильна структура)
• Багато помилок в одному email (множинні проблеми)
• Підозрілий домен (числа, дивні символи)
• Особиста пошта (Gmail, Yandex тощо)
• Підозрілий TLD (.ru, .by)
• Множинні крапки (.., ...)
• Заборонені символи
• Занадто довгий email (>254 символи)
🌐 WEBSITE ПРАВИЛА:
• Невірний формат URL
• Відсутній протокол (http://)
• Невірний домен
• RU/BY TLD сайту
• Особиста пошта як сайт
🔗 РОЗУМНЕ ПОРІВНЯННЯ:
• Автоматичне витягування доменів
• Ігнорування www. та протоколів
• Алгоритм схожості доменів
• Підтримка субдоменів
⚡ ШВИДКІ ДІЇ:
• Швидка валідація: введіть номери стовпців
• Автовиправлення: додає протоколи, виправляє регістр
• Звіт по доменах: детальна статистика співпадінь
🔧 АВТОВИПРАВЛЕННЯ:
• Додавання https:// до сайтів
• Приведення email до нижнього регістру
• Видалення зайвих пробілів
• Виправлення www. дублікатів
💡 ПОРАДИ:
1. Використовуйте для перевірки відповідності контактних даних
2. Червоні підсвітки потребують уваги - можливо неправильні дані
3. Жовті - перевірте чи це субдомени чи помилки
4. Синій - особисті пошти, можливо не корпоративні
5. Помаранчевий - перевірте на геополітику (RU/BY)
6. Запускайте звіт по доменах для загальної картини
❓ TROUBLESHOOTING:
• Якщо багато червоних - перевірте правильність даних
• Для великих файлів - використовуйте діапазони
• При помилках - перевірте формат стовпців`;
  SpreadsheetApp.getUi().alert(
    '❓ Довідка Email+Website валідації',
    message,
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}
function quickEmailValidation() {
  try {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt(
      '📧 Швидка валідація Email',
      'Введіть номер стовпця з email (наприклад: 2 для стовпця B):',
      ui.ButtonSet.OK_CANCEL
    );
    if (response.getSelectedButton() === ui.Button.OK) {
      const columnNum = parseInt(response.getResponseText().trim());
    
      if (!columnNum || columnNum < 1) {
        ui.alert('❌ Помилка', 'Некоректний номер стовпця', ui.ButtonSet.OK);
        return;
      }
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      const lastRow = sheet.getLastRow();
      const range = sheet.getRange(2, columnNum, lastRow - 1, 1);
      const values = range.getValues();
      const backgrounds = range.getBackgrounds();
      const settings = getEmailWebsiteValidationSettings();
      let validCount = 0;
      let totalCount = 0;
      for (let i = 0; i < values.length; i++) {
        const email = values[i][0];
        if (email && String(email).trim()) {
          totalCount++;
          const result = validateEmailField(email, settings.emailRules);
        
          if (result.isValid) {
            validCount++;
            backgrounds[i][0] = null;
          } else {
            const rule = settings.emailRules[result.reason];
            if (rule && rule.enabled) {
              backgrounds[i][0] = rule.color;
            }
          }
        }
      }
      range.setBackgrounds(backgrounds);
      const quality = totalCount > 0 ? Math.round((validCount / totalCount) * 100) : 0;
      ui.alert(
        '✅ Email валідація завершена',
        `Оброблено: ${totalCount} email\\nВалідних: ${validCount}\\nЯкість: ${quality}%`,
        ui.ButtonSet.OK
      );
    }
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', 'Валідація email не вдалась: ' + error.message, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}
const EMAIL_WEBSITE_FUNCTIONS = {
  showEmailWebsiteValidationDialog,
  quickEmailWebsiteValidation,
  createDomainReport,
  clearEmailWebsiteHighlighting,
  showEmailWebsiteValidationHelp,
  quickEmailValidation,
  getEmailWebsiteValidationSettings,
  saveEmailWebsiteValidationSettings,
  resetEmailWebsiteValidationSettings,
  getLastEmailWebsiteValidationStats,
  validateEmailField,
  validateWebsiteField,
  validateEmailWebsitePair,
  runEmailWebsiteValidationWithSettings,
  extractMainDomain,
  compareDomains,
  calculateDomainSimilarity
};
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EMAIL_WEBSITE_FUNCTIONS;
}
