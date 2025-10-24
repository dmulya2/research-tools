/**
 * Створення меню для Google Sheets
 */
function createMainValidationMenu() {
  try {
    const ui = SpreadsheetApp.getUi();
    const mainMenu = ui.createMenu('🔧 Мої інструменти');
    
    const emailWebsiteMenu = ui.createMenu('📧 Email + Сайти');
    emailWebsiteMenu.addItem('🚀 Повна валідація Email+Сайт', 'showEmailWebsiteValidationDialog');

    const nameMenu = ui.createMenu('👥 Імена');
    nameMenu.addItem('🚀 Валідація імен', 'showAdvancedNameValidationDialog');
    
    const companyMenu = ui.createMenu('🏢 Компанії');
    companyMenu.addItem('🚀 Очищення назв', 'showAdvancedCompanyCleanerDialog');
    companyMenu.addItem('🔍 Валідація назв', 'showCompanyValidationDialog');
      
    const websiteMenu = ui.createMenu('🌐 Тільки Сайти');
    websiteMenu.addItem('🚀 Валідація сайтів', 'showWebsiteValidationDialog');
    websiteMenu.addItem('🧹 Очищення доменів', 'showWebsiteDomainCleanerDialog');
    
    const titleMenu = ui.createMenu('🎯 Посади');
    titleMenu.addItem('🚀 Обробка посад', 'showDepartmentFinderDialog');
    titleMenu.addItem('📝 Нормалізація', 'showTitleNormalizationDialog');
    
    const utilsMenu = ui.createMenu('🛠️ Утиліти');
    utilsMenu.addItem('🔍 Фільтр довгих назв', 'showCharacterFilterDialog');
    utilsMenu.addItem('🗑️ Видалити коментарі', 'showClearNotesDialog');
    
    mainMenu.addSeparator();
    mainMenu.addSubMenu(emailWebsiteMenu);
    mainMenu.addSubMenu(nameMenu);
    mainMenu.addSubMenu(companyMenu);
    mainMenu.addSubMenu(websiteMenu);
    mainMenu.addSubMenu(titleMenu);
    mainMenu.addSubMenu(utilsMenu);
    mainMenu.addToUi();
  } catch (error) {
    console.error('❌ Помилка створення меню:', error);
  }
}

function onOpen() {
  createMainValidationMenu();
}

function onInstall() {
  onOpen();
}