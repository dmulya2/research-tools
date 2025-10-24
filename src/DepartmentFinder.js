// --- ФАЙЛ: DepartmentFinder.gs - ВИЗНАЧЕННЯ ДЕПАРТАМЕНТІВ ТА PLURAL TITLES ---

// Функція для створення множинної форми назви посади
function createPluralTitle(title) {
  if (!title || typeof title !== 'string') {
    return "";
  }

  // Очищуємо від зайвих пробілів
  title = title.trim();
  
  if (title === "") {
    return "";
  }

  // Точні відповідності для повних назв посад
  var exactMatches = {
    // C-Level абревіатури
    "CEO": "CEOs",
    "CFO": "CFOs",
    "CTO": "CTOs",
    "COO": "COOs",
    "CMO": "CMOs",
    "CIO": "CIOs",
    "CSO": "CSOs",
    "CRO": "CROs",
    "CPO": "CPOs",
    "CDO": "CDOs",
    "CBO": "CBOs",
    "CISO": "CISOs",
    "CHRO": "CHROs",
    
    // VP абревіатури
    "VP": "VPs",
    "SVP": "SVPs", 
    "EVP": "EVPs",
    
    // Інші абревіатури
    "GM": "GMs",
    "MD": "MDs",
    
    // Повні C-level назви
    "Chief Executive Officer": "Chief Executive Officers",
    "Chief Financial Officer": "Chief Financial Officers",
    "Chief Technology Officer": "Chief Technology Officers",
    "Chief Operating Officer": "Chief Operating Officers",
    "Chief Marketing Officer": "Chief Marketing Officers",
    "Chief Information Officer": "Chief Information Officers",
    "Chief Strategy Officer": "Chief Strategy Officers",
    "Chief Data Officer": "Chief Data Officers",
    "Chief Revenue Officer": "Chief Revenue Officers",
    "Chief Commercial Officer": "Chief Commercial Officers",
    "Chief People Officer": "Chief People Officers",
    "Chief Human Resources Officer": "Chief Human Resources Officers",
    "Chief Product Officer": "Chief Product Officers",
    "Chief Security Officer": "Chief Security Officers",
    
    // Складні назви
    "Chief of Staff": "Chiefs of Staff",
    "Managing Director": "Managing Directors",
    "Managing Partner": "Managing Partners",
    "Executive Director": "Executive Directors",
    "General Manager": "General Managers",
    "Project Manager": "Project Managers",
    "Account Manager": "Account Managers",
    "Operations Manager": "Operations Managers",
    "Marketing Manager": "Marketing Managers", 
    "Sales Manager": "Sales Managers",
    "Product Manager": "Product Managers",
    "Business Development Manager": "Business Development Managers",
    "Regional Manager": "Regional Managers",
    "Country Manager": "Country Managers",
    "Brand Manager": "Brand Managers",
    "Portfolio Manager": "Portfolio Managers",
    "Finance Manager": "Finance Managers",
    "IT Manager": "IT Managers",
    "HR Manager": "HR Managers",
    "Talent Manager": "Talent Managers",
    "Innovation Manager": "Innovation Managers",
    "Strategy Manager": "Strategy Managers",
    "Growth Manager": "Growth Managers",
    "Partnership Manager": "Partnership Managers",
    "Procurement Manager": "Procurement Managers",
    "Sourcing Manager": "Sourcing Managers",
    "Purchasing Manager": "Purchasing Managers",
    
    // Менеджери з "of"
    "Manager of Marketing": "Managers of Marketing",
    "Manager of Sales": "Managers of Sales", 
    "Manager of Finance": "Managers of Finance",
    "Manager of Business Development": "Managers of Business Development",
    "Manager of IT": "Managers of IT",
    "Manager of Procurement": "Managers of Procurement",
    
    // Партнери та засновники
    "Co-Founder": "Co-Founders",
    "Co-founder": "Co-Founders",
    "Founder": "Founders",
    "Founding Partner": "Founding Partners",
    "Senior Partner": "Senior Partners",
    "Co-Owner": "Co-Owners",
    "Product Owner": "Product Owners",
    
    // Віце-президенти
    "Vice President": "Vice Presidents",
    "Senior Vice President": "Senior Vice Presidents", 
    "Executive Vice President": "Executive Vice Presidents",
    "VP of Business Development": "VPs of Business Development",
    "VP of Sales": "VPs of Sales",
    "VP of Marketing": "VPs of Marketing",
    "VP of Operations": "VPs of Operations",
    "VP of Technology": "VPs of Technology",
    "VP of Finance": "VPs of Finance",
    "VP of Engineering": "VPs of Engineering",
    "VP of Product": "VPs of Product",
    "VP of IT": "VPs of IT",
    "VP of Cloud": "VPs of Cloud",
    "VP of APAC": "VPs of APAC",
    "VP of Europe": "VPs of Europe",
    "VP of LATAM": "VPs of LATAM",
    "VP of UK": "VPs of UK",
    
    // Heads з "of"
    "Head of Sales": "Heads of Sales",
    "Head of Marketing": "Heads of Marketing",
    "Head of Operations": "Heads of Operations",
    "Head of Finance": "Heads of Finance",
    "Head of IT": "Heads of IT",
    "Head of HR": "Heads of HR",
    "Head of Product": "Heads of Product",
    "Head of Engineering": "Heads of Engineering",
    "Head of Development": "Heads of Development",
    "Head of Technology": "Heads of Technology",
    "Head of Growth": "Heads of Growth",
    "Head of Business Development": "Heads of Business Development",
    "Head of Procurement": "Heads of Procurement",
    "Head of Innovation": "Heads of Innovation",
    "Head of Partnerships": "Heads of Partnerships",
    "Head of Data": "Heads of Data",
    "Head of Recruitment": "Heads of Recruitment",
    "Head of Talent": "Heads of Talent",
    "Head of Strategy": "Heads of Strategy",
    "Head of Business": "Heads of Business",
    "Head of AI": "Heads of AI",
    "Head of MENA": "Heads of MENA",
    "Head of EMEA": "Heads of EMEA",
    
    // Directors з "of"
    "Director of Sales": "Directors of Sales", 
    "Director of Marketing": "Directors of Marketing",
    "Director of Operations": "Directors of Operations",
    "Director of Finance": "Directors of Finance",
    "Director of IT": "Directors of IT",
    "Director of HR": "Directors of HR",
    "Director of Product": "Directors of Product",
    "Director of Engineering": "Directors of Engineering",
    "Director of Technology": "Directors of Technology",
    "Director of Business Development": "Directors of Business Development",
    "Director of Digital Marketing": "Directors of Digital Marketing",
    "Director of Procurement": "Directors of Procurement",
    "Director of Talent": "Directors of Talent",
    "Director of Partnerships": "Directors of Partnerships",
    "Director of Strategy": "Directors of Strategy",
    "Director of Revenue": "Directors of Revenue",
    "Director of Solutions": "Directors of Solutions",
    "Director of Innovation": "Directors of Innovation",
    "Director of Growth": "Directors of Growth",
    "Director of EMEA": "Directors of EMEA",
    
    // Інші посади
    "Director": "Directors",
    "Manager": "Managers", 
    "Head": "Heads",
    "Lead": "Leads",
    "Owner": "Owners",
    "Partner": "Partners",
    "President": "Presidents",
    "Principal": "Principals",
    "Consultant": "Consultants",
    "Advisor": "Advisors",
    "Analyst": "Analysts",
    "Specialist": "Specialists",
    "Coordinator": "Coordinators",
    "Administrator": "Administrators",
    "Engineer": "Engineers",
    "Developer": "Developers",
    "Architect": "Architects",
    "Assistant": "Assistants",
    "Representative": "Representatives",
    "Executive": "Executives",
    "Officer": "Officers",
    "Accountant": "Accountants",
    "Controller": "Controllers",
    "Recruiter": "Recruiters",
    "Supervisor": "Supervisors",
    "Leader": "Leaders",
    "Designer": "Designers",
    "UX Designer": "UX Designers",
    "UI Designer": "UI Designers",
    "Graphic Designer": "Graphic Designers",
    "Product Designer": "Product Designers",
    "Scrum Master": "Scrum Masters",
    "Agile Coach": "Agile Coaches",
    "Data Scientist": "Data Scientists",
    "AI Engineer": "AI Engineers",
    "Cloud Architect": "Cloud Architects",
    "Frontend Developer": "Frontend Developers",
    "Backend Developer": "Backend Developers",
    "Fullstack Developer": "Fullstack Developers",
    "DevOps Engineer": "DevOps Engineers",
    "Network Engineer": "Network Engineers",
    "System Administrator": "System Administrators",
    "Content Manager": "Content Managers",
    "SEO Specialist": "SEO Specialists",
    "Treasurer": "Treasurers",
    "Auditor": "Auditors",
    "Marketing Analyst": "Marketing Analysts",
    "Financial Analyst": "Financial Analysts",
    "Business Analyst": "Business Analysts",
    "Data Analyst": "Data Analysts",
    "Security Analyst": "Security Analysts",
    "Technical Lead": "Technical Leads",
    "Solution Engineer": "Solution Engineers",
    "Solution Architect": "Solution Architects",
    "Sales Executive": "Sales Executives",
    "BD Executive": "BD Executives",
    "Marketing Executive": "Marketing Executives",
    "Presales Manager": "Presales Managers",
    "Technical Project Manager": "Technical Project Managers",
    "IT Project Manager": "IT Project Managers",
    "Growth Lead": "Growth Leads",
    "Sales Lead": "Sales Leads",
    "BD Lead": "BD Leads",
    "Partnership Lead": "Partnership Leads",
    "Operations Lead": "Operations Leads",
    "IT Lead": "IT Leads",
    "Product Lead": "Product Leads",
    "Marketing Lead": "Marketing Leads",
    "Talent Acquisition Specialist": "Talent Acquisition Specialists",
    "Sourcing Specialist": "Sourcing Specialists",
    "Purchasing Specialist": "Purchasing Specialists",
    "Logistics Coordinator": "Logistics Coordinators",
    "Supply Chain Manager": "Supply Chain Managers",
    "Cybersecurity Analyst": "Cybersecurity Analysts",
    "Data Engineer": "Data Engineers",
    "Cloud Engineer": "Cloud Engineers",
    "Application Engineer": "Application Engineers",
    "Principal Engineer": "Principal Engineers",
    "Chief Engineer": "Chief Engineers",
    "Chief Engineering Officer": "Chief Engineering Officers",
    "Chief Partnerships Officer": "Chief Partnerships Officers"
  };

  // Перевіряємо точні відповідності (регістронезалежно)
  var titleLower = title.toLowerCase();
  for (var singular in exactMatches) {
    if (titleLower === singular.toLowerCase()) {
      return exactMatches[singular];
    }
  }

  // Обробка складних назв з "and"
  if (titleLower.includes(' and ')) {
    var parts = title.split(/\s+and\s+/i);
    var pluralParts = parts.map(part => createPluralTitle(part.trim()));
    return pluralParts.join(' and ');
  }

  // Розбиваємо на слова та обробляємо останнє слово
  var words = title.split(/\s+/);
  if (words.length === 0) {
    return title;
  }
  
  var lastWord = words[words.length - 1];
  var lastWordLower = lastWord.toLowerCase();
  
  // Розширений словник для множини
  var knownPluralRules = {
    "ceo": "CEOs",
    "cfo": "CFOs", 
    "cto": "CTOs",
    "coo": "COOs",
    "cmo": "CMOs",
    "cio": "CIOs",
    "cso": "CSOs",
    "cro": "CROs",
    "cpo": "CPOs",
    "cdo": "CDOs",
    "cbo": "CBOs",
    "ciso": "CISOs",
    "chro": "CHROs",
    "vp": "VPs",
    "svp": "SVPs",
    "evp": "EVPs",
    "gm": "GMs",
    "md": "MDs",
    "director": "Directors",
    "manager": "Managers",
    "head": "Heads",
    "lead": "Leads",
    "chief": "Chiefs",
    "officer": "Officers",
    "owner": "Owners",
    "partner": "Partners",
    "founder": "Founders",
    "president": "Presidents",
    "principal": "Principals",
    "analyst": "Analysts",
    "specialist": "Specialists",
    "coordinator": "Coordinators",
    "administrator": "Administrators",
    "engineer": "Engineers",
    "developer": "Developers",
    "architect": "Architects",
    "consultant": "Consultants",
    "advisor": "Advisors",
    "assistant": "Assistants",
    "representative": "Representatives",
    "executive": "Executives",
    "accountant": "Accountants",
    "controller": "Controllers",
    "recruiter": "Recruiters",
    "supervisor": "Supervisors",
    "leader": "Leaders",
    "designer": "Designers",
    "scientist": "Scientists",
    "coach": "Coaches",
    "master": "Masters",
    "treasurer": "Treasurers",
    "auditor": "Auditors"
  };
  
  // Якщо останнє слово є в словнику - робимо множину
  if (knownPluralRules[lastWordLower]) {
    words[words.length - 1] = knownPluralRules[lastWordLower];
    return words.join(' ');
  }
  
  // Повертаємо без змін
  return title;
}

// Покращена функція визначення департаменту
function findDepartment(title) {
  if (!title || typeof title !== 'string') return "other";
  
  var titleLower = title.toLowerCase().trim();
  
  // Розширена база точних відповідностей
  var exactMatches = {
    "founder": "operations",
    "managing director": "operations",
    "ceo": "operations",
    "cto": "technology",
    "owner": "operations",
    "sales director": "sales",
    "vp of sales": "sales",
    "co-owner": "operations",
    "product owner": "operations",
    "co-founder": "operations",
    "coo": "operations",
    "cmo": "marketing",
    "director of marketing": "marketing",
    "director of technology": "technology",
    "head of technology": "technology",
    "director of sales": "sales",
    "cfo": "finance",
    "head of sales": "sales",
    "vp of technology": "technology",
    "tech lead": "technology",
    "director of engineering": "technology",
    "head of marketing": "marketing",
    "head of business development": "sales",
    "head of finance": "finance",
    "head of engineering": "technology",
    "head of it": "technology",
    "head of operations": "operations",
    "director of finance": "finance",
    "manager of procurement": "procurement",
    "director of operations": "operations",
    "co-ceo": "operations",
    "manager of technology": "technology",
    "director of it": "technology",
    "lead tech": "technology",
    "vp of operations": "operations",
    "vp of engineering": "technology",
    "vp of marketing": "marketing",
    "vp of finance": "finance",
    "cso": "sales",
    "head of product": "technology",
    "manager of marketing": "marketing",
    "technical lead": "technology",
    "technical project manager": "technology",
    "manager of business development": "sales",
    "manager of it": "technology",
    "chief engineering officer": "technology",
    "general manager": "operations",
    "vp of it": "technology",
    "head of digital marketing": "marketing",
    "it project manager": "technology",
    "vp of business development": "sales",
    "director of digital marketing": "marketing",
    "manager of sales": "sales",
    "vp of cloud": "technology",
    "cro": "sales",
    "president": "operations",
    "cbo": "operations",
    "technical lead engineer": "technology",
    "head of procurement": "procurement",
    "director of procurement": "procurement",
    "director of business development": "sales",
    "marketing manager": "marketing",
    "head of innovation": "technology",
    "operation manager": "operations",
    "finance manager": "finance",
    "it manager": "technology",
    "cpo": "technology",
    "innovation manager": "technology",
    "head of partnerships": "sales",
    "md": "operations",
    "software engineer": "technology",
    "director": "operations",
    "talent manager": "hr",
    "engineering manager": "technology",
    "managing partner": "operations",
    "partnership manager": "sales",
    "director of business": "operations",
    "head of data": "technology",
    "bd manager": "sales",
    "director of talent": "hr",
    "head of recruitment": "hr",
    "sales manager": "sales",
    "director of partnerships": "sales",
    "head of bd": "sales",
    "director of bd": "sales",
    "strategy manager": "operations",
    "marketing lead": "marketing",
    "vp of bd": "sales",
    "bd lead": "sales",
    "vp": "operations",
    "chief of staff": "hr",
    "head of strategy": "operations",
    "solution engineer": "technology",
    "principal": "operations",
    "vp of partnerships": "sales",
    "gm": "operations",
    "product manager": "technology",
    "marketing officer": "marketing",
    "head of hr": "hr",
    "director of people": "hr",
    "director of strategy": "operations",
    "cloud engineer": "technology",
    "vp of apac": "operations",
    "it lead": "technology",
    "head of business": "operations",
    "cbdo": "sales",
    "growth manager": "sales",
    "director of revenue": "operations",
    "operations manager": "operations",
    "sales executive": "sales",
    "head of growth": "sales",
    "chief partnerships officer": "sales",
    "chief people officer": "hr",
    "chief strategy officer": "operations",
    "partnership lead": "sales",
    "chief engineer": "technology",
    "director of product": "technology",
    "solution architect": "technology",
    "hr manager": "hr",
    "director of solutions": "operations",
    "backend engineer": "technology",
    "sales lead": "sales",
    "vp of europe": "operations",
    "application engineer": "technology",
    "operations lead": "operations",
    "director of emea": "operations",
    "marketing executive": "marketing",
    "devops engineer": "technology",
    "director of innovation": "technology",
    "vp of product": "technology",
    "growth lead": "sales",
    "head of ai": "technology",
    "head of mena": "operations",
    "principal engineer": "technology",
    "head of emea": "operations",
    "bd executive": "sales",
    "vp of latam": "operations",
    "cio": "technology",
    "director of growth": "sales",
    "data engineer": "technology",
    "vp of uk": "operations",
    "presales manager": "sales",
    // Нові назви
    "financial analyst": "finance",
    "accountant": "finance",
    "treasurer": "finance",
    "auditor": "finance",
    "vp of accounting": "finance",
    "controller": "finance",
    "deputy cfo": "finance",
    "financial controller": "finance",
    "finance specialist": "finance",
    "tax manager": "finance",
    "budget analyst": "finance",
    "recruiter": "hr",
    "hr specialist": "hr",
    "talent acquisition specialist": "hr",
    "hr business partner": "hr",
    "employee relations manager": "hr",
    "compensation specialist": "hr",
    "learning and development manager": "hr",
    "supply chain manager": "operations",
    "logistics coordinator": "operations",
    "operations analyst": "operations",
    "facility manager": "operations",
    "regional director": "operations",
    "content manager": "marketing",
    "seo specialist": "marketing",
    "digital marketing specialist": "marketing",
    "brand manager": "marketing",
    "marketing analyst": "marketing",
    "social media manager": "marketing",
    "public relations manager": "marketing",
    "campaign manager": "marketing",
    "content strategist": "marketing",
    "account executive": "sales",
    "business development executive": "sales",
    "sales specialist": "sales",
    "key account manager": "sales",
    "sales operations manager": "sales",
    "client success manager": "sales",
    "sourcing specialist": "procurement",
    "purchasing specialist": "procurement",
    "procurement specialist": "procurement",
    "vendor manager": "procurement",
    "supply chain analyst": "procurement",
    "system administrator": "technology",
    "network engineer": "technology",
    "frontend developer": "technology",
    "backend developer": "technology",
    "fullstack developer": "technology",
    "data scientist": "technology",
    "ai specialist": "technology",
    "cloud architect": "technology",
    "cybersecurity analyst": "technology",
    "database administrator": "technology",
    "qa engineer": "technology",
    "site reliability engineer": "technology",
    "machine learning engineer": "technology",
    "blockchain developer": "technology",
    "technical support specialist": "technology",
    "it security specialist": "technology",
    "data analyst": "technology",
    "business analyst": "technology",
    "software architect": "technology",
    "technical consultant": "technology"
  };
  
  // Перевіряємо точні відповідності
  if (exactMatches[titleLower]) {
    return exactMatches[titleLower];
  }
  
  // Розширені ключові слова для департаментів
  var departmentKeywords = [
    // Sales
    {
      keywords: ["account executive", "account manager", "cro", "chief revenue", "sales", "bd", "business development", "growth", "partnership", "presales", "revenue", "client", "key account", "sales operations"],
      department: "sales"
    },
    
    // Marketing
    {
      keywords: ["cmo", "chief marketing", "marketing", "brand", "content", "seo", "digital marketing", "social media", "public relations", "campaign", "content strategist"],
      department: "marketing"
    },
    
    // Operations
    {
      keywords: ["partner", "managing partner", "owner", "ceo", "chief executive", "coo", "chief operating", "operations", "operational", "strategy", "supply chain", "logistics", "facility", "regional"],
      department: "operations"
    },
    
    // Finance
    {
      keywords: ["cfo", "chief financial", "finance", "financial", "controller", "accountant", "accounting", "fp&a", "treasurer", "auditor", "tax", "budget"],
      department: "finance"
    },
    
    // Technology
    {
      keywords: ["cto", "cio", "chief technology", "chief information", "technology", "software", "engineering", "it ", "technical", "digital transformation", "ai", "devops", "cloud", "frontend", "backend", "fullstack", "develop", "engineer", "architect", "data", "cybersecurity", "network", "system", "qa", "reliability", "machine learning", "blockchain", "database", "technical support", "it security"],
      department: "technology"
    },
    
    // Procurement
    {
      keywords: ["procurement", "purchasing", "sourcing", "vendor", "supply chain"],
      department: "procurement"
    },
    
    // HR
    {
      keywords: ["hr", "human resources", "people", "talent", "recruit", "acquisition", "employee relations", "compensation", "learning and development"],
      department: "hr"
    }
  ];
  
  // Пошук по ключових словах
  for (var i = 0; i < departmentKeywords.length; i++) {
    var deptInfo = departmentKeywords[i];
    for (var j = 0; j < deptInfo.keywords.length; j++) {
      if (titleLower.includes(deptInfo.keywords[j])) {
        return deptInfo.department;
      }
    }
  }
  
  return "other";
}

// Функція аналізу рівня сеньйорності
function analyzeSeniorityLevel(title) {
  if (!title || typeof title !== 'string') return "unknown";
  
  var titleLower = title.toLowerCase().trim();
  
  // C-Level
  if (titleLower.match(/ceo|cfo|cto|coo|cmo|chief|cpo|ciso|cao|cro|cbo|chro/)) {
    return "c-level";
  }
  
  // VP Level  
  if (titleLower.match(/vice president|vp |president|founder|svp|evp/)) {
    return "vp level";
  }
  
  // Director Level
  if (titleLower.match(/director|head of/)) {
    return "director";
  }
  
  // Manager Level
  if (titleLower.match(/manager|lead |team lead|supervisor/)) {
    return "manager";
  }
  
  // Senior Level
  if (titleLower.match(/senior|sr\.|principal|staff/)) {
    return "senior";
  }
  
  // Entry/Mid Level
  if (titleLower.match(/junior|jr\.|associate|assistant/)) {
    return "junior";
  }
  
  return "mid-level";
}

// Функція для показу діалогу
function showDepartmentFinderDialog() {
  var ui = SpreadsheetApp.getUi();

  var html = HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
            min-height: 100vh;
          }
          .container {
            background: white;
            padding: 30px;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.15);
            max-width: 800px;
            margin: 0 auto;
            backdrop-filter: blur(10px);
          }
          h2 {
            color: #2c3e50;
            margin-top: 0;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 24px;
            font-weight: 700;
          }
          .form-section {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 20px;
            border-left: 4px solid #007bff;
          }
          .form-group {
            margin-bottom: 20px;
          }
          label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #2c3e50;
            font-size: 14px;
          }
          select, input {
            width: 100%;
            padding: 12px;
            border: 2px solid #e9ecef;
            border-radius: 8px;
            font-size: 14px;
            box-sizing: border-box;
            transition: all 0.3s ease;
          }
          select:focus, input:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 0 3px rgba(0,123,255,0.1);
          }
          .info {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 20px;
            font-size: 14px;
            line-height: 1.6;
          }
          .warning {
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-size: 14px;
          }
          .departments-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
            margin: 20px 0;
          }
          .department-card {
            background: white;
            padding: 16px;
            border-radius: 12px;
            border: 1px solid #e9ecef;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
            transition: all 0.3s ease;
          }
          .department-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          }
          .department-card h4 {
            margin: 0 0 12px 0;
            color: #2c3e50;
            font-size: 16px;
            font-weight: 600;
          }
          .department-card ul {
            margin: 0;
            padding-left: 16px;
            font-size: 13px;
            color: #6c757d;
          }
          .department-card li {
            margin-bottom: 4px;
          }
          .checkbox-group {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            margin: 20px 0;
            background: #f8f9fa;
            padding: 20px;
            border-radius: 12px;
          }
          .checkbox-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px;
            background: white;
            border-radius: 8px;
            border: 1px solid #e9ecef;
            transition: all 0.3s ease;
          }
          .checkbox-item:hover {
            border-color: #007bff;
            box-shadow: 0 2px 8px rgba(0,123,255,0.1);
          }
          .checkbox-item input[type="checkbox"] {
            width: auto;
            cursor: pointer;
            transform: scale(1.2);
          }
          .checkbox-item label {
            margin: 0;
            font-weight: 500;
            cursor: pointer;
            font-size: 14px;
          }
          .button-group {
            margin-top: 30px;
            text-align: center;
            display: flex;
            gap: 12px;
            justify-content: center;
            flex-wrap: wrap;
          }
          button {
            background: linear-gradient(135deg, #007bff, #0056b3);
            color: white;
            border: none;
            padding: 14px 28px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            min-width: 120px;
          }
          button:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0,123,255,0.3);
          }
          button.cancel {
            background: linear-gradient(135deg, #6c757d, #5a6268);
          }
          button.cancel:hover {
            box-shadow: 0 4px 12px rgba(108,117,125,0.3);
          }
          button.preview {
            background: linear-gradient(135deg, #28a745, #20c997);
          }
          button.preview:hover {
            box-shadow: 0 4px 12px rgba(40,167,69,0.3);
          }
          button.test {
            background: linear-gradient(135deg, #dc3545, #c82333);
          }
          button.test:hover {
            box-shadow: 0 4px 12px rgba(220,53,69,0.3);
          }
          .test-section {
            background: linear-gradient(135deg, #fff3cd, #ffeaa7);
            padding: 20px;
            border-radius: 12px;
            margin: 20px 0;
            border: 1px solid #ffeaa7;
          }
          .test-input {
            margin-bottom: 12px;
          }
          .test-result {
            background: linear-gradient(135deg, #d4edda, #a3d977);
            padding: 16px;
            border-radius: 8px;
            margin-top: 12px;
            font-weight: 500;
            white-space: pre-wrap;
            font-family: 'Monaco', 'Menlo', monospace;
            font-size: 13px;
          }
          .divider {
            height: 2px;
            background: linear-gradient(90deg, transparent, #007bff, transparent);
            margin: 25px 0;
            border-radius: 1px;
          }
          #pluralColumnGroup, #seniorityColumnGroup { 
             display: block;
          }
          .feature-toggle {
            background: white;
            border: 2px solid #007bff;
            border-radius: 12px;
            padding: 16px;
            margin: 12px 0;
            transition: all 0.3s ease;
          }
          .feature-toggle:hover {
            box-shadow: 0 4px 12px rgba(0,123,255,0.1);
          }
          .feature-toggle.active {
            background: #f8f9ff;
            border-color: #0056b3;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>🚀 Розумна обробка посад</h2>

          <div class="info">
            ✨ <strong>Нові можливості:</strong> Автоматичне визначення департаментів, створення множинних форм посад, аналіз рівня сеньйорності, розширена база назв та ключових слів.
          </div>

          <div class="form-section">
            <h3 style="margin-top: 0; color: #2c3e50;">🎯 Оберіть функції для обробки:</h3>
            <div class="checkbox-group">
              <div class="checkbox-item feature-toggle" id="deptToggle">
                <input type="checkbox" id="findDepartments" checked onchange="updateFormVisibility()">
                <label for="findDepartments">🏢 Визначити департаменти</label>
              </div>
              <div class="checkbox-item feature-toggle" id="pluralToggle">
                <input type="checkbox" id="createPlurals" checked onchange="updateFormVisibility()">
                <label for="createPlurals">📝 Створити множинні форми</label>
              </div>
              <div class="checkbox-item feature-toggle" id="seniorityToggle">
                <input type="checkbox" id="analyzeSeniority" onchange="updateFormVisibility()">
                <label for="analyzeSeniority">⭐ Аналіз рівня сеньйорності</label>
              </div>
              <div class="checkbox-item feature-toggle" id="overwriteToggle">
                <input type="checkbox" id="overwriteExisting" checked>
                <label for="overwriteExisting">🔄 Перезаписати існуючі дані</label>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3 style="margin-top: 0; color: #2c3e50;">📋 Налаштування стовпців:</h3>
            
            <div class="form-group">
              <label for="titleColumn">🎯 Стовпець з посадами:</label>
              <select id="titleColumn"></select>
            </div>

            <div class="form-group" id="departmentColumnGroup">
              <label for="departmentColumn">🏢 Стовпець для департаментів:</label>
              <select id="departmentColumn"></select>
            </div>

            <div class="form-group" id="pluralColumnGroup">
              <label for="pluralColumn">📝 Стовпець для множинних форм:</label>
              <select id="pluralColumn"></select>
            </div>

            <div class="form-group" id="seniorityColumnGroup">
              <label for="seniorityColumn">⭐ Стовпець для рівня сеньйорності:</label>
              <select id="seniorityColumn"></select>
            </div>

            <div class="form-group">
              <label for="startRow">🚀 Початковий рядок:</label>
              <input type="number" id="startRow" value="2" min="1">
            </div>
          </div>

          <div class="divider"></div>

          <div id="departmentsInfo">
            <h3 style="color: #2c3e50;">🎯 Департаменти та рівні сеньйорності:</h3>
            <div class="departments-grid">
              <div class="department-card">
                <h4>finance</h4>
                <ul>
                  <li>CFO, Finance Directors</li>
                  <li>Controllers, Accountants</li>
                  <li>Treasurers, Financial Analysts</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>technology</h4>
                <ul>
                  <li>CTO, CIO, Engineering</li>
                  <li>Software Engineers, DevOps</li>
                  <li>Data Scientists, AI, Cloud</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>operations</h4>
                <ul>
                  <li>COO, Operations Directors</li>
                  <li>Partners, General Managers</li>
                  <li>Supply Chain, Logistics</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>procurement</h4>
                <ul>
                  <li>Procurement Managers</li>
                  <li>Sourcing Specialists</li>
                  <li>Vendor Managers</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>hr</h4>
                <ul>
                  <li>CHRO, HR Directors</li>
                  <li>Recruiters, Talent Acquisition</li>
                  <li>HR Business Partners</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>sales</h4>
                <ul>
                  <li>CRO, Sales Directors</li>
                  <li>Account Executives</li>
                  <li>Business Development</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>marketing</h4>
                <ul>
                  <li>CMO, Marketing Directors</li>
                  <li>Content, SEO, Social Media</li>
                  <li>Brand Managers</li>
                </ul>
              </div>
              <div class="department-card">
                <h4>other</h4>
                <ul>
                  <li>Unclassified roles</li>
                  <li>Mixed responsibilities</li>
                </ul>
              </div>
            </div>
            
            <div style="margin-top: 20px;">
              <h4 style="color: #2c3e50;">⭐ Рівні сеньйорності:</h4>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 10px;">
                <div style="background: #fff3cd; padding: 8px; border-radius: 6px; text-align: center;">c-level</div>
                <div style="background: #d4edda; padding: 8px; border-radius: 6px; text-align: center;">vp level</div>
                <div style="background: #cce5ff; padding: 8px; border-radius: 6px; text-align: center;">director</div>
                <div style="background: #e2e3e5; padding: 8px; border-radius: 6px; text-align: center;">manager</div>
                <div style="background: #fff0f5; padding: 8px; border-radius: 6px; text-align: center;">senior</div>
                <div style="background: #f0fff0; padding: 8px; border-radius: 6px; text-align: center;">mid-level</div>
                <div style="background: #f5f5f5; padding: 8px; border-radius: 6px; text-align: center;">junior</div>
              </div>
            </div>
          </div>

          <div class="test-section">
            <h4 style="margin-top: 0; color: #2c3e50;">🧪 Тестування функцій:</h4>
            <div class="test-input">
              <input type="text" id="testTitle" placeholder="Введіть назву посади для тесту (наприклад: Senior Software Engineer)..."
                     style="width: calc(75% - 5px); display: inline-block; margin-right: 10px;">
              <button class="test" onclick="testFunctions()" style="width: calc(25% - 5px); display: inline-block; padding: 12px;">
                🔍 Тест
              </button>
            </div>
            <div id="testResult" class="test-result" style="display: none;"></div>
          </div>

          <div class="button-group">
            <button class="preview" onclick="previewProcessing()">👁️ Попередній перегляд</button>
            <button onclick="processData()">🚀 Обробити дані</button>
            <button onclick="exportResults()" style="background: linear-gradient(135deg, #17a2b8, #138496);">📊 Експорт статистики</button>
            <button onclick="clearResults()" style="background: linear-gradient(135deg, #ffc107, #fd7e14);">🧹 Очистити результати</button>
            <button class="cancel" onclick="google.script.host.close()">❌ Скасувати</button>
          </div>
        </div>

        <script>
          window.onload = function() {
            google.script.run
              .withSuccessHandler(function(columns) {
                populateColumnSelectors(columns);
                updateFormVisibility();
              })
              .withFailureHandler(function(error) {
                console.error('Помилка завантаження стовпців:', error);
                var fallbackColumns = [];
                for(var i = 1; i <= 26; i++) {
                  var letter = String.fromCharCode(64 + i);
                  fallbackColumns.push({
                    index: i,
                    name: letter + ' - Стовпець ' + letter
                  });
                }
                populateColumnSelectors(fallbackColumns);
                updateFormVisibility();
              })
              .getAvailableColumns();
          };

          function updateFormVisibility() {
            var findDepts = document.getElementById('findDepartments').checked;
            var createPlurals = document.getElementById('createPlurals').checked;
            var analyzeSeniority = document.getElementById('analyzeSeniority').checked;

            document.getElementById('deptToggle').className = 'checkbox-item feature-toggle' + (findDepts ? ' active' : '');
            document.getElementById('pluralToggle').className = 'checkbox-item feature-toggle' + (createPlurals ? ' active' : '');
            document.getElementById('seniorityToggle').className = 'checkbox-item feature-toggle' + (analyzeSeniority ? ' active' : '');

            document.getElementById('departmentColumnGroup').style.display = findDepts ? 'block' : 'none';
            document.getElementById('pluralColumnGroup').style.display = createPlurals ? 'block' : 'none';
            document.getElementById('seniorityColumnGroup').style.display = analyzeSeniority ? 'block' : 'none';
            document.getElementById('departmentsInfo').style.display = (findDepts || analyzeSeniority) ? 'block' : 'none';

            if (!findDepts && !createPlurals && !analyzeSeniority) {
              alert('Будь ласка, виберіть хоча б одну функцію для обробки.');
              document.getElementById('findDepartments').checked = true;
              updateFormVisibility();
            }
          }

          function populateColumnSelectors(columns) {
            var selectors = ['titleColumn', 'departmentColumn', 'pluralColumn', 'seniorityColumn'];
            var defaults = [2, 4, 3, 5]; // B, D, C, E

            selectors.forEach(function(selectorId, index) {
              var select = document.getElementById(selectorId);
              select.innerHTML = '';
              
              columns.forEach(function(column) {
                var option = document.createElement('option');
                option.value = column.index;
                option.textContent = column.name;
                if (column.index === defaults[index]) option.selected = true;
                select.appendChild(option);
              });
            });
          }

          function getSettings() {
            return {
              titleColumn: parseInt(document.getElementById('titleColumn').value),
              departmentColumn: parseInt(document.getElementById('departmentColumn').value),
              pluralColumn: parseInt(document.getElementById('pluralColumn').value),
              seniorityColumn: parseInt(document.getElementById('seniorityColumn').value),
              startRow: parseInt(document.getElementById('startRow').value),
              findDepartments: document.getElementById('findDepartments').checked,
              createPlurals: document.getElementById('createPlurals').checked,
              analyzeSeniority: document.getElementById('analyzeSeniority').checked,
              overwriteExisting: document.getElementById('overwriteExisting').checked
            };
          }

          function testFunctions() {
            var title = document.getElementById('testTitle').value;
            if (!title.trim()) {
              alert('Введіть назву посади для тестування');
              return;
            }
            var settings = getSettings();
            
            google.script.run
              .withSuccessHandler(function(result) {
                var resultDiv = document.getElementById('testResult');
                resultDiv.style.display = 'block';
                var resultText = '🎯 <strong>Посада:</strong> "' + title + '"\\n\\n';

                if (settings.findDepartments && result.department) {
                  resultText += '🏢 <strong>Департамент:</strong> ' + result.department + '\\n';
                }
                if (settings.createPlurals && result.plural) {
                  resultText += '📝 <strong>Множинна форма:</strong> "' + result.plural + '"\\n';
                }
                if (settings.analyzeSeniority && result.seniority) {
                  resultText += '⭐ <strong>Рівень:</strong> ' + result.seniority + '\\n';
                }
                
                resultDiv.innerHTML = resultText.replace(/\\n/g, '<br>');
              })
              .withFailureHandler(function(error) {
                document.getElementById('testResult').style.display = 'block';
                document.getElementById('testResult').innerHTML = '❌ Помилка: ' + error.message;
              })
              .testTitleProcessing(title, settings);
          }

          function previewProcessing() {
            var settings = getSettings();
            if (!settings.findDepartments && !settings.createPlurals && !settings.analyzeSeniority) {
                 alert("Будь ласка, виберіть хоча б одну опцію для попереднього перегляду.");
                 return;
            }
            
            google.script.run
              .withSuccessHandler(function(result) {
                alert(result);
              })
              .withFailureHandler(function(error) {
                alert('Помилка попереднього перегляду: ' + error.message);
              })
              .previewDataProcessing(settings);
          }

          function processData() {
            var settings = getSettings();
            if (!settings.findDepartments && !settings.createPlurals && !settings.analyzeSeniority) {
                 alert("Будь ласка, виберіть хоча б одну опцію для обробки.");
                 return;
            }

            var message = 'Ви впевнені, що хочете розпочати обробку?\\n\\n';
            var actions = [];
            if (settings.findDepartments) actions.push('• Визначення департаментів');
            if (settings.createPlurals) actions.push('• Створення множинних форм');
            if (settings.analyzeSeniority) actions.push('• Аналіз рівня сеньйорності');
            
            message += actions.join('\\n') + '\\n\\nПочинаючи з рядка: ' + settings.startRow;

            if (confirm(message)) {
              var processButton = event.target;
              processButton.disabled = true;
              processButton.textContent = '⏳ Обробка...';

              google.script.run
                .withSuccessHandler(function(stats) {
                  processButton.disabled = false;
                  processButton.textContent = '🚀 Обробити дані';

                  var resultMessage = '✅ Обробку успішно завершено!\\n\\n📊 Статистика:\\n';
                  resultMessage += '• Всього оброблено: ' + stats.total + ' посад\\n';

                  if (settings.findDepartments && stats.departmentsFound !== undefined) {
                    resultMessage += '• Визначено департаментів: ' + stats.departmentsFound + '\\n';
                  }
                  if (settings.createPlurals && stats.pluralsCreated !== undefined) {
                    resultMessage += '• Створено множинних форм: ' + stats.pluralsCreated + '\\n';
                  }
                  if (settings.analyzeSeniority && stats.seniorityAnalyzed !== undefined) {
                    resultMessage += '• Проаналізовано рівні: ' + stats.seniorityAnalyzed + '\\n';
                  }

                  if (stats.topDepartments) {
                    resultMessage += '\\n🏆 Топ департаменти:\\n' + stats.topDepartments;
                  }

                  alert(resultMessage);
                  google.script.host.close();
                })
                .withFailureHandler(function(error) {
                  processButton.disabled = false;
                  processButton.textContent = '🚀 Обробити дані';
                  alert('Помилка обробки: ' + error.message);
                })
                .processDataWithSettings(settings);
            }
          }

          function exportResults() {
            google.script.run
              .withSuccessHandler(function(result) {
                alert('📊 ' + result);
              })
              .withFailureHandler(function(error) {
                alert('Помилка експорту: ' + error.message);
              })
              .exportProcessingResults();
          }

          function clearResults() {
            var settings = getSettings();
            google.script.run
              .withSuccessHandler(function() {
                alert('🧹 Результати очищено!');
              })
              .withFailureHandler(function(error) {
                alert('Помилка очищення: ' + error.message);
              })
              .clearProcessingResults(settings);
          }
        </script>
      </body>
    </html>
  `)
  .setWidth(900)
  .setHeight(800);

  ui.showModalDialog(html, '🚀 Розумна обробка посад');
}

// Функція тестування
function testTitleProcessing(title, settings) {
  var result = {};
  if (!title || typeof title !== 'string') {
    return { department: "N/A", plural: "N/A", seniority: "N/A" };
  }

  if (settings.findDepartments) {
    result.department = findDepartment(title);
  }

  if (settings.createPlurals) {
    result.plural = createPluralTitle(title);
  }

  if (settings.analyzeSeniority) {
    result.seniority = analyzeSeniorityLevel(title);
  }

  return result;
}

// Функція попереднього перегляду
function previewDataProcessing(settings) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRowData = sheet.getLastRow();

  if (lastRowData < settings.startRow) {
    return "⚠️ Немає даних для обробки у вказаному діапазоні.";
  }

  var numRowsToPreview = Math.min(5, lastRowData - settings.startRow + 1);
  var range = sheet.getRange(settings.startRow, settings.titleColumn, numRowsToPreview, 1);
  var values = range.getValues();

  var preview = "👁️ Попередній перегляд (перші " + numRowsToPreview + " записів):\\n\\n";
  var processedCount = 0;

  for (var i = 0; i < values.length; i++) {
    var title = values[i][0];
    if (title && typeof title === 'string' && title.trim() !== "") {
      processedCount++;
      preview += (i + 1) + ". \"" + title + "\"\\n";

      if (settings.findDepartments) {
        var department = findDepartment(title);
        preview += "   🏢 Департамент: " + department + "\\n";
      }

      if (settings.createPlurals) {
        var plural = createPluralTitle(title);
        preview += "   📝 Множина: " + plural + "\\n";
      }

      if (settings.analyzeSeniority) {
        var seniority = analyzeSeniorityLevel(title);
        preview += "   ⭐ Рівень: " + seniority + "\\n";
      }
      preview += "\\n";
    }
  }

  if (processedCount === 0) {
    return "⚠️ У вибраному стовпці не знайдено текстових значень для попереднього перегляду.";
  }

  return preview;
}

// Основна функція обробки
function processDataWithSettings(settings) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRowWithData = sheet.getLastRow();

  if (lastRowWithData < settings.startRow) {
    throw new Error("Немає даних для обробки. Початковий рядок більший за останній рядок з даними.");
  }

  // Валідація стовпців
  var columns = new Set([settings.departmentColumn, settings.pluralColumn, settings.seniorityColumn]);
  if (columns.has(settings.titleColumn)) {
    throw new Error("Стовпець з посадами не може збігатися з вихідними стовпцями.");
  }

  var numRowsToProcess = lastRowWithData - settings.startRow + 1;
  var titleRange = sheet.getRange(settings.startRow, settings.titleColumn, numRowsToProcess, 1);
  var titles = titleRange.getValues();

  var stats = {
    total: 0,
    departmentsFound: 0,
    pluralsCreated: 0,
    seniorityAnalyzed: 0,
    departmentCount: {},
    seniorityCount: {}
  };

  var departmentsData = [];
  var pluralsData = [];
  var seniorityData = [];

  for (var i = 0; i < titles.length; i++) {
    var title = titles[i][0];
    var currentDept = '';
    var currentPlural = '';
    var currentSeniority = '';

    if (title && typeof title === 'string' && title.trim() !== '') {
      stats.total++;
      var cleanTitle = title.trim();

      if (settings.findDepartments) {
        currentDept = findDepartment(cleanTitle);
        if (currentDept && currentDept !== "other") {
          stats.departmentsFound++;
          stats.departmentCount[currentDept] = (stats.departmentCount[currentDept] || 0) + 1;
        }
      }

      if (settings.createPlurals) {
        currentPlural = createPluralTitle(cleanTitle);
        if (currentPlural && currentPlural !== cleanTitle) {
          stats.pluralsCreated++;
        }
      }

      if (settings.analyzeSeniority) {
        currentSeniority = analyzeSeniorityLevel(cleanTitle);
        if (currentSeniority && currentSeniority !== "unknown") {
          stats.seniorityAnalyzed++;
          stats.seniorityCount[currentSeniority] = (stats.seniorityCount[currentSeniority] || 0) + 1;
        }
      }
    }

    if (settings.findDepartments) {
      departmentsData.push([currentDept]);
    }
    if (settings.createPlurals) {
      pluralsData.push([currentPlural]);
    }
    if (settings.analyzeSeniority) {
      seniorityData.push([currentSeniority]);
    }
  }

  // Запис результатів
  if (settings.findDepartments && departmentsData.length > 0) {
    if (settings.overwriteExisting || sheet.getRange(settings.startRow, settings.departmentColumn, 1, 1).getValue() === '') {
      sheet.getRange(settings.startRow, settings.departmentColumn, departmentsData.length, 1).setValues(departmentsData);
    }
  }
  if (settings.createPlurals && pluralsData.length > 0) {
    if (settings.overwriteExisting || sheet.getRange(settings.startRow, settings.pluralColumn, 1, 1).getValue() === '') {
      sheet.getRange(settings.startRow, settings.pluralColumn, pluralsData.length, 1).setValues(pluralsData);
    }
  }
  if (settings.analyzeSeniority && seniorityData.length > 0) {
    if (settings.overwriteExisting || sheet.getRange(settings.startRow, settings.seniorityColumn, 1, 1).getValue() === '') {
      sheet.getRange(settings.startRow, settings.seniorityColumn, seniorityData.length, 1).setValues(seniorityData);
    }
  }

  // Топ департаменти
  if (settings.findDepartments && Object.keys(stats.departmentCount).length > 0) {
    var topDepartments = Object.entries(stats.departmentCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([dept, count]) => dept + ": " + count)
      .join("\\n");
    stats.topDepartments = topDepartments;
  }

  // Збереження статистики
  PropertiesService.getScriptProperties().setProperty('lastProcessingStats', JSON.stringify({
    stats: stats,
    date: new Date().toLocaleString('uk-UA'),
    settings: settings
  }));

  return stats;
}

// Функція експорту результатів
function exportProcessingResults() {
  var stats = PropertiesService.getScriptProperties().getProperty('lastProcessingStats');
  if (!stats) {
    return "Немає даних для експорту. Спочатку виконайте обробку.";
  }

  var data = JSON.parse(stats);
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  var exportSheet;

  try {
    exportSheet = sheet.getSheetByName("📊 Статистика обробки");
    if (!exportSheet) {
      exportSheet = sheet.insertSheet("📊 Статистика обробки");
    }
  } catch (e) {
    exportSheet = sheet.insertSheet("Stats_Export");
  }

  exportSheet.clear();

  // Заголовок
  exportSheet.getRange(1, 1).setValue("📊 СТАТИСТИКА ОБРОБКИ ПОСАД").setFontSize(16).setFontWeight("bold");
  exportSheet.getRange(2, 1).setValue("Дата: " + data.date).setFontStyle("italic");

  var row = 4;

  // Загальна статистика
  exportSheet.getRange(row, 1).setValue("📈 ЗАГАЛЬНА СТАТИСТИКА").setFontWeight("bold");
  row++;
  exportSheet.getRange(row, 1, 1, 2).setValues([["Всього посад оброблено:", data.stats.total]]);
  row++;

  if (data.settings.findDepartments) {
    exportSheet.getRange(row, 1, 1, 2).setValues([["Департаментів визначено:", data.stats.departmentsFound]]);
    row++;
  }

  if (data.settings.createPlurals) {
    exportSheet.getRange(row, 1, 1, 2).setValues([["Множинних форм створено:", data.stats.pluralsCreated]]);
    row++;
  }

  if (data.settings.analyzeSeniority) {
    exportSheet.getRange(row, 1, 1, 2).setValues([["Рівнів проаналізовано:", data.stats.seniorityAnalyzed]]);
    row++;
  }

  row += 2;

  // Статистика департаментів
  if (data.settings.findDepartments && data.stats.departmentCount) {
    exportSheet.getRange(row, 1).setValue("🏢 РОЗПОДІЛ ПО ДЕПАРТАМЕНТАХ").setFontWeight("bold");
    row++;
    exportSheet.getRange(row, 1, 1, 2).setValues([["Департамент", "Кількість"]]).setFontWeight("bold");
    row++;

    var deptEntries = Object.entries(data.stats.departmentCount).sort(([, a], [, b]) => b - a);
    for (var i = 0; i < deptEntries.length; i++) {
      exportSheet.getRange(row, 1, 1, 2).setValues([[deptEntries[i][0], deptEntries[i][1]]]);
      row++;
    }
    row += 2;
  }

  // Статистика сеньйорності
  if (data.settings.analyzeSeniority && data.stats.seniorityCount) {
    exportSheet.getRange(row, 1).setValue("⭐ РОЗПОДІЛ ПО РІВНЯХ").setFontWeight("bold");
    row++;
    exportSheet.getRange(row, 1, 1, 2).setValues([["Рівень", "Кількість"]]).setFontWeight("bold");
    row++;

    var seniorityEntries = Object.entries(data.stats.seniorityCount).sort(([, a], [, b]) => b - a);
    for (var i = 0; i < seniorityEntries.length; i++) {
      exportSheet.getRange(row, 1, 1, 2).setValues([[seniorityEntries[i][0], seniorityEntries[i][1]]]);
      row++;
    }
  }

  // Автоформатування
  exportSheet.autoResizeColumns(1, 2);

  return "Статистику експортовано в лист '" + exportSheet.getName() + "'";
}

// Функція очищення результатів
function clearProcessingResults(settings) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  if (lastRow < settings.startRow) {
    return;
  }

  var numRows = lastRow - settings.startRow + 1;

  if (settings.findDepartments) {
    sheet.getRange(settings.startRow, settings.departmentColumn, numRows, 1).clearContent();
  }
  if (settings.createPlurals) {
    sheet.getRange(settings.startRow, settings.pluralColumn, numRows, 1).clearContent();
  }
  if (settings.analyzeSeniority) {
    sheet.getRange(settings.startRow, settings.seniorityColumn, numRows, 1).clearContent();
  }
}

// Функція отримання доступних стовпців
function getAvailableColumns() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastCol = Math.max(sheet.getLastColumn(), 10);
  
  var columns = [];
  for (var i = 1; i <= lastCol; i++) {
    var columnName = columnToLetter(i);
    var headerValue = '';
    
    try {
      var headerCell = sheet.getRange(1, i).getValue();
      if (headerCell && headerCell.toString().trim() !== '') {
        headerValue = ' - ' + headerCell.toString().trim();
      }
    } catch (e) {
      // Ігноруємо помилки
    }
    
    columns.push({
      index: i,
      name: columnName + headerValue
    });
  }
  return columns;
}

// Допоміжна функція
function columnToLetter(column) {
  var temp, letter = '';
  while (column > 0) {
    temp = (column - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    column = (column - temp - 1) / 26;
  }
  return letter;
}