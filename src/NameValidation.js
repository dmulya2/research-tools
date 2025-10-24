// ==================== ОСНОВНІ ФУНКЦІЇ ====================
function showAdvancedNameValidationDialog() {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const columns = getAvailableColumns(sheet);
    const htmlContent = createAdvancedNameValidationHtml(columns);
    const htmlOutput = HtmlService.createHtmlOutput(htmlContent)
      .setWidth(950)
      .setHeight(850);
    SpreadsheetApp.getUi().showModalDialog(htmlOutput, '👥 Розширена валідація імен та мейлів');
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Помилка', `Не вдалося відкрити діалог: ${error.message}`, SpreadsheetApp.getUi().ButtonSet.OK);
  }
}
function getAvailableColumns(sheet) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  return headers.map((header, index) => ({
    index: index + 1,
    name: header.toString().trim(),
    letter: String.fromCharCode(65 + index)
  })).filter(col => col.name.length > 0);
}
// ==================== ПОКРАЩЕНІ ВАЛІДАЦІЙНІ ФУНКЦІЇ ====================
function isValidEmailFormat(email) {
  // Покращений regex для email: підтримує більше символів, але не надто строгий
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email);
}
function isSuspiciousDomain(domain) {
  const suspiciousDomains = [
    'tempmail.org', '10minutemail.com', 'guerrillamail.com', 'mailinator.com',
    'test.com', 'example.com', 'domain.com', 'email.com', 'mail.com',
    'temp.com', 'fake.com', 'trash.com', 'yopmail.com', 'throwaway.email',
    // Додано більше тимчасових доменів
    'maildrop.cc', 'sharklasers.com', 'getnada.com', 'tempmail.co', 'dispostable.com'
  ];
  return suspiciousDomains.includes(domain.toLowerCase()) ||
         domain.includes('temp') || domain.includes('test') || domain.includes('fake') ||
         domain.includes('mail') && domain.includes('temp') || domain.length < 3;
}
function checkAdvancedNameFormat(firstName, lastName) {
  const issues = [];
 
  // Перевірка капіталізації
  if (firstName !== capitalizeFirstLetter(firstName.toLowerCase())) {
    if (!isComplexCapitalization(firstName)) {
      issues.push('First name capitalization');
    }
  }
 
  if (lastName !== capitalizeFirstLetter(lastName.toLowerCase())) {
    if (!isComplexCapitalization(lastName)) {
      issues.push('Last name capitalization');
    }
  }
 
  // Перевірка пробілів та дефісів
  if (firstName.includes('  ') || lastName.includes('  ')) {
    issues.push('Multiple spaces');
  }
 
  if (firstName.includes('--') || lastName.includes('--')) {
    issues.push('Multiple hyphens');
  }
 
  // НОВА ПЕРЕВІРКА: надто короткі імена
  if (firstName.length === 1 || lastName.length === 1) {
    issues.push('Ultra short names');
  }
 
  // НОВА ПЕРЕВІРКА: подвійні імена без правильного розділення
  if ((firstName.includes('-') && !firstName.match(/^[A-Z][a-z]+-[A-Z][a-z]+$/)) ||
      (lastName.includes('-') && !lastName.match(/^[A-Z][a-z]+-[A-Z][a-z]+$/))) {
    issues.push('Improper double name format');
  }
 
  // ДОДАНО: перевірка апострофів та крапок
  if ((firstName.includes("'") && !firstName.match(/^[A-Z][a-z]+'[A-Z][a-z]+$/)) ||
      (lastName.includes("'") && !lastName.match(/^[A-Z][a-z]+'[A-Z][a-z]+$/))) {
    issues.push('Improper apostrophe usage');
  }
 
  if ((firstName.includes(".") && !firstName.match(/^[A-Z]\.[A-Z][a-z]+$/)) ||
      (lastName.includes(".") && !lastName.match(/^[A-Z]\.[A-Z][a-z]+$/))) {
    issues.push('Improper dot usage');
  }
 
  return issues;
}
function isComplexCapitalization(name) {
  const complexPatterns = [
    /^Mc[A-Z][a-z]+$/, // McDonald, McKenzie
    /^Mac[A-Z][a-z]+$/, // MacDonald, MacArthur
    /^O'[A-Z][a-z]+$/, // O'Connor, O'Brien
    /^[A-Z][a-z]+-[A-Z][a-z]+$/, // Jean-Pierre, Mary-Jane
    /^[a-z]+ [A-Z][a-z]+$/, // van Der, de La
    /^[A-Z][a-z]+ [A-Z][a-z]+$/ // Von Neumann, Da Vinci
  ];
 
  return complexPatterns.some(pattern => pattern.test(name));
}
function checkAdvancedSuspiciousNames(firstName, lastName) {
  const suspicious = [
    'test', 'admin', 'user', 'demo', 'sample', 'example',
    'firstname', 'lastname', 'name', 'xxx', 'yyy', 'zzz',
    'null', 'undefined', 'none', 'empty', 'blank',
    'default', 'temp', 'temporary', 'placeholder', 'fake',
    'asdf', 'qwerty', 'abcd', '1234', 'unknown', 'anonymous',
    'person', 'human', 'individual', 'client', 'customer',
    // ДОДАНО: більше підозрілих слів
    'bot', 'spam', 'fakeuser', 'john.doe', 'jane.doe', 'no.reply'
  ];
 
  const firstLower = firstName.toLowerCase();
  const lastLower = lastName.toLowerCase();
 
  const hasSuspiciousWords = suspicious.some(word =>
    firstLower.includes(word) || lastLower.includes(word)
  );
 
  const sameNames = firstName.toLowerCase() === lastName.toLowerCase();
  const hasNumbers = /\d/.test(firstName) || /\d/.test(lastName);
  const repeatedChars = /(.)\1{3,}/.test(firstName) || /(.)\1{3,}/.test(lastName);
 
  const keyboardSequences = ['qwerty', 'asdf', 'zxcv', 'abcd', '1234'];
  const hasKeyboardSequence = keyboardSequences.some(seq =>
    firstLower.includes(seq) || lastLower.includes(seq)
  );
 
  const tooShort = firstName.length === 1 || lastName.length === 1;
  const onlyVowels = /^[aeiouаеиіоуїє]+$/i.test(firstName) || /^[aeiouаеиіоуїє]+$/i.test(lastName);
  const onlyConsonants = /^[bcdfghjklmnpqrstvwxyzбвгджзйклмнпрстфхцчшщь]+$/i.test(firstName) ||
                        /^[bcdfghjklmnpqrstvwxyzбвгджзйклмнпрстфхцчшщь]+$/i.test(lastName);
 
  return hasSuspiciousWords || sameNames || hasNumbers || repeatedChars ||
         hasKeyboardSequence || tooShort || onlyVowels || onlyConsonants;
}
// ==================== ПОКРАЩЕНА ФУНКЦІЯ: ПЕРЕВІРКА LINKEDIN ====================
function extractLinkedInName(linkedinUrl) {
  if (!linkedinUrl || !linkedinUrl.includes('linkedin.com/in/')) {
    return { firstName: '', lastName: '', username: '' };
  }
 
  try {
    // Витягуємо username з URL
    const match = linkedinUrl.match(/linkedin\.com\/in\/([^/?#]+)/);
    if (!match) return { firstName: '', lastName: '', username: '' };
   
    const username = match[1].toLowerCase().replace(/[-_]/g, ' ');
   
    // Покращені паттерни для розпізнавання імен в LinkedIn URL
    const patterns = [
      // Повне ім'я та прізвище: john-smith, mary-jane-watson
      /^([a-z]+)\s+([a-z]+)(?:\s+[a-z0-9]+)*$/,
      // Ім'я, прізвище з ініціалом: john-s, mary-k
      /^([a-z]+)\s+([a-z])(?:\s+[a-z0-9]+)*$/,
      // Ім'я та прізвище без розділювача: johnsmith
      /^([a-z]{2,})\s*([a-z]{2,})$/,
      // Тільки прізвище: smith, johnson
      /^([a-z]+)$/
    ];
   
    let firstName = '';
    let lastName = '';
   
    // Спробуємо розпарсити різні формати з покращеною логікою
    const parts = username.split(/\s+/).filter(part => part && !/^\d+$/.test(part));
    if (parts.length >= 2) {
      firstName = capitalizeFirstLetter(parts[0]);
      lastName = parts.slice(1).map(p => capitalizeFirstLetter(p)).join(' ');
    } else if (parts.length === 1) {
      // Можливо це прізвище, або повне ім'я
      lastName = capitalizeFirstLetter(parts[0]);
      // Спроба розділити суцільне
      const commonFirstNames = [
        'john', 'james', 'robert', 'michael', 'william', 'david', 'richard', 'joseph',
        'thomas', 'christopher', 'charles', 'daniel', 'matthew', 'anthony', 'mark',
        'donald', 'steven', 'paul', 'andrew', 'joshua', 'kenneth', 'kevin', 'brian',
        'george', 'timothy', 'ronald', 'jason', 'edward', 'jeffrey', 'ryan', 'jacob',
        'gary', 'nicholas', 'eric', 'jonathan', 'stephen', 'larry', 'justin', 'scott',
        'brandon', 'benjamin', 'samuel', 'gregory', 'alexander', 'patrick', 'frank',
        'mary', 'patricia', 'jennifer', 'linda', 'elizabeth', 'barbara', 'susan',
        'jessica', 'sarah', 'karen', 'nancy', 'lisa', 'betty', 'helen', 'sandra',
        'donna', 'carol', 'ruth', 'sharon', 'michelle', 'laura', 'sarah', 'kimberly',
        'deborah', 'dorothy', 'lisa', 'nancy', 'karen', 'betty', 'helen', 'sandra',
        'anna', 'rebecca', 'katherine', 'amanda', 'stephanie', 'carolyn', 'christine'
      ];
     
      for (const name of commonFirstNames) {
        if (parts[0].startsWith(name) && parts[0].length > name.length + 1) {
          firstName = capitalizeFirstLetter(name);
          lastName = capitalizeFirstLetter(parts[0].substring(name.length));
          break;
        }
      }
    }
   
    return { firstName, lastName, username: match[1] };
  } catch (error) {
    console.log('Помилка парсингу LinkedIn URL:', error);
    return { firstName: '', lastName: '', username: '' };
  }
}
function checkLinkedInNameMatch(firstName, lastName, linkedinUrl) {
  if (!linkedinUrl) {
    return { isMatch: true, issues: [] }; // Немає LinkedIn - немає проблем
  }
 
  const linkedinData = extractLinkedInName(linkedinUrl);
  if (!linkedinData.firstName && !linkedinData.lastName) {
    return { isMatch: false, issues: ['Cannot parse LinkedIn name'] };
  }
 
  const issues = [];
 
  // Нормалізуємо імена для порівняння
  const normalizeForComparison = (name) => {
    return name.toLowerCase()
      .replace(/[^a-z]/g, '')
      .replace(/^(mc|mac|o')/i, ''); // Видаляємо префікси для порівняння
  };
 
  const firstNorm = normalizeForComparison(firstName);
  const lastNorm = normalizeForComparison(lastName);
  const linkedinFirstNorm = normalizeForComparison(linkedinData.firstName);
  const linkedinLastNorm = normalizeForComparison(linkedinData.lastName);
 
  // Перевірка відповідності імені
  if (linkedinData.firstName && !checkNameSimilarity(firstNorm, linkedinFirstNorm)) {
    issues.push(`First name mismatch: "${firstName}" vs LinkedIn "${linkedinData.firstName}"`);
  }
 
  // Перевірка відповідності прізвища
  if (linkedinData.lastName && !checkNameSimilarity(lastNorm, linkedinLastNorm)) {
    issues.push(`Last name mismatch: "${lastName}" vs LinkedIn "${linkedinData.lastName}"`);
  }
 
  return {
    isMatch: issues.length === 0,
    issues: issues,
    linkedinName: `${linkedinData.firstName} ${linkedinData.lastName}`.trim()
  };
}
function checkNameSimilarity(name1, name2) {
  if (!name1 || !name2) return false;
 
  // Точний збіг
  if (name1 === name2) return true;
 
  // Один з них є підрядком іншого
  if (name1.includes(name2) || name2.includes(name1)) return true;
 
  // Перевірка на ініціали
  if (name1.length === 1 || name2.length === 1) {
    return name1[0] === name2[0];
  }
 
  // Покращена схожість: поріг 85% + перевірка на middle names
  const similarity = calculateStringSimilarity(name1, name2);
  if (similarity > 0.85) return true;
 
  // ДОДАНО: перевірка з ігноруванням middle initials
  const name1Parts = name1.split(' ').filter(p => p.length > 1);
  const name2Parts = name2.split(' ').filter(p => p.length > 1);
  if (name1Parts.length > 0 && name2Parts.length > 0) {
    return name1Parts.some(p1 => name2Parts.some(p2 => calculateStringSimilarity(p1, p2) > 0.85));
  }
 
  return false;
}
function calculateStringSimilarity(str1, str2) {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
 
  if (longer.length === 0) return 1.0;
 
  const editDistance = levenshteinDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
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
// ==================== ПОКРАЩЕНИЙ АНАЛІЗ ПОДВІЙНИХ ІМЕН ====================
function analyzeDoubleNames(firstName, lastName) {
  const analysis = {
    hasDoubleNames: false,
    issues: [],
    patterns: []
  };
 
  // Перевірка подвійних імен
  const hasHyphensOrSpaces = firstName.includes('-') || firstName.includes(' ') ||
                             lastName.includes('-') || lastName.includes(' ');
 
  if (hasHyphensOrSpaces) {
    analysis.hasDoubleNames = true;
   
    // Аналіз частин імені
    const firstParts = firstName.split(/[\s\-]/).filter(p => p.length > 0);
    const lastParts = lastName.split(/[\s\-]/).filter(p => p.length > 0);
   
    // Перевірка першого імені
    firstParts.forEach((part, index) => {
      if (part.length < 2) {
        analysis.issues.push(`First name part ${index + 1} too short: "${part}"`);
      }
      if (part.charAt(0) !== part.charAt(0).toUpperCase()) {
        analysis.issues.push(`First name part ${index + 1} not capitalized: "${part}"`);
      }
      if (/\d/.test(part)) {
        analysis.issues.push(`First name part ${index + 1} contains numbers: "${part}"`);
      }
    });
   
    // Перевірка прізвища
    lastParts.forEach((part, index) => {
      if (part.length < 2) {
        analysis.issues.push(`Last name part ${index + 1} too short: "${part}"`);
      }
      if (part.charAt(0) !== part.charAt(0).toUpperCase()) {
        analysis.issues.push(`Last name part ${index + 1} not capitalized: "${part}"`);
      }
      if (/\d/.test(part)) {
        analysis.issues.push(`Last name part ${index + 1} contains numbers: "${part}"`);
      }
    });
   
    // Визначення паттернів
    if (firstName.includes('-')) analysis.patterns.push('Hyphenated first name');
    if (firstName.includes(' ')) analysis.patterns.push('Spaced first name');
    if (lastName.includes('-')) analysis.patterns.push('Hyphenated last name');
    if (lastName.includes(' ')) analysis.patterns.push('Spaced last name');
   
    // Перевірка на надмірну складність
    if (firstParts.length > 2) {
      analysis.issues.push(`Too many first name parts: ${firstParts.length}`);
    }
    if (lastParts.length > 2) {
      analysis.issues.push(`Too many last name parts: ${lastParts.length}`);
    }
  }
 
  return analysis;
}
function generateAdvancedEmailVariants(firstName, lastName, domain = 'company.com') {
  const firstClean = firstName.toLowerCase().replace(/[^a-z]/g, '');
  const lastClean = lastName.toLowerCase().replace(/[^a-z]/g, '');
  const firstTranslit = transliterateToLatin(firstClean);
  const lastTranslit = transliterateToLatin(lastClean);
 
  const variants = [
    `${firstTranslit}.${lastTranslit}@${domain}`,
    `${firstTranslit}${lastTranslit}@${domain}`,
    `${firstTranslit}_${lastTranslit}@${domain}`,
    `${firstTranslit}-${lastTranslit}@${domain}`,
    `${firstTranslit.charAt(0)}.${lastTranslit}@${domain}`,
    `${firstTranslit.charAt(0)}${lastTranslit}@${domain}`,
    `${firstTranslit}.${lastTranslit.charAt(0)}@${domain}`,
    `${lastTranslit}.${firstTranslit}@${domain}`,
    `${lastTranslit}${firstTranslit}@${domain}`,
    `${firstTranslit}${lastTranslit}2024@${domain}`,
    `${firstTranslit}${lastTranslit}01@${domain}`,
    `${firstTranslit}.${lastTranslit}1@${domain}`,
    // ДОДАНО: більше варіантів для кращої валідації
    `${firstClean}.${lastClean}@${domain}`,
    `${firstClean.charAt(0)}${lastClean}@${domain}`,
    `${firstTranslit}.${lastClean}@${domain}`
  ];
 
  return [...new Set(variants)].slice(0, 10);
}
// ==================== ДОПОМІЖНІ ФУНКЦІЇ ====================
function capitalizeFirstLetter(string) {
  if (!string) return string;
  return string.charAt(0).toUpperCase() + string.slice(1);
}
function transliterateToLatin(text) {
  const translitMap = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ye',
    'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k',
    'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's',
    'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh',
    'щ': 'shch', 'ь': '', 'ю': 'yu', 'я': 'ya'
  };
 
  return text.split('').map(char => translitMap[char] || char).join('');
}
function highlightCell(sheet, row, col, color) {
  if (!sheet || !row || !col || !color) return;
  try {
    sheet.getRange(row, col).setBackground(color);
  } catch (error) {
    console.log(`Помилка підсвічування: ${error.message}`);
  }
}
// ==================== ОСНОВНА ФУНКЦІЯ ВАЛІДАЦІЇ З LINKEDIN ====================
function runCompleteValidation(options) {
  const sheet = SpreadsheetApp.getActiveSheet();
 
  if (!options.firstNameColumn || !options.lastNameColumn) {
    throw new Error('Не вказано стовпці з іменами та прізвищами');
  }
 
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    throw new Error('Немає даних для валідації');
  }
 
  const columns = {
    firstName: options.firstNameColumn,
    lastName: options.lastNameColumn,
    email: options.emailColumn || null,
    linkedin: options.linkedinColumn || null // НОВА КОЛОНКА
  };
 
  clearFormattingWithColumns(options);
 
  const data = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
 
  const results = {
    total: data.length,
    totalErrors: 0,
    basicErrors: 0,
    emailErrors: 0,
    linkedinErrors: 0, // НОВЕ ПОЛЕ
    advancedAnalysis: true,
    emptyFields: 0,
    invalidChars: 0,
    formatIssues: 0,
    lengthIssues: 0,
    suspiciousEntries: 0,
    duplicates: 0,
    ultraShortNames: 0, // НОВЕ ПОЛЕ
    emailMismatches: 0,
    invalidEmails: 0,
    suspiciousDomains: 0,
    suggestions: 0,
    linkedinMismatches: 0, // НОВЕ ПОЛЕ
    doubleNames: 0,
    withPrefixes: 0,
    withSuffixes: 0,
    capitalizationIssues: 0,
    improperDoubleNames: 0 // НОВЕ ПОЛЕ
  };
 
  const seenNames = new Set();
  const emailDomains = new Map();
 
  data.forEach((row, index) => {
    const rowNum = index + 2;
    const firstName = row[columns.firstName - 1]?.toString().trim() || '';
    const lastName = row[columns.lastName - 1]?.toString().trim() || '';
    const email = columns.email ? (row[columns.email - 1]?.toString().trim() || '') : '';
    const linkedin = columns.linkedin ? (row[columns.linkedin - 1]?.toString().trim() || '') : '';
   
    let hasBasicError = false;
    let hasEmailError = false;
    let hasLinkedInError = false;
   
    // БАЗОВІ ПЕРЕВІРКИ
    if (options.checkEmpty && (!firstName || !lastName)) {
      if (!firstName) highlightCell(sheet, rowNum, columns.firstName, '#FFB6C1');
      if (!lastName) highlightCell(sheet, rowNum, columns.lastName, '#FFB6C1');
      results.emptyFields++;
      hasBasicError = true;
    }
   
    if (options.checkInvalid && (firstName || lastName)) {
      const invalidChars = /[^a-zA-Zа-яА-ЯіІїЇєЄ\-\s'\.]/;
      if (invalidChars.test(firstName) || invalidChars.test(lastName)) {
        if (invalidChars.test(firstName)) highlightCell(sheet, rowNum, columns.firstName, '#FF6B6B');
        if (invalidChars.test(lastName)) highlightCell(sheet, rowNum, columns.lastName, '#FF6B6B');
        results.invalidChars++;
        hasBasicError = true;
      }
    }
   
    // НОВА ПЕРЕВІРКА: надто короткі імена
    if (options.checkUltraShort && firstName && lastName) {
      if (firstName.length === 1 || lastName.length === 1) {
        if (firstName.length === 1) highlightCell(sheet, rowNum, columns.firstName, '#FFD700');
        if (lastName.length === 1) highlightCell(sheet, rowNum, columns.lastName, '#FFD700');
        results.ultraShortNames++;
        hasBasicError = true;
      }
    }
   
    if (options.checkLength && (firstName || lastName)) {
      if ((firstName && (firstName.length < 2 || firstName.length > 30)) ||
          (lastName && (lastName.length < 2 || lastName.length > 30))) {
        if (firstName && (firstName.length < 2 || firstName.length > 30)) {
          highlightCell(sheet, rowNum, columns.firstName, '#FFFF99');
        }
        if (lastName && (lastName.length < 2 || lastName.length > 30)) {
          highlightCell(sheet, rowNum, columns.lastName, '#FFFF99');
        }
        results.lengthIssues++;
        hasBasicError = true;
      }
    }
   
    if (options.checkFormat && firstName && lastName) {
      const formatIssues = checkAdvancedNameFormat(firstName, lastName);
      if (formatIssues.length > 0) {
        highlightCell(sheet, rowNum, columns.firstName, '#FFA500');
        highlightCell(sheet, rowNum, columns.lastName, '#FFA500');
        results.formatIssues++;
        hasBasicError = true;
      }
    }
   
    if (options.checkSuspicious && firstName && lastName) {
      if (checkAdvancedSuspiciousNames(firstName, lastName)) {
        highlightCell(sheet, rowNum, columns.firstName, '#87CEEB');
        highlightCell(sheet, rowNum, columns.lastName, '#87CEEB');
        results.suspiciousEntries++;
        hasBasicError = true;
      }
    }
   
    if (options.checkDuplicates && firstName && lastName) {
      const nameKey = `${firstName.toLowerCase()}_${lastName.toLowerCase()}`;
      if (seenNames.has(nameKey)) {
        highlightCell(sheet, rowNum, columns.firstName, '#FFE4B5');
        highlightCell(sheet, rowNum, columns.lastName, '#FFE4B5');
        results.duplicates++;
        hasBasicError = true;
      } else {
        seenNames.add(nameKey);
      }
    }
   
    // НОВА ПЕРЕВІРКА: LINKEDIN ВІДПОВІДНІСТЬ
    if (options.checkLinkedIn && columns.linkedin && linkedin && firstName && lastName) {
      const linkedinCheck = checkLinkedInNameMatch(firstName, lastName, linkedin);
      if (!linkedinCheck.isMatch) {
        highlightCell(sheet, rowNum, columns.firstName, '#FF69B4');
        highlightCell(sheet, rowNum, columns.lastName, '#FF69B4');
        if (columns.linkedin) {
          highlightCell(sheet, rowNum, columns.linkedin, '#FF69B4');
          // Додаємо коментар з детальною інформацією
          const comment = `LinkedIn невідповідність:\n${linkedinCheck.issues.join('\n')}\nЗнайдено в LinkedIn: "${linkedinCheck.linkedinName}"`;
          sheet.getRange(rowNum, columns.linkedin).setNote(comment);
        }
        results.linkedinMismatches++;
        hasLinkedInError = true;
      }
    }
   
    // ПЕРЕВІРКИ МЕЙЛІВ
    if (columns.email && email) {
      if (options.emailFormat) {
        if (!isValidEmailFormat(email)) {
          highlightCell(sheet, rowNum, columns.email, '#FF6B6B');
          results.invalidEmails++;
          hasEmailError = true;
        }
      }
     
      if (options.emailBasic || options.emailTranslit || options.emailPartial) {
        const emailAnalysis = analyzeEmailNameMatch(firstName, lastName, email, options);
        if (!emailAnalysis.isMatch && firstName && lastName) {
          highlightCell(sheet, rowNum, columns.email, '#DDA0DD');
          results.emailMismatches++;
          hasEmailError = true;
         
          if (options.emailSuggestions && emailAnalysis.suggestions.length > 0) {
            const range = sheet.getRange(rowNum, columns.email);
            const comment = 'Email пропозиції:\n' + emailAnalysis.suggestions.slice(0, 3).join('\n');
            range.setNote(comment);
            results.suggestions++;
          }
        }
      }
     
      if (options.emailDomains) {
        const domain = email.split('@')[1]?.toLowerCase();
        if (domain) {
          emailDomains.set(domain, (emailDomains.get(domain) || 0) + 1);
          if (isSuspiciousDomain(domain)) {
            highlightCell(sheet, rowNum, columns.email, '#98FB98');
            results.suspiciousDomains++;
            hasEmailError = true;
          }
        }
      }
    }
   
    // РОЗШИРЕНИЙ АНАЛІЗ
    if (firstName && lastName) {
      if (options.doubleNames) {
        const doubleNameAnalysis = analyzeDoubleNames(firstName, lastName);
        if (doubleNameAnalysis.hasDoubleNames) {
          results.doubleNames++;
          if (doubleNameAnalysis.issues.length > 0) {
            highlightCell(sheet, rowNum, columns.firstName, '#E6E6FA');
            highlightCell(sheet, rowNum, columns.lastName, '#E6E6FA');
            results.improperDoubleNames++;
           
            // Додаємо коментар з деталями проблем
            const comment = `Проблеми подвійних імен:\n${doubleNameAnalysis.issues.join('\n')}\nПаттерни: ${doubleNameAnalysis.patterns.join(', ')}`;
            sheet.getRange(rowNum, columns.firstName).setNote(comment);
          }
        }
      }
     
      if (options.prefixes || options.suffixes) {
        const prefixAnalysis = analyzePrefixesAndSuffixes(firstName, lastName);
        if (prefixAnalysis.hasPrefixes) {
          results.withPrefixes++;
          if (prefixAnalysis.issues.length > 0) {
            highlightCell(sheet, rowNum, columns.firstName, '#F0E68C');
            highlightCell(sheet, rowNum, columns.lastName, '#F0E68C');
          }
        }
        if (prefixAnalysis.hasSuffixes) {
          results.withSuffixes++;
        }
      }
     
      if (options.capitalization) {
        const capIssues = checkAdvancedCapitalization(firstName, lastName);
        if (capIssues.length > 0) {
          highlightCell(sheet, rowNum, columns.firstName, '#FFE4E1');
          highlightCell(sheet, rowNum, columns.lastName, '#FFE4E1');
          results.capitalizationIssues++;
        }
      }
    }
   
    if (hasBasicError) results.basicErrors++;
    if (hasEmailError) results.emailErrors++;
    if (hasLinkedInError) results.linkedinErrors++;
    if (hasBasicError || hasEmailError || hasLinkedInError) results.totalErrors++;
  });
 
  return results;
}
function analyzeEmailNameMatch(firstName, lastName, email, options) {
  if (!email.includes('@')) {
    return { isMatch: false, suggestions: [] };
  }
 
  const emailLocal = email.split('@')[0].toLowerCase();
  const domain = email.split('@')[1].toLowerCase();
 
  const firstClean = firstName.toLowerCase().replace(/[^a-zа-яіїє]/g, '');
  const lastClean = lastName.toLowerCase().replace(/[^a-zа-яіїє]/g, '');
 
  const firstTranslit = transliterateToLatin(firstClean);
  const lastTranslit = transliterateToLatin(lastClean);
 
  const combinations = [];
 
  if (options.emailBasic) {
    combinations.push(
      `${firstClean}.${lastClean}`,
      `${firstClean}${lastClean}`,
      `${lastClean}.${firstClean}`,
      `${lastClean}${firstClean}`
    );
  }
 
  if (options.emailTranslit) {
    combinations.push(
      `${firstTranslit}.${lastTranslit}`,
      `${firstTranslit}${lastTranslit}`,
      `${lastTranslit}.${firstTranslit}`,
      `${lastTranslit}${firstTranslit}`
    );
  }
 
  if (options.emailPartial) {
    combinations.push(
      `${firstClean.charAt(0)}.${lastClean}`,
      `${firstClean.charAt(0)}${lastClean}`,
      `${firstTranslit.charAt(0)}.${lastTranslit}`,
      `${firstTranslit.charAt(0)}${lastTranslit}`,
      firstClean,
      lastClean,
      firstTranslit,
      lastTranslit
    );
  }
 
  // Покращена перевірка збігу: частковий + fuzzy
  const isMatch = combinations.some(combo => {
    if (combo.length < 2) return false;
    if (emailLocal === combo) return true;
    if (emailLocal.includes(combo)) return true;
    if (combo.includes(emailLocal.split('.')[0])) return true;
    // ДОДАНО: fuzzy matching для local part
    return calculateStringSimilarity(emailLocal, combo) > 0.8;
  });
 
  const suggestions = options.emailSuggestions ?
    generateAdvancedEmailVariants(firstName, lastName, domain).slice(0, 5) : [];
 
  return { isMatch, suggestions };
}
function generateEmailVariants(firstName, lastName, domain = 'company.com') {
  const firstClean = firstName.toLowerCase().replace(/[^a-z]/g, '');
  const lastClean = lastName.toLowerCase().replace(/[^a-z]/g, '');
  const firstTranslit = transliterateToLatin(firstClean);
  const lastTranslit = transliterateToLatin(lastClean);
 
  return [
    `${firstTranslit}.${lastTranslit}@${domain}`,
    `${firstTranslit}${lastTranslit}@${domain}`,
    `${firstTranslit.charAt(0)}.${lastTranslit}@${domain}`,
    `${firstTranslit.charAt(0)}${lastTranslit}@${domain}`,
    `${lastTranslit}.${firstTranslit}@${domain}`
  ];
}
function checkAdvancedCapitalization(firstName, lastName) {
  const issues = [];
 
  if (lastName.toLowerCase().startsWith('mc') && lastName.length > 2) {
    const expectedFormat = 'Mc' + capitalizeFirstLetter(lastName.substring(2).toLowerCase());
    if (lastName !== expectedFormat) {
      issues.push('Неправильна капіталізація Mc імені');
    }
  }
 
  if (lastName.toLowerCase().startsWith('mac') && lastName.length > 3) {
    const expectedFormat = 'Mac' + capitalizeFirstLetter(lastName.substring(3).toLowerCase());
    if (lastName !== expectedFormat) {
      issues.push('Неправильна капіталізація Mac імені');
    }
  }
 
  if (lastName.toLowerCase().startsWith("o'") && lastName.length > 2) {
    const expectedFormat = "O'" + capitalizeFirstLetter(lastName.substring(2).toLowerCase());
    if (lastName !== expectedFormat) {
      issues.push("Неправильна капіталізація O' імені");
    }
  }
 
  return issues;
}
function analyzePrefixesAndSuffixes(firstName, lastName) {
  const analysis = {
    hasPrefixes: false,
    hasSuffixes: false,
    issues: [],
    foundPrefixes: [],
    foundSuffixes: []
  };
 
  const fullName = (firstName + ' ' + lastName).toLowerCase();
 
  const nobilityPrefixes = [
    'de', 'del', 'della', 'delle', 'von', 'van', 'vander', 'van der',
    'da', 'di', 'du', 'des', 'le', 'la', 'les', 'el', 'al',
    'bin', 'ibn', 'abu', 'ben', 'bat'
  ];
 
  const celticPrefixes = ['mac', 'mc', "o'", 'fitz'];
 
  const professionalSuffixes = [
    'phd', 'md', 'dds', 'jd', 'mba', 'llm', 'psyd', 'edd',
    'cpa', 'cfa', 'pe', 'rn', 'lpn', 'ceo', 'cfo', 'cto', 'coo'
  ];
 
  const familySuffixes = ['jr', 'sr', 'ii', 'iii', 'iv', 'v', '2nd', '3rd', '4th'];
 
  nobilityPrefixes.forEach(prefix => {
    if (fullName.includes(' ' + prefix + ' ') || fullName.startsWith(prefix + ' ')) {
      analysis.hasPrefixes = true;
      analysis.foundPrefixes.push({ type: 'nobility', value: prefix });
    }
  });
 
  celticPrefixes.forEach(prefix => {
    if (lastName.toLowerCase().startsWith(prefix)) {
      analysis.hasPrefixes = true;
      analysis.foundPrefixes.push({ type: 'celtic', value: prefix });
     
      if (prefix === 'mc' && lastName.length > 2) {
        const expected = 'Mc' + capitalizeFirstLetter(lastName.substring(2).toLowerCase());
        if (lastName !== expected) {
          analysis.issues.push(`McName should be: ${expected}`);
        }
      }
    }
  });
 
  const allSuffixes = [...professionalSuffixes, ...familySuffixes];
  allSuffixes.forEach(suffix => {
    const regex = new RegExp('\\b' + suffix.replace('.', '\\.') + '\\b', 'i');
    if (regex.test(fullName)) {
      analysis.hasSuffixes = true;
      let type = 'other';
      if (professionalSuffixes.includes(suffix)) type = 'professional';
      else if (familySuffixes.includes(suffix)) type = 'family';
     
      analysis.foundSuffixes.push({ type, value: suffix });
    }
  });
 
  return analysis;
}
// ==================== ПОКРАЩЕНИЙ HTML ДІАЛОГ З LINKEDIN ====================
function createAdvancedNameValidationHtml(columns) {
  const columnOptions = columns.map(col =>
    `<option value="${col.index}">${col.letter} - ${col.name}</option>`
  ).join('');
  return `<!DOCTYPE html>
<html>
<head>
  <base target="_top">
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      margin: 0; padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
   
    .container {
      max-width: 900px; margin: 0 auto;
      background: white; border-radius: 12px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.1);
      overflow: hidden;
    }
   
    .header {
      background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
      color: white; padding: 25px; text-align: center;
    }
   
    .header h2 { margin: 0; font-size: 24px; font-weight: 600; }
   
    .content { padding: 25px; }
   
    .section {
      background: #f8f9fa; padding: 20px; border-radius: 10px;
      margin: 20px 0; border-left: 5px solid #4285f4;
    }
   
    .section h3 { 
      margin: 0 0 15px 0; 
      color: #333; 
      font-size: 16px; 
      font-weight: 600;
    }
   
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
    }
   
    .grid-4 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
    }
   
    .item {
      display: flex; align-items: center; padding: 12px;
      background: white; border-radius: 8px; border: 1px solid #e0e0e0;
      cursor: pointer; transition: all 0.2s;
    }
   
    .item:hover { border-color: #4285f4; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
   
    .item input[type="checkbox"] {
      margin-right: 10px; transform: scale(1.2);
      accent-color: #4285f4;
    }
   
    .item label { 
      cursor: pointer; 
      font-size: 14px; 
      color: #333; 
      font-weight: 500;
    }
   
    .column-item { margin-bottom: 12px; }
    .column-item label { 
      display: block; 
      margin-bottom: 6px; 
      font-weight: 600; 
      color: #555; 
      font-size: 14px; 
    }
   
    select {
      width: 100%; 
      padding: 10px; 
      border: 2px solid #ddd;
      border-radius: 6px; 
      font-size: 14px;
      transition: border-color 0.2s;
    }
   
    select:focus { border-color: #4285f4; outline: none; }
   
    .buttons {
      margin-top: 25px; 
      display: flex; 
      gap: 12px;
      justify-content: center; 
      flex-wrap: wrap;
    }
   
    .btn {
      padding: 12px 20px; 
      border: none; 
      border-radius: 8px;
      font-size: 14px; 
      font-weight: 600; 
      cursor: pointer;
      transition: all 0.2s; 
      min-width: 120px;
    }
   
    .btn:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
   
    .btn-primary { background: #4285f4; color: white; }
    .btn-success { background: #34a853; color: white; }
    .btn-warning { background: #fbbc04; color: #333; }
    .btn-info { background: #17a2b8; color: white; }
    .btn-secondary { background: #f8f9fa; color: #666; border: 2px solid #ddd; }
   
    .status {
      background: #e8f0fe; 
      padding: 15px; 
      border-radius: 8px;
      margin: 20px 0; 
      border-left: 5px solid #4285f4; 
      display: none;
    }
   
    .status.show { display: block; }
   
    .progress {
      width: 100%; 
      height: 6px; 
      background: #e0e0e0;
      border-radius: 3px; 
      overflow: hidden; 
      margin: 10px 0;
    }
   
    .progress-bar {
      height: 100%; 
      background: #4285f4; 
      width: 0%; 
      transition: width 0.3s;
    }
   
    .colors {
      background: #f8f9fa; 
      padding: 20px; 
      border-radius: 10px; 
      margin: 20px 0;
    }
   
    .color-grid {
      display: grid; 
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); 
      gap: 8px;
    }
   
    .color-item {
      display: flex; 
      align-items: center; 
      gap: 8px;
      padding: 6px; 
      background: white; 
      border-radius: 6px; 
      font-size: 12px;
    }
   
    .color-box {
      width: 16px; 
      height: 16px; 
      border-radius: 3px;
      border: 1px solid rgba(0,0,0,0.2); 
      flex-shrink: 0;
    }
   
    .new-feature {
      border-left-color: #ff5722 !important;
      background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
    }
   
    .new-badge {
      background: #ff5722; 
      color: white; 
      font-size: 11px;
      padding: 3px 7px; 
      border-radius: 12px; 
      margin-left: 8px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>🔍 Розширена валідація імен та мейлів</h2>
      <p style="margin: 8px 0 0 0; font-size: 16px; opacity: 0.9;">З підтримкою LinkedIn перевірки</p>
    </div>
   
    <div class="content">
      <div class="section">
        <h3>📋 Вибір стовпців для аналізу</h3>
        <div class="grid-4">
          <div class="column-item">
            <label>🏷️ Імена:</label>
            <select id="firstNameColumn">
              <option value="">-- Оберіть --</option>
              ${columnOptions}
            </select>
          </div>
          <div class="column-item">
            <label>🏷️ Прізвища:</label>
            <select id="lastNameColumn">
              <option value="">-- Оберіть --</option>
              ${columnOptions}
            </select>
          </div>
          <div class="column-item">
            <label>📧 Email (опціонально):</label>
            <select id="emailColumn">
              <option value="">-- Без мейлів --</option>
              ${columnOptions}
            </select>
          </div>
          <div class="column-item">
            <label>🔗 LinkedIn URL <span class="new-badge">НОВЕ!</span>:</label>
            <select id="linkedinColumn">
              <option value="">-- LinkedIn немає --</option>
              ${columnOptions}
            </select>
          </div>
        </div>
      </div>
     
      <div class="section">
        <h3>⚡ Базові перевірки</h3>
        <div class="grid">
          <div class="item" onclick="toggle('checkEmpty')">
            <input type="checkbox" id="checkEmpty" checked>
            <label>🌸 Порожні поля</label>
          </div>
          <div class="item" onclick="toggle('checkInvalid')">
            <input type="checkbox" id="checkInvalid" checked>
            <label>🚫 Недопустимі символи</label>
          </div>
          <div class="item" onclick="toggle('checkFormat')">
            <input type="checkbox" id="checkFormat" checked>
            <label>📝 Форматування</label>
          </div>
          <div class="item" onclick="toggle('checkLength')">
            <input type="checkbox" id="checkLength" checked>
            <label>📏 Довжина</label>
          </div>
          <div class="item" onclick="toggle('checkSuspicious')">
            <input type="checkbox" id="checkSuspicious" checked>
            <label>🕵️ Підозрілі</label>
          </div>
          <div class="item" onclick="toggle('checkDuplicates')">
            <input type="checkbox" id="checkDuplicates" checked>
            <label>🔄 Дублікати</label>
          </div>
        </div>
      </div>
     
      <div class="section new-feature">
        <h3>🆕 Нові перевірки <span class="new-badge">НОВЕ!</span></h3>
        <div class="grid">
          <div class="item" onclick="toggle('checkUltraShort')">
            <input type="checkbox" id="checkUltraShort" checked>
            <label>⚡ Надкороткі імена (1 символ)</label>
          </div>
          <div class="item" onclick="toggle('checkDoubleNames')">
            <input type="checkbox" id="checkDoubleNames" checked>
            <label>👥 Неправильні подвійні імена</label>
          </div>
          <div class="item" onclick="toggle('checkLinkedIn')">
            <input type="checkbox" id="checkLinkedIn" checked>
            <label>🔗 Відповідність LinkedIn</label>
          </div>
        </div>
      </div>
     
      <div class="section">
        <h3>📧 Перевірки мейлів</h3>
        <div class="grid">
          <div class="item" onclick="toggle('emailBasic')">
            <input type="checkbox" id="emailBasic" checked>
            <label>📧 Базова відповідність</label>
          </div>
          <div class="item" onclick="toggle('emailTranslit')">
            <input type="checkbox" id="emailTranslit" checked>
            <label>🔤 Транслітерація</label>
          </div>
          <div class="item" onclick="toggle('emailPartial')">
            <input type="checkbox" id="emailPartial" checked>
            <label>🧩 Часткові збіги</label>
          </div>
          <div class="item" onclick="toggle('emailSuggestions')">
            <input type="checkbox" id="emailSuggestions" checked>
            <label>💡 Пропозиції</label>
          </div>
          <div class="item" onclick="toggle('emailDomains')">
            <input type="checkbox" id="emailDomains" checked>
            <label>🌐 Аналіз доменів</label>
          </div>
          <div class="item" onclick="toggle('emailFormat')">
            <input type="checkbox" id="emailFormat" checked>
            <label>✉️ Валідність формату</label>
          </div>
        </div>
      </div>
     
      <div class="section">
        <h3>🔧 Розширений аналіз</h3>
        <div class="grid">
          <div class="item" onclick="toggle('doubleNames')">
            <input type="checkbox" id="doubleNames" checked>
            <label>👥 Подвійні імена</label>
          </div>
          <div class="item" onclick="toggle('prefixes')">
            <input type="checkbox" id="prefixes" checked>
            <label>👑 Приставки</label>
          </div>
          <div class="item" onclick="toggle('suffixes')">
            <input type="checkbox" id="suffixes" checked>
            <label>🎓 Суфікси</label>
          </div>
          <div class="item" onclick="toggle('capitalization')">
            <input type="checkbox" id="capitalization" checked>
            <label>🔤 Капіталізація</label>
          </div>
          <div class="item" onclick="toggle('patterns')">
            <input type="checkbox" id="patterns" checked>
            <label>🔍 Патерни</label>
          </div>
          <div class="item" onclick="toggle('statistics')">
            <input type="checkbox" id="statistics" checked>
            <label>📊 Статистика</label>
          </div>
        </div>
      </div>
     
      <div class="colors">
        <h3>🎨 Кольори помилок</h3>
        <div class="color-grid">
          <div class="color-item">
            <div class="color-box" style="background: #FF6B6B;"></div>
            <span>Недопустимі символи</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #FFFF99;"></div>
            <span>Довжина</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #FFD700;"></div>
            <span>Надкороткі імена</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #FFA500;"></div>
            <span>Форматування</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #DDA0DD;"></div>
            <span>Email невідповідність</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #87CEEB;"></div>
            <span>Підозрілі</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #FFB6C1;"></div>
            <span>Порожні поля</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #FF69B4;"></div>
            <span>LinkedIn невідповідність</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #E6E6FA;"></div>
            <span>Подвійні імена</span>
          </div>
          <div class="color-item">
            <div class="color-box" style="background: #FFE4B5;"></div>
            <span>Дублікати</span>
          </div>
        </div>
      </div>
     
      <div class="buttons">
        <button class="btn btn-primary" onclick="runValidation()">🚀 Повна валідація</button>
        <button class="btn btn-success" onclick="runAutoFix()">⚡ Автовиправлення</button>
        <button class="btn btn-info" onclick="generateEmails()">💡 Генерувати мейли</button>
        <button class="btn btn-warning" onclick="exportReport()">📋 Детальний звіт</button>
      </div>
     
      <div class="status" id="status">
        <div id="statusText">Готово до роботи</div>
        <div class="progress"><div class="progress-bar" id="progress"></div></div>
      </div>
     
      <div class="buttons">
        <button class="btn btn-secondary" onclick="clearFormat()">🧹 Очистити форматування</button>
        <button class="btn btn-secondary" onclick="google.script.host.close()">❌ Закрити</button>
      </div>
    </div>
  </div>
 
  <script>
    function toggle(id) {
      const cb = document.getElementById(id);
      cb.checked = !cb.checked;
    }
   
    function showStatus(text, pct = 0) {
      document.getElementById('status').classList.add('show');
      document.getElementById('statusText').textContent = text;
      document.getElementById('progress').style.width = pct + '%';
    }
   
    function hideStatus() {
      document.getElementById('status').classList.remove('show');
    }
   
    function getOptions() {
      return {
        firstNameColumn: parseInt(document.getElementById('firstNameColumn').value) || null,
        lastNameColumn: parseInt(document.getElementById('lastNameColumn').value) || null,
        emailColumn: parseInt(document.getElementById('emailColumn').value) || null,
        linkedinColumn: parseInt(document.getElementById('linkedinColumn').value) || null,
       
        checkEmpty: document.getElementById('checkEmpty').checked,
        checkInvalid: document.getElementById('checkInvalid').checked,
        checkFormat: document.getElementById('checkFormat').checked,
        checkLength: document.getElementById('checkLength').checked,
        checkSuspicious: document.getElementById('checkSuspicious').checked,
        checkDuplicates: document.getElementById('checkDuplicates').checked,
        checkUltraShort: document.getElementById('checkUltraShort').checked,
        checkDoubleNames: document.getElementById('checkDoubleNames').checked,
        checkLinkedIn: document.getElementById('checkLinkedIn').checked,
       
        emailBasic: document.getElementById('emailBasic').checked,
        emailTranslit: document.getElementById('emailTranslit').checked,
        emailPartial: document.getElementById('emailPartial').checked,
        emailSuggestions: document.getElementById('emailSuggestions').checked,
        emailDomains: document.getElementById('emailDomains').checked,
        emailFormat: document.getElementById('emailFormat').checked,
       
        doubleNames: document.getElementById('doubleNames').checked,
        prefixes: document.getElementById('prefixes').checked,
        suffixes: document.getElementById('suffixes').checked,
        capitalization: document.getElementById('capitalization').checked,
        patterns: document.getElementById('patterns').checked,
        statistics: document.getElementById('statistics').checked
      };
    }
   
    function runValidation() {
      const options = getOptions();
      if (!options.firstNameColumn || !options.lastNameColumn) {
        alert('❌ Оберіть стовпці з іменами та прізвищами!');
        return;
      }
     
      showStatus('Виконується комплексна валідація...', 20);
      google.script.run
        .withSuccessHandler(result => {
          hideStatus();
          let message = '✅ Валідація завершена!\\n\\n';
          message += 'Всього записів: ' + result.total + '\\n';
          message += 'Загальна кількість помилок: ' + result.totalErrors + '\\n\\n';
         
          if (result.basicErrors > 0) message += '🔍 Базові помилки: ' + result.basicErrors + '\\n';
          if (result.emailErrors > 0) message += '📧 Проблеми мейлів: ' + result.emailErrors + '\\n';
          if (result.linkedinErrors > 0) message += '🔗 LinkedIn невідповідності: ' + result.linkedinErrors + '\\n';
          if (result.ultraShortNames > 0) message += '⚡ Надкороткі імена: ' + result.ultraShortNames + '\\n';
          if (result.improperDoubleNames > 0) message += '👥 Неправильні подвійні імена: ' + result.improperDoubleNames + '\\n';
         
          alert(message);
        })
        .withFailureHandler(error => {
          hideStatus();
          alert('❌ Помилка: ' + error.message);
        })
        .runCompleteValidation(options);
    }
   
    function runAutoFix() {
      const options = getOptions();
      if (!options.firstNameColumn || !options.lastNameColumn) {
        alert('❌ Оберіть стовпці з іменами та прізвищами!');
        return;
      }
     
      if (!confirm('⚡ Автовиправлення змінить дані в таблиці. Продовжити?')) return;
     
      showStatus('Автоматичне виправлення...', 50);
      google.script.run
        .withSuccessHandler(result => {
          hideStatus();
          alert('⚡ Автовиправлення завершено!\\n\\nВиправлено: ' + result.fixed + ' з ' + result.total + ' записів');
        })
        .withFailureHandler(error => {
          hideStatus();
          alert('❌ Помилка: ' + error.message);
        })
        .runAutoFixWithColumns(options);
    }
   
    function generateEmails() {
      const options = getOptions();
      if (!options.firstNameColumn || !options.lastNameColumn) {
        alert('❌ Оберіть стовпці з іменами та прізвищами!');
        return;
      }
     
      showStatus('Генерація пропозицій мейлів...', 70);
      google.script.run
        .withSuccessHandler(result => {
          hideStatus();
          alert('💡 Пропозиції мейлів створено!\\n\\nСтворено пропозицій: ' + result.suggestions + '\\nЗбережено на аркуші: ' + result.sheetName);
        })
        .withFailureHandler(error => {
          hideStatus();
          alert('❌ Помилка: ' + error.message);
        })
        .generateEmailSuggestionsWithColumns(options);
    }
   
    function exportReport() {
      const options = getOptions();
      if (!options.firstNameColumn || !options.lastNameColumn) {
        alert('❌ Оберіть стовпці з іменами та прізвищами!');
        return;
      }
     
      showStatus('Створення детального звіту...', 90);
      google.script.run
        .withSuccessHandler(result => {
          hideStatus();
          alert('📋 Детальний звіт створено!\\n\\nЗвіт збережено на аркуші: ' + result.sheetName);
        })
        .withFailureHandler(error => {
          hideStatus();
          alert('❌ Помилка: ' + error.message);
        })
        .exportDetailedReportWithColumns(options);
    }
   
    function clearFormat() {
      const options = getOptions();
      showStatus('Очищення форматування...', 100);
      google.script.run
        .withSuccessHandler(() => {
          hideStatus();
          alert('🧹 Форматування очищено!');
        })
        .withFailureHandler(error => {
          hideStatus();
          alert('❌ Помилка: ' + error.message);
        })
        .clearFormattingWithColumns(options);
    }
   
    // Автовизначення стовпців при завантаженні
    window.onload = function() {
      const firstSelect = document.getElementById('firstNameColumn');
      const lastSelect = document.getElementById('lastNameColumn');
      const emailSelect = document.getElementById('emailColumn');
      const linkedinSelect = document.getElementById('linkedinColumn');
     
      // Автоматичне визначення стовпців за назвами
      for (let option of firstSelect.options) {
        const text = option.text.toLowerCase();
        if ((text.includes('first') && text.includes('name')) ||
            text.includes('firstname') || text.includes('ім\\'я')) {
          firstSelect.value = option.value;
          break;
        }
      }
     
      for (let option of lastSelect.options) {
        const text = option.text.toLowerCase();
        if ((text.includes('last') && text.includes('name')) ||
            text.includes('lastname') || text.includes('прізвище')) {
          lastSelect.value = option.value;
          break;
        }
      }
     
      for (let option of emailSelect.options) {
        const text = option.text.toLowerCase();
        if (text.includes('email') || text.includes('mail') || text.includes('мейл')) {
          emailSelect.value = option.value;
          break;
        }
      }
     
      for (let option of linkedinSelect.options) {
        const text = option.text.toLowerCase();
        if (text.includes('linkedin') || text.includes('url') ||
            text.includes('профіль') || text.includes('profile')) {
          linkedinSelect.value = option.value;
          break;
        }
      }
    };
  </script>
</body>
</html>`;
}
// ==================== ФУНКЦІЇ АВТОВИПРАВЛЕННЯ ТА УТИЛІТ ====================
function runAutoFixWithColumns(options) {
  const sheet = SpreadsheetApp.getActiveSheet();
 
  if (!options.firstNameColumn || !options.lastNameColumn) {
    throw new Error('Не вказано стовпці з іменами');
  }
 
  const lastRow = sheet.getLastRow();
  const data = sheet.getRange(2, options.firstNameColumn, lastRow - 1, 1).getValues();
  const lastData = sheet.getRange(2, options.lastNameColumn, lastRow - 1, 1).getValues();
 
  let fixed = 0;
  const total = data.length;
 
  data.forEach((row, index) => {
    const rowNum = index + 2;
    let firstName = row[0]?.toString().trim() || '';
    let lastName = lastData[index][0]?.toString().trim() || '';
   
    const originalFirst = firstName;
    const originalLast = lastName;
   
    // Розширене виправлення
    firstName = fixNameAdvanced(firstName);
    lastName = fixNameAdvanced(lastName);
   
    // Оновлення, якщо були зміни
    if (firstName !== originalFirst || lastName !== originalLast) {
      if (firstName !== originalFirst) {
        sheet.getRange(rowNum, options.firstNameColumn).setValue(firstName);
      }
      if (lastName !== originalLast) {
        sheet.getRange(rowNum, options.lastNameColumn).setValue(lastName);
      }
      fixed++;
    }
  });
 
  return { fixed, total };
}
function fixNameAdvanced(name) {
  if (!name) return name;
 
  // Базове очищення
  name = name.trim().replace(/\s+/g, ' ');
  name = name.replace(/[^a-zA-Zа-яА-ЯіІїЇєЄ\-\s'\.]/g, '');
 
  // Розширена капіталізація
  if (name.toLowerCase().startsWith('mc') && name.length > 2) {
    name = 'Mc' + capitalizeFirstLetter(name.substring(2).toLowerCase());
  } else if (name.toLowerCase().startsWith('mac') && name.length > 3) {
    name = 'Mac' + capitalizeFirstLetter(name.substring(3).toLowerCase());
  } else if (name.toLowerCase().startsWith("o'") && name.length > 2) {
    name = "O'" + capitalizeFirstLetter(name.substring(2).toLowerCase());
  } else {
    // Стандартна капіталізація для подвійних імен
    name = name.toLowerCase()
      .split(/(\s|-)/g)
      .map(part => {
        if (part === ' ' || part === '-') return part;
        return capitalizeFirstLetter(part);
      })
      .join('');
  }
 
  return name;
}
function generateEmailSuggestionsWithColumns(options) {
  const sheet = SpreadsheetApp.getActiveSheet();
 
  if (!options.firstNameColumn || !options.lastNameColumn) {
    throw new Error('Не вказано стовпці з іменами');
  }
 
  const lastRow = sheet.getLastRow();
  const data = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
 
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd_HH-mm');
  const sheetName = `Email_Suggestions_${timestamp}`;
 
  let existingSheet = spreadsheet.getSheetByName(sheetName);
  if (existingSheet) {
    spreadsheet.deleteSheet(existingSheet);
  }
 
  const suggestionSheet = spreadsheet.insertSheet(sheetName);
 
  const headers = ['Ім\'я', 'Прізвище', 'Поточний Email', 'LinkedIn URL', 'Пропозиція 1', 'Пропозиція 2', 'Пропозиція 3', 'Пропозиція 4', 'Пропозиція 5'];
  suggestionSheet.getRange(1, 1, 1, headers.length).setValues([headers])
    .setFontWeight('bold').setBackground('#4285f4').setFontColor('white');
 
  let suggestions = 0;
  const suggestionsData = [];
 
  // Аналіз доменів для автоматичного визначення
  const domains = new Map();
  if (options.emailColumn) {
    data.forEach(row => {
      const email = row[options.emailColumn - 1]?.toString().trim() || '';
      if (email.includes('@')) {
        const domain = email.split('@')[1];
        domains.set(domain, (domains.get(domain) || 0) + 1);
      }
    });
  }
 
  const mostCommonDomain = domains.size > 0 ?
    [...domains.entries()].sort((a, b) => b[1] - a[1])[0][0] : 'company.com';
 
  data.forEach((row) => {
    const firstName = row[options.firstNameColumn - 1]?.toString().trim() || '';
    const lastName = row[options.lastNameColumn - 1]?.toString().trim() || '';
    const currentEmail = options.emailColumn ? (row[options.emailColumn - 1]?.toString().trim() || '') : '';
    const linkedinUrl = options.linkedinColumn ? (row[options.linkedinColumn - 1]?.toString().trim() || '') : '';
   
    if (firstName && lastName) {
      const emailSuggestions = generateAdvancedEmailVariants(firstName, lastName, mostCommonDomain);
      if (emailSuggestions.length > 0) {
        suggestionsData.push([
          firstName,
          lastName,
          currentEmail,
          linkedinUrl,
          emailSuggestions[0] || '',
          emailSuggestions[1] || '',
          emailSuggestions[2] || '',
          emailSuggestions[3] || '',
          emailSuggestions[4] || ''
        ]);
        suggestions++;
      }
    }
  });
 
  if (suggestionsData.length > 0) {
    suggestionSheet.getRange(2, 1, suggestionsData.length, headers.length).setValues(suggestionsData);
  }
 
  suggestionSheet.autoResizeColumns(1, headers.length);
 
  return { suggestions, sheetName };
}
function exportDetailedReportWithColumns(options) {
  const results = runCompleteValidation(options);
 
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd_HH-mm');
  const sheetName = `Detailed_Report_${timestamp}`;
 
  let existingSheet = spreadsheet.getSheetByName(sheetName);
  if (existingSheet) {
    spreadsheet.deleteSheet(existingSheet);
  }
 
  const reportSheet = spreadsheet.insertSheet(sheetName);
 
  // Заголовок
  reportSheet.getRange('A1').setValue('📊 ДЕТАЛЬНИЙ ЗВІТ ВАЛІДАЦІЇ ІМЕН ТА МЕЙЛІВ')
    .setFontSize(18).setFontWeight('bold').setBackground('#4285f4').setFontColor('white');
 
  reportSheet.getRange('A2').setValue(`Дата створення: ${new Date().toLocaleString('uk-UA')}`);
  reportSheet.getRange('A3').setValue(`Всього записів проаналізовано: ${results.total}`);
  reportSheet.getRange('A4').setValue(`Загальна кількість помилок: ${results.totalErrors}`);
 
  let currentRow = 6;
 
  // Загальна статистика
  reportSheet.getRange(`A${currentRow}`).setValue('📈 ЗАГАЛЬНА СТАТИСТИКА').setFontWeight('bold').setFontSize(14);
  currentRow++;
 
  const overallStats = [
    ['Категорія помилок', 'Кількість', 'Відсоток від загальної кількості'],
    ['Базові помилки', results.basicErrors, `${(results.basicErrors / results.total * 100).toFixed(1)}%`],
    ['Помилки мейлів', results.emailErrors, `${(results.emailErrors / results.total * 100).toFixed(1)}%`],
    ['LinkedIn невідповідності', results.linkedinErrors, `${(results.linkedinErrors / results.total * 100).toFixed(1)}%`]
  ];
 
  reportSheet.getRange(currentRow, 1, overallStats.length, 3).setValues(overallStats);
  reportSheet.getRange(currentRow, 1, 1, 3).setFontWeight('bold').setBackground('#ff9800').setFontColor('white');
  currentRow += overallStats.length + 2;
 
  // Базові помилки
  reportSheet.getRange(`A${currentRow}`).setValue('🔍 ДЕТАЛЬНИЙ АНАЛІЗ БАЗОВИХ ПОМИЛОК').setFontWeight('bold').setFontSize(14);
  currentRow++;
 
  const basicStats = [
    ['Тип помилки', 'Кількість', 'Опис'],
    ['Порожні поля', results.emptyFields, 'Відсутні імена або прізвища'],
    ['Недопустимі символи', results.invalidChars, 'Цифри, спецсимволи в іменах'],
    ['Проблеми форматування', results.formatIssues, 'Неправильна капіталізація, пробіли'],
    ['Проблеми довжини', results.lengthIssues, 'Занадто довгі або короткі імена'],
    ['Надкороткі імена (1 символ)', results.ultraShortNames, 'Імена з одного символу'],
    ['Підозрілі записи', results.suspiciousEntries, 'Тестові, фальшиві імена'],
    ['Дублікати', results.duplicates, 'Повторювані комбінації імен']
  ];
 
  reportSheet.getRange(currentRow, 1, basicStats.length, 3).setValues(basicStats);
  reportSheet.getRange(currentRow, 1, 1, 3).setFontWeight('bold').setBackground('#34a853').setFontColor('white');
  currentRow += basicStats.length + 2;
 
  // Email аналіз
  if (options.emailColumn) {
    reportSheet.getRange(`A${currentRow}`).setValue('📧 АНАЛІЗ МЕЙЛІВ').setFontWeight('bold').setFontSize(14);
    currentRow++;
   
    const emailStats = [
      ['Тип проблеми', 'Кількість', 'Опис'],
      ['Невідповідності імен', results.emailMismatches, 'Email не відповідає іменам'],
      ['Невалідний формат', results.invalidEmails, 'Некоректний формат мейлу'],
      ['Підозрілі домени', results.suspiciousDomains, 'Тимчасові, тестові домени'],
      ['Згенеровано пропозицій', results.suggestions, 'Альтернативні варіанти мейлів']
    ];
   
    reportSheet.getRange(currentRow, 1, emailStats.length, 3).setValues(emailStats);
    reportSheet.getRange(currentRow, 1, 1, 3).setFontWeight('bold').setBackground('#1a73e8').setFontColor('white');
    currentRow += emailStats.length + 2;
  }
 
  // LinkedIn аналіз
  if (options.linkedinColumn) {
    reportSheet.getRange(`A${currentRow}`).setValue('🔗 АНАЛІЗ LINKEDIN ВІДПОВІДНОСТІ').setFontWeight('bold').setFontSize(14);
    currentRow++;
   
    const linkedinStats = [
      ['Показник', 'Значення', 'Опис'],
      ['LinkedIn невідповідності', results.linkedinMismatches, 'Імена не відповідають LinkedIn профілю'],
      ['Відсоток точності LinkedIn', `${((results.total - results.linkedinMismatches) / results.total * 100).toFixed(1)}%`, 'Частка коректних відповідностей']
    ];
   
    reportSheet.getRange(currentRow, 1, linkedinStats.length, 3).setValues(linkedinStats);
    reportSheet.getRange(currentRow, 1, 1, 3).setFontWeight('bold').setBackground('#0077b5').setFontColor('white');
    currentRow += linkedinStats.length + 2;
  }
 
  // Розширений аналіз
  reportSheet.getRange(`A${currentRow}`).setValue('🔧 РОЗШИРЕНИЙ АНАЛІЗ ІМЕН').setFontWeight('bold').setFontSize(14);
  currentRow++;
 
  const advancedStats = [
    ['Характеристика', 'Кількість', 'Опис'],
    ['Подвійні імена', results.doubleNames, 'Імена з дефісами або пробілами'],
    ['Неправильні подвійні імена', results.improperDoubleNames, 'Некоректно оформлені складні імена'],
    ['З приставками', results.withPrefixes, 'Аристократичні приставки (de, von, etc.)'],
    ['З суфіксами', results.withSuffixes, 'Професійні суфікси (PhD, MBA, etc.)'],
    ['Проблеми капіталізації', results.capitalizationIssues, 'Неправильна капіталізація (Mc, O\', etc.)']
  ];
 
  reportSheet.getRange(currentRow, 1, advancedStats.length, 3).setValues(advancedStats);
  reportSheet.getRange(currentRow, 1, 1, 3).setFontWeight('bold').setBackground('#ea4335').setFontColor('white');
  currentRow += advancedStats.length + 2;
 
  // Рекомендації
  reportSheet.getRange(`A${currentRow}`).setValue('💡 РЕКОМЕНДАЦІЇ ДЛЯ ПОКРАЩЕННЯ ЯКОСТІ ДАНИХ').setFontWeight('bold').setFontSize(14);
  currentRow++;
 
  const recommendations = [];
  if (results.emptyFields > 0) recommendations.push(['Заповніть порожні поля імен та прізвищ']);
  if (results.invalidChars > 0) recommendations.push(['Видаліть цифри та спецсимволи з імен']);
  if (results.ultraShortNames > 0) recommendations.push(['Розшифруйте надкороткі імена (1 символ)']);
  if (results.linkedinMismatches > 0) recommendations.push(['Перевірте відповідність імен LinkedIn профілям']);
  if (results.emailMismatches > 0) recommendations.push(['Використайте згенеровані пропозиції мейлів']);
  if (results.improperDoubleNames > 0) recommendations.push(['Виправте форматування подвійних імен']);
 
  if (recommendations.length > 0) {
    reportSheet.getRange(currentRow, 1, recommendations.length, 1).setValues(recommendations);
    reportSheet.getRange(currentRow, 1, recommendations.length, 1).setBackground('#fff3e0');
  } else {
    reportSheet.getRange(currentRow, 1).setValue('✅ Дані в хорошому стані! Критичних проблем не виявлено.');
    reportSheet.getRange(currentRow, 1).setBackground('#e8f5e8');
  }
 
  reportSheet.autoResizeColumns(1, 3);
 
  return { sheetName };
}
function clearFormattingWithColumns(options) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const lastRow = sheet.getLastRow();
 
  if (lastRow < 2) return;
 
  try {
    if (options.firstNameColumn) {
      sheet.getRange(2, options.firstNameColumn, lastRow - 1, 1)
        .setBackground(null).setBorder(false, false, false, false, false, false).setNote('');
    }
    if (options.lastNameColumn) {
      sheet.getRange(2, options.lastNameColumn, lastRow - 1, 1)
        .setBackground(null).setBorder(false, false, false, false, false, false).setNote('');
    }
    if (options.emailColumn) {
      sheet.getRange(2, options.emailColumn, lastRow - 1, 1)
        .setBackground(null).setBorder(false, false, false, false, false, false).setNote('');
    }
    if (options.linkedinColumn) {
      sheet.getRange(2, options.linkedinColumn, lastRow - 1, 1)
        .setBackground(null).setBorder(false, false, false, false, false, false).setNote('');
    }
  } catch (error) {
    console.log(`Помилка очищення: ${error.message}`);
  }
}
// ==================== СТАРІ ФУНКЦІЇ ДЛЯ СУМІСНОСТІ ====================
function validateEmails(options) {
  return { total: 0, mismatches: 0, suggestions: 0 };
}
function validateAdvanced(options) {
  return { doubleNames: 0, prefixes: 0, issues: 0 };
}
function runAutoFix() {
  return { fixed: 0, total: 0 };
}
function generateEmailSuggestions() {
  return { suggestions: 0 };
}
function showStatistics() {
  return { uniqueFirstNames: 0, uniqueLastNames: 0, doubleNames: 0, withPrefixes: 0 };
}
function exportReport() {
  return { sheetName: 'Report' };
}
function clearAllFormatting() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn())
      .setBackground(null).setBorder(false, false, false, false, false, false).setNote('');
  }
}
