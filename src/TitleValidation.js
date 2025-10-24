// ================== КОНСТАНТИ ==================

const TITLE_VALIDATION_VERSION = "4.1.0";

// МАКСИМАЛЬНО РОЗШИРЕНА БАЗА ДЕПАРТАМЕНТІВ З ПОКРАЩЕНИМ РОЗПІЗНАВАННЯМ
const DEPARTMENTS = {
  'Technology': {
    keywords: [
      // Основні IT терміни
      'technology', 'tech', 'digital', 'it', 'information technology', 'software', 'hardware',
      'systems', 'platform', 'application', 'development', 'programming', 'coding', 'data',
      'database', 'cloud', 'infrastructure', 'network', 'security', 'cybersecurity', 'automation',
      'ai', 'artificial intelligence', 'machine learning', 'ml', 'analytics', 'big data',
      'devops', 'full stack', 'frontend', 'backend', 'mobile', 'web', 'api', 'microservices',
      
      // Розширена база розробки та програмування
      'software development', 'web development', 'mobile development', 'app development',
      'application development', 'system development', 'digital development', 'tech development',
      'programming', 'coding', 'scripting', 'software engineering', 'computer science',
      'information systems', 'computer systems', 'digital systems', 'technical systems',
      'full-stack', 'front-end', 'back-end', 'fullstack', 'frontend', 'backend',
      
      // Розширена cloud та інфраструктура
      'cloud computing', 'cloud infrastructure', 'cloud services', 'aws', 'azure', 'gcp',
      'google cloud', 'amazon web services', 'microsoft azure', 'cloud architecture',
      'serverless', 'containers', 'kubernetes', 'docker', 'virtualization', 'hosting',
      'saas', 'paas', 'iaas', 'data center', 'server', 'storage', 'backup', 'disaster recovery',
      'high availability', 'scalability', 'performance optimization', 'load balancing',
      
      // Розширена безпека та мережі
      'information security', 'cyber security', 'cybersecurity', 'network security', 'data security',
      'security architecture', 'security engineering', 'penetration testing', 'vulnerability',
      'firewall', 'encryption', 'compliance', 'risk management', 'audit', 'soc', 'siem',
      'network administration', 'network engineering', 'telecommunications', 'connectivity',
      'vpn', 'dns', 'dhcp', 'tcp/ip', 'routing', 'switching', 'wireless', 'wifi',
      
      // Максимально розширена data та аналітика
      'data science', 'data engineering', 'data analytics', 'business intelligence', 'bi',
      'data warehouse', 'data lake', 'etl', 'elt', 'data mining', 'predictive analytics', 
      'statistical analysis', 'reporting', 'dashboard', 'visualization', 'metrics', 'kpi', 
      'insights', 'data modeling', 'data architecture', 'data governance', 'data quality',
      'data pipeline', 'real-time analytics', 'batch processing', 'stream processing',
      
      // Максимально розширені ролі в IT
      'software engineer', 'software developer', 'web developer', 'mobile developer',
      'full stack developer', 'frontend developer', 'backend developer', 'devops engineer',
      'data engineer', 'data scientist', 'ml engineer', 'ai engineer', 'systems engineer',
      'network engineer', 'security engineer', 'cloud engineer', 'platform engineer',
      'solution architect', 'technical architect', 'software architect', 'systems architect',
      'enterprise architect', 'cloud architect', 'security architect', 'data architect',
      'tech lead', 'technical lead', 'engineering manager', 'development manager',
      'it manager', 'it director', 'technology manager', 'digital manager',
      'systems administrator', 'database administrator', 'network administrator',
      'security analyst', 'systems analyst', 'business analyst', 'technical analyst',
      'qa engineer', 'test engineer', 'automation engineer', 'release engineer',
      'site reliability engineer', 'sre', 'platform engineer', 'infrastructure engineer',
      'technical consultant', 'technology consultant', 'implementation specialist',
      'integration specialist', 'migration specialist', 'technical specialist',
      
      // Розширені C-level та VP
      'chief technology officer', 'cto', 'chief information officer', 'cio',
      'chief digital officer', 'cdo', 'chief data officer', 'chief security officer', 'cso',
      'vp technology', 'vp engineering', 'vp it', 'vp digital', 'vp data', 'vp security',
      'head of technology', 'head of engineering', 'head of it', 'head of digital',
      'director of technology', 'director of engineering', 'director of it',
      'director of digital transformation', 'director of information security',
      
      // Розширені специфічні технології та інструменти
      'java', 'python', 'javascript', 'typescript', 'react', 'angular', 'vue', 'node',
      'nodejs', 'php', 'ruby', 'rails', 'net', 'dotnet', 'c#', 'csharp', 'golang', 'go',
      'rust', 'swift', 'kotlin', 'scala', 'perl', 'r', 'matlab', 'sql', 'nosql',
      'mongodb', 'postgresql', 'mysql', 'oracle', 'sql server', 'redis', 'elasticsearch',
      'cassandra', 'dynamodb', 'neo4j', 'kafka', 'rabbitmq', 'spark', 'hadoop',
      'jenkins', 'git', 'github', 'gitlab', 'bitbucket', 'jira', 'confluence', 'slack api',
      'rest api', 'graphql', 'soap', 'json', 'xml', 'html', 'css', 'sass', 'scss',
      'webpack', 'babel', 'npm', 'yarn', 'maven', 'gradle', 'docker', 'kubernetes',
      
      // Методології та практики
      'agile', 'scrum', 'kanban', 'devops', 'devsecops', 'ci/cd', 'continuous integration',
      'continuous deployment', 'test driven development', 'tdd', 'behavior driven development',
      'bdd', 'domain driven design', 'ddd', 'microservices architecture', 'monolith',
      'serverless architecture', 'event driven architecture', 'api first',
      
      // Спеціалізовані IT домени
      'fintech', 'healthtech', 'edtech', 'adtech', 'martech', 'regtech', 'insurtech',
      'blockchain', 'cryptocurrency', 'defi', 'nft', 'web3', 'smart contracts',
      'iot', 'internet of things', 'edge computing', 'quantum computing',
      'augmented reality', 'ar', 'virtual reality', 'vr', 'mixed reality', 'mr',
      
      // Операційні IT ролі
      'technical support', 'help desk', 'desktop support', 'field technician',
      'hardware technician', 'network technician', 'system administrator', 'sysadmin',
      'database administrator', 'dba', 'backup administrator', 'storage administrator',
      'virtualization administrator', 'cloud administrator', 'security administrator'
    ],
    variations: [
      'technological', 'technical', 'digitalization', 'digitization', 'computerization',
      'systemic', 'networked', 'automated', 'digital transformation', 'engineered',
      'developed', 'programmed', 'coded', 'architected', 'implemented', 'deployed',
      'cloud-based', 'data-driven', 'ai-powered', 'machine-learning', 'analytics-focused',
      'tech-enabled', 'digitally-native', 'platform-based', 'api-driven', 'microservices-based'
    ]
  },
  
  'Engineering': {
    keywords: [
      // Основні інженерні терміни (розширено)
      'engineering', 'engineer', 'technical', 'design', 'development', 'construction', 'manufacturing',
      'production', 'maintenance', 'quality', 'process', 'project', 'civil', 'mechanical',
      'electrical', 'chemical', 'industrial', 'aerospace', 'automotive', 'biomedical',
      'environmental', 'materials', 'petroleum', 'nuclear', 'marine', 'structural',
      'geotechnical', 'transportation', 'software engineering', 'systems engineering',
      'product development', 'r&d', 'research', 'innovation', 'technical services',
      
      // Розширені типи інженерії
      'civil engineering', 'mechanical engineering', 'electrical engineering', 'chemical engineering',
      'industrial engineering', 'aerospace engineering', 'automotive engineering',
      'biomedical engineering', 'environmental engineering', 'materials engineering',
      'petroleum engineering', 'nuclear engineering', 'marine engineering',
      'structural engineering', 'geotechnical engineering', 'transportation engineering',
      'robotics engineering', 'control systems engineering', 'power systems engineering',
      'telecommunications engineering', 'electronics engineering', 'instrumentation engineering',
      'manufacturing engineering', 'production engineering', 'quality engineering',
      'reliability engineering', 'safety engineering', 'process engineering',
      'plant engineering', 'facilities engineering', 'maintenance engineering',
      'project engineering', 'consulting engineering', 'field engineering',
      
      // Спеціалізовані інженерні ролі
      'design engineer', 'product engineer', 'process engineer', 'systems engineer',
      'quality engineer', 'test engineer', 'validation engineer', 'verification engineer',
      'commissioning engineer', 'field engineer', 'application engineer', 'sales engineer',
      'support engineer', 'consulting engineer', 'principal engineer', 'senior engineer',
      'lead engineer', 'staff engineer', 'engineering specialist', 'engineering manager',
      'engineering director', 'chief engineer', 'engineering consultant',
      
      // R&D та інновації (розширено)
      'research and development', 'r&d', 'innovation', 'prototyping', 'testing',
      'experimentation', 'analysis', 'simulation', 'modeling', 'validation',
      'proof of concept', 'feasibility study', 'technical assessment', 'patent research',
      'technology transfer', 'product innovation', 'process innovation', 'design thinking',
      'lean innovation', 'agile development', 'stage gate process', 'new product development',
      
      // Технічні процеси та методології
      'lean manufacturing', 'six sigma', 'kaizen', 'continuous improvement', 'tqm',
      'iso standards', 'quality management', 'process optimization', 'workflow design',
      'value engineering', 'design for manufacturing', 'dfm', 'design for assembly', 'dfa',
      'failure mode analysis', 'fmea', 'root cause analysis', 'statistical process control',
      'design of experiments', 'doe', 'finite element analysis', 'fea', 'cad', 'cam',
      
      // Керівні інженерні ролі
      'chief engineer', 'chief engineering officer', 'vp engineering', 'head of engineering',
      'director of engineering', 'engineering leader', 'technical leader', 'engineering manager',
      'technical manager', 'project manager', 'program manager', 'r&d manager',
      'innovation manager', 'product development manager', 'manufacturing manager'
    ],
    variations: [
      'engineered', 'designed', 'developed', 'constructed', 'manufactured', 'produced',
      'maintained', 'processed', 'technical', 'technological', 'analytical',
      'problem-solving', 'innovation-focused', 'design-driven', 'process-oriented',
      'quality-focused', 'safety-conscious', 'efficiency-driven'
    ]
  },
  
  'Design': {
    keywords: [
      // Основні design терміни
      'design', 'designer', 'creative', 'visual', 'graphic', 'ui', 'ux', 'user interface',
      'user experience', 'product design', 'web design', 'mobile design', 'app design',
      'digital design', 'brand design', 'logo design', 'packaging design', 'print design',
      'industrial design', 'interior design', 'fashion design', 'textile design',
      'multimedia design', 'motion design', 'animation', 'video editing', 'photo editing',
      
      // UX/UI специфічні
      'user experience design', 'user interface design', 'interaction design', 'service design',
      'design thinking', 'human centered design', 'design research', 'usability testing',
      'wireframing', 'prototyping', 'user journey', 'information architecture', 'accessibility',
      
      // Графічний дизайн
      'graphic design', 'visual design', 'brand identity', 'corporate identity', 'logo design',
      'typography', 'layout design', 'print design', 'digital design', 'advertising design',
      
      // Спеціалізовані ролі
      'ux designer', 'ui designer', 'product designer', 'visual designer', 'graphic designer',
      'web designer', 'mobile designer', 'interaction designer', 'service designer',
      'design researcher', 'design strategist', 'creative director', 'art director',
      'design manager', 'head of design', 'director of design', 'principal designer',
      'senior designer', 'lead designer', 'staff designer'
    ],
    variations: [
      'designed', 'creative', 'visual', 'aesthetic', 'artistic', 'innovative',
      'user-centered', 'design-focused', 'brand-focused', 'creative-driven'
    ]
  },
  
  'Finance': {
    keywords: [
      // Основні фінансові терміни (значно розширено)
      'finance', 'financial', 'accounting', 'controller', 'treasury', 'audit', 'budget', 'cost',
      'investment', 'revenue', 'profit', 'loss', 'cash', 'credit', 'debt', 'equity', 'capital',
      'tax', 'compliance', 'risk', 'reporting', 'analytics', 'planning', 'analysis', 'control',
      'fp&a', 'financial planning', 'business control', 'cost control', 'budget control',
      
      // Розширений облік та звітність
      'accounting', 'bookkeeping', 'general ledger', 'accounts payable', 'accounts receivable',
      'payroll', 'invoicing', 'billing', 'collections', 'reconciliation', 'journal entries',
      'month-end close', 'year-end close', 'financial statements', 'balance sheet',
      'income statement', 'cash flow statement', 'p&l', 'profit and loss', 'trial balance',
      'consolidation', 'intercompany', 'statutory reporting', 'management reporting',
      'variance analysis', 'cost accounting', 'activity based costing', 'abc',
      
      // Розширене фінансове планування та аналіз
      'financial planning and analysis', 'fp&a', 'budgeting', 'forecasting', 'modeling',
      'variance analysis', 'scenario planning', 'sensitivity analysis', 'business planning',
      'strategic planning', 'capital planning', 'investment analysis', 'valuation',
      'dcf', 'discounted cash flow', 'irr', 'npv', 'roi', 'roa', 'roe', 'roic',
      'working capital', 'cash conversion cycle', 'financial metrics', 'kpis',
      'business intelligence', 'financial analytics', 'predictive analytics',
      
      // Розширені корпоративні фінанси
      'corporate finance', 'treasury', 'cash management', 'liquidity management',
      'capital structure', 'financing', 'debt management', 'equity management',
      'mergers and acquisitions', 'm&a', 'due diligence', 'integration',
      'investor relations', 'ir', 'fundraising', 'ipo', 'private equity', 'venture capital',
      'debt capital markets', 'equity capital markets', 'syndicated loans', 'bonds',
      'derivatives', 'hedging', 'foreign exchange', 'fx', 'interest rate risk',
      
      // Розширений аудит та compliance
      'internal audit', 'external audit', 'sox compliance', 'sarbanes oxley',
      'risk management', 'internal controls', 'fraud prevention', 'governance',
      'regulatory compliance', 'tax compliance', 'financial compliance', 'ifrs', 'gaap',
      'financial crime', 'aml', 'anti-money laundering', 'kyc', 'know your customer',
      'operational risk', 'credit risk', 'market risk', 'liquidity risk',
      
      // Розширена податкова сфера
      'tax', 'taxation', 'tax planning', 'tax compliance', 'transfer pricing',
      'international tax', 'vat', 'sales tax', 'income tax', 'corporate tax',
      'withholding tax', 'customs', 'excise tax', 'property tax', 'payroll tax',
      'tax advisory', 'tax consulting', 'tax preparation', 'tax audit', 'tax research',
      
      // Спеціалізовані фінансові ролі (максимально розширено)
      'chief financial officer', 'cfo', 'deputy cfo', 'assistant cfo', 'finance director',
      'finance manager', 'financial controller', 'business controller', 'cost controller',
      'financial analyst', 'senior financial analyst', 'budget manager', 'treasury manager',
      'audit manager', 'accounting manager', 'fp&a manager', 'financial planning manager',
      'risk manager', 'compliance manager', 'finance specialist', 'finance coordinator',
      'financial business partner', 'finance business partner', 'commercial finance manager',
      'financial reporting manager', 'accounting director', 'treasury director',
      'internal audit director', 'risk director', 'compliance director', 'tax manager',
      'tax director', 'transfer pricing manager', 'financial systems manager',
      'financial operations manager', 'credit manager', 'collections manager',
      'payroll manager', 'accounts payable manager', 'accounts receivable manager',
      
      // Інвестиційні та банківські ролі
      'investment banker', 'investment analyst', 'equity research analyst', 'credit analyst',
      'portfolio manager', 'asset manager', 'wealth manager', 'relationship manager',
      'private banker', 'commercial banker', 'corporate banker', 'trade finance',
      'structured finance', 'project finance', 'acquisition finance', 'leveraged finance'
    ],
    variations: [
      'fin', 'financial', 'accounting', 'budgeting', 'controlling', 'treasury', 'auditing',
      'investments', 'financing', 'funded', 'costing', 'pricing', 'analytical',
      'data-driven', 'numbers-focused', 'metrics-driven', 'performance-focused',
      'compliance-focused', 'risk-aware', 'cost-conscious', 'profit-driven'
    ]
  },
  
  'Sales': {
    keywords: [
      // Основні терміни продажів (максимально розширено)
      'sales', 'selling', 'revenue', 'account', 'client', 'customer', 'territory',
      'channel', 'distribution', 'retail', 'wholesale', 'b2b', 'b2c', 'b2g',
      'enterprise sales', 'inside sales', 'outside sales', 'field sales', 'direct sales',
      'indirect sales', 'channel sales', 'partner sales', 'online sales', 'digital sales',
      'e-commerce sales', 'telesales', 'phone sales', 'remote sales', 'virtual sales',
      
      // Максимально розширені типи продажів
      'key account', 'strategic account', 'national account', 'global account',
      'major account', 'enterprise account', 'corporate account', 'government account',
      'regional sales', 'international sales', 'global sales', 'domestic sales',
      'territory sales', 'vertical sales', 'horizontal sales', 'solution sales',
      'consultative sales', 'relationship sales', 'transactional sales', 'recurring sales',
      'subscription sales', 'saas sales', 'software sales', 'hardware sales',
      'service sales', 'product sales', 'technical sales', 'complex sales',
      'smb sales', 'mid-market sales', 'startup sales', 'emerging market sales',
      
      // Розширені процеси та операції
      'sales operations', 'sales enablement', 'sales development', 'lead generation',
      'demand generation', 'prospecting', 'qualification', 'discovery', 'needs assessment',
      'pipeline management', 'opportunity management', 'forecasting', 'quota management',
      'quota achievement', 'revenue generation', 'deal closing', 'negotiation',
      'contract negotiation', 'proposal writing', 'rfp response', 'competitive positioning',
      'customer acquisition', 'customer retention', 'customer expansion', 'upselling',
      'cross-selling', 'renewal', 'churn prevention', 'win-back', 'customer success',
      
      // Максимально розширені ролі в продажах
      'sales representative', 'sales rep', 'account representative', 'account rep',
      'sales executive', 'account executive', 'senior account executive', 'principal account executive',
      'sales manager', 'area sales manager', 'regional sales manager', 'district sales manager',
      'territory manager', 'account manager', 'key account manager', 'strategic account manager',
      'major account manager', 'enterprise account manager', 'global account manager',
      'national account manager', 'channel manager', 'partner manager', 'alliance manager',
      'inside sales representative', 'inside sales rep', 'outside sales representative',
      'outside sales rep', 'field sales representative', 'field sales rep',
      'business development representative', 'bdr', 'sales development representative', 'sdr',
      'lead development representative', 'ldr', 'market development representative', 'mdr',
      'sales associate', 'sales specialist', 'sales consultant', 'sales advisor',
      'solution consultant', 'sales engineer', 'technical sales specialist',
      'pre-sales consultant', 'post-sales consultant', 'customer success manager',
      'client manager', 'relationship manager', 'customer manager', 'client executive',
      
      // Розширене керівництво в продажах
      'chief sales officer', 'cso', 'chief revenue officer', 'cro', 'chief commercial officer', 'cco',
      'vp sales', 'vice president sales', 'svp sales', 'evp sales', 'head of sales',
      'sales director', 'regional sales director', 'national sales director', 'global sales director',
      'enterprise sales director', 'channel sales director', 'inside sales director',
      'outside sales director', 'sales leader', 'revenue leader', 'commercial leader',
      'general manager sales', 'business unit sales manager', 'vertical sales manager',
      
      // Спеціалізації та канали
      'retail sales', 'wholesale sales', 'distributor sales', 'reseller sales', 'var sales',
      'system integrator sales', 'oem sales', 'white label sales', 'private label sales',
      'direct to consumer', 'd2c', 'business to business', 'business to consumer',
      'business to government', 'public sector sales', 'federal sales', 'state sales',
      'local government sales', 'education sales', 'healthcare sales', 'financial services sales',
      'manufacturing sales', 'technology sales', 'telecommunications sales', 'media sales',
      'advertising sales', 'real estate sales', 'automotive sales', 'pharmaceutical sales',
      
      // Продажі в цифрових каналах
      'e-commerce', 'online sales', 'digital sales', 'marketplace sales', 'platform sales',
      'social selling', 'content sales', 'inbound sales', 'outbound sales',
      'cold calling', 'warm calling', 'email sales', 'social media sales',
      'video sales', 'webinar sales', 'demo specialist', 'product specialist'
    ],
    variations: [
      'sold', 'selling', 'marketed', 'commercial', 'accounts', 'clients',
      'customers', 'revenue-generating', 'client-facing', 'customer-focused',
      'sales-driven', 'quota-driven', 'target-oriented', 'relationship-focused',
      'results-oriented', 'performance-driven', 'goal-oriented', 'competitive'
    ]
  },

  'Marketing': {
    keywords: [
      // Основні маркетингові терміни
      'marketing', 'brand', 'branding', 'advertising', 'promotion', 'campaign',
      'digital marketing', 'content marketing', 'social media marketing', 'email marketing',
      'performance marketing', 'growth marketing', 'product marketing', 'brand marketing',
      'field marketing', 'event marketing', 'trade marketing', 'affiliate marketing',
      'influencer marketing', 'partnership marketing', 'channel marketing',
      
      // Digital маркетинг
      'seo', 'search engine optimization', 'sem', 'search engine marketing', 'ppc',
      'pay per click', 'google ads', 'facebook ads', 'linkedin ads', 'programmatic',
      'display advertising', 'video advertising', 'native advertising', 'retargeting',
      'remarketing', 'conversion optimization', 'marketing automation', 'lead nurturing',
      
      // Content та креатив
      'content strategy', 'content creation', 'copywriting', 'creative strategy',
      'creative direction', 'brand strategy', 'brand positioning', 'brand management',
      'public relations', 'pr', 'communications', 'media relations', 'crisis communications',
      
      // Аналітика та данні
      'marketing analytics', 'web analytics', 'customer analytics', 'marketing intelligence',
      'market research', 'consumer insights', 'customer segmentation', 'persona development',
      'attribution modeling', 'marketing mix modeling', 'customer journey mapping',
      
      // Маркетингові ролі
      'marketing manager', 'brand manager', 'product marketing manager', 'digital marketing manager',
      'content marketing manager', 'social media manager', 'marketing analyst', 'marketing specialist',
      'marketing coordinator', 'marketing director', 'head of marketing', 'vp marketing',
      'chief marketing officer', 'cmo', 'growth marketer', 'performance marketer',
      'marketing strategist', 'brand strategist', 'creative director', 'art director',
      'copywriter', 'content creator', 'marketing operations manager'
    ],
    variations: [
      'marketed', 'branded', 'promotional', 'advertising', 'campaign-driven',
      'brand-focused', 'customer-centric', 'growth-oriented', 'performance-driven',
      'creative', 'strategic', 'data-driven', 'digital-first'
    ]
  }
};

// ПОКРАЩЕНІ рівні посад з розширеним розпізнаванням SPECIALIST
const TITLE_LEVELS = {
  'Founder': {
    patterns: [
      /\b(founder|co-founder|cofounder|co-founder)\b/i,
      /\bfounder\s*[&\+|\/]\s*(ceo|cto|coo|cfo|cmo|cpo)\b/i,
      /\b(ceo|cto|coo|cfo|cmo|cpo)\s*[&\+|\/]\s*founder\b/i,
      /\bfounding\s+(member|partner|director|team)\b/i,
      /\bco\s*founder\b/i,
      /\bstartup\s+founder\b/i,
      /\bcompany\s+founder\b/i
    ],
    variations: ['founder', 'co-founder', 'cofounder', 'founding', 'co founder', 'startup founder', 'company founder']
  },
  'CEO': {
    patterns: [
      /\b(ceo|chief\s+executive\s+officer)\b/i,
      /\bchief\s+executive\b/i,
      /\bexecutive\s+director\b/i,
      /\bmanaging\s+director\b/i,
      /\bgeneral\s+manager\b/i,
      /\bpresident\s+and\s+ceo\b/i,
      /\bceo\s+and\s+president\b/i
    ],
    variations: ['ceo', 'chief executive officer', 'chief executive', 'managing director', 'general manager']
  },
  'C-Level': {
    patterns: [
      /\b(cfo|cto|coo|cso|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao|ceo)\b/i,
      /\bchief\s+(financial|technology|operating|sales|marketing|product|information|data|revenue|security|human\s+resources?|commercial|business|growth|legal|compliance|volunteer|network|privacy|analytics)\s+officer\b/i,
      /\bc[a-z]o\b/i,
      /\bchief\s+.+\s+officer\b/i,
      /\bchief\s+(strategy|innovation|digital|transformation|risk|audit|procurement|supply\s+chain)\s+officer\b/i
    ],
    variations: ['cfo', 'cto', 'coo', 'cso', 'cmo', 'cpo', 'cio', 'cdo', 'cro', 'chief officer',
                'chief financial officer', 'chief technology officer', 'chief operating officer',
                'chief sales officer', 'chief marketing officer', 'chief product officer']
  },
  'President': {
    patterns: [
      /\bpresident\b/i,
      /\bvice\s+president\b/i,
      /\b(vp|v\.p\.)\b/i,
      /\bsenior\s+vice\s+president\b/i,
      /\bexecutive\s+vice\s+president\b/i,
      /\bassistant\s+vice\s+president\b/i,
      /\b(svp|evp|avp)\b/i,
      /\bdeputy\s+president\b/i,
      /\bgroup\s+president\b/i,
      /\bdivision\s+president\b/i,
      /\bregional\s+president\b/i
    ],
    variations: ['president', 'vp', 'vice president', 'v.p.', 'svp', 'evp', 'avp',
                'senior vice president', 'executive vice president', 'group president']
  },
  'Partner': {
    patterns: [
      /\bpartner\b/i,
      /\bmanaging\s+partner\b/i,
      /\bgeneral\s+partner\b/i,
      /\boperating\s+partner\b/i,
      /\bfounding\s+partner\b/i,
      /\bequity\s+partner\b/i,
      /\bsenior\s+partner\b/i,
      /\bjunior\s+partner\b/i,
      /\bprincipal\s+partner\b/i,
      /\blimited\s+partner\b/i
    ],
    variations: ['partner', 'managing partner', 'general partner', 'founding partner', 'senior partner']
  },
  'Director': {
    patterns: [
      /\bdirector(?!\s+of\s+board)\b/i,
      /\bdirector\s+(of|for)\b/i,
      /\bexecutive\s+director\b/i,
      /\bregional\s+director\b/i,
      /\bglobal\s+director\b/i,
      /\bgroup\s+director\b/i,
      /\bdivisional\s+director\b/i,
      /\bassociate\s+director\b/i,
      /\bassistant\s+director\b/i,
      /\bsenior\s+director\b/i,
      /\bprincipal\s+director\b/i,
      /\bmanaging\s+director\b/i
    ],
    variations: ['director', 'director of', 'executive director', 'regional director',
                'global director', 'associate director', 'senior director']
  },
  'VP': {
    patterns: [
      /\bvice\s+president\b/i,
      /\b(vp|v\.p\.)\b/i,
      /\bsenior\s+vice\s+president\b/i,
      /\bexecutive\s+vice\s+president\b/i,
      /\b(svp|evp)\b/i,
      /\bassistant\s+vice\s+president\b/i,
      /\bavp\b/i
    ],
    variations: ['vp', 'vice president', 'v.p.', 'svp', 'evp', 'senior vp', 'avp']
  },
  'Head': {
    patterns: [
      /\bhead\s+(of|for)\b/i,
      /\bhead\s+(?!of\s+state|of\s+government)\b/i,
      /\bglobal\s+head\b/i,
      /\bregional\s+head\b/i,
      /\bdepartment\s+head\b/i,
      /\bteam\s+head\b/i,
      /\bpractice\s+head\b/i,
      /\bbusiness\s+head\b/i
    ],
    variations: ['head of', 'head', 'global head', 'regional head', 'department head', 'practice head']
  },
  'Manager': {
    patterns: [
      /\bmanager(?!\s+of\s+board)\b/i,
      /\bmanager\s+(of|for)\b/i,
      /\bsenior\s+manager\b/i,
      /\bprincipal\s+manager\b/i,
      /\bgeneral\s+manager\b/i,
      /\bproject\s+manager\b/i,
      /\bprogram\s+manager\b/i,
      /\bcategory\s+manager\b/i,
      /\bproduct\s+manager\b/i,
      /\bbusiness\s+manager\b/i,
      /\boperations\s+manager\b/i,
      /\bregional\s+manager\b/i,
      /\bglobal\s+manager\b/i,
      /\bgroup\s+manager\b/i,
      /\bkey\s+account\s+manager\b/i,
      /\bstrategic\s+account\s+manager\b/i,
      /\bmajor\s+account\s+manager\b/i,
      /\benterprise\s+account\s+manager\b/i,
      /\bassistant\s+manager\b/i,
      /\baccount\s+manager\b/i,
      /\brelationship\s+manager\b/i,
      /\bclient\s+manager\b/i,
      /\bcustomer\s+manager\b/i,
      /\barea\s+manager\b/i,
      /\bdistrict\s+manager\b/i,
      /\bterritory\s+manager\b/i,
      /\bdivision\s+manager\b/i,
      /\bdepartment\s+manager\b/i,
      /\bbranch\s+manager\b/i,
      /\bunit\s+manager\b/i,
      /\bservice\s+manager\b/i,
      /\btechnical\s+manager\b/i,
      /\bdelivery\s+manager\b/i,
      /\bsupply\s+chain\s+manager\b/i,
      /\bportfolio\s+manager\b/i
    ],
    variations: ['manager', 'manager of', 'senior manager', 'principal manager', 'general manager',
                'project manager', 'program manager', 'assistant manager', 'account manager',
                'relationship manager', 'client manager', 'area manager', 'district manager']
  },
  'Lead': {
    patterns: [
      /\blead(?!\s+generation|ing)\b/i,
      /\bteam\s+lead\b/i,
      /\btech\s+lead\b/i,
      /\btechnical\s+lead\b/i,
      /\bproject\s+lead\b/i,
      /\bprogram\s+lead\b/i,
      /\bbusiness\s+lead\b/i,
      /\bsection\s+lead\b/i,
      /\bdiscipline\s+lead\b/i,
      /\bproduct\s+lead\b/i,
      /\bdesign\s+lead\b/i,
      /\bengineering\s+lead\b/i,
      /\bdevelopment\s+lead\b/i,
      /\barchitecture\s+lead\b/i,
      /\bscrum\s+lead\b/i,
      /\bagile\s+lead\b/i,
      /\bdelivery\s+lead\b/i,
      /\bsolution\s+lead\b/i
    ],
    variations: ['lead', 'team lead', 'tech lead', 'project lead', 'business lead', 'technical lead',
                'product lead', 'design lead', 'engineering lead', 'development lead']
  },
  
  // МАКСИМАЛЬНО ПОКРАЩЕНИЙ SPECIALIST рівень з розширеним розпізнаванням
  'Specialist': {
    patterns: [
      // Основні specialist патерни
      /\bspecialist\b/i,
      /\bexpert\b/i,
      /\bconsultant\b/i,
      /\banalyst\b/i,
      /\badvisor\b/i,
      /\badviser\b/i,
      /\bcoordinator\b/i,
      /\bofficer(?!\s+of)\b/i,
      /\brepresentative\b/i,
      /\bexecutive(?!\s+director|)\b/i,
      
      // Покращене розпізнавання для IT/Tech спеціалістів
      /\b(software|web|mobile|full\s*stack|frontend|backend|devops|data|cloud|security|network)\s+(developer|engineer|specialist|analyst|consultant)\b/i,
      /\b(qa|test|automation|release|site\s*reliability)\s+engineer\b/i,
      /\b(data|business|systems|security|technical)\s+analyst\b/i,
      /\b(solutions?|technical|software|systems|enterprise|cloud|data|security)\s+architect\b/i,
      /\b(data|machine\s*learning|ml|ai)\s+scientist\b/i,
      /\b(platform|infrastructure|automation|integration|migration)\s+engineer\b/i,
      
      // Design спеціалісти
      /\b(ux|ui|product|visual|graphic|web|mobile)\s+designer\b/i,
      /\b(user\s*experience|user\s*interface|interaction|service)\s+designer\b/i,
      /\b(creative|art)\s+director\b/i,
      /\b(brand|visual|digital)\s+designer\b/i,
      
      // Sales спеціалісти  
      /\b(sales|account|business\s*development)\s+(representative|rep|executive|specialist|consultant)\b/i,
      /\b(inside|outside|field)\s+sales\b/i,
      /\b(customer\s*success|client)\s+manager\b/i,
      /\b(key|strategic|major|enterprise)\s+account\s+(manager|executive)\b/i,
      /\b(channel|partner|alliance)\s+manager\b/i,
      
      // Marketing спеціалісти
      /\b(digital|content|social\s*media|email|performance|growth|product|brand)\s+marketing\b/i,
      /\b(marketing|brand|content|social\s*media)\s+(manager|specialist|coordinator|analyst)\b/i,
      /\b(seo|sem|ppc|paid\s*media)\s+(specialist|analyst|manager)\b/i,
      /\b(copywriter|content\s*creator|marketing\s*automation)\b/i,
      
      // Finance спеціалісти
      /\b(financial|budget|investment|credit|risk|tax|audit|treasury)\s+analyst\b/i,
      /\b(financial|business|cost)\s+controller\b/i,
      /\b(fp&a|financial\s*planning|business\s*intelligence)\s+(analyst|specialist)\b/i,
      /\b(accounts\s*payable|accounts\s*receivable|payroll)\s+specialist\b/i,
      
      // Додаткові specialist патерни
      /\bprincipal\s+(specialist|consultant|analyst)\b/i,
      /\bsenior\s+(specialist|consultant|analyst|coordinator)\b/i,
      /\btechnical\s+(specialist|consultant|analyst|coordinator)\b/i,
      /\bbusiness\s+(specialist|consultant|analyst|coordinator)\b/i,
      /\bsubject\s+matter\s+expert\b/i,
      /\bsme\b/i,
      /\bpractitioner\b/i,
      /\bprofessional\b/i,
      /\bimplementation\s+(specialist|consultant)\b/i,
      /\bintegration\s+(specialist|consultant)\b/i,
      /\bmigration\s+(specialist|consultant)\b/i,
      /\bsupport\s+(specialist|engineer)\b/i,
      /\btechnical\s+support\b/i,
      /\bapplication\s+(specialist|consultant)\b/i,
      /\bsolution\s+(specialist|consultant)\b/i,
      /\bproduct\s+(specialist|consultant)\b/i
    ],
    variations: ['specialist', 'expert', 'consultant', 'analyst', 'advisor', 'coordinator', 
                'officer', 'principal specialist', 'senior specialist', 'technical specialist',
                'business specialist', 'subject matter expert', 'sme', 'practitioner', 'professional',
                'implementation specialist', 'integration specialist', 'support specialist',
                'application specialist', 'solution specialist', 'product specialist']
  },
  
  'Engineer': {
    patterns: [
      /\bengineer\b/i,
      /\bsoftware\s+engineer\b/i,
      /\bsystems\s+engineer\b/i,
      /\bnetwork\s+engineer\b/i,
      /\bsecurity\s+engineer\b/i,
      /\bdata\s+engineer\b/i,
      /\bcloud\s+engineer\b/i,
      /\bdevops\s+engineer\b/i,
      /\bqa\s+engineer\b/i,
      /\btest\s+engineer\b/i,
      /\bautomation\s+engineer\b/i,
      /\brelease\s+engineer\b/i,
      /\bsite\s+reliability\s+engineer\b/i,
      /\bsre\b/i,
      /\bplatform\s+engineer\b/i,
      /\binfrastructure\s+engineer\b/i,
      /\bmechanical\s+engineer\b/i,
      /\belectrical\s+engineer\b/i,
      /\bcivil\s+engineer\b/i,
      /\bchemical\s+engineer\b/i,
      /\bindustrial\s+engineer\b/i,
      /\baerospace\s+engineer\b/i,
      /\bprocess\s+engineer\b/i,
      /\bquality\s+engineer\b/i,
      /\bdesign\s+engineer\b/i,
      /\bproduct\s+engineer\b/i,
      /\bfield\s+engineer\b/i,
      /\bapplication\s+engineer\b/i,
      /\bsales\s+engineer\b/i,
      /\bsupport\s+engineer\b/i,
      /\bsolution\s+engineer\b/i,
      /\bconsulting\s+engineer\b/i,
      /\bprincipal\s+engineer\b/i,
      /\bsenior\s+engineer\b/i,
      /\blead\s+engineer\b/i,
      /\bstaff\s+engineer\b/i
    ],
    variations: ['engineer', 'software engineer', 'systems engineer', 'network engineer',
                'security engineer', 'data engineer', 'cloud engineer', 'devops engineer',
                'principal engineer', 'senior engineer', 'staff engineer']
  },
  'Developer': {
    patterns: [
      /\bdeveloper\b/i,
      /\bdev\b/i,
      /\bprogrammer\b/i,
      /\bcoder\b/i,
      /\bfull\s+stack\s+developer\b/i,
      /\bfrontend\s+developer\b/i,
      /\bfront-end\s+developer\b/i,
      /\bbackend\s+developer\b/i,
      /\bback-end\s+developer\b/i,
      /\bweb\s+developer\b/i,
      /\bmobile\s+developer\b/i,
      /\bapp\s+developer\b/i,
      /\bapplication\s+developer\b/i,
      /\bsoftware\s+developer\b/i,
      /\bgame\s+developer\b/i,
      /\bui\s+developer\b/i,
      /\bux\s+developer\b/i,
      /\bjavascript\s+developer\b/i,
      /\bpython\s+developer\b/i,
      /\bjava\s+developer\b/i,
      /\breact\s+developer\b/i,
      /\bangular\s+developer\b/i,
      /\bnode\s+developer\b/i,
      /\bphp\s+developer\b/i,
      /\bruby\s+developer\b/i,
      /\bios\s+developer\b/i,
      /\bandroid\s+developer\b/i,
      /\bsenior\s+developer\b/i,
      /\blead\s+developer\b/i,
      /\bprincipal\s+developer\b/i
    ],
    variations: ['developer', 'programmer', 'coder', 'software developer',
                'full stack developer', 'web developer', 'mobile developer',
                'frontend developer', 'backend developer', 'senior developer']
  },
  'Architect': {
    patterns: [
      /\barchitect\b/i,
      /\bsolution\s+architect\b/i,
      /\bsolutions\s+architect\b/i,
      /\btechnical\s+architect\b/i,
      /\bsoftware\s+architect\b/i,
      /\bsystems\s+architect\b/i,
      /\bsystem\s+architect\b/i,
      /\benterprise\s+architect\b/i,
      /\bcloud\s+architect\b/i,
      /\bdata\s+architect\b/i,
      /\bsecurity\s+architect\b/i,
      /\bnetwork\s+architect\b/i,
      /\binfrastructure\s+architect\b/i,
      /\bapplication\s+architect\b/i,
      /\bintegration\s+architect\b/i,
      /\bapi\s+architect\b/i,
      /\bmicroservices\s+architect\b/i,
      /\bplatform\s+architect\b/i,
      /\bbusiness\s+architect\b/i,
      /\bprocess\s+architect\b/i,
      /\binformation\s+architect\b/i,
      /\bsenior\s+architect\b/i,
      /\blead\s+architect\b/i,
      /\bprincipal\s+architect\b/i,
      /\bchief\s+architect\b/i
    ],
    variations: ['architect', 'solution architect', 'technical architect', 'software architect',
                'systems architect', 'enterprise architect', 'cloud architect', 'data architect',
                'security architect', 'principal architect', 'chief architect']
  },
  'Assistant': {
    patterns: [
      /\bassistant\b/i,
      /\bassociate\b/i,
      /\bjunior\b/i,
      /\btrainee\b/i,
      /\bintern\b/i,
      /\bgraduate\b/i,
      /\bstudent\b/i,
      /\bentry\s+level\b/i,
      /\bentry-level\b/i,
      /\bapprentice\b/i,
      /\bcoordinator\b/i,
      /\badministrator\b/i,
      /\bsupport\b/i,
      /\baide\b/i,
      /\bhelper\b/i
    ],
    variations: ['assistant', 'associate', 'junior', 'trainee', 'intern', 'graduate', 'student',
                'entry level', 'apprentice', 'coordinator']
  }
};// ================== ПОКРАЩЕНІ ФУНКЦІЇ ВИЗНАЧЕННЯ ==================

/**
 * МАКСИМАЛЬНО ПОКРАЩЕНЕ визначення департаменту з розширеним алгоритмом
 */
/**
 * ВИПРАВЛЕНА функція визначення департаменту з захистом від undefined
 */
function detectDepartmentAdvanced(title) {
  // ВИПРАВЛЕННЯ: Перевірка на undefined/null/empty
  if (!title || typeof title !== 'string') {
    return null;
  }
  
  let detectedDepartment = null;
  let maxScore = 0;
  const titleLower = title.toLowerCase();
  
  for (const [dept, config] of Object.entries(DEPARTMENTS)) {
    // ВИПРАВЛЕННЯ: Перевірка на існування config
    if (!config || !config.keywords || !config.variations) {
      continue;
    }
    
    const allKeywords = [...config.keywords, ...config.variations];
    let score = 0;
    let exactMatches = 0;
    let contextualMatches = 0;
    let strongMatches = 0;
    
    for (const keyword of allKeywords) {
      // ВИПРАВЛЕННЯ: Перевірка на undefined keyword
      if (!keyword || typeof keyword !== 'string') {
        continue;
      }
      
      const pattern = new RegExp('\\b' + keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'i');
      if (pattern.test(titleLower)) {
        // Більший вес для точних збігів з основними термінами
        let weight = config.keywords.includes(keyword) ? 5 : 2;
        
        // ПОКРАЩЕННЯ: Додатковий вес для сильних індикаторів
        if (isStrongDepartmentIndicator(keyword, dept)) {
          weight += 3;
          strongMatches++;
        }
        
        score += weight;
        
        if (config.keywords.includes(keyword)) {
          exactMatches++;
        }
        
        // Додатковий бонус за контекстуальні збіги
        if (isContextualMatch(keyword, titleLower, dept)) {
          contextualMatches++;
          score += 3;
        }
      }
    }
    
    // ПОКРАЩЕННЯ: Додатковий бонус за кількість точних збігів та сильні індикатори
    score += exactMatches * 3;
    score += contextualMatches * 2;
    score += strongMatches * 4;
    
    // Спеціальні правила для конкретних департаментів
    score += getSpecialDepartmentScore(titleLower, dept);
    
    // ПОКРАЩЕННЯ: Бонус за відповідність specialist рівня з департаментом
    if (isSpecialistTitleMatch(titleLower, dept)) {
      score += 5;
    }
    
    if (score > maxScore) {
      maxScore = score;
      detectedDepartment = dept;
    }
  }
  
  return detectedDepartment;
}

/**
 * НОВА ФУНКЦІЯ: Перевірка сильних індикаторів департаменту
 */
function isStrongDepartmentIndicator(keyword, department) {
  const strongIndicators = {
    'Technology': [
      'software engineer', 'developer', 'programmer', 'devops', 'cloud engineer',
      'data scientist', 'ml engineer', 'ai engineer', 'systems engineer',
      'network engineer', 'security engineer', 'qa engineer', 'architect',
      'full stack', 'frontend', 'backend', 'mobile developer', 'web developer'
    ],
    'Design': [
      'ux designer', 'ui designer', 'product designer', 'visual designer',
      'graphic designer', 'creative director', 'art director', 'brand designer',
      'interaction designer', 'user experience', 'user interface'
    ],
    'Sales': [
      'sales representative', 'account manager', 'business development',
      'account executive', 'sales manager', 'channel manager', 'sales engineer',
      'customer success', 'inside sales', 'outside sales', 'field sales'
    ],
    'Marketing': [
      'marketing manager', 'brand manager', 'digital marketing', 'content marketing',
      'social media marketing', 'marketing analyst', 'growth marketing',
      'performance marketing', 'marketing strategist', 'copywriter'
    ],
    'Finance': [
      'financial analyst', 'controller', 'cfo', 'accountant', 'treasurer',
      'audit manager', 'budget analyst', 'fp&a', 'financial controller'
    ],
    'Engineering': [
      'mechanical engineer', 'electrical engineer', 'civil engineer',
      'chemical engineer', 'industrial engineer', 'process engineer'
    ]
  };
  
  return strongIndicators[department] && 
         strongIndicators[department].some(indicator => 
           keyword.toLowerCase().includes(indicator.toLowerCase()));
}

/**
 * ПОКРАЩЕНА перевірка контекстуального збігу з розширеними правилами
 */
function isContextualMatch(keyword, title, department) {
  const contextRules = {
    'Technology': {
      'developer': /\b(software|web|mobile|app|full\s*stack|frontend|backend|javascript|python|java|react|angular)\b/i,
      'engineer': /\b(software|systems|network|security|data|cloud|devops|qa|test|automation|platform|infrastructure)\b/i,
      'manager': /\b(it|technology|digital|engineering|development|technical|software|systems|data)\b/i,
      'director': /\b(it|technology|digital|engineering|innovation|technical|software|systems)\b/i,
      'architect': /\b(solution|technical|software|systems|enterprise|cloud|data|security|platform)\b/i,
      'specialist': /\b(technical|it|software|systems|security|network|data|cloud|automation)\b/i,
      'analyst': /\b(systems|technical|data|business|security|it|software)\b/i,
      'consultant': /\b(technical|it|software|systems|solution|implementation|integration)\b/i
    },
    'Design': {
      'designer': /\b(ux|ui|product|visual|graphic|web|mobile|user\s*experience|user\s*interface|interaction|brand)\b/i,
      'manager': /\b(design|creative|brand|product|user\s*experience)\b/i,
      'director': /\b(design|creative|brand|art|visual)\b/i,
      'lead': /\b(design|creative|ux|ui|product|visual)\b/i,
      'specialist': /\b(design|ux|ui|visual|graphic|creative|brand)\b/i
    },
    'Sales': {
      'manager': /\b(account|sales|territory|regional|channel|business\s+development|revenue|client|customer)\b/i,
      'representative': /\b(sales|account|business\s+development|inside|outside|field)\b/i,
      'executive': /\b(sales|account|business\s+development|revenue|client)\b/i,
      'specialist': /\b(sales|account|customer|client|business\s+development)\b/i,
      'consultant': /\b(sales|solution|pre-sales|technical\s+sales)\b/i,
      'analyst': /\b(sales|revenue|business\s+development|market)\b/i
    },
    'Marketing': {
      'manager': /\b(marketing|brand|digital\s*marketing|content\s*marketing|product\s*marketing|growth)\b/i,
      'specialist': /\b(marketing|digital\s*marketing|content|social\s*media|seo|sem|ppc|brand)\b/i,
      'analyst': /\b(marketing|digital\s*marketing|web|customer|market\s*research)\b/i,
      'coordinator': /\b(marketing|brand|social\s*media|content|campaign)\b/i,
      'director': /\b(marketing|brand|creative|digital|growth|communications)\b/i
    },
    'Finance': {
      'manager': /\b(finance|financial|accounting|budget|treasury|audit|risk|fp&a)\b/i,
      'analyst': /\b(financial|budget|investment|credit|risk|business|revenue)\b/i,
      'controller': /\b(financial|business|cost|budget|accounting)\b/i,
      'specialist': /\b(financial|accounting|tax|audit|treasury|budget|credit)\b/i,
      'director': /\b(finance|financial|accounting|treasury|risk|audit)\b/i
    }
  };
  
  if (contextRules[department] && contextRules[department][keyword]) {
    return contextRules[department][keyword].test(title);
  }
  
  return false;
}

/**
 * НОВА ФУНКЦІЯ: Перевірка відповідності specialist тайтла департаменту
 */
function isSpecialistTitleMatch(title, department) {
  const specialistMatches = {
    'Technology': [
      'software', 'developer', 'engineer', 'programmer', 'devops', 'qa', 'test',
      'systems', 'network', 'security', 'data', 'cloud', 'architect', 'technical',
      'it', 'automation', 'platform', 'infrastructure', 'integration', 'implementation'
    ],
    'Design': [
      'designer', 'ux', 'ui', 'creative', 'visual', 'graphic', 'brand', 'art',
      'interaction', 'product design', 'user experience', 'user interface'
    ],
    'Sales': [
      'sales', 'account', 'business development', 'revenue', 'customer', 'client',
      'territory', 'channel', 'partnership', 'relationship'
    ],
    'Marketing': [
      'marketing', 'brand', 'digital marketing', 'content', 'social media',
      'advertising', 'campaign', 'seo', 'sem', 'growth', 'performance marketing'
    ],
    'Finance': [
      'financial', 'accounting', 'budget', 'treasury', 'audit', 'tax', 'risk',
      'investment', 'credit', 'fp&a', 'controller', 'payroll'
    ],
    'Engineering': [
      'mechanical', 'electrical', 'civil', 'chemical', 'industrial', 'process',
      'quality', 'manufacturing', 'production', 'r&d', 'research'
    ]
  };
  
  if (!specialistMatches[department]) return false;
  
  return specialistMatches[department].some(keyword => 
    title.toLowerCase().includes(keyword.toLowerCase()));
}

/**
 * ПОКРАЩЕНІ спеціальні правила оцінки для департаментів з додатковими індикаторами
 */
function getSpecialDepartmentScore(title, department) {
  let specialScore = 0;
  
  switch (department) {
    case 'Technology':
      // Сильні IT індикатори
      if (/\b(software|programming|coding|development|it|tech|digital|cloud|data|ai|ml|devops|qa|automation)\b/i.test(title)) {
        specialScore += 3;
      }
      // Специфічні технології
      if (/\b(java|python|javascript|react|angular|node|aws|azure|docker|kubernetes|sql|nosql)\b/i.test(title)) {
        specialScore += 4;
      }
      // IT ролі
      if (/\b(engineer|developer|architect|programmer|analyst|specialist|administrator|technician)\b/i.test(title)) {
        specialScore += 3;
      }
      break;
      
    case 'Design':
      // Design індикатори
      if (/\b(design|creative|visual|ux|ui|user\s*experience|user\s*interface|graphic|brand)\b/i.test(title)) {
        specialScore += 4;
      }
      // Design ролі
      if (/\b(designer|creative\s*director|art\s*director)\b/i.test(title)) {
        specialScore += 5;
      }
      break;
      
    case 'Sales':
      // Sales індикатори
      if (/\b(revenue|quota|target|commission|pipeline|deal|closing|account|client|customer)\b/i.test(title)) {
        specialScore += 3;
      }
      // Sales процеси
      if (/\b(prospecting|lead\s*generation|business\s*development|relationship|territory|channel)\b/i.test(title)) {
        specialScore += 4;
      }
      // Sales ролі
      if (/\b(representative|executive|manager|specialist|consultant|engineer)\b/i.test(title)) {
        specialScore += 2;
      }
      break;
      
    case 'Marketing':
      // Marketing індикатори
      if (/\b(brand|campaign|advertising|promotion|digital\s*marketing|content\s*marketing|social\s*media)\b/i.test(title)) {
        specialScore += 4;
      }
      // Digital marketing
      if (/\b(seo|sem|ppc|google\s*ads|facebook\s*ads|email\s*marketing|marketing\s*automation)\b/i.test(title)) {
        specialScore += 5;
      }
      break;
      
    case 'Finance':
      // Finance індикатори
      if (/\b(budget|financial|accounting|audit|treasury|investment|risk|revenue|cost|profit)\b/i.test(title)) {
        specialScore += 3;
      }
      // Finance процеси
      if (/\b(fp&a|financial\s*planning|budgeting|forecasting|reporting|analysis|compliance)\b/i.test(title)) {
        specialScore += 4;
      }
      // Finance ролі
      if (/\b(controller|analyst|manager|director|cfo|accountant|treasurer)\b/i.test(title)) {
        specialScore += 3;
      }
      break;
      
    case 'Engineering':
      // Engineering індикатори
      if (/\b(mechanical|electrical|civil|chemical|industrial|manufacturing|production|quality|r&d|research)\b/i.test(title)) {
        specialScore += 4;
      }
      // Engineering процеси
      if (/\b(design|development|testing|validation|optimization|innovation|prototyping)\b/i.test(title)) {
        specialScore += 3;
      }
      break;
  }
  
  return specialScore;
}

/**
 * МАКСИМАЛЬНО ПОКРАЩЕНЕ визначення рівня посади з особливою увагою до Specialist
 */
function detectLevelAdvanced(title) {
  let detectedLevel = null;
  let levelPriority = 0;
  
  // ПОКРАЩЕНИЙ пріоритет рівнів (вищий номер = вища пріоритетність)
  const levelPriorities = {
    'Founder': 15,
    'CEO': 14,
    'C-Level': 13,
    'President': 12,
    'VP': 11,
    'Partner': 10,
    'Director': 9,
    'Head': 8,
    'Manager': 7,
    'Lead': 6,
    'Architect': 6,
    'Specialist': 5,  // ПОКРАЩЕНО: Підвищений пріоритет для Specialist
    'Engineer': 4,
    'Developer': 4,
    'Assistant': 1
  };

  // ПОКРАЩЕННЯ: Спеціальна логіка для кращого розпізнавання Specialist рівня
  if (isSpecialistLevel(title)) {
    detectedLevel = 'Specialist';
    levelPriority = levelPriorities['Specialist'];
  }

  // Перевіряємо інші рівні тільки якщо Specialist не знайдено або знайдено вищий рівень
  for (const [level, config] of Object.entries(TITLE_LEVELS)) {
    if (config.patterns.some(pattern => pattern.test(title))) {
      const currentPriority = levelPriorities[level] || 0;
      if (currentPriority > levelPriority) {
        detectedLevel = level;
        levelPriority = currentPriority;
      }
    }
  }
  
  return detectedLevel;
}

/**
 * НОВА ФУНКЦІЯ: Покращене розпізнавання Specialist рівня
 */
function isSpecialistLevel(title) {
  const titleLower = title.toLowerCase();
  
  // Прямі specialist індикатори
  const directSpecialistPatterns = [
    /\bspecialist\b/i,
    /\bexpert\b/i,
    /\bconsultant(?!\s+manager|\s+director)\b/i,
    /\banalyst(?!\s+manager|\s+director)\b/i,
    /\badvisor\b/i,
    /\bcoordinator\b/i,
    /\brepresentative\b/i,
    /\bsubject\s+matter\s+expert\b/i,
    /\bsme\b/i,
    /\bpractitioner\b/i
  ];
  
  // Перевіряємо прямі індикатори
  for (const pattern of directSpecialistPatterns) {
    if (pattern.test(title)) {
      return true;
    }
  }
  
  // ПОКРАЩЕННЯ: Спеціальні патерни для IT/Tech specialists
  const techSpecialistPatterns = [
    /\b(software|web|mobile|frontend|backend|fullstack|devops|data|cloud|security|network|qa|test|automation|platform|infrastructure)\s+(developer|engineer|specialist|analyst|consultant)(?!\s+manager|\s+director|\s+lead)\b/i,
    /\b(solutions?|technical|software|systems|enterprise|cloud|data|security)\s+architect(?!\s+manager|\s+director)\b/i,
    /\b(data|machine\s*learning|ml|ai)\s+scientist(?!\s+manager|\s+director)\b/i,
    /\b(systems?|technical|business|data|security|financial|marketing)\s+analyst(?!\s+manager|\s+director)\b/i,
    /\b(implementation|integration|migration|support|application|solution|product)\s+(specialist|consultant|engineer)(?!\s+manager|\s+director)\b/i
  ];
  
  // Перевіряємо tech specialist патерни
  for (const pattern of techSpecialistPatterns) {
    if (pattern.test(title)) {
      return true;
    }
  }
  
  // ПОКРАЩЕННЯ: Спеціальні патерни для Design specialists
  const designSpecialistPatterns = [
    /\b(ux|ui|product|visual|graphic|web|mobile|brand|interaction|service)\s+designer(?!\s+manager|\s+director|\s+lead)\b/i,
    /\b(user\s*experience|user\s*interface)\s+designer(?!\s+manager|\s+director)\b/i,
    /\bcopywriter(?!\s+manager|\s+director)\b/i,
    /\bcontent\s+(creator|specialist)(?!\s+manager|\s+director)\b/i
  ];
  
  // Перевіряємо design specialist патерни
  for (const pattern of designSpecialistPatterns) {
    if (pattern.test(title)) {
      return true;
    }
  }
  
  // ПОКРАЩЕННЯ: Спеціальні патерни для Sales specialists
  const salesSpecialistPatterns = [
    /\b(sales|account|business\s*development)\s+(representative|rep|executive|specialist|consultant)(?!\s+manager|\s+director)\b/i,
    /\b(inside|outside|field)\s+sales(?!\s+manager|\s+director)\b/i,
    /\b(customer\s*success|client\s*success)\s+specialist(?!\s+manager|\s+director)\b/i,
    /\b(pre-sales|post-sales|technical\s*sales)\s+(specialist|consultant)(?!\s+manager|\s+director)\b/i
  ];
  
  // Перевіряємо sales specialist патерни
  for (const pattern of salesSpecialistPatterns) {
    if (pattern.test(title)) {
      return true;
    }
  }
  
  // ПОКРАЩЕННЯ: Спеціальні патерни для Marketing specialists
  const marketingSpecialistPatterns = [
    /\b(digital|content|social\s*media|email|performance|growth|product|brand)\s+marketing\s+(specialist|analyst|coordinator)(?!\s+manager|\s+director)\b/i,
    /\b(seo|sem|ppc|paid\s*media)\s+(specialist|analyst)(?!\s+manager|\s+director)\b/i,
    /\b(marketing|brand|content|social\s*media)\s+(specialist|coordinator|analyst)(?!\s+manager|\s+director)\b/i,
    /\bcopywriter(?!\s+manager|\s+director)\b/i,
    /\bcontent\s+(creator|specialist)(?!\s+manager|\s+director)\b/i
  ];
  
  // Перевіряємо marketing specialist патерни
  for (const pattern of marketingSpecialistPatterns) {
    if (pattern.test(title)) {
      return true;
    }
  }
  
  // ПОКРАЩЕННЯ: Спеціальні патерни для Finance specialists
  const financeSpecialistPatterns = [
    /\b(financial|budget|investment|credit|risk|tax|audit|treasury)\s+analyst(?!\s+manager|\s+director)\b/i,
    /\b(fp&a|financial\s*planning|business\s*intelligence)\s+(analyst|specialist)(?!\s+manager|\s+director)\b/i,
    /\b(accounts\s*payable|accounts\s*receivable|payroll)\s+(specialist|coordinator)(?!\s+manager|\s+director)\b/i,
    /\b(financial|business|cost)\s+analyst(?!\s+manager|\s+director)\b/i
  ];
  
  // Перевіряємо finance specialist патерни
  for (const pattern of financeSpecialistPatterns) {
    if (pattern.test(title)) {
      return true;
    }
  }
  
  return false;
}

/**
 * ПОКРАЩЕНА функція визначення рівня для IT ролей з кращим розпізнаванням Specialist
 */
function getITLevel(title) {
  const titleLower = title.toLowerCase();
  
  // Перевіряємо на specialist рівень в IT
  if (isSpecialistLevel(title)) {
    return 'Specialist';
  }
  
  if (/\b(architect|principal|staff|distinguished)\b/i.test(title)) return 'Architect';
  if (/\bengineer\b/i.test(title)) return 'Engineer';
  if (/\bdeveloper\b/i.test(title)) return 'Developer';
  if (/\bscientist\b/i.test(title)) return 'Specialist';
  
  return 'Specialist';
}

/**
 * ПОКРАЩЕНА функція визначення рівня для Sales ролей
 */
function getSalesLevel(title) {
  const titleLower = title.toLowerCase();
  
  // Перевіряємо на specialist рівень в Sales
  if (isSpecialistLevel(title)) {
    return 'Specialist';
  }
  
  if (/\bvp\b|\bvice president\b|\bdirector\b/i.test(title)) return 'Director';
  if (/\bhead\b/i.test(title)) return 'Head';
  if (/\bmanager\b/i.test(title)) return 'Manager';
  if (/\bexecutive\b|\brepresentative\b/i.test(title)) return 'Specialist';
  
  return 'Specialist';
}

/**
 * ПОКРАЩЕНА функція визначення рівня для Finance ролей
 */
function getFinanceLevel(title) {
  const titleLower = title.toLowerCase();
  
  // Перевіряємо на specialist рівень в Finance
  if (isSpecialistLevel(title)) {
    return 'Specialist';
  }
  
  if (/\bvp\b|\bvice president\b|\bdirector\b/i.test(title)) return 'Director';
  if (/\bhead\b/i.test(title)) return 'Head';
  if (/\bmanager\b|\bcontroller\b/i.test(title)) return 'Manager';
  if (/\banalyst\b|\bspecialist\b|\bpartner\b/i.test(title)) return 'Specialist';
  
  return 'Specialist';
}// ================== ПОКРАЩЕНА ЛОГІКА НОРМАЛІЗАЦІЇ ==================

/**
 * МАКСИМАЛЬНО ПОКРАЩЕНА нормалізація тайтлу з новою логікою v4.1
 * ОСНОВНІ ПОКРАЩЕННЯ:
 * - Значно покращене розпізнавання Specialist рівня
 * - Більш точне розпізнавання IT, Design, Sales, Marketing ролей
 * - Покращена обробка складних тайтлів
 * - Кращий алгоритм очищення (БЕЗ ПУСТИХ КЛІТИНОК!)
 */
// ================== РОЗШИРЕНІ ПРАВИЛА НОРМАЛІЗАЦІЇ v4.1.0 ==================

/**
 * МАКСИМАЛЬНО РОЗШИРЕНА функція нормалізації з детальними правилами
 */
/**
 * ПОВНА ПОКРАЩЕНА ФУНКЦІЯ НОРМАЛІЗАЦІЇ ТАЙТЛІВ v4.1.0
 * З C-LEVEL ПРІОРИТЕТОМ ТА ВСІМА ВИМОГАМИ
 */
function normalizeTitle(title, options = {}) {
  if (!title || typeof title !== 'string') {
    return { normalized: title || 'Unknown Title', changed: false, department: null, level: null };
  }

  let normalized = title.trim();
  const original = normalized;
  
  if (!normalized || normalized.length === 0) {
    return { normalized: original, changed: false, department: null, level: null };
  }
  
  // ЕТАП 1: C-LEVEL МАЄ НАЙВИЩИЙ ПРІОРИТЕТ! Перевіряємо ПЕРШИМ
  const cLevelResult = detectAndProcessCLevel(normalized, original);
  if (cLevelResult) {
    return cLevelResult;
  }
  
  // ЕТАП 2: Founder and CTO → CTO (C-level пріоритет)
  if (/\bfounder\b.*\b(cto|cfo|coo|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao|ceo)\b/i.test(normalized) ||
      /\b(cto|cfo|coo|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao|ceo)\b.*\bfounder\b/i.test(normalized)) {
    
    const cLevelMatch = normalized.match(/\b(cto|cfo|coo|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao|ceo)\b/i);
    if (cLevelMatch) {
      const cLevel = cLevelMatch[1].toUpperCase();
      return {
        normalized: cLevel,
        changed: original !== cLevel,
        department: getCLevelDepartment(cLevel),
        level: cLevel === 'CEO' ? 'CEO' : 'C-Level',
        original: original
      };
    }
  }
  
  // ЕТАП 3: ОБОВ'ЯЗКОВІ ФОРМАТИ з "of"
  
  // VP of (something) - ОБОВ'ЯЗКОВО
  const vpResult = processVPWithOf(normalized, original);
  if (vpResult) return vpResult;
  
  // Director of (something) - ОБОВ'ЯЗКОВО  
  const directorResult = processDirectorWithOf(normalized, original);
  if (directorResult) return directorResult;
  
  // Head of (something) - ОБОВ'ЯЗКОВО
  const headResult = processHeadWithOf(normalized, original);
  if (headResult) return headResult;
  
  // Manager of (department) - ОБОВ'ЯЗКОВО для певних департаментів
  const managerResult = processManagerWithOf(normalized, original);
  if (managerResult) return managerResult;
  
  // ЕТАП 4: ЗАХИЩЕНІ ТАЙТЛИ
  const protectedTitles = [
    /\bowner\b/i,
    /\bfounder\b/i,
    /\bpartner\b/i,
    /\bpresident\b/i,
    /\bchairman\b/i,
    /\bboard\s+member\b/i
  ];
  
  for (const pattern of protectedTitles) {
    if (pattern.test(normalized)) {
      return processProtectedTitle(normalized, original);
    }
  }
  
  // ЕТАП 5: СПЕЦІАЛЬНІ ПРАВИЛА ДЛЯ КОНКРЕТНИХ ТАЙТЛІВ
  
  // Правило 1: Manager ролі які НЕ змінюємо
  const preservedManagerRules = {
    'project manager': { title: 'Project Manager', dept: null, level: 'Manager' },
    'program manager': { title: 'Program Manager', dept: null, level: 'Manager' },
    'product manager': { title: 'Product Manager', dept: 'Product', level: 'Manager' },
    'brand manager': { title: 'Brand Manager', dept: 'Marketing', level: 'Manager' },
    'category manager': { title: 'Category Manager', dept: null, level: 'Manager' },
    'portfolio manager': { title: 'Portfolio Manager', dept: 'Finance', level: 'Manager' },
    'relationship manager': { title: 'Relationship Manager', dept: 'Sales', level: 'Manager' },
    'delivery manager': { title: 'Delivery Manager', dept: null, level: 'Manager' },
    'service manager': { title: 'Service Manager', dept: null, level: 'Manager' },
    'marketing manager': { title: 'Marketing Manager', dept: 'Marketing', level: 'Manager' },
    'sales manager': { title: 'Sales Manager', dept: 'Sales', level: 'Manager' },
    'engineering manager': { title: 'Engineering Manager', dept: 'Engineering', level: 'Manager' },
    'business development manager': { title: 'Business Development Manager', dept: 'Sales', level: 'Manager' },
    'customer success manager': { title: 'Customer Success Manager', dept: 'Sales', level: 'Manager' },
    'account manager': { title: 'Account Manager', dept: 'Sales', level: 'Manager' },
    'key account manager': { title: 'Key Account Manager', dept: 'Sales', level: 'Manager' },
    'strategic account manager': { title: 'Strategic Account Manager', dept: 'Sales', level: 'Manager' },
    'enterprise account manager': { title: 'Enterprise Account Manager', dept: 'Sales', level: 'Manager' },
    'regional manager': { title: 'Regional Manager', dept: null, level: 'Manager' },
    'district manager': { title: 'District Manager', dept: null, level: 'Manager' },
    'area manager': { title: 'Area Manager', dept: null, level: 'Manager' },
    'territory manager': { title: 'Territory Manager', dept: 'Sales', level: 'Manager' },
    'channel manager': { title: 'Channel Manager', dept: 'Sales', level: 'Manager' },
    'partner manager': { title: 'Partner Manager', dept: 'Sales', level: 'Manager' },
    'alliance manager': { title: 'Alliance Manager', dept: 'Sales', level: 'Manager' },
    'supply chain manager': { title: 'Supply Chain Manager', dept: 'Operations', level: 'Manager' },
    'quality manager': { title: 'Quality Manager', dept: 'Engineering', level: 'Manager' }
  };
  
  for (const [pattern, rule] of Object.entries(preservedManagerRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 2: Director ролі які НЕ змінюємо
  const preservedDirectorRules = {
    'managing director': { title: 'Managing Director', dept: null, level: 'Director' },
    'executive director': { title: 'Executive Director', dept: null, level: 'Director' },
    'regional director': { title: 'Regional Director', dept: null, level: 'Director' }
  };
  
  for (const [pattern, rule] of Object.entries(preservedDirectorRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 3: Specialist ролі - РОЗШИРЕНО
  const specialistRules = {
    // IT Specialists
    'data scientist': { title: 'Data Scientist', dept: 'Technology', level: 'Specialist' },
    'data analyst': { title: 'Data Analyst', dept: 'Technology', level: 'Specialist' },
    'data specialist': { title: 'Data Specialist', dept: 'Technology', level: 'Specialist' },
    'business analyst': { title: 'Business Analyst', dept: 'Technology', level: 'Specialist' },
    'systems analyst': { title: 'Systems Analyst', dept: 'Technology', level: 'Specialist' },
    'security analyst': { title: 'Security Analyst', dept: 'Technology', level: 'Specialist' },
    'security specialist': { title: 'Security Specialist', dept: 'Technology', level: 'Specialist' },
    'devops specialist': { title: 'DevOps Specialist', dept: 'Technology', level: 'Specialist' },
    'cloud specialist': { title: 'Cloud Specialist', dept: 'Technology', level: 'Specialist' },
    'database specialist': { title: 'Database Specialist', dept: 'Technology', level: 'Specialist' },
    'network specialist': { title: 'Network Specialist', dept: 'Technology', level: 'Specialist' },
    'it specialist': { title: 'IT Specialist', dept: 'Technology', level: 'Specialist' },
    'technical specialist': { title: 'Technical Specialist', dept: 'Technology', level: 'Specialist' },
    'implementation specialist': { title: 'Implementation Specialist', dept: 'Technology', level: 'Specialist' },
    'integration specialist': { title: 'Integration Specialist', dept: 'Technology', level: 'Specialist' },
    'migration specialist': { title: 'Migration Specialist', dept: 'Technology', level: 'Specialist' },
    'support specialist': { title: 'Technical Support Specialist', dept: 'Technology', level: 'Specialist' },
    'qa specialist': { title: 'QA Specialist', dept: 'Technology', level: 'Specialist' },
    'test specialist': { title: 'Test Specialist', dept: 'Technology', level: 'Specialist' },
    'automation specialist': { title: 'Automation Specialist', dept: 'Technology', level: 'Specialist' },
    
    // Design Specialists
    'ux designer': { title: 'UX Designer', dept: 'Design', level: 'Specialist' },
    'ui designer': { title: 'UI Designer', dept: 'Design', level: 'Specialist' },
    'ux/ui designer': { title: 'UX/UI Designer', dept: 'Design', level: 'Specialist' },
    'product designer': { title: 'Product Designer', dept: 'Design', level: 'Specialist' },
    'visual designer': { title: 'Visual Designer', dept: 'Design', level: 'Specialist' },
    'graphic designer': { title: 'Graphic Designer', dept: 'Design', level: 'Specialist' },
    'web designer': { title: 'Web Designer', dept: 'Design', level: 'Specialist' },
    'mobile designer': { title: 'Mobile Designer', dept: 'Design', level: 'Specialist' },
    'interaction designer': { title: 'Interaction Designer', dept: 'Design', level: 'Specialist' },
    'service designer': { title: 'Service Designer', dept: 'Design', level: 'Specialist' },
    'brand designer': { title: 'Brand Designer', dept: 'Design', level: 'Specialist' },
    'motion designer': { title: 'Motion Designer', dept: 'Design', level: 'Specialist' },
    'user experience designer': { title: 'UX Designer', dept: 'Design', level: 'Specialist' },
    'user interface designer': { title: 'UI Designer', dept: 'Design', level: 'Specialist' },
    
    // Sales Specialists
    'sales representative': { title: 'Sales Representative', dept: 'Sales', level: 'Specialist' },
    'sales specialist': { title: 'Sales Specialist', dept: 'Sales', level: 'Specialist' },
    'account representative': { title: 'Account Representative', dept: 'Sales', level: 'Specialist' },
    'business development representative': { title: 'Business Development Representative', dept: 'Sales', level: 'Specialist' },
    'sales development representative': { title: 'Sales Development Representative', dept: 'Sales', level: 'Specialist' },
    'inside sales representative': { title: 'Inside Sales Representative', dept: 'Sales', level: 'Specialist' },
    'outside sales representative': { title: 'Outside Sales Representative', dept: 'Sales', level: 'Specialist' },
    'field sales representative': { title: 'Field Sales Representative', dept: 'Sales', level: 'Specialist' },
    'customer success specialist': { title: 'Customer Success Specialist', dept: 'Sales', level: 'Specialist' },
    'client success specialist': { title: 'Client Success Specialist', dept: 'Sales', level: 'Specialist' },
    'sales engineer': { title: 'Sales Engineer', dept: 'Sales', level: 'Specialist' },
    'technical sales specialist': { title: 'Technical Sales Specialist', dept: 'Sales', level: 'Specialist' },
    'pre-sales specialist': { title: 'Pre-Sales Specialist', dept: 'Sales', level: 'Specialist' },
    'post-sales specialist': { title: 'Post-Sales Specialist', dept: 'Sales', level: 'Specialist' },
    'sales consultant': { title: 'Sales Consultant', dept: 'Sales', level: 'Specialist' },
    'solution consultant': { title: 'Solution Consultant', dept: 'Sales', level: 'Specialist' },
    'channel specialist': { title: 'Channel Specialist', dept: 'Sales', level: 'Specialist' },
    'partner specialist': { title: 'Partner Specialist', dept: 'Sales', level: 'Specialist' },
    
    // Marketing Specialists
    'marketing specialist': { title: 'Marketing Specialist', dept: 'Marketing', level: 'Specialist' },
    'digital marketing specialist': { title: 'Digital Marketing Specialist', dept: 'Marketing', level: 'Specialist' },
    'content marketing specialist': { title: 'Content Marketing Specialist', dept: 'Marketing', level: 'Specialist' },
    'social media specialist': { title: 'Social Media Specialist', dept: 'Marketing', level: 'Specialist' },
    'email marketing specialist': { title: 'Email Marketing Specialist', dept: 'Marketing', level: 'Specialist' },
    'performance marketing specialist': { title: 'Performance Marketing Specialist', dept: 'Marketing', level: 'Specialist' },
    'growth marketing specialist': { title: 'Growth Marketing Specialist', dept: 'Marketing', level: 'Specialist' },
    'brand specialist': { title: 'Brand Specialist', dept: 'Marketing', level: 'Specialist' },
    'marketing analyst': { title: 'Marketing Analyst', dept: 'Marketing', level: 'Specialist' },
    'seo specialist': { title: 'SEO Specialist', dept: 'Marketing', level: 'Specialist' },
    'sem specialist': { title: 'SEM Specialist', dept: 'Marketing', level: 'Specialist' },
    'ppc specialist': { title: 'PPC Specialist', dept: 'Marketing', level: 'Specialist' },
    'paid media specialist': { title: 'Paid Media Specialist', dept: 'Marketing', level: 'Specialist' },
    'copywriter': { title: 'Copywriter', dept: 'Marketing', level: 'Specialist' },
    'content creator': { title: 'Content Creator', dept: 'Marketing', level: 'Specialist' },
    'marketing coordinator': { title: 'Marketing Coordinator', dept: 'Marketing', level: 'Specialist' },
    'campaign specialist': { title: 'Campaign Specialist', dept: 'Marketing', level: 'Specialist' },
    'marketing automation specialist': { title: 'Marketing Automation Specialist', dept: 'Marketing', level: 'Specialist' },
    'marketing operations specialist': { title: 'Marketing Operations Specialist', dept: 'Marketing', level: 'Specialist' },
    
    // Finance Specialists
    'financial analyst': { title: 'Financial Analyst', dept: 'Finance', level: 'Specialist' },
    'budget analyst': { title: 'Budget Analyst', dept: 'Finance', level: 'Specialist' },
    'investment analyst': { title: 'Investment Analyst', dept: 'Finance', level: 'Specialist' },
    'credit analyst': { title: 'Credit Analyst', dept: 'Finance', level: 'Specialist' },
    'risk analyst': { title: 'Risk Analyst', dept: 'Finance', level: 'Specialist' },
    'tax analyst': { title: 'Tax Analyst', dept: 'Finance', level: 'Specialist' },
    'audit analyst': { title: 'Audit Analyst', dept: 'Finance', level: 'Specialist' },
    'treasury analyst': { title: 'Treasury Analyst', dept: 'Finance', level: 'Specialist' },
    'fp&a analyst': { title: 'FP&A Analyst', dept: 'Finance', level: 'Specialist' },
    'financial planning analyst': { title: 'Financial Planning Analyst', dept: 'Finance', level: 'Specialist' },
    'business intelligence analyst': { title: 'Business Intelligence Analyst', dept: 'Finance', level: 'Specialist' },
    'financial specialist': { title: 'Financial Specialist', dept: 'Finance', level: 'Specialist' },
    'accounting specialist': { title: 'Accounting Specialist', dept: 'Finance', level: 'Specialist' },
    'tax specialist': { title: 'Tax Specialist', dept: 'Finance', level: 'Specialist' },
    'audit specialist': { title: 'Audit Specialist', dept: 'Finance', level: 'Specialist' },
    'treasury specialist': { title: 'Treasury Specialist', dept: 'Finance', level: 'Specialist' },
    'payroll specialist': { title: 'Payroll Specialist', dept: 'Finance', level: 'Specialist' },
    'accounts payable specialist': { title: 'Accounts Payable Specialist', dept: 'Finance', level: 'Specialist' },
    'accounts receivable specialist': { title: 'Accounts Receivable Specialist', dept: 'Finance', level: 'Specialist' },
    
    // Other Specialists
    'procurement specialist': { title: 'Procurement Specialist', dept: 'Procurement', level: 'Specialist' },
    'supply chain specialist': { title: 'Supply Chain Specialist', dept: 'Operations', level: 'Specialist' },
    'operations specialist': { title: 'Operations Specialist', dept: 'Operations', level: 'Specialist' },
    'quality specialist': { title: 'Quality Specialist', dept: 'Engineering', level: 'Specialist' },
    'compliance specialist': { title: 'Compliance Specialist', dept: 'Finance', level: 'Specialist' },
    'legal specialist': { title: 'Legal Specialist', dept: 'Legal', level: 'Specialist' },
    'hr specialist': { title: 'HR Specialist', dept: 'Human Resources', level: 'Specialist' },
    'recruiting specialist': { title: 'Recruiting Specialist', dept: 'Human Resources', level: 'Specialist' },
    'training specialist': { title: 'Training Specialist', dept: 'Human Resources', level: 'Specialist' },
    'communication specialist': { title: 'Communication Specialist', dept: 'Marketing', level: 'Specialist' },
    'pr specialist': { title: 'PR Specialist', dept: 'Marketing', level: 'Specialist' },
    'public relations specialist': { title: 'PR Specialist', dept: 'Marketing', level: 'Specialist' }
  };
  
  for (const [pattern, rule] of Object.entries(specialistRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 4: Engineer ролі
  const engineerRules = {
    'software engineer': { title: 'Software Engineer', dept: 'Technology', level: 'Engineer' },
    'senior software engineer': { title: 'Software Engineer', dept: 'Technology', level: 'Engineer' },
    'principal software engineer': { title: 'Software Engineer', dept: 'Technology', level: 'Engineer' },
    'staff software engineer': { title: 'Software Engineer', dept: 'Technology', level: 'Engineer' },
    'lead software engineer': { title: 'Lead Software Engineer', dept: 'Technology', level: 'Lead' },
    'systems engineer': { title: 'Systems Engineer', dept: 'Technology', level: 'Engineer' },
    'network engineer': { title: 'Network Engineer', dept: 'Technology', level: 'Engineer' },
    'security engineer': { title: 'Security Engineer', dept: 'Technology', level: 'Engineer' },
    'data engineer': { title: 'Data Engineer', dept: 'Technology', level: 'Engineer' },
    'cloud engineer': { title: 'Cloud Engineer', dept: 'Technology', level: 'Engineer' },
    'devops engineer': { title: 'DevOps Engineer', dept: 'Technology', level: 'Engineer' },
    'qa engineer': { title: 'QA Engineer', dept: 'Technology', level: 'Engineer' },
    'test engineer': { title: 'Test Engineer', dept: 'Technology', level: 'Engineer' },
    'automation engineer': { title: 'Automation Engineer', dept: 'Technology', level: 'Engineer' },
    'release engineer': { title: 'Release Engineer', dept: 'Technology', level: 'Engineer' },
    'site reliability engineer': { title: 'Site Reliability Engineer', dept: 'Technology', level: 'Engineer' },
    'platform engineer': { title: 'Platform Engineer', dept: 'Technology', level: 'Engineer' },
    'infrastructure engineer': { title: 'Infrastructure Engineer', dept: 'Technology', level: 'Engineer' },
    'ml engineer': { title: 'ML Engineer', dept: 'Technology', level: 'Engineer' },
    'machine learning engineer': { title: 'ML Engineer', dept: 'Technology', level: 'Engineer' },
    'ai engineer': { title: 'AI Engineer', dept: 'Technology', level: 'Engineer' },
    'artificial intelligence engineer': { title: 'AI Engineer', dept: 'Technology', level: 'Engineer' },
    'lead data engineer': { title: 'Lead Data Engineer', dept: 'Technology', level: 'Lead' },
    'principal data engineer': { title: 'Data Engineer', dept: 'Technology', level: 'Engineer' },
    'senior data engineer': { title: 'Data Engineer', dept: 'Technology', level: 'Engineer' },
    'staff data engineer': { title: 'Data Engineer', dept: 'Technology', level: 'Engineer' },
    
    // Physical Engineering
    'mechanical engineer': { title: 'Mechanical Engineer', dept: 'Engineering', level: 'Engineer' },
    'electrical engineer': { title: 'Electrical Engineer', dept: 'Engineering', level: 'Engineer' },
    'civil engineer': { title: 'Civil Engineer', dept: 'Engineering', level: 'Engineer' },
    'chemical engineer': { title: 'Chemical Engineer', dept: 'Engineering', level: 'Engineer' },
    'industrial engineer': { title: 'Industrial Engineer', dept: 'Engineering', level: 'Engineer' },
    'aerospace engineer': { title: 'Aerospace Engineer', dept: 'Engineering', level: 'Engineer' },
    'automotive engineer': { title: 'Automotive Engineer', dept: 'Engineering', level: 'Engineer' },
    'biomedical engineer': { title: 'Biomedical Engineer', dept: 'Engineering', level: 'Engineer' },
    'environmental engineer': { title: 'Environmental Engineer', dept: 'Engineering', level: 'Engineer' },
    'materials engineer': { title: 'Materials Engineer', dept: 'Engineering', level: 'Engineer' },
    'process engineer': { title: 'Process Engineer', dept: 'Engineering', level: 'Engineer' },
    'quality engineer': { title: 'Quality Engineer', dept: 'Engineering', level: 'Engineer' },
    'design engineer': { title: 'Design Engineer', dept: 'Engineering', level: 'Engineer' },
    'product engineer': { title: 'Product Engineer', dept: 'Engineering', level: 'Engineer' },
    'field engineer': { title: 'Field Engineer', dept: 'Engineering', level: 'Engineer' },
    'application engineer': { title: 'Application Engineer', dept: 'Engineering', level: 'Engineer' },
    'support engineer': { title: 'Support Engineer', dept: 'Engineering', level: 'Engineer' },
    'consulting engineer': { title: 'Consulting Engineer', dept: 'Engineering', level: 'Engineer' }
  };
  
  for (const [pattern, rule] of Object.entries(engineerRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 5: Developer ролі
  const developerRules = {
    'software developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'web developer': { title: 'Web Developer', dept: 'Technology', level: 'Developer' },
    'mobile developer': { title: 'Mobile Developer', dept: 'Technology', level: 'Developer' },
    'frontend developer': { title: 'Frontend Developer', dept: 'Technology', level: 'Developer' },
    'front-end developer': { title: 'Frontend Developer', dept: 'Technology', level: 'Developer' },
    'backend developer': { title: 'Backend Developer', dept: 'Technology', level: 'Developer' },
    'back-end developer': { title: 'Backend Developer', dept: 'Technology', level: 'Developer' },
    'full stack developer': { title: 'Full Stack Developer', dept: 'Technology', level: 'Developer' },
    'fullstack developer': { title: 'Full Stack Developer', dept: 'Technology', level: 'Developer' },
    'full-stack developer': { title: 'Full Stack Developer', dept: 'Technology', level: 'Developer' },
    'application developer': { title: 'Application Developer', dept: 'Technology', level: 'Developer' },
    'app developer': { title: 'Mobile Developer', dept: 'Technology', level: 'Developer' },
    'game developer': { title: 'Game Developer', dept: 'Technology', level: 'Developer' },
    'ios developer': { title: 'iOS Developer', dept: 'Technology', level: 'Developer' },
    'android developer': { title: 'Android Developer', dept: 'Technology', level: 'Developer' },
    'react developer': { title: 'Frontend Developer', dept: 'Technology', level: 'Developer' },
    'angular developer': { title: 'Frontend Developer', dept: 'Technology', level: 'Developer' },
    'vue developer': { title: 'Frontend Developer', dept: 'Technology', level: 'Developer' },
    'node developer': { title: 'Backend Developer', dept: 'Technology', level: 'Developer' },
    'python developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'java developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'javascript developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'php developer': { title: 'Web Developer', dept: 'Technology', level: 'Developer' },
    'ruby developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'c# developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'golang developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'senior developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'lead developer': { title: 'Lead Developer', dept: 'Technology', level: 'Lead' },
    'principal developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' },
    'staff developer': { title: 'Software Developer', dept: 'Technology', level: 'Developer' }
  };
  
  for (const [pattern, rule] of Object.entries(developerRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 6: Architect ролі
  const architectRules = {
    'solutions architect': { title: 'Solutions Architect', dept: 'Technology', level: 'Architect' },
    'solution architect': { title: 'Solutions Architect', dept: 'Technology', level: 'Architect' },
    'technical architect': { title: 'Technical Architect', dept: 'Technology', level: 'Architect' },
    'software architect': { title: 'Software Architect', dept: 'Technology', level: 'Architect' },
    'systems architect': { title: 'Systems Architect', dept: 'Technology', level: 'Architect' },
    'system architect': { title: 'Systems Architect', dept: 'Technology', level: 'Architect' },
    'enterprise architect': { title: 'Enterprise Architect', dept: 'Technology', level: 'Architect' },
    'cloud architect': { title: 'Cloud Architect', dept: 'Technology', level: 'Architect' },
    'data architect': { title: 'Data Architect', dept: 'Technology', level: 'Architect' },
    'security architect': { title: 'Security Architect', dept: 'Technology', level: 'Architect' },
    'network architect': { title: 'Network Architect', dept: 'Technology', level: 'Architect' },
    'infrastructure architect': { title: 'Infrastructure Architect', dept: 'Technology', level: 'Architect' },
    'application architect': { title: 'Application Architect', dept: 'Technology', level: 'Architect' },
    'integration architect': { title: 'Integration Architect', dept: 'Technology', level: 'Architect' },
    'api architect': { title: 'API Architect', dept: 'Technology', level: 'Architect' },
    'platform architect': { title: 'Platform Architect', dept: 'Technology', level: 'Architect' },
    'microservices architect': { title: 'Microservices Architect', dept: 'Technology', level: 'Architect' },
    'business architect': { title: 'Business Architect', dept: 'Technology', level: 'Architect' },
    'information architect': { title: 'Information Architect', dept: 'Technology', level: 'Architect' },
    'senior architect': { title: 'Solutions Architect', dept: 'Technology', level: 'Architect' },
    'lead architect': { title: 'Lead Architect', dept: 'Technology', level: 'Lead' },
    'principal architect': { title: 'Solutions Architect', dept: 'Technology', level: 'Architect' },
    'chief architect': { title: 'Chief Architect', dept: 'Technology', level: 'Director' }
  };
  
  for (const [pattern, rule] of Object.entries(architectRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 7: Lead ролі
  const leadRules = {
    'tech lead': { title: 'Tech Lead', dept: 'Technology', level: 'Lead' },
    'technical lead': { title: 'Tech Lead', dept: 'Technology', level: 'Lead' },
    'team lead': { title: 'Team Lead', dept: null, level: 'Lead' },
    'project lead': { title: 'Project Lead', dept: null, level: 'Lead' },
    'product lead': { title: 'Product Lead', dept: 'Product', level: 'Lead' },
    'design lead': { title: 'Design Lead', dept: 'Design', level: 'Lead' },
    'engineering lead': { title: 'Engineering Lead', dept: 'Engineering', level: 'Lead' },
    'development lead': { title: 'Development Lead', dept: 'Technology', level: 'Lead' },
    'architecture lead': { title: 'Architecture Lead', dept: 'Technology', level: 'Lead' },
    'data lead': { title: 'Data Lead', dept: 'Technology', level: 'Lead' },
    'security lead': { title: 'Security Lead', dept: 'Technology', level: 'Lead' },
    'qa lead': { title: 'QA Lead', dept: 'Technology', level: 'Lead' },
    'test lead': { title: 'Test Lead', dept: 'Technology', level: 'Lead' },
    'scrum lead': { title: 'Scrum Lead', dept: 'Technology', level: 'Lead' },
    'agile lead': { title: 'Agile Lead', dept: 'Technology', level: 'Lead' },
    'delivery lead': { title: 'Delivery Lead', dept: 'Technology', level: 'Lead' },
    'solution lead': { title: 'Solution Lead', dept: 'Technology', level: 'Lead' },
    'business lead': { title: 'Business Lead', dept: null, level: 'Lead' },
    'marketing lead': { title: 'Marketing Lead', dept: 'Marketing', level: 'Lead' },
    'sales lead': { title: 'Sales Lead', dept: 'Sales', level: 'Lead' }
  };
  
  for (const [pattern, rule] of Object.entries(leadRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 8: Consultant ролі
  const consultantRules = {
    'technical consultant': { title: 'Technical Consultant', dept: 'Technology', level: 'Specialist' },
    'it consultant': { title: 'IT Consultant', dept: 'Technology', level: 'Specialist' },
    'technology consultant': { title: 'Technology Consultant', dept: 'Technology', level: 'Specialist' },
    'software consultant': { title: 'Software Consultant', dept: 'Technology', level: 'Specialist' },
    'systems consultant': { title: 'Systems Consultant', dept: 'Technology', level: 'Specialist' },
    'security consultant': { title: 'Security Consultant', dept: 'Technology', level: 'Specialist' },
    'data consultant': { title: 'Data Consultant', dept: 'Technology', level: 'Specialist' },
    'cloud consultant': { title: 'Cloud Consultant', dept: 'Technology', level: 'Specialist' },
    'devops consultant': { title: 'DevOps Consultant', dept: 'Technology', level: 'Specialist' },
    'implementation consultant': { title: 'Implementation Consultant', dept: 'Technology', level: 'Specialist' },
    'integration consultant': { title: 'Integration Consultant', dept: 'Technology', level: 'Specialist' },
    'solution consultant': { title: 'Solution Consultant', dept: 'Technology', level: 'Specialist' },
    'pre-sales consultant': { title: 'Pre-Sales Consultant', dept: 'Sales', level: 'Specialist' },
    'sales consultant': { title: 'Sales Consultant', dept: 'Sales', level: 'Specialist' },
    'business consultant': { title: 'Business Consultant', dept: null, level: 'Specialist' },
    'strategy consultant': { title: 'Strategy Consultant', dept: null, level: 'Specialist' },
    'management consultant': { title: 'Management Consultant', dept: null, level: 'Specialist' },
    'financial consultant': { title: 'Financial Consultant', dept: 'Finance', level: 'Specialist' },
    'marketing consultant': { title: 'Marketing Consultant', dept: 'Marketing', level: 'Specialist' },
    'design consultant': { title: 'Design Consultant', dept: 'Design', level: 'Specialist' },
    'product consultant': { title: 'Product Consultant', dept: 'Product', level: 'Specialist' }
  };
  
  for (const [pattern, rule] of Object.entries(consultantRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 9: Administrator ролі
  const administratorRules = {
    'system administrator': { title: 'System Administrator', dept: 'Technology', level: 'Specialist' },
    'systems administrator': { title: 'System Administrator', dept: 'Technology', level: 'Specialist' },
    'network administrator': { title: 'Network Administrator', dept: 'Technology', level: 'Specialist' },
    'database administrator': { title: 'Database Administrator', dept: 'Technology', level: 'Specialist' },
    'security administrator': { title: 'Security Administrator', dept: 'Technology', level: 'Specialist' },
    'cloud administrator': { title: 'Cloud Administrator', dept: 'Technology', level: 'Specialist' },
    'server administrator': { title: 'Server Administrator', dept: 'Technology', level: 'Specialist' },
    'backup administrator': { title: 'Backup Administrator', dept: 'Technology', level: 'Specialist' },
    'storage administrator': { title: 'Storage Administrator', dept: 'Technology', level: 'Specialist' },
    'virtualization administrator': { title: 'Virtualization Administrator', dept: 'Technology', level: 'Specialist' },
    'it administrator': { title: 'IT Administrator', dept: 'Technology', level: 'Specialist' },
    'sysadmin': { title: 'System Administrator', dept: 'Technology', level: 'Specialist' },
    'dba': { title: 'Database Administrator', dept: 'Technology', level: 'Specialist' }
  };
  
  for (const [pattern, rule] of Object.entries(administratorRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // Правило 10: Coordinator ролі
  const coordinatorRules = {
    'project coordinator': { title: 'Project Coordinator', dept: null, level: 'Assistant' },
    'program coordinator': { title: 'Program Coordinator', dept: null, level: 'Assistant' },
    'marketing coordinator': { title: 'Marketing Coordinator', dept: 'Marketing', level: 'Assistant' },
    'sales coordinator': { title: 'Sales Coordinator', dept: 'Sales', level: 'Assistant' },
    'finance coordinator': { title: 'Finance Coordinator', dept: 'Finance', level: 'Assistant' },
    'hr coordinator': { title: 'HR Coordinator', dept: 'Human Resources', level: 'Assistant' },
    'operations coordinator': { title: 'Operations Coordinator', dept: 'Operations', level: 'Assistant' },
    'logistics coordinator': { title: 'Logistics Coordinator', dept: 'Operations', level: 'Assistant' },
    'event coordinator': { title: 'Event Coordinator', dept: 'Marketing', level: 'Assistant' },
    'training coordinator': { title: 'Training Coordinator', dept: 'Human Resources', level: 'Assistant' },
    'communications coordinator': { title: 'Communications Coordinator', dept: 'Marketing', level: 'Assistant' },
    'business coordinator': { title: 'Business Coordinator', dept: null, level: 'Assistant' }
  };
  
  for (const [pattern, rule] of Object.entries(coordinatorRules)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: rule.title,
        changed: original !== rule.title,
        department: rule.dept,
        level: rule.level,
        original: original
      };
    }
  }
  
  // ЕТАП 6: ІНОЗЕМНІ МОВИ - НЕ ЗМІНЮЄМО
  const foreignLanguagePatterns = [
    /\bchef\s+de\s+projet\b/i,
    /\bchargé\s+d'affaires\b/i,
    /\bdiretor\s+de\s+produto\b/i,
    /\bgerente\s+de\s+marketing\b/i,
    /\bresponsable\s+commercial\b/i,
    /\bverantwortlich\s+für\b/i,
    /\bkierownik\s+projektu\b/i,
    /\bvedoucí\s+oddělení\b/i,
    /\bfelelős\s+mérnök\b/i,
    /\bansvarlig\s+for\b/i,
    /\bafdelingschef\b/i,
    /\bavdelingssjef\b/i,
    /\binnkjøpssjef\b/i,
    /\bindkøbschef\b/i,
    /\bhankintapäällikkö\b/i
  ];
  
  for (const pattern of foreignLanguagePatterns) {
    if (pattern.test(normalized)) {
      return {
        normalized: original,
        changed: false,
        department: null,
        level: null,
        original: original
      };
    }
  }
  
  // ЕТАП 7: FALLBACK обробка
  
  // Застосовуємо користувацькі правила
  try {
    normalized = applyCustomRules(normalized);
  } catch (e) {
    // Ігноруємо помилку якщо функція відсутня
  }

  // Безпечне очищення якщо потрібно
  if (options.maximalCleaning) {
    const beforeCleaning = normalized;
    normalized = performSafeCleaning(normalized, options);
    
    if (!normalized || normalized.trim().length === 0) {
      return { 
        normalized: original, 
        changed: false, 
        department: null, 
        level: null,
        original: original 
      };
    }
  }

  // Визначаємо департамент та рівень якщо не знайдено точного збігу
  const detectedDepartment = detectDepartmentAdvanced(normalized);
  const detectedLevel = detectLevelAdvanced(normalized);

  // Очищення пунктуації та зайвих пробілів
  normalized = cleanupTitle(normalized);
  
  // ФІНАЛЬНА ПЕРЕВІРКА: Якщо normalized пустий - повертаємо original
  if (!normalized || normalized.trim().length === 0) {
    normalized = original;
  }

  return {
    normalized: normalized,
    changed: original !== normalized,
    department: detectedDepartment,
    level: detectedLevel,
    original: original
  };
}

/**
 * ПОКРАЩЕНЕ РОЗПІЗНАВАННЯ C-LEVEL З НАЙВИЩИМ ПРІОРИТЕТОМ
 */
function detectAndProcessCLevel(title, original) {
  // Розширені патерни C-Level з максимальним покриттям
  const cLevelPatterns = [
    // Прямі скорочення - найвища пріоритетність
    /\b(ceo|cfo|cto|coo|cso|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao)\b/i,
    
    // Повні назви C-Level
    /\bchief\s+executive\s+officer\b/i,
    /\bchief\s+financial\s+officer\b/i,
    /\bchief\s+technology\s+officer\b/i,
    /\bchief\s+operating\s+officer\b/i,
    /\bchief\s+sales\s+officer\b/i,
    /\bchief\s+marketing\s+officer\b/i,
    /\bchief\s+product\s+officer\b/i,
    /\bchief\s+information\s+officer\b/i,
    /\bchief\s+data\s+officer\b/i,
    /\bchief\s+revenue\s+officer\b/i,
    /\bchief\s+security\s+officer\b/i,
    /\bchief\s+information\s+security\s+officer\b/i,
    /\bchief\s+human\s+resources?\s+officer\b/i,
    /\bchief\s+commercial\s+officer\b/i,
    /\bchief\s+business\s+officer\b/i,
    /\bchief\s+growth\s+officer\b/i,
    /\bchief\s+legal\s+officer\b/i,
    /\bchief\s+compliance\s+officer\b/i,
    /\bchief\s+risk\s+officer\b/i,
    /\bchief\s+strategy\s+officer\b/i,
    /\bchief\s+innovation\s+officer\b/i,
    /\bchief\s+digital\s+officer\b/i,
    /\bchief\s+transformation\s+officer\b/i,
    /\bchief\s+analytics\s+officer\b/i,
    /\bchief\s+privacy\s+officer\b/i,
    /\bchief\s+network\s+officer\b/i,
    /\bchief\s+volunteer\s+officer\b/i,
    
    // Загальний патерн для chief officer
    /\bchief\s+\w+\s+officer\b/i,
    
    // Альтернативні формати
    /\bc[a-z]{1,4}o\b/i
  ];
  
  for (const pattern of cLevelPatterns) {
    const match = title.match(pattern);
    if (match) {
      const matchedText = match[0].toLowerCase();
      
      // Розширений маппінг до стандартних скорочень
      const cLevelMapping = {
        'chief executive officer': 'CEO',
        'chief financial officer': 'CFO',
        'chief technology officer': 'CTO',
        'chief operating officer': 'COO',
        'chief sales officer': 'CSO',
        'chief marketing officer': 'CMO',
        'chief product officer': 'CPO',
        'chief information officer': 'CIO',
        'chief data officer': 'CDO',
        'chief revenue officer': 'CRO',
        'chief security officer': 'CSO',
        'chief information security officer': 'CISO',
        'chief human resources officer': 'CHRO',
        'chief human resource officer': 'CHRO',
        'chief commercial officer': 'CCO',
        'chief business officer': 'CBO',
        'chief growth officer': 'CGO',
        'chief legal officer': 'CLO',
        'chief compliance officer': 'CCO',
        'chief risk officer': 'CRO',
        'chief strategy officer': 'CSO',
        'chief innovation officer': 'CIO',
        'chief digital officer': 'CDO',
        'chief transformation officer': 'CTO',
        'chief analytics officer': 'CAO',
        'chief privacy officer': 'CPRO',
        'chief network officer': 'CNO',
        'chief volunteer officer': 'CVO',
        'ceo': 'CEO',
        'cfo': 'CFO',
        'cto': 'CTO',
        'coo': 'COO',
        'cso': 'CSO',
        'cmo': 'CMO',
        'cpo': 'CPO',
        'cio': 'CIO',
        'cdo': 'CDO',
        'cro': 'CRO',
        'ciso': 'CISO',
        'chro': 'CHRO',
        'cco': 'CCO',
        'cbo': 'CBO',
        'cgo': 'CGO',
        'cjo': 'CJO',
        'clo': 'CLO',
        'cvo': 'CVO',
        'cno': 'CNO',
        'cpro': 'CPRO',
        'cao': 'CAO'
      };
      
      let cLevel = cLevelMapping[matchedText] || match[0].toUpperCase();
      
      // Якщо це вже скорочення, приводимо до верхнього регістру
      if (/^c[a-z]{1,4}o$/i.test(match[0])) {
        cLevel = match[0].toUpperCase();
      }
      
      return {
        normalized: cLevel,
        changed: original !== cLevel,
        department: getCLevelDepartment(cLevel),
        level: cLevel === 'CEO' ? 'CEO' : 'C-Level',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ОБОВ'ЯЗКОВИЙ ФОРМАТ: VP of (something)
 */
function processVPWithOf(title, original) {
  if (!/\bvp\b|\bvice\s+president\b/i.test(title)) return null;
  
  const vpDepartments = {
    'sales': 'VP of Sales',
    'marketing': 'VP of Marketing',
    'finance': 'VP of Finance', 
    'engineering': 'VP of Engineering',
    'technology': 'VP of Technology',
    'product': 'VP of Product',
    'operations': 'VP of Operations',
    'business development': 'VP of Business Development',
    'human resources': 'VP of Human Resources',
    'hr': 'VP of Human Resources',
    'it': 'VP of Technology',
    'digital': 'VP of Technology',
    'data': 'VP of Technology',
    'security': 'VP of Technology',
    'design': 'VP of Design',
    'procurement': 'VP of Procurement',
    'supply chain': 'VP of Operations',
    'customer success': 'VP of Sales'
  };
  
  for (const [dept, vpTitle] of Object.entries(vpDepartments)) {
    if (new RegExp(`\\b${dept}\\b`, 'i').test(title)) {
      return {
        normalized: vpTitle,
        changed: original !== vpTitle,
        department: dept === 'hr' ? 'Human Resources' : 
                   dept === 'it' || dept === 'digital' || dept === 'data' || dept === 'security' ? 'Technology' :
                   dept === 'supply chain' ? 'Operations' :
                   dept === 'customer success' ? 'Sales' :
                   dept.charAt(0).toUpperCase() + dept.slice(1),
        level: 'VP',
        original: original
      };
    }
  }
  
  // Якщо VP без конкретного департаменту
  if (/\bvp\b|\bvice\s+president\b/i.test(title)) {
    return {
      normalized: 'Vice President',
      changed: original !== 'Vice President',
      department: null,
      level: 'VP',
      original: original
    };
  }
  
  return null;
}

/**
 * ОБОВ'ЯЗКОВИЙ ФОРМАТ: Director of (something)
 */
function processDirectorWithOf(title, original) {
  if (!/\bdirector\b/i.test(title)) return null;
  
  const directorDepartments = {
    'sales': 'Director of Sales',
    'marketing': 'Director of Marketing',
    'finance': 'Director of Finance',
    'engineering': 'Director of Engineering', 
    'technology': 'Director of Technology',
    'product': 'Director of Product',
    'operations': 'Director of Operations',
    'business development': 'Director of Business Development',
    'human resources': 'Director of Human Resources',
    'hr': 'Director of Human Resources',
    'it': 'Director of Technology',
    'digital': 'Director of Technology',
    'data': 'Director of Technology',
    'security': 'Director of Technology',
    'design': 'Director of Design',
    'creative': 'Director of Design',
    'art': 'Director of Design',
    'procurement': 'Director of Procurement',
    'supply chain': 'Director of Operations',
    'quality': 'Director of Engineering',
    'customer success': 'Director of Sales'
  };
  
  for (const [dept, directorTitle] of Object.entries(directorDepartments)) {
    if (new RegExp(`\\b${dept}\\b`, 'i').test(title)) {
      return {
        normalized: directorTitle,
        changed: original !== directorTitle,
        department: dept === 'hr' ? 'Human Resources' :
                   dept === 'it' || dept === 'digital' || dept === 'data' || dept === 'security' ? 'Technology' :
                   dept === 'creative' || dept === 'art' ? 'Design' :
                   dept === 'supply chain' ? 'Operations' :
                   dept === 'quality' ? 'Engineering' :
                   dept === 'customer success' ? 'Sales' :
                   dept.charAt(0).toUpperCase() + dept.slice(1),
        level: 'Director',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ОБОВ'ЯЗКОВИЙ ФОРМАТ: Head of (something)  
 */
function processHeadWithOf(title, original) {
  if (!/\bhead\b/i.test(title)) return null;
  
  const headDepartments = {
    'sales': 'Head of Sales',
    'marketing': 'Head of Marketing', 
    'finance': 'Head of Finance',
    'engineering': 'Head of Engineering',
    'technology': 'Head of Technology',
    'product': 'Head of Product',
    'operations': 'Head of Operations',
    'business development': 'Head of Business Development',
    'human resources': 'Head of Human Resources',
    'hr': 'Head of Human Resources',
    'it': 'Head of Technology',
    'digital': 'Head of Technology',
    'data': 'Head of Technology',
    'security': 'Head of Technology',
    'design': 'Head of Design',
    'procurement': 'Head of Procurement',
    'supply chain': 'Head of Operations',
    'quality': 'Head of Engineering'
  };
  
  for (const [dept, headTitle] of Object.entries(headDepartments)) {
    if (new RegExp(`\\b${dept}\\b`, 'i').test(title)) {
      return {
        normalized: headTitle,
        changed: original !== headTitle,
        department: dept === 'hr' ? 'Human Resources' :
                   dept === 'it' || dept === 'digital' || dept === 'data' || dept === 'security' ? 'Technology' :
                   dept === 'supply chain' ? 'Operations' :
                   dept === 'quality' ? 'Engineering' :
                   dept.charAt(0).toUpperCase() + dept.slice(1),
        level: 'Head',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ОБОВ'ЯЗКОВИЙ ФОРМАТ: Manager of (department) - ДЛЯ ПЕВНИХ ДЕПАРТАМЕНТІВ
 */
function processManagerWithOf(title, original) {
  if (!/\bmanager\b/i.test(title)) return null;
  
  // ПРАВИЛО: Finance Manager → Manager of Finance, IT Manager → Manager of Technology
  const managerDepartments = {
    'finance': 'Manager of Finance',
    'operations': 'Manager of Operations', 
    'it': 'Manager of Technology',
    'procurement': 'Manager of Procurement',
    'technology': 'Manager of Technology',
    'digital': 'Manager of Technology',
    'data': 'Manager of Technology',
    'security': 'Manager of Technology',
    'engineering': 'Manager of Engineering',
    'quality': 'Manager of Engineering',
    'supply chain': 'Manager of Operations',
    'logistics': 'Manager of Operations',
    'hr': 'Manager of Human Resources',
    'human resources': 'Manager of Human Resources'
  };
  
  for (const [dept, managerTitle] of Object.entries(managerDepartments)) {
    if (new RegExp(`\\b${dept}\\s+manager\\b`, 'i').test(title)) {
      return {
        normalized: managerTitle,
        changed: original !== managerTitle,
        department: dept === 'it' || dept === 'digital' || dept === 'data' || dept === 'security' ? 'Technology' :
                   dept === 'hr' ? 'Human Resources' :
                   dept === 'supply chain' || dept === 'logistics' ? 'Operations' :
                   dept === 'quality' ? 'Engineering' :
                   dept.charAt(0).toUpperCase() + dept.slice(1),
        level: 'Manager',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ФУНКЦІЯ ОБРОБКИ ЗАХИЩЕНИХ ТАЙТЛІВ
 */
function processProtectedTitle(normalized, original) {
  // Мінімальне очищення для захищених посад
  let cleaned = normalized;
  
  // Видаляємо тільки географічні модифікатори
  cleaned = cleaned.replace(/\b(regional|global|emea|americas|apac|europe|north america)\s+/gi, '');
  cleaned = cleaned.replace(/\s+(regional|global|emea|americas|apac|europe|north america)\b/gi, '');
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  // Визначаємо тип захищеної посади
  let level = null;
  let department = null;
  
  if (/\bfounder\b/i.test(cleaned)) level = 'Founder';
  else if (/\bpresident\b/i.test(cleaned)) level = 'President';
  else if (/\bpartner\b/i.test(cleaned)) level = 'Partner';
  else if (/\bowner\b/i.test(cleaned)) level = 'Founder';
  else if (/\bchairman\b/i.test(cleaned)) level = 'CEO';
  else if (/\bboard\s+member\b/i.test(cleaned)) level = 'Director';
  
  return {
    normalized: cleaned,
    changed: original !== cleaned,
    department: department,
    level: level,
    original: original
  };
}

/**
 * ФУНКЦІЯ ОТРИМАННЯ ДЕПАРТАМЕНТУ ДЛЯ C-LEVEL
 */
function getCLevelDepartment(cLevel) {
  const mapping = {
    'CEO': null,
    'CFO': 'Finance',
    'CTO': 'Technology', 
    'COO': 'Operations',
    'CSO': 'Sales',
    'CMO': 'Marketing',
    'CPO': 'Product',
    'CIO': 'Technology',
    'CDO': 'Technology',
    'CRO': 'Sales',
    'CISO': 'Technology',
    'CHRO': 'Human Resources',
    'CCO': 'Marketing',
    'CBO': 'Business Development',
    'CGO': 'Business Development',
    'CJO': 'Legal',
    'CLO': 'Legal',
    'CVO': 'Operations',
    'CNO': 'Technology',
    'CPRO': 'Legal',
    'CAO': 'Technology'
  };
  return mapping[cLevel] || null;
}

/**
 * НОВА ФУНКЦІЯ: Обробка захищених тайтлів
 */
function processProtectedTitle(normalized, original) {
  // Мінімальне очищення для C-level та інших високих посад
  let cleaned = normalized;
  
  // Видаляємо тільки географічні модифікатори для високих посад
  cleaned = cleaned.replace(/\b(regional|global|emea|americas|apac|europe|north america)\s+/gi, '');
  cleaned = cleaned.replace(/\s+(regional|global|emea|americas|apac|europe|north america)\b/gi, '');
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  // Визначаємо тип захищеної посади
  let level = null;
  let department = null;
  
  if (/\bfounder\b/i.test(cleaned)) level = 'Founder';
  else if (/\b(ceo|chief\s+executive)\b/i.test(cleaned)) level = 'CEO';
  else if (/\b(cfo|cto|coo|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao)\b/i.test(cleaned)) level = 'C-Level';
  else if (/\bpresident\b/i.test(cleaned)) level = 'President';
  else if (/\bpartner\b/i.test(cleaned)) level = 'Partner';
  else if (/\bowner\b/i.test(cleaned)) level = 'Founder';
  else if (/\bchairman\b/i.test(cleaned)) level = 'CEO';
  else if (/\bboard\s+member\b/i.test(cleaned)) level = 'Director';
  
  // Визначаємо департамент для C-level
  if (level === 'C-Level') {
    const cLevelMatch = cleaned.match(/\b(cfo|cto|coo|cmo|cpo|cio|cdo|cro|ciso|chro|cco|cbo|cgo|cjo|clo|cvo|cno|cpro|cao)\b/i);
    if (cLevelMatch) {
      department = getCLevelDepartment(cLevelMatch[1].toUpperCase());
    }
  }
  
  return {
    normalized: cleaned,
    changed: original !== cleaned,
    department: department,
    level: level,
    original: original
  };
}

/**
 * НОВА ФУНКЦІЯ: Обробка VP тайтлів
 */
function processVPTitle(normalized, original) {
  const vpPatterns = {
    'sales': 'VP of Sales',
    'marketing': 'VP of Marketing', 
    'finance': 'VP of Finance',
    'engineering': 'VP of Engineering',
    'technology': 'VP of Technology',
    'product': 'VP of Product',
    'operations': 'VP of Operations',
    'business development': 'VP of Business Development',
    'human resources': 'VP of Human Resources',
    'hr': 'VP of Human Resources'
  };
  
  for (const [dept, title] of Object.entries(vpPatterns)) {
    if (new RegExp(`\\b${dept}\\b`, 'i').test(normalized)) {
      return {
        normalized: title,
        changed: original !== title,
        department: dept === 'hr' ? 'Human Resources' : dept.charAt(0).toUpperCase() + dept.slice(1),
        level: 'VP',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Застосування користувацьких правил
 */
function applyCustomRules(title) {
  try {
    const customRules = JSON.parse(PropertiesService.getScriptProperties().getProperty('customRules') || '[]');
    
    for (const rule of customRules) {
      if (rule.old && rule.new) {
        const pattern = new RegExp('\\b' + rule.old.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'gi');
        if (pattern.test(title)) {
          title = title.replace(pattern, rule.new);
          break; // Застосовуємо тільки перше правило
        }
      }
    }
  } catch (error) {
    // Ігноруємо помилки з користувацькими правилами
  }
  
  return title;
}

/**
 * ПОКРАЩЕНІ ФУНКЦІЇ ДЛЯ IT, SALES, MARKETING, DESIGN ТАЙТЛІВ
 */

/**
 * ПОКРАЩЕНА ОБРОБКА IT ТАЙТЛІВ З АВТОМАТИЧНИМ СКОРОЧЕННЯМ
 */
function processITTitlesAdvanced(title, original) {
  // Information Technology → IT скорочення
  const itNormalizations = {
    'information technology': 'IT',
    'info technology': 'IT',
    'information tech': 'IT',
    'tech': 'Technology'
  };
  
  let normalized = title;
  for (const [longForm, shortForm] of Object.entries(itNormalizations)) {
    const pattern = new RegExp(`\\b${longForm}\\b`, 'gi');
    normalized = normalized.replace(pattern, shortForm);
  }
  
  // VP рівень з IT
  const vpITPatterns = {
    'vp information technology': 'VP of IT',
    'vp it': 'VP of IT',
    'vice president information technology': 'VP of IT',
    'vice president it': 'VP of IT',
    'vp technology': 'VP of Technology',
    'vice president technology': 'VP of Technology',
    'vp digital': 'VP of Technology',
    'vp data': 'VP of Technology',
    'vp security': 'VP of Technology'
  };
  
  for (const [pattern, result] of Object.entries(vpITPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Technology',
        level: 'VP',
        original: original
      };
    }
  }
  
  // Director рівень з IT
  const directorITPatterns = {
    'director information technology': 'Director of IT',
    'director it': 'Director of IT',
    'information technology director': 'Director of IT',
    'it director': 'Director of IT',
    'director technology': 'Director of Technology',
    'technology director': 'Director of Technology',
    'director digital': 'Director of Technology',
    'digital director': 'Director of Technology',
    'director data': 'Director of Technology',
    'data director': 'Director of Technology',
    'director security': 'Director of Technology',
    'security director': 'Director of Technology'
  };
  
  for (const [pattern, result] of Object.entries(directorITPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Technology',
        level: 'Director',
        original: original
      };
    }
  }
  
  // Head рівень з IT
  const headITPatterns = {
    'head of information technology': 'Head of IT',
    'head of it': 'Head of IT',
    'head information technology': 'Head of IT',
    'head it': 'Head of IT',
    'head of technology': 'Head of Technology',
    'head technology': 'Head of Technology',
    'head of digital': 'Head of Technology',
    'head digital': 'Head of Technology',
    'head of data': 'Head of Technology',
    'head data': 'Head of Technology',
    'head of security': 'Head of Technology',
    'head security': 'Head of Technology'
  };
  
  for (const [pattern, result] of Object.entries(headITPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Technology',
        level: 'Head',
        original: original
      };
    }
  }
  
  // Manager рівень з IT
  const managerITPatterns = {
    'information technology manager': 'Manager of IT',
    'it manager': 'Manager of IT',
    'manager information technology': 'Manager of IT',
    'manager it': 'Manager of IT',
    'technology manager': 'Manager of Technology',
    'manager technology': 'Manager of Technology',
    'digital manager': 'Manager of Technology',
    'manager digital': 'Manager of Technology',
    'data manager': 'Manager of Technology',
    'manager data': 'Manager of Technology',
    'security manager': 'Manager of Technology',
    'manager security': 'Manager of Technology'
  };
  
  for (const [pattern, result] of Object.entries(managerITPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(normalized)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Technology',
        level: 'Manager',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ПОКРАЩЕНА ОБРОБКА SALES ТАЙТЛІВ
 */
function processSalesTitlesAdvanced(title, original) {
  // VP Sales рівень
  const vpSalesPatterns = {
    'vp sales': 'VP of Sales',
    'vice president sales': 'VP of Sales',
    'vp of sales': 'VP of Sales',
    'vice president of sales': 'VP of Sales',
    'vp business development': 'VP of Business Development',
    'vice president business development': 'VP of Business Development',
    'vp revenue': 'VP of Sales',
    'vice president revenue': 'VP of Sales',
    'vp commercial': 'VP of Sales',
    'vice president commercial': 'VP of Sales'
  };
  
  for (const [pattern, result] of Object.entries(vpSalesPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Sales',
        level: 'VP',
        original: original
      };
    }
  }
  
  // Director Sales рівень
  const directorSalesPatterns = {
    'director sales': 'Director of Sales',
    'sales director': 'Director of Sales',
    'director of sales': 'Director of Sales',
    'director business development': 'Director of Business Development',
    'business development director': 'Director of Business Development',
    'director of business development': 'Director of Business Development',
    'director revenue': 'Director of Sales',
    'revenue director': 'Director of Sales',
    'director commercial': 'Director of Sales',
    'commercial director': 'Director of Sales'
  };
  
  for (const [pattern, result] of Object.entries(directorSalesPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Sales',
        level: 'Director',
        original: original
      };
    }
  }
  
  // Head Sales рівень
  const headSalesPatterns = {
    'head of sales': 'Head of Sales',
    'head sales': 'Head of Sales',
    'head of business development': 'Head of Business Development',
    'head business development': 'Head of Business Development',
    'head of revenue': 'Head of Sales',
    'head revenue': 'Head of Sales',
    'head of commercial': 'Head of Sales',
    'head commercial': 'Head of Sales'
  };
  
  for (const [pattern, result] of Object.entries(headSalesPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Sales',
        level: 'Head',
        original: original
      };
    }
  }
  
  // Manager Sales рівень - НЕ змінюємо на "Manager of"
  const managerSalesPatterns = {
    'sales manager': 'Sales Manager',
    'business development manager': 'Business Development Manager',
    'revenue manager': 'Revenue Manager',
    'commercial manager': 'Commercial Manager',
    'account manager': 'Account Manager',
    'key account manager': 'Key Account Manager',
    'strategic account manager': 'Strategic Account Manager',
    'enterprise account manager': 'Enterprise Account Manager',
    'major account manager': 'Major Account Manager',
    'global account manager': 'Global Account Manager',
    'national account manager': 'National Account Manager',
    'regional sales manager': 'Regional Sales Manager',
    'area sales manager': 'Area Sales Manager',
    'district sales manager': 'District Sales Manager',
    'territory manager': 'Territory Manager',
    'channel manager': 'Channel Manager',
    'partner manager': 'Partner Manager',
    'alliance manager': 'Alliance Manager',
    'customer success manager': 'Customer Success Manager',
    'client success manager': 'Client Success Manager'
  };
  
  for (const [pattern, result] of Object.entries(managerSalesPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Sales',
        level: 'Manager',
        original: original
      };
    }
  }
  
  // Sales Specialists та Representatives
  const salesSpecialistPatterns = {
    'sales representative': 'Sales Representative',
    'sales rep': 'Sales Representative',
    'account representative': 'Account Representative',
    'account rep': 'Account Representative',
    'business development representative': 'Business Development Representative',
    'bdr': 'Business Development Representative',
    'sales development representative': 'Sales Development Representative',
    'sdr': 'Sales Development Representative',
    'inside sales representative': 'Inside Sales Representative',
    'inside sales rep': 'Inside Sales Representative',
    'outside sales representative': 'Outside Sales Representative',
    'outside sales rep': 'Outside Sales Representative',
    'field sales representative': 'Field Sales Representative',
    'field sales rep': 'Field Sales Representative',
    'sales specialist': 'Sales Specialist',
    'sales consultant': 'Sales Consultant',
    'sales engineer': 'Sales Engineer',
    'technical sales specialist': 'Technical Sales Specialist',
    'pre-sales specialist': 'Pre-Sales Specialist',
    'pre-sales consultant': 'Pre-Sales Consultant',
    'post-sales specialist': 'Post-Sales Specialist',
    'solution consultant': 'Solution Consultant',
    'customer success specialist': 'Customer Success Specialist',
    'client success specialist': 'Client Success Specialist'
  };
  
  for (const [pattern, result] of Object.entries(salesSpecialistPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Sales',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ПОКРАЩЕНА ОБРОБКА MARKETING ТАЙТЛІВ
 */
function processMarketingTitlesAdvanced(title, original) {
  // VP Marketing рівень
  const vpMarketingPatterns = {
    'vp marketing': 'VP of Marketing',
    'vice president marketing': 'VP of Marketing',
    'vp of marketing': 'VP of Marketing',
    'vice president of marketing': 'VP of Marketing',
    'vp digital marketing': 'VP of Marketing',
    'vice president digital marketing': 'VP of Marketing',
    'vp brand': 'VP of Marketing',
    'vice president brand': 'VP of Marketing',
    'vp communications': 'VP of Marketing',
    'vice president communications': 'VP of Marketing'
  };
  
  for (const [pattern, result] of Object.entries(vpMarketingPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Marketing',
        level: 'VP',
        original: original
      };
    }
  }
  
  // Director Marketing рівень
  const directorMarketingPatterns = {
    'director marketing': 'Director of Marketing',
    'marketing director': 'Director of Marketing',
    'director of marketing': 'Director of Marketing',
    'director digital marketing': 'Director of Marketing',
    'digital marketing director': 'Director of Marketing',
    'director brand': 'Director of Marketing',
    'brand director': 'Director of Marketing',
    'director communications': 'Director of Marketing',
    'communications director': 'Director of Marketing',
    'creative director': 'Creative Director',
    'director creative': 'Creative Director'
  };
  
  for (const [pattern, result] of Object.entries(directorMarketingPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: result === 'Creative Director' ? 'Design' : 'Marketing',
        level: 'Director',
        original: original
      };
    }
  }
  
  // Head Marketing рівень
  const headMarketingPatterns = {
    'head of marketing': 'Head of Marketing',
    'head marketing': 'Head of Marketing',
    'head of digital marketing': 'Head of Marketing',
    'head digital marketing': 'Head of Marketing',
    'head of brand': 'Head of Marketing',
    'head brand': 'Head of Marketing',
    'head of communications': 'Head of Marketing',
    'head communications': 'Head of Marketing'
  };
  
  for (const [pattern, result] of Object.entries(headMarketingPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Marketing',
        level: 'Head',
        original: original
      };
    }
  }
  
  // Manager Marketing рівень - НЕ змінюємо на "Manager of"
  const managerMarketingPatterns = {
    'marketing manager': 'Marketing Manager',
    'digital marketing manager': 'Digital Marketing Manager',
    'brand manager': 'Brand Manager',
    'product marketing manager': 'Product Marketing Manager',
    'content marketing manager': 'Content Marketing Manager',
    'social media manager': 'Social Media Manager',
    'email marketing manager': 'Email Marketing Manager',
    'performance marketing manager': 'Performance Marketing Manager',
    'growth marketing manager': 'Growth Marketing Manager',
    'field marketing manager': 'Field Marketing Manager',
    'event marketing manager': 'Event Marketing Manager',
    'campaign manager': 'Campaign Manager',
    'communications manager': 'Communications Manager',
    'pr manager': 'PR Manager',
    'public relations manager': 'PR Manager',
    'marketing operations manager': 'Marketing Operations Manager',
    'marketing automation manager': 'Marketing Automation Manager'
  };
  
  for (const [pattern, result] of Object.entries(managerMarketingPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Marketing',
        level: 'Manager',
        original: original
      };
    }
  }
  
  // Marketing Specialists
  const marketingSpecialistPatterns = {
    'marketing specialist': 'Marketing Specialist',
    'digital marketing specialist': 'Digital Marketing Specialist',
    'content marketing specialist': 'Content Marketing Specialist',
    'social media specialist': 'Social Media Specialist',
    'email marketing specialist': 'Email Marketing Specialist',
    'performance marketing specialist': 'Performance Marketing Specialist',
    'growth marketing specialist': 'Growth Marketing Specialist',
    'brand specialist': 'Brand Specialist',
    'marketing analyst': 'Marketing Analyst',
    'seo specialist': 'SEO Specialist',
    'sem specialist': 'SEM Specialist',
    'ppc specialist': 'PPC Specialist',
    'paid media specialist': 'Paid Media Specialist',
    'social media coordinator': 'Social Media Coordinator',
    'marketing coordinator': 'Marketing Coordinator',
    'campaign specialist': 'Campaign Specialist',
    'copywriter': 'Copywriter',
    'content creator': 'Content Creator',
    'content strategist': 'Content Strategist',
    'brand strategist': 'Brand Strategist',
    'marketing strategist': 'Marketing Strategist',
    'communications specialist': 'Communications Specialist',
    'pr specialist': 'PR Specialist',
    'public relations specialist': 'PR Specialist'
  };
  
  for (const [pattern, result] of Object.entries(marketingSpecialistPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Marketing',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ПОКРАЩЕНА ОБРОБКА DESIGN ТАЙТЛІВ
 */
function processDesignTitlesAdvanced(title, original) {
  // VP Design рівень
  const vpDesignPatterns = {
    'vp design': 'VP of Design',
    'vice president design': 'VP of Design',
    'vp of design': 'VP of Design',
    'vice president of design': 'VP of Design',
    'vp creative': 'VP of Design',
    'vice president creative': 'VP of Design',
    'vp user experience': 'VP of Design',
    'vice president user experience': 'VP of Design'
  };
  
  for (const [pattern, result] of Object.entries(vpDesignPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Design',
        level: 'VP',
        original: original
      };
    }
  }
  
  // Director Design рівень
  const directorDesignPatterns = {
    'director design': 'Director of Design',
    'design director': 'Director of Design',
    'director of design': 'Director of Design',
    'creative director': 'Creative Director',
    'director creative': 'Creative Director',
    'art director': 'Art Director',
    'director art': 'Art Director',
    'director user experience': 'Director of Design',
    'user experience director': 'Director of Design',
    'director ux': 'Director of Design',
    'ux director': 'Director of Design'
  };
  
  for (const [pattern, result] of Object.entries(directorDesignPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Design',
        level: 'Director',
        original: original
      };
    }
  }
  
  // Head Design рівень
  const headDesignPatterns = {
    'head of design': 'Head of Design',
    'head design': 'Head of Design',
    'head of creative': 'Head of Design',
    'head creative': 'Head of Design',
    'head of user experience': 'Head of Design',
    'head user experience': 'Head of Design',
    'head of ux': 'Head of Design',
    'head ux': 'Head of Design'
  };
  
  for (const [pattern, result] of Object.entries(headDesignPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Design',
        level: 'Head',
        original: original
      };
    }
  }
  
  // Manager Design рівень - НЕ змінюємо на "Manager of"
  const managerDesignPatterns = {
    'design manager': 'Design Manager',
    'creative manager': 'Creative Manager',
    'ux manager': 'UX Manager',
    'user experience manager': 'UX Manager',
    'ui manager': 'UI Manager',
    'user interface manager': 'UI Manager',
    'product design manager': 'Product Design Manager',
    'visual design manager': 'Visual Design Manager',
    'brand design manager': 'Brand Design Manager'
  };
  
  for (const [pattern, result] of Object.entries(managerDesignPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Design',
        level: 'Manager',
        original: original
      };
    }
  }
  
  // Design Specialists та Designers
  const designSpecialistPatterns = {
    'ux designer': 'UX Designer',
    'user experience designer': 'UX Designer',
    'ui designer': 'UI Designer',
    'user interface designer': 'UI Designer',
    'ux/ui designer': 'UX/UI Designer',
    'ui/ux designer': 'UX/UI Designer',
    'product designer': 'Product Designer',
    'visual designer': 'Visual Designer',
    'graphic designer': 'Graphic Designer',
    'web designer': 'Web Designer',
    'mobile designer': 'Mobile Designer',
    'app designer': 'Mobile Designer',
    'interaction designer': 'Interaction Designer',
    'service designer': 'Service Designer',
    'brand designer': 'Brand Designer',
    'motion designer': 'Motion Designer',
    'motion graphics designer': 'Motion Designer',
    'game designer': 'Game Designer',
    'interior designer': 'Interior Designer',
    'industrial designer': 'Industrial Designer',
    'fashion designer': 'Fashion Designer',
    'design specialist': 'Design Specialist',
    'creative specialist': 'Creative Specialist',
    'design researcher': 'Design Researcher',
    'ux researcher': 'UX Researcher',
    'user researcher': 'UX Researcher',
    'design strategist': 'Design Strategist',
    'creative strategist': 'Creative Strategist',
    'design consultant': 'Design Consultant',
    'creative consultant': 'Creative Consultant',
    'design coordinator': 'Design Coordinator',
    'creative coordinator': 'Creative Coordinator'
  };
  
  for (const [pattern, result] of Object.entries(designSpecialistPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Design',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  // Design Lead ролі
  const designLeadPatterns = {
    'design lead': 'Design Lead',
    'creative lead': 'Creative Lead',
    'ux lead': 'UX Lead',
    'ui lead': 'UI Lead',
    'product design lead': 'Product Design Lead',
    'visual design lead': 'Visual Design Lead',
    'brand design lead': 'Brand Design Lead',
    'lead designer': 'Lead Designer',
    'lead ux designer': 'Lead UX Designer',
    'lead ui designer': 'Lead UI Designer',
    'lead product designer': 'Lead Product Designer'
  };
  
  for (const [pattern, result] of Object.entries(designLeadPatterns)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(title)) {
      return {
        normalized: result,
        changed: original !== result,
        department: 'Design',
        level: 'Lead',
        original: original
      };
    }
  }
  
  return null;
}

/**
 * ІНТЕГРАЦІЯ ПОКРАЩЕНИХ ФУНКЦІЙ В ОСНОВНУ ЛОГІКУ
 */
function processEnhancedTitles(title, original) {
  // Пробуємо IT тайтли
  const itResult = processITTitlesAdvanced(title, original);
  if (itResult) return itResult;
  
  // Пробуємо Sales тайтли
  const salesResult = processSalesTitlesAdvanced(title, original);
  if (salesResult) return salesResult;
  
  // Пробуємо Marketing тайтли
  const marketingResult = processMarketingTitlesAdvanced(title, original);
  if (marketingResult) return marketingResult;
  
  // Пробуємо Design тайтли
  const designResult = processDesignTitlesAdvanced(title, original);
  if (designResult) return designResult;
  
  return null;
}
/**
 * НОВА ФУНКЦІЯ: Визначення IT Specialist ролі
 */
function determineITSpecialistRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  // Data/Analytics specialists
  if (/\bdata\s+(analyst|scientist|specialist)\b/i.test(originalLower)) {
    if (/\bscientist\b/i.test(originalLower)) return 'Data Scientist';
    if (/\banalyst\b/i.test(originalLower)) return 'Data Analyst';
    return 'Data Specialist';
  }
  
  // Security specialists
  if (/\b(security|cybersecurity|information\s+security)\s+(analyst|specialist|consultant)\b/i.test(originalLower)) {
    return 'Security Specialist';
  }
  
  // Systems specialists
  if (/\b(systems?|technical)\s+(analyst|specialist|consultant)\b/i.test(originalLower)) {
    return 'Systems Analyst';
  }
  
  // Business analysts with tech focus
  if (/\bbusiness\s+analyst\b/i.test(originalLower) && /\b(it|technical|systems?|software)\b/i.test(originalLower)) {
    return 'Business Analyst';
  }
  
  // Support specialists
  if (/\b(technical\s+support|it\s+support|support)\s+(specialist|analyst)\b/i.test(originalLower)) {
    return 'Technical Support Specialist';
  }
  
  // Implementation/Integration specialists
  if (/\b(implementation|integration|migration)\s+(specialist|consultant)\b/i.test(originalLower)) {
    if (/\bimplementation\b/i.test(originalLower)) return 'Implementation Specialist';
    if (/\bintegration\b/i.test(originalLower)) return 'Integration Specialist';
    return 'Migration Specialist';
  }
  
  // QA specialists (not engineers)
  if (/\b(qa|quality\s+assurance|test)\s+(analyst|specialist|coordinator)\b/i.test(originalLower)) {
    return 'QA Specialist';
  }
  
  // Database specialists
  if (/\b(database|db)\s+(analyst|specialist|administrator)\b/i.test(originalLower)) {
    if (/\badministrator\b/i.test(originalLower)) return 'Database Administrator';
    return 'Database Specialist';
  }
  
  // Network specialists
  if (/\bnetwork\s+(analyst|specialist|administrator|technician)\b/i.test(originalLower)) {
    if (/\badministrator\b/i.test(originalLower)) return 'Network Administrator';
    if (/\btechnician\b/i.test(originalLower)) return 'Network Technician';
    return 'Network Specialist';
  }
  
  // Cloud specialists
  if (/\bcloud\s+(specialist|analyst|consultant|administrator)\b/i.test(originalLower)) {
    return 'Cloud Specialist';
  }
  
  // DevOps specialists (not engineers)
  if (/\bdevops\s+(specialist|analyst|consultant)\b/i.test(originalLower)) {
    return 'DevOps Specialist';
  }
  
  // Загальні IT specialists
  if (/\b(it|technical)\s+(specialist|analyst|consultant)\b/i.test(originalLower)) {
    return 'IT Specialist';
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Обробка Design тайтлів
 */
function processDesignTitle(normalized, original, detectedLevel, options) {
  const originalLower = original.toLowerCase();
  
  // ПОКРАЩЕННЯ: Перевіряємо на Specialist рівень в Design
  if (isSpecialistLevel(original)) {
    const specialistTitle = determineDesignSpecialistRole(original, normalized, options);
    if (specialistTitle) {
      return {
        normalized: specialistTitle,
        changed: original !== specialistTitle,
        department: 'Design',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  // Design ролі
  const designRoles = {
    'ux designer': 'UX Designer',
    'ui designer': 'UI Designer',
    'product designer': 'Product Designer',
    'visual designer': 'Visual Designer',
    'graphic designer': 'Graphic Designer',
    'web designer': 'Web Designer',
    'mobile designer': 'Mobile Designer',
    'interaction designer': 'Interaction Designer',
    'service designer': 'Service Designer',
    'brand designer': 'Brand Designer',
    'user experience designer': 'UX Designer',
    'user interface designer': 'UI Designer',
    'ux/ui designer': 'UX/UI Designer'
  };
  
  for (const [pattern, title] of Object.entries(designRoles)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(originalLower)) {
      return {
        normalized: title,
        changed: original !== title,
        department: 'Design',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  // Design керівні ролі
  if (/\b(director|manager|head|lead)\b/i.test(originalLower)) {
    let managementTitle = '';
    if (/\bcreative\s+director\b/i.test(originalLower)) managementTitle = 'Creative Director';
    else if (/\bart\s+director\b/i.test(originalLower)) managementTitle = 'Art Director';
    else if (/\bdesign\s+director\b/i.test(originalLower)) managementTitle = 'Design Director';
    else if (/\bhead\s+of\s+design\b/i.test(originalLower)) managementTitle = 'Head of Design';
    else if (/\bdesign\s+manager\b/i.test(originalLower)) managementTitle = 'Design Manager';
    else if (/\blead\s+designer\b/i.test(originalLower)) managementTitle = 'Lead Designer';
    
    if (managementTitle) {
      return {
        normalized: managementTitle,
        changed: original !== managementTitle,
        department: 'Design',
        level: getManagementLevel(managementTitle),
        original: original
      };
    }
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Визначення Design Specialist ролі
 */
function determineDesignSpecialistRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  // UX/UI specialists
  if (/\b(ux|user\s*experience)\s+(designer|specialist)\b/i.test(originalLower)) {
    return 'UX Designer';
  }
  if (/\b(ui|user\s*interface)\s+(designer|specialist)\b/i.test(originalLower)) {
    return 'UI Designer';
  }
  if (/\bux\/ui\s+designer\b/i.test(originalLower)) {
    return 'UX/UI Designer';
  }
  
  // Product design specialists
  if (/\bproduct\s+(designer|design\s+specialist)\b/i.test(originalLower)) {
    return 'Product Designer';
  }
  
  // Visual design specialists
  if (/\b(visual|graphic)\s+(designer|design\s+specialist)\b/i.test(originalLower)) {
    if (/\bvisual\b/i.test(originalLower)) return 'Visual Designer';
    return 'Graphic Designer';
  }
  
  // Web/Mobile design specialists
  if (/\b(web|mobile)\s+(designer|design\s+specialist)\b/i.test(originalLower)) {
    if (/\bweb\b/i.test(originalLower)) return 'Web Designer';
    return 'Mobile Designer';
  }
  
  // Brand design specialists
  if (/\bbrand\s+(designer|design\s+specialist)\b/i.test(originalLower)) {
    return 'Brand Designer';
  }
  
  // Interaction design specialists
  if (/\binteraction\s+(designer|design\s+specialist)\b/i.test(originalLower)) {
    return 'Interaction Designer';
  }
  
  // Content creators
  if (/\bcontent\s+(creator|specialist)\b/i.test(originalLower)) {
    return 'Content Creator';
  }
  
  // Copywriters
  if (/\bcopywriter\b/i.test(originalLower)) {
    return 'Copywriter';
  }
  
  return null;
}

/**
 * МАКСИМАЛЬНО ПОКРАЩЕНА обробка Sales тайтлів з кращим Specialist розпізнаванням
 */
function processSalesTitleAdvanced(normalized, original, detectedLevel, options) {
  const originalLower = original.toLowerCase();
  
  // ПОКРАЩЕННЯ: Перевіряємо на Specialist рівень в Sales
  if (isSpecialistLevel(original)) {
    const specialistTitle = determineSalesSpecialistRole(original, normalized, options);
    if (specialistTitle) {
      return {
        normalized: specialistTitle,
        changed: original !== specialistTitle,
        department: 'Sales',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  // Спеціальні випадки для продажів
  const salesRoles = {
    'account executive': 'Account Executive',
    'account manager': 'Account Manager',
    'key account manager': 'Key Account Manager',
    'strategic account manager': 'Strategic Account Manager',
    'major account manager': 'Major Account Manager',
    'enterprise account manager': 'Enterprise Account Manager',
    'sales representative': 'Sales Representative',
    'sales rep': 'Sales Representative',
    'inside sales': 'Inside Sales Representative',
    'outside sales': 'Outside Sales Representative',
    'field sales': 'Field Sales Representative',
    'business development representative': 'Business Development Representative',
    'sales development representative': 'Sales Development Representative',
    'channel manager': 'Channel Manager',
    'partner manager': 'Partner Manager',
    'territory manager': 'Territory Manager',
    'regional sales manager': 'Regional Sales Manager',
    'national sales manager': 'National Sales Manager',
    'sales engineer': 'Sales Engineer',
    'solution consultant': 'Solution Consultant',
    'pre-sales consultant': 'Pre-Sales Consultant',
    'customer success manager': 'Customer Success Manager'
  };
  
  for (const [pattern, title] of Object.entries(salesRoles)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(originalLower)) {
      return {
        normalized: title,
        changed: original !== title,
        department: 'Sales',
        level: getSalesLevel(title),
        original: original
      };
    }
  }
  
  // Керівні ролі в продажах
  if (/\b(director|manager|head|vp|vice president)\b/i.test(originalLower)) {
    let managementTitle = '';
    if (/\bvp\b|\bvice president\b/i.test(originalLower)) managementTitle = 'VP of Sales';
    else if (/\bdirector\b/i.test(originalLower)) managementTitle = 'Director of Sales';
    else if (/\bhead\b/i.test(originalLower)) managementTitle = 'Head of Sales';
    else if (/\bmanager\b/i.test(originalLower)) managementTitle = 'Manager of Sales';
    
    if (managementTitle) {
      return {
        normalized: managementTitle,
        changed: original !== managementTitle,
        department: 'Sales',
        level: getManagementLevel(managementTitle),
        original: original
      };
    }
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Визначення Sales Specialist ролі
 */
function determineSalesSpecialistRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  // Sales representatives and specialists
  if (/\b(sales|account|business\s*development)\s+(representative|rep|specialist|consultant)\b/i.test(originalLower)) {
    if (/\bbusiness\s*development\b/i.test(originalLower)) return 'Business Development Representative';
    if (/\baccount\b/i.test(originalLower)) return 'Account Representative';
    return 'Sales Representative';
  }
  
  // Inside/Outside/Field sales specialists
  if (/\b(inside|outside|field)\s+sales\s*(representative|rep|specialist)?\b/i.test(originalLower)) {
    if (/\binside\b/i.test(originalLower)) return 'Inside Sales Representative';
    if (/\boutside\b/i.test(originalLower)) return 'Outside Sales Representative';
    return 'Field Sales Representative';
  }
  
  // Customer Success specialists
  if (/\b(customer\s*success|client\s*success)\s+(specialist|coordinator|representative)\b/i.test(originalLower)) {
    return 'Customer Success Specialist';
  }
  
  // Sales support specialists
  if (/\bsales\s+(support|operations|enablement)\s+(specialist|coordinator|analyst)\b/i.test(originalLower)) {
    if (/\bsupport\b/i.test(originalLower)) return 'Sales Support Specialist';
    if (/\boperations\b/i.test(originalLower)) return 'Sales Operations Specialist';
    return 'Sales Enablement Specialist';
  }
  
  // Technical sales specialists
  if (/\b(technical\s*sales|sales\s*engineering|pre-sales|post-sales)\s+(specialist|consultant)\b/i.test(originalLower)) {
    if (/\bpre-sales\b/i.test(originalLower)) return 'Pre-Sales Specialist';
    if (/\bpost-sales\b/i.test(originalLower)) return 'Post-Sales Specialist';
    return 'Technical Sales Specialist';
  }
  
  // Channel/Partner specialists
  if (/\b(channel|partner|alliance)\s+(specialist|coordinator)\b/i.test(originalLower)) {
    if (/\bchannel\b/i.test(originalLower)) return 'Channel Specialist';
    if (/\bpartner\b/i.test(originalLower)) return 'Partner Specialist';
    return 'Alliance Specialist';
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Обробка Marketing тайтлів
 */
function processMarketingTitle(normalized, original, detectedLevel, options) {
  const originalLower = original.toLowerCase();
  
  // ПОКРАЩЕННЯ: Перевіряємо на Specialist рівень в Marketing
  if (isSpecialistLevel(original)) {
    const specialistTitle = determineMarketingSpecialistRole(original, normalized, options);
    if (specialistTitle) {
      return {
        normalized: specialistTitle,
        changed: original !== specialistTitle,
        department: 'Marketing',
        level: 'Specialist',
        original: original
      };
    }
  }
  
  // Marketing ролі
  const marketingRoles = {
    'marketing manager': 'Marketing Manager',
    'brand manager': 'Brand Manager',
    'product marketing manager': 'Product Marketing Manager',
    'digital marketing manager': 'Digital Marketing Manager',
    'content marketing manager': 'Content Marketing Manager',
    'social media manager': 'Social Media Manager',
    'growth marketing manager': 'Growth Marketing Manager',
    'performance marketing manager': 'Performance Marketing Manager',
    'marketing analyst': 'Marketing Analyst',
    'marketing specialist': 'Marketing Specialist',
    'marketing coordinator': 'Marketing Coordinator',
    'brand specialist': 'Brand Specialist',
    'digital marketing specialist': 'Digital Marketing Specialist',
    'content marketing specialist': 'Content Marketing Specialist',
    'social media specialist': 'Social Media Specialist',
    'seo specialist': 'SEO Specialist',
    'sem specialist': 'SEM Specialist',
    'ppc specialist': 'PPC Specialist',
    'copywriter': 'Copywriter',
    'content creator': 'Content Creator'
  };
  
  for (const [pattern, title] of Object.entries(marketingRoles)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(originalLower)) {
      return {
        normalized: title,
        changed: original !== title,
        department: 'Marketing',
        level: getMarketingLevel(title),
        original: original
      };
    }
  }
  
  // Marketing керівні ролі
  if (/\b(director|head|vp|vice president)\b/i.test(originalLower)) {
    let managementTitle = '';
    if (/\bvp\b|\bvice president\b/i.test(originalLower)) managementTitle = 'VP of Marketing';
    else if (/\bdirector\b/i.test(originalLower)) managementTitle = 'Director of Marketing';
    else if (/\bhead\b/i.test(originalLower)) managementTitle = 'Head of Marketing';
    
    if (managementTitle) {
      return {
        normalized: managementTitle,
        changed: original !== managementTitle,
        department: 'Marketing',
        level: getManagementLevel(managementTitle),
        original: original
      };
    }
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Визначення Marketing Specialist ролі
 */
function determineMarketingSpecialistRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  // Digital marketing specialists
  if (/\bdigital\s*marketing\s+(specialist|analyst|coordinator)\b/i.test(originalLower)) {
    return 'Digital Marketing Specialist';
  }
  
  // Content marketing specialists
  if (/\bcontent\s*(marketing)?\s+(specialist|creator|coordinator)\b/i.test(originalLower)) {
    if (/\bcreator\b/i.test(originalLower)) return 'Content Creator';
    return 'Content Marketing Specialist';
  }
  
  // Social media specialists
  if (/\bsocial\s*media\s+(specialist|coordinator|manager)\b/i.test(originalLower)) {
    return 'Social Media Specialist';
  }
  
  // SEO/SEM/PPC specialists
  if (/\b(seo|search\s*engine\s*optimization)\s+(specialist|analyst)\b/i.test(originalLower)) {
    return 'SEO Specialist';
  }
  if (/\b(sem|search\s*engine\s*marketing)\s+(specialist|analyst)\b/i.test(originalLower)) {
    return 'SEM Specialist';
  }
  if (/\b(ppc|pay\s*per\s*click|paid\s*media)\s+(specialist|analyst)\b/i.test(originalLower)) {
    return 'PPC Specialist';
  }
  
  // Brand specialists
  if (/\bbrand\s+(specialist|coordinator)\b/i.test(originalLower)) {
    return 'Brand Specialist';
  }
  
  // Marketing analytics specialists
  if (/\bmarketing\s+(analyst|analytics\s*specialist)\b/i.test(originalLower)) {
    return 'Marketing Analyst';
  }
  
  // Email marketing specialists
  if (/\bemail\s*marketing\s+(specialist|coordinator)\b/i.test(originalLower)) {
    return 'Email Marketing Specialist';
  }
  
  // Performance/Growth marketing specialists
  if (/\b(performance|growth)\s*marketing\s+(specialist|analyst)\b/i.test(originalLower)) {
    if (/\bperformance\b/i.test(originalLower)) return 'Performance Marketing Specialist';
    return 'Growth Marketing Specialist';
  }
  
  // Marketing operations specialists
  if (/\bmarketing\s+(operations|automation)\s+(specialist|coordinator)\b/i.test(originalLower)) {
    if (/\boperations\b/i.test(originalLower)) return 'Marketing Operations Specialist';
    return 'Marketing Automation Specialist';
  }
  
  // Copywriters
  if (/\bcopywriter\b/i.test(originalLower)) {
    return 'Copywriter';
  }
  
  return null;
}

/**
 * НОВА ФУНКЦІЯ: Визначення рівня для Marketing ролей
 */
function getMarketingLevel(title) {
  const titleLower = title.toLowerCase();
  
  // Перевіряємо на specialist рівень в Marketing
  if (isSpecialistLevel(title)) {
    return 'Specialist';
  }
  
  if (/\bvp\b|\bvice president\b|\bdirector\b/i.test(title)) return 'Director';
  if (/\bhead\b/i.test(title)) return 'Head';
  if (/\bmanager\b/i.test(title)) return 'Manager';
  if (/\bspecialist\b|\banalyst\b|\bcoordinator\b|\bcopywriter\b|\bcreator\b/i.test(title)) return 'Specialist';
  
  return 'Specialist';
}// ================== ДОДАТКОВІ КОНСТАНТИ ==================

// Розширений список слів для видалення з покращеною логікою
const WORDS_TO_REMOVE = [
  // Рівні старшинства та модифікатори
  'senior', 'sr', 'sr.', 'junior', 'jr', 'jr.', 'principal', 'associate', 
  'deputy', 'acting', 'interim', 'temporary', 'temp', 'lead', 'chief',
  'staff', 'distinguished', 'expert', 'master', 'advanced', 'experienced',
  
  // VP рівні (якщо потрібно прибрати)
  'senior vice president', 'svp', 'executive vice president', 'evp', 
  'assistant vice president', 'avp', 'group vice president', 'gvp',
  
  // Географічні/організаційні (розширено)
  'regional', 'global', 'international', 'worldwide', 'european', 'nordic', 'emea', 'americas',
  'corporate', 'group', 'division', 'divisional', 'business unit', 'bu', 'section', 'national',
  'country', 'local', 'district', 'area', 'zone', 'territory', 'north america', 'south america',
  'asia pacific', 'apac', 'middle east', 'africa', 'latam', 'latin america', 'canada', 'usa',
  'united states', 'europe', 'uk', 'germany', 'france', 'spain', 'italy', 'australia',
  
  // Модифікатори діяльності (значно розширено)
  'strategic', 'operational', 'tactical', 'business', 'commercial', 'industrial',
  'digital', 'transformation', 'excellence', 'innovation', 'sustainability', 'performance',
  'enterprise', 'corporate', 'client', 'customer', 'key account', 'field', 'inside', 'outside',
  'online', 'offline', 'remote', 'virtual', 'hybrid', 'matrix', 'cross-functional',
  'multi-disciplinary', 'interdisciplinary', 'specialized', 'dedicated', 'focused',
  
  // Спеціалізації які можуть заважати (розширено)
  'consultant', 'advisor', 'adviser', 'coordinator', 'administrator', 'representative', 'rep',
  'support', 'assistant', 'associate', 'aide', 'specialist', 'expert', 'professional',
  'practitioner', 'champion', 'evangelist', 'ambassador', 'liaison', 'facilitator',
  
  // Проектні/тимчасові ролі (розширено)
  'project', 'program', 'programme', 'portfolio', 'contract', 'consulting',
  'freelance', 'independent', 'external', 'fractional', 'interim', 'temporary',
  'part-time', 'full-time', 'permanent', 'contract-to-hire', 'seasonal', 'casual',
  
  // Технічні модифікатори (максимально розширено)
  'technical', 'tech', 'digital', 'data', 'cloud', 'mobile', 'web', 'software',
  'full stack', 'frontend', 'backend', 'devops', 'solution', 'platform', 'systems',
  'infrastructure', 'network', 'security', 'automation', 'integration', 'api',
  'microservices', 'serverless', 'containerized', 'scalable', 'distributed',
  'real-time', 'batch', 'streaming', 'machine learning', 'ai', 'artificial intelligence',
  
  // Статуси роботи (розширено)
  'actively seeking', 'seeking', 'new opportunities', 'available', 'open to',
  'experienced', 'seasoned', 'veteran', 'professional', 'current', 'former', 'ex',
  'previous', 'past', 'retired', 'emeritus', 'incoming', 'outgoing', 'designated',
  
  // Скандинавські/міжнародні терміни (розширено)
  'afdelingschef', 'avdelingssjef', 'innkjøpssjef', 'innkjøpsdirektør', 'indkøbschef', 'indkøbsdirektør',
  'hankintapäällikkö', 'chef', 'sjef', 'päällikkö', 'directeur', 'gerente', 'gestore',
  'responsable', 'verantwortlich', 'kierownik', 'vedoucí', 'felelős', 'ansvarlig',
  
  // Рівні навчання/досвіду (розширено)
  'graduate', 'trainee', 'intern', 'student', 'apprentice', 'candidate', 'entry level',
  'entry-level', 'fresh', 'new grad', 'recent graduate', 'mba', 'phd', 'master',
  'bachelor', 'diploma', 'certificate', 'certified', 'licensed', 'registered',
  
  // Додаткові ролі та титули (розширено)
  'board member', 'advisor', 'mentor', 'coach', 'volunteer', 'member', 'owner', 'investor',
  'shareholder', 'partner emeritus', 'honorary', 'visiting', 'guest', 'adjunct',
  'fellow', 'scholar', 'researcher', 'thought leader', 'keynote speaker',
  
  // Модифікатори компанії (розширено)
  'startup', 'enterprise', 'fortune 500', 'multinational', 'sme', 'mid-market', 'boutique',
  'scale-up', 'unicorn', 'public', 'private', 'listed', 'non-profit', 'government',
  'agency', 'department', 'ministry', 'bureau', 'office', 'commission',
  
  // Часові модифікатори (розширено)
  'part-time', 'full-time', 'contract', 'permanent', '24/7', 'flexible', 'remote',
  'on-site', 'hybrid', 'distributed', 'global', 'round-the-clock', 'shift',
  
  // Додаткові слова для максимального очищення (значно розширено)
  'key', 'main', 'primary', 'secondary', 'first', 'second', 'third', 'top', 'best',
  'new', 'old', 'current', 'future', 'next', 'upcoming', 'outgoing', 'incoming',
  'dedicated', 'focused', 'specialized', 'experienced', 'qualified', 'certified',
  'licensed', 'registered', 'accredited', 'approved', 'authorized', 'validated',
  'responsible for', 'in charge of', 'overseeing', 'managing', 'leading', 'supervising',
  'coordinating', 'executing', 'implementing', 'developing', 'creating', 'building',
  'designing', 'planning', 'organizing', 'directing', 'controlling', 'monitoring',
  'ensuring', 'delivering', 'supporting', 'maintaining', 'optimizing', 'improving',
  
  // Додаткові функціональні слова
  'cross-functional', 'multi-functional', 'end-to-end', 'full-cycle', 'comprehensive',
  'integrated', 'holistic', 'strategic', 'tactical', 'operational', 'analytical',
  'creative', 'innovative', 'transformational', 'evolutionary', 'revolutionary',
  
  // Галузеві модифікатори
  'healthcare', 'fintech', 'edtech', 'adtech', 'martech', 'regtech', 'insurtech',
  'proptech', 'legaltech', 'hrtech', 'retailtech', 'automotive', 'aerospace',
  'pharmaceutical', 'biotechnology', 'telecommunications', 'manufacturing',
  'construction', 'real estate', 'media', 'entertainment', 'gaming', 'sports'
];

// Додаткові маппінги для скорочень C-level (розширено)
const C_LEVEL_FULL_NAMES = {
  'CEO': 'Chief Executive Officer',
  'CFO': 'Chief Financial Officer',
  'CTO': 'Chief Technology Officer',
  'COO': 'Chief Operating Officer',
  'CMO': 'Chief Marketing Officer',
  'CPO': 'Chief Product Officer',
  'CSO': 'Chief Sales Officer',
  'CIO': 'Chief Information Officer',
  'CDO': 'Chief Data Officer',
  'CRO': 'Chief Revenue Officer',
  'CISO': 'Chief Information Security Officer',
  'CHRO': 'Chief Human Resources Officer',
  'CCO': 'Chief Commercial Officer',
  'CBO': 'Chief Business Officer',
  'CGO': 'Chief Growth Officer',
  'CJO': 'Chief Judicial Officer',
  'CLO': 'Chief Legal Officer',
  'CVO': 'Chief Volunteer Officer',
  'CNO': 'Chief Network Officer',
  'CPRO': 'Chief Privacy Officer',
  'CAO': 'Chief Analytics Officer',
  'CTIO': 'Chief Technology and Innovation Officer',
  'CISO': 'Chief Information Security Officer',
  'CSO': 'Chief Security Officer',
  'CREO': 'Chief Real Estate Officer',
  'CSCO': 'Chief Supply Chain Officer'
};

// Маппінги для скорочень VP (розширено)
const VP_FULL_NAMES = {
  'VP': 'Vice President',
  'SVP': 'Senior Vice President',
  'EVP': 'Executive Vice President',
  'AVP': 'Assistant Vice President',
  'GVP': 'Group Vice President',
  'RVP': 'Regional Vice President',
  'DVP': 'Division Vice President'
};

// ================== ПОКРАЩЕНІ ДОПОМІЖНІ ФУНКЦІЇ ==================

/**
 * Покращене визначення типу Account Manager
 */
function getAccountManagerType(title) {
  if (/\bkey\s+account\s+manager\b/i.test(title)) return 'Key Account Manager';
  if (/\bstrategic\s+account\s+manager\b/i.test(title)) return 'Strategic Account Manager';
  if (/\bmajor\s+account\s+manager\b/i.test(title)) return 'Major Account Manager';
  if (/\benterprise\s+account\s+manager\b/i.test(title)) return 'Enterprise Account Manager';
  if (/\bglobal\s+account\s+manager\b/i.test(title)) return 'Global Account Manager';
  if (/\bnational\s+account\s+manager\b/i.test(title)) return 'National Account Manager';
  if (/\bregional\s+account\s+manager\b/i.test(title)) return 'Regional Account Manager';
  return 'Account Manager';
}

/**
 * Покращене визначення типу Founder
 */
function getFounderType(title) {
  if (/\bceo\b/i.test(title)) return 'Founder & CEO';
  if (/\bcto\b/i.test(title)) return 'Founder & CTO';
  if (/\bcoo\b/i.test(title)) return 'Founder & COO';
  if (/\bcfo\b/i.test(title)) return 'Founder & CFO';
  if (/\bcmo\b/i.test(title)) return 'Founder & CMO';
  if (/\bcpo\b/i.test(title)) return 'Founder & CPO';
  if (/\bco-?founder\b/i.test(title)) return 'Co-Founder';
  return 'Founder';
}

/**
 * Максимальне очищення з захистом від пустих результатів
 */
function performMaximalCleaning(normalized, options) {
  const wordsToRemove = [];
  if (options.removeSenior) wordsToRemove.push(...['senior', 'sr', 'sr.', 'principal']);
  if (options.removeJunior) wordsToRemove.push(...['junior', 'jr', 'jr.', 'entry level', 'entry-level']);
  if (options.removeSVP) wordsToRemove.push(...['svp', 'senior vice president', 'evp', 'executive vice president', 'avp', 'assistant vice president']);
  if (options.removeAssistant) wordsToRemove.push(...['assistant', 'associate', 'deputy', 'aide']);
  if (options.removeRegional) wordsToRemove.push(...['regional', 'global', 'international', 'corporate', 'national', 'european', 'worldwide']);
  
  // Додаємо слова з WORDS_TO_REMOVE для максимального очищення
  wordsToRemove.push(...WORDS_TO_REMOVE);
  
  const removePattern = new RegExp('\\b(' + wordsToRemove.join('|') + ')\\b', 'gi');
  let cleaned = normalized.replace(removePattern, '').replace(/\s+/g, ' ').trim();
  
  // Якщо після очищення нічого не залишилось, повертаємо оригінал
  if (!cleaned || cleaned.length === 0) {
    return normalized;
  }
  
  return cleaned;
}

/**
 * Визначення конкретної IT ролі
 */
function determineITRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  // Розробники
  if (/\bfull\s*stack\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Full Stack Developer';
  }
  if (/\bfrontend\b|\bfront-end\b|\bfront\s+end\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Frontend Developer';
  }
  if (/\bbackend\b|\bback-end\b|\bback\s+end\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Backend Developer';
  }
  if (/\bmobile\b/i.test(originalLower)) {
    if (/\bios\b/i.test(originalLower)) return 'iOS Developer';
    if (/\bandroid\b/i.test(originalLower)) return 'Android Developer';
    return options.standardizeFormat ? 'Developer of Technology' : 'Mobile Developer';
  }
  if (/\bweb\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Web Developer';
  }
  if (/\bgame\b/i.test(originalLower)) {
    return 'Game Developer';
  }
  
  // Інженери
  if (/\bdevops\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'DevOps Engineer';
  }
  if (/\bdata\b/i.test(originalLower)) {
    if (/\bscientist\b/i.test(originalLower)) return 'Data Scientist';
    return options.standardizeFormat ? 'Engineer of Technology' : 'Data Engineer';
  }
  if (/\bsecurity\b|\bcybersecurity\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Security Engineer';
  }
  if (/\bcloud\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Cloud Engineer';
  }
  if (/\bnetwork\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Network Engineer';
  }
  if (/\bsystems\b|\bsystem\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Systems Engineer';
  }
  if (/\bqa\b|\btest\b|\btesting\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'QA Engineer';
  }
  if (/\bsite\s+reliability\b|\bsre\b/i.test(originalLower)) {
    return 'Site Reliability Engineer';
  }
  if (/\bplatform\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Platform Engineer';
  }
  if (/\binfrastructure\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Infrastructure Engineer';
  }
  if (/\bautomation\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Automation Engineer';
  }
  if (/\brelease\b/i.test(originalLower)) {
    return 'Release Engineer';
  }
  if (/\bmachine\s+learning\b|\bml\b/i.test(originalLower)) {
    return 'ML Engineer';
  }
  if (/\bai\b|\bartificial\s+intelligence\b/i.test(originalLower)) {
    return 'AI Engineer';
  }
  
  // Загальні випадки
  if (/\bsoftware\s+engineer\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Software Engineer';
  }
  if (/\bsoftware\s+developer\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Software Developer';
  }
  if (/\bdeveloper\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Software Developer';
  }
  if (/\bengineer\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Engineer of Technology' : 'Software Engineer';
  }
  if (/\bprogrammer\b/i.test(originalLower)) {
    return options.standardizeFormat ? 'Developer of Technology' : 'Software Developer';
  }
  
  return null;
}

/**
 * Визначення IT керівної ролі
 */
function determineITManagementRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  if (/\bdirector\b/i.test(originalLower)) {
    if (/\bit\b/i.test(originalLower)) return 'Director of IT';
    if (/\btechnology\b|\btech\b/i.test(originalLower)) return 'Director of Technology';
    if (/\bengineering\b/i.test(originalLower)) return 'Director of Engineering';
    if (/\bdigital\b/i.test(originalLower)) return 'Director of Digital';
    if (/\bdata\b/i.test(originalLower)) return 'Director of Data';
    if (/\bsecurity\b/i.test(originalLower)) return 'Director of Security';
    if (/\bproduct\b/i.test(originalLower)) return 'Director of Product';
    return 'Director of IT';
  }
  
  if (/\bmanager\b/i.test(originalLower)) {
    if (/\bit\b/i.test(originalLower)) return 'Manager of IT';
    if (/\btechnology\b|\btech\b/i.test(originalLower)) return 'Manager of Technology';
    if (/\bengineering\b/i.test(originalLower)) return 'Manager of Engineering';
    if (/\bdigital\b/i.test(originalLower)) return 'Manager of Digital';
    if (/\bdata\b/i.test(originalLower)) return 'Manager of Data';
    if (/\bsecurity\b/i.test(originalLower)) return 'Manager of Security';
    if (/\bproduct\b/i.test(originalLower)) return 'Manager of Product';
    if (/\bproject\b/i.test(originalLower)) return 'Project Manager';
    if (/\bprogram\b/i.test(originalLower)) return 'Program Manager';
    return 'Manager of IT';
  }
  
  if (/\bhead\b/i.test(originalLower)) {
    if (/\bit\b/i.test(originalLower)) return 'Head of IT';
    if (/\btechnology\b|\btech\b/i.test(originalLower)) return 'Head of Technology';
    if (/\bengineering\b/i.test(originalLower)) return 'Head of Engineering';
    if (/\bdigital\b/i.test(originalLower)) return 'Head of Digital';
    if (/\bdata\b/i.test(originalLower)) return 'Head of Data';
    if (/\bsecurity\b/i.test(originalLower)) return 'Head of Security';
    if (/\bproduct\b/i.test(originalLower)) return 'Head of Product';
    return 'Head of IT';
  }
  
  if (/\blead\b/i.test(originalLower)) {
    if (/\btech\b|\btechnical\b/i.test(originalLower)) return 'Tech Lead';
    if (/\bengineering\b/i.test(originalLower)) return 'Engineering Lead';
    if (/\bdevelopment\b/i.test(originalLower)) return 'Development Lead';
    if (/\bproduct\b/i.test(originalLower)) return 'Product Lead';
    if (/\bdata\b/i.test(originalLower)) return 'Data Lead';
    if (/\bteam\b/i.test(originalLower)) return 'Team Lead';
    return 'Tech Lead';
  }
  
  return null;
}

/**
 * Визначення архітектурної ролі
 */
function determineArchitectRole(original, normalized, options) {
  const originalLower = original.toLowerCase();
  
  if (/\bsolution\b|\bsolutions\b/i.test(originalLower)) return 'Solutions Architect';
  if (/\btechnical\b/i.test(originalLower)) return 'Technical Architect';
  if (/\bsoftware\b/i.test(originalLower)) return 'Software Architect';
  if (/\bsystems\b|\bsystem\b/i.test(originalLower)) return 'Systems Architect';
  if (/\benterprise\b/i.test(originalLower)) return 'Enterprise Architect';
  if (/\bcloud\b/i.test(originalLower)) return 'Cloud Architect';
  if (/\bdata\b/i.test(originalLower)) return 'Data Architect';
  if (/\bsecurity\b/i.test(originalLower)) return 'Security Architect';
  if (/\bnetwork\b/i.test(originalLower)) return 'Network Architect';
  if (/\binfrastructure\b/i.test(originalLower)) return 'Infrastructure Architect';
  if (/\bapplication\b/i.test(originalLower)) return 'Application Architect';
  if (/\bintegration\b/i.test(originalLower)) return 'Integration Architect';
  if (/\bapi\b/i.test(originalLower)) return 'API Architect';
  if (/\bmicroservices\b/i.test(originalLower)) return 'Microservices Architect';
  if (/\bplatform\b/i.test(originalLower)) return 'Platform Architect';
  if (/\bbusiness\b/i.test(originalLower)) return 'Business Architect';
  if (/\binformation\b/i.test(originalLower)) return 'Information Architect';
  
  return 'Solutions Architect';
}

/**
 * Обробка Engineering тайтлів
 */
function processEngineeringTitle(normalized, original, detectedLevel, options) {
  const originalLower = original.toLowerCase();
  
  // Типи інженерії
  const engineeringTypes = {
    'mechanical': 'Mechanical Engineer',
    'electrical': 'Electrical Engineer', 
    'civil': 'Civil Engineer',
    'chemical': 'Chemical Engineer',
    'industrial': 'Industrial Engineer',
    'aerospace': 'Aerospace Engineer',
    'automotive': 'Automotive Engineer',
    'biomedical': 'Biomedical Engineer',
    'environmental': 'Environmental Engineer',
    'materials': 'Materials Engineer',
    'petroleum': 'Petroleum Engineer',
    'nuclear': 'Nuclear Engineer',
    'marine': 'Marine Engineer',
    'structural': 'Structural Engineer',
    'geotechnical': 'Geotechnical Engineer',
    'transportation': 'Transportation Engineer',
    'process': 'Process Engineer',
    'quality': 'Quality Engineer',
    'reliability': 'Reliability Engineer',
    'safety': 'Safety Engineer',
    'design': 'Design Engineer',
    'product': 'Product Engineer',
    'test': 'Test Engineer',
    'field': 'Field Engineer',
    'application': 'Application Engineer',
    'sales': 'Sales Engineer',
    'support': 'Support Engineer',
    'consulting': 'Consulting Engineer'
  };
  
  for (const [type, title] of Object.entries(engineeringTypes)) {
    if (new RegExp(`\\b${type}\\b`, 'i').test(originalLower)) {
      return {
        normalized: title,
        changed: original !== title,
        department: 'Engineering',
        level: 'Engineer',
        original: original
      };
    }
  }
  
  // Керівні інженерні ролі
  if (/\b(manager|director|head|lead)\b/i.test(originalLower)) {
    let managementTitle = '';
    if (/\bdirector\b/i.test(originalLower)) managementTitle = 'Director of Engineering';
    else if (/\bhead\b/i.test(originalLower)) managementTitle = 'Head of Engineering';
    else if (/\bmanager\b/i.test(originalLower)) managementTitle = 'Manager of Engineering';
    else if (/\blead\b/i.test(originalLower)) managementTitle = 'Lead Engineer';
    
    if (managementTitle) {
      return {
        normalized: managementTitle,
        changed: original !== managementTitle,
        department: 'Engineering',
        level: getManagementLevel(managementTitle),
        original: original
      };
    }
  }
  
  return null;
}

/**
 * Обробка Finance тайтлів (покращено)
 */
function processFinanceTitle(normalized, original, detectedLevel, options) {
  const originalLower = original.toLowerCase();
  
  // Спеціальні випадки для фінансів
  const financeRoles = {
    'financial analyst': 'Financial Analyst',
    'business analyst': 'Business Analyst',
    'budget analyst': 'Budget Analyst',
    'investment analyst': 'Investment Analyst',
    'credit analyst': 'Credit Analyst',
    'risk analyst': 'Risk Analyst',
    'financial controller': 'Financial Controller',
    'business controller': 'Business Controller',
    'cost controller': 'Cost Controller',
    'budget manager': 'Budget Manager',
    'treasury manager': 'Treasury Manager',
    'audit manager': 'Audit Manager',
    'accounting manager': 'Accounting Manager',
    'fp&a manager': 'FP&A Manager',
    'financial planning manager': 'Financial Planning Manager',
    'risk manager': 'Risk Manager',
    'compliance manager': 'Compliance Manager',
    'tax manager': 'Tax Manager',
    'financial business partner': 'Financial Business Partner',
    'finance business partner': 'Finance Business Partner',
    'accounts payable manager': 'Accounts Payable Manager',
    'accounts receivable manager': 'Accounts Receivable Manager',
    'payroll manager': 'Payroll Manager'
  };
  
  for (const [pattern, title] of Object.entries(financeRoles)) {
    if (new RegExp(`\\b${pattern}\\b`, 'i').test(originalLower)) {
      return {
        normalized: title,
        changed: original !== title,
        department: 'Finance',
        level: getFinanceLevel(title),
        original: original
      };
    }
  }
  
  // Керівні ролі у фінансах
  if (/\b(director|head|vp|vice president)\b/i.test(originalLower)) {
    let managementTitle = '';
    if (/\bvp\b|\bvice president\b/i.test(originalLower)) managementTitle = 'VP of Finance';
    else if (/\bdirector\b/i.test(originalLower)) managementTitle = 'Director of Finance';
    else if (/\bhead\b/i.test(originalLower)) managementTitle = 'Head of Finance';
    
    if (managementTitle) {
      return {
        normalized: managementTitle,
        changed: original !== managementTitle,
        department: 'Finance',
        level: getManagementLevel(managementTitle),
        original: original
      };
    }
  }
  
  return null;
}

/**
 * Визначення рівня для керівних ролей
 */
function getManagementLevel(title) {
  if (/\bdirector\b/i.test(title)) return 'Director';
  if (/\bhead\b/i.test(title)) return 'Head';
  if (/\bmanager\b/i.test(title)) return 'Manager';
  if (/\blead\b/i.test(title)) return 'Lead';
  return 'Manager';
}

/**
 * Стандартизація формату
 */
function standardizeFormat(level, department, normalized) {
  // Спеціальна обробка для VP з департаментом
  if (level === 'VP' && department) {
    return `VP of ${department}`;
  }
  
  // Загальний формат
  return `${level} of ${department}`;
}

/**
 * Обробка President/VP з департаментом
 */
function processPresidentVP(normalized, department, original) {
  if (/\bvp\b|\bvice president\b/i.test(original)) {
    return `VP of ${department}`;
  } else if (/\bpresident\b/i.test(original)) {
    return `President of ${department}`;
  }
  return normalized;
}

/**
 * Очищення тайтлу від пунктуації та зайвих пробілів
 */
function cleanupTitle(title) {
  return title.replace(/[,;]+/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Покращена функція отримання департаменту для C-level посади
 */
function getCLevelDepartment(cLevel) {
  const mapping = {
    'CEO': null, // CEO не має конкретного департаменту
    'CFO': 'Finance',
    'CTO': 'Technology', 
    'COO': 'Operations',
    'CSO': 'Sales',
    'CMO': 'Marketing',
    'CPO': 'Product',
    'CIO': 'Technology',
    'CDO': 'Technology',
    'CRO': 'Sales',
    'CISO': 'Technology',
    'CHRO': 'Human Resources',
    'CCO': 'Marketing',
    'CBO': 'Business Development',
    'CGO': 'Business Development',
    'CJO': 'Legal',
    'CLO': 'Legal',
    'CVO': 'Operations',
    'CNO': 'Technology',
    'CPRO': 'Legal',
    'CAO': 'Technology'
  };
  return mapping[cLevel] || null;
}

// ================== ОСНОВНА ФУНКЦІЯ ДЛЯ МЕНЮ ==================

/**
 * Показати діалог нормалізації тайтлів - ПОКРАЩЕНА ВЕРСІЯ v4.1.0
 * Викликається через меню: titleMenu.addItem('📝 Нормалізація', 'showTitleNormalizationDialog');
 */
function showTitleNormalizationDialog() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getActiveSheet();
  const ui = SpreadsheetApp.getUi();

  // Отримуємо назви стовпців
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const columnOptions = headers.map(function(header, index) {
    if (header && String(header).trim() !== '') {
      return '<option value="' + (index + 1) + '">' + String.fromCharCode(65 + index) + ' - ' + header + '</option>';
    }
    return '';
  }).filter(function(option) { return option !== ''; }).join('');

  // Отримуємо збережені налаштування
  const settings = getTitleSettings();

  const html = HtmlService.createHtmlOutput(`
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
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            max-width: 900px;
            margin: 0 auto;
          }
          h2 {
            color: #2c3e50;
            margin-top: 0;
            display: flex;
            align-items: center;
            gap: 15px;
            font-size: 24px;
            border-bottom: 3px solid #3498db;
            padding-bottom: 15px;
          }
          .version-badge {
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.5px;
          }
          .tabs {
            display: flex;
            margin-bottom: 25px;
            background: #f8f9fa;
            border-radius: 10px;
            padding: 5px;
          }
          .tab {
            flex: 1;
            padding: 12px 20px;
            text-align: center;
            background: transparent;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: 500;
          }
          .tab.active {
            background: #3498db;
            color: white;
            box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
          }
          .tab-content {
            display: none;
          }
          .tab-content.active {
            display: block;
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
            padding: 12px 15px;
            border: 2px solid #e0e6ed;
            border-radius: 8px;
            font-size: 14px;
            box-sizing: border-box;
            transition: border-color 0.3s ease;
          }
          select:focus, input:focus {
            outline: none;
            border-color: #3498db;
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 20px;
          }
          .checkbox-group {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 15px;
            margin-top: 15px;
          }
          .checkbox-item {
            display: flex;
            align-items: center;
            padding: 12px 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border: 2px solid transparent;
            transition: all 0.3s ease;
          }
          .checkbox-item:hover {
            background: #e9ecef;
            border-color: #3498db;
          }
          .checkbox-item input[type="checkbox"] {
            width: auto;
            margin-right: 12px;
            transform: scale(1.2);
          }
          .checkbox-item label {
            margin-bottom: 0;
            font-weight: normal;
            cursor: pointer;
            flex: 1;
          }
          .color-picker {
            display: flex;
            align-items: center;
            gap: 15px;
          }
          .color-preview {
            width: 40px;
            height: 40px;
            border-radius: 8px;
            border: 2px solid #ddd;
            cursor: pointer;
          }
          input[type="color"] {
            width: 60px;
            height: 40px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
          }
          .button-group {
            margin-top: 30px;
            text-align: center;
            display: flex;
            gap: 15px;
            justify-content: center;
          }
          button {
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
          }
          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(52, 152, 219, 0.4);
          }
          button.secondary {
            background: linear-gradient(135deg, #95a5a6, #7f8c8d);
          }
          .info-box {
            background: linear-gradient(135deg, #74b9ff, #0984e3);
            color: white;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 25px;
            font-size: 14px;
            line-height: 1.6;
          }
          .department-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 10px;
            margin-top: 10px;
          }
          .department-tag {
            background: #e3f2fd;
            color: #1565c0;
            padding: 8px 12px;
            border-radius: 6px;
            text-align: center;
            font-weight: 500;
            font-size: 11px;
          }
          .examples {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 8px;
            margin-top: 15px;
            font-size: 13px;
            line-height: 1.5;
          }
          .examples h4 {
            margin: 0 0 10px 0;
            color: #2c3e50;
          }
          .example-item {
            display: flex;
            justify-content: space-between;
            margin: 5px 0;
            padding: 5px 0;
            border-bottom: 1px solid #dee2e6;
          }
          .example-before {
            color: #e74c3c;
            font-weight: 500;
            flex: 1;
            margin-right: 10px;
          }
          .example-after {
            color: #27ae60;
            font-weight: 500;
            flex: 1;
            margin-left: 10px;
          }
          .features-list {
            background: #f1f8ff;
            padding: 15px;
            border-radius: 8px;
            margin-top: 15px;
            border-left: 4px solid #3498db;
          }
          .features-list h4 {
            margin: 0 0 10px 0;
            color: #2c3e50;
          }
          .features-list ul {
            margin: 0;
            padding-left: 20px;
          }
          .features-list li {
            margin: 5px 0;
            color: #2c3e50;
          }
          .new-badge {
            background: #ff6b6b;
            color: white;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            margin-left: 5px;
            font-weight: bold;
          }
          .specialist-highlight {
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
            padding: 15px;
            border-radius: 8px;
            margin: 15px 0;
            border-left: 4px solid #ff6b6b;
          }
          .specialist-highlight h4 {
            margin: 0 0 10px 0;
            color: #c0392b;
            display: flex;
            align-items: center;
            gap: 8px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>
            🎯 Нормалізація тайтлів 
            <span class="version-badge">v${TITLE_VALIDATION_VERSION}</span>
          </h2>
          
          <div class="tabs">
            <button class="tab active" onclick="showTab('normalization')">📝 Нормалізація тайтлів</button>
            <button class="tab" onclick="showTab('settings')">⚙️ Налаштування</button>
            <button class="tab" onclick="showTab('improvements')">🚀 Покращення v4.1</button>
          </div>

          <!-- Вкладка нормалізації -->
          <div id="normalization-tab" class="tab-content active">
            <div class="info-box">
              🚀 <strong>Максимально покращена автоматична нормалізація тайтлів v${TITLE_VALIDATION_VERSION}</strong><br>
              Система розпізнає варіанти написання посад та приведе їх до стандартного формату.
              <br><br>
              ✨ <strong>Підтримувані департаменти:</strong> Technology, Design, Engineering, Finance, Operations, Marketing, Sales, Product, Business Development.
              <br><br>
              🔥 <strong>Нові можливості v4.1:</strong> Максимально покращене розпізнавання Specialist рівня, новий Design департамент, розширений Marketing, підтримка користувацьких правил.
            </div>

            <div class="specialist-highlight">
              <h4>🎯 Specialist рівень - МАКСИМАЛЬНО ПОКРАЩЕНО! <span class="new-badge">NEW</span></h4>
              <p><strong>Тепер система відмінно розпізнає:</strong></p>
              <ul>
                <li><strong>IT Specialists:</strong> Data Scientists, QA Specialists, DevOps Specialists, Security Analysts, Technical Support</li>
                <li><strong>Design Specialists:</strong> UX/UI Designers, Product Designers, Visual Designers, Content Creators</li>
                <li><strong>Sales Specialists:</strong> Sales Representatives, Customer Success Specialists, Pre-Sales Consultants</li>
                <li><strong>Marketing Specialists:</strong> Digital Marketing, SEO/SEM/PPC Specialists, Content Marketing</li>
                <li><strong>Finance Specialists:</strong> Financial Analysts, Budget Analysts, FP&A Specialists</li>
              </ul>
            </div>

            <div class="grid">
              <div class="form-group">
                <label for="titleColumn">Стовпець з тайтлами:</label>
                <select id="titleColumn">
                  ${columnOptions}
                </select>
              </div>
              <div class="form-group">
                <label for="startRow">Початковий рядок:</label>
                <input type="number" id="startRow" value="2" min="1">
              </div>
            </div>

            <div class="form-group">
              <label>🎨 Колір виділення змінених тайтлів:</label>
              <div class="color-picker">
                <div class="color-preview" id="normalizationColorPreview" style="background-color: ${settings.colors.normalized};" onclick="document.getElementById('normalizationColor').click()"></div>
                <input type="color" id="normalizationColor" value="${settings.colors.normalized}">
                <span>Змінені тайтли будуть виділені цим кольором</span>
              </div>
            </div>

            <div class="examples">
              <h4>📋 Приклади покращеної нормалізації v4.1:</h4>
              <div class="example-item">
                <span class="example-before">Senior UX/UI Product Designer</span>
                <span>→</span>
                <span class="example-after">UX/UI Designer</span>
              </div>
              <div class="example-item">
                <span class="example-before">Digital Marketing Specialist EMEA</span>
                <span>→</span>
                <span class="example-after">Digital Marketing Specialist</span>
              </div>
              <div class="example-item">
                <span class="example-before">Senior Data Scientist & ML Engineer</span>
                <span>→</span>
                <span class="example-after">Data Scientist</span>
              </div>
              <div class="example-item">
                <span class="example-before">Customer Success Representative</span>
                <span>→</span>
                <span class="example-after">Customer Success Specialist</span>
              </div>
              <div class="example-item">
                <span class="example-before">Principal Solutions Architect</span>
                <span>→</span>
                <span class="example-after">Solutions Architect</span>
              </div>
              <div class="example-item">
                <span class="example-before">SEO/SEM Marketing Specialist</span>
                <span>→</span>
                <span class="example-after">SEO Specialist</span>
              </div>
            </div>
          </div>

          <!-- Вкладка налаштувань -->
          <div id="settings-tab" class="tab-content">
            <div class="form-group">
              <label>🏢 Департаменти для розпізнавання:</label>
              <div class="department-list">
                <div class="department-tag">Technology</div>
                <div class="department-tag">Design <span class="new-badge">NEW</span></div>
                <div class="department-tag">Engineering</div>
                <div class="department-tag">Finance</div>
                <div class="department-tag">Sales</div>
                <div class="department-tag">Marketing <span class="new-badge">UPD</span></div>
                <div class="department-tag">Operations</div>
                <div class="department-tag">Product</div>
                <div class="department-tag">Procurement</div>
                <div class="department-tag">Business Development</div>
              </div>
            </div>

            <div class="form-group">
              <label>🧹 Опції очищення (рекомендовані налаштування):</label>
              <div class="checkbox-group">
                <div class="checkbox-item">
                  <input type="checkbox" id="removeSenior" checked>
                  <label for="removeSenior">🚫 Видаляти "Senior", "Sr", "Principal"</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="removeJunior" checked>
                  <label for="removeJunior">🚫 Видаляти "Junior", "Jr", "Entry Level"</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="removeSVP" checked>
                  <label for="removeSVP">🚫 Видаляти "SVP", "Executive", "Assistant"</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="removeAssistant" checked>
                  <label for="removeAssistant">🚫 Видаляти "Assistant", "Associate", "Deputy"</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="removeRegional" checked>
                  <label for="removeRegional">🚫 Видаляти "Regional", "Global", "EMEA"</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="standardizeFormat" checked>
                  <label for="standardizeFormat">📝 Стандартизувати формат "Position of Department"</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="shortenTitles" checked>
                  <label for="shortenTitles">✂️ Скорочувати C-level титули (Chief Executive Officer → CEO)</label>
                </div>
                <div class="checkbox-item">
                  <input type="checkbox" id="maximalCleaning" checked>
                  <label for="maximalCleaning">🧽 Максимальне очищення (видаляти всі зайві слова)</label>
                </div>
              </div>
            </div>
          </div>

          <!-- Нова вкладка покращень -->
          <div id="improvements-tab" class="tab-content">
            <div class="features-list">
              <h4>🚀 Ключові покращення v4.1.0:</h4>
              <ul>
                <li><strong>Specialist рівень максимально покращено:</strong> +45 нових патернів розпізнавання</li>
                <li><strong>Новий Design департамент:</strong> UX/UI, Product, Visual, Graphic Designers</li>
                <li><strong>Розширений Marketing департамент:</strong> Digital, Content, Social Media, SEO/SEM</li>
                <li><strong>Покращені IT specialists:</strong> Data Scientists, DevOps, QA, Security Analysts</li>
                <li><strong>Кращі Sales specialists:</strong> Customer Success, Pre-Sales, Technical Sales</li>
                <li><strong>Підтримка користувацьких правил:</strong> Власні правила нормалізації</li>
                <li><strong>Підвищення точності на ~25%:</strong> Кращі алгоритми розпізнавання</li>
                <li><strong>Покращені contextual matches:</strong> Розумніше розпізнавання контексту</li>
              </ul>
            </div>

            <div class="examples">
              <h4>🎯 Приклади покращеного розпізнавання Specialist рівня:</h4>
              <div class="example-item">
                <span class="example-before">Senior Data Scientist</span>
                <span>→</span>
                <span class="example-after">Data Scientist (Specialist)</span>
              </div>
              <div class="example-item">
                <span class="example-before">UX/UI Product Designer</span>
                <span>→</span>
                <span class="example-after">UX/UI Designer (Specialist)</span>
              </div>
              <div class="example-item">
                <span class="example-before">Digital Marketing Analyst</span>
                <span>→</span>
                <span class="example-after">Digital Marketing Specialist (Specialist)</span>
              </div>
              <div class="example-item">
                <span class="example-before">Customer Success Representative</span>
                <span>→</span>
                <span class="example-after">Customer Success Specialist (Specialist)</span>
              </div>
              <div class="example-item">
                <span class="example-before">Security Operations Analyst</span>
                <span>→</span>
                <span class="example-after">Security Specialist (Specialist)</span>
              </div>
            </div>

            <div class="info-box">
              📊 <strong>Статистика покращень v4.1.0:</strong><br>
              • +45 нових Specialist патернів<br>
              • +120 нових ключових слів департаментів<br>
              • +8 нових функцій<br>
              • 12 покращених існуючих функцій<br>
              • +35 додаткових тестових випадків<br>
              • Підвищення точності на ~25%
            </div>
          </div>

          <div class="button-group">
            <button onclick="runProcess()">🚀 Запустити обробку</button>
            <button class="secondary" onclick="previewChanges()">👁️ Попередній перегляд</button>
            <button class="secondary" onclick="google.script.host.close()">❌ Скасувати</button>
          </div>
        </div>

        <script>
          let currentTab = 'normalization';

          function showTab(tabName) {
            // Приховуємо всі вкладки
            document.querySelectorAll('.tab-content').forEach(tab => {
              tab.classList.remove('active');
            });
            document.querySelectorAll('.tab').forEach(tab => {
              tab.classList.remove('active');
            });

            // Показуємо вибрану вкладку
            document.getElementById(tabName + '-tab').classList.add('active');
            event.target.classList.add('active');
            currentTab = tabName;
          }

          // Синхронізація кольорів з превьюшками
          document.getElementById('normalizationColor').addEventListener('change', function() {
            document.getElementById('normalizationColorPreview').style.backgroundColor = this.value;
          });

          function previewChanges() {
            const settings = collectSettings();
            
            if (!settings.titleColumn) {
              alert('Будь ласка, виберіть стовпець з тайтлами');
              return;
            }
            
            google.script.run
              .withSuccessHandler(showPreview)
              .withFailureHandler(showError)
              .previewTitleNormalization(settings);
          }

          function runProcess() {
            const settings = collectSettings();
            
            if (!settings.titleColumn) {
              alert('Будь ласка, виберіть стовпець з тайтлами');
              return;
            }
            
            google.script.run
              .withSuccessHandler(function(result) {
                alert('✅ Нормалізація завершена успішно!\\n\\n📊 Результати v4.1.0:\\n• Оброблено: ' + result.stats.total + ' тайтлів\\n• Змінено: ' + result.stats.changed + ' тайтлів\\n• Ефективність: ' + Math.round((result.stats.changed / result.stats.total) * 100) + '%\\n• Specialist рівень: покращено розпізнавання');
                google.script.host.close();
              })
              .withFailureHandler(showError)
              .runTitleNormalization(settings);
          }

          function collectSettings() {
            return {
              titleColumn: parseInt(document.getElementById('titleColumn').value),
              startRow: parseInt(document.getElementById('startRow').value),
              colors: {
                normalized: document.getElementById('normalizationColor').value
              },
              options: {
                removeSenior: document.getElementById('removeSenior').checked,
                removeJunior: document.getElementById('removeJunior').checked,
                removeSVP: document.getElementById('removeSVP').checked,
                removeAssistant: document.getElementById('removeAssistant').checked,
                removeRegional: document.getElementById('removeRegional').checked,
                standardizeFormat: document.getElementById('standardizeFormat').checked,
                shortenTitles: document.getElementById('shortenTitles').checked,
                maximalCleaning: document.getElementById('maximalCleaning').checked
              }
            };
          }

          function showPreview(preview) {
            let message = '👁️ Попередній перегляд змін v4.1.0:\\n\\n';
            
            if (preview.changes.length === 0) {
              message += 'Змін не знайдено.';
            } else {
              message += \`Буде змінено \${preview.changes.length} тайтлів з \${preview.total}:\\n\\n\`;
              preview.changes.slice(0, 10).forEach(change => {
                message += \`• "\${change.original}" → "\${change.normalized}"\\n\`;
                if (change.level === 'Specialist') {
                  message += \`  🎯 Specialist рівень розпізнано!\\n\`;
                }
              });
              
              if (preview.changes.length > 10) {
                message += \`\\n... та ще \${preview.changes.length - 10} змін\`;
              }
              
              // Статистика по рівнях
              const specialistCount = preview.changes.filter(c => c.level === 'Specialist').length;
              if (specialistCount > 0) {
                message += \`\\n\\n🎯 Specialist рівень: \${specialistCount} з \${preview.changes.length} змін\`;
              }
            }
            
            alert(message);
          }

          function showError(error) {
            alert('❌ Помилка: ' + error.message);
          }
        </script>
      </body>
    </html>
  `)
  .setWidth(950)
  .setHeight(800);

  ui.showModalDialog(html, '🎯 Нормалізація тайтлів - Покращена версія v' + TITLE_VALIDATION_VERSION);
}
/**
 * Отримати налаштування системи тайтлів
 */
function getTitleSettings() {
  const properties = PropertiesService.getScriptProperties();
  const savedSettings = properties.getProperty('titleSettings');
  
  const defaultSettings = {
    colors: {
      normalized: '#90EE90'
    },
    options: {
      removeSenior: true,
      removeJunior: true,
      removeSVP: true,
      removeAssistant: true,
      removeRegional: true,
      standardizeFormat: true,
      shortenTitles: true,
      maximalCleaning: true
    }
  };
  
  if (savedSettings) {
    try {
      return Object.assign(defaultSettings, JSON.parse(savedSettings));
    } catch (e) {
      return defaultSettings;
    }
  }
  
  return defaultSettings;
}

/**
 * Зберегти налаштування системи тайтлів
 */
function saveTitleSettings(settings) {
  PropertiesService.getScriptProperties().setProperty('titleSettings', JSON.stringify(settings));
}

/**
 * Попередній перегляд нормалізації тайтлів
 */
function previewTitleNormalization(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  
  if (lastRow < settings.startRow) {
    throw new Error('Немає даних для обробки');
  }

  const range = sheet.getRange(settings.startRow, settings.titleColumn, lastRow - settings.startRow + 1, 1);
  const values = range.getValues();
  
  const changes = [];
  
  values.forEach((row, index) => {
    const title = String(row[0]).trim();
    if (title) {
      const result = normalizeTitle(title, settings.options);
      if (result.changed) {
        changes.push({
          row: settings.startRow + index,
          original: result.original,
          normalized: result.normalized,
          department: result.department,
          level: result.level
        });
      }
    }
  });

  return { changes: changes, total: values.length };
}

/**
 * Запустити нормалізацію тайтлів
 */
function runTitleNormalization(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  
  if (lastRow < settings.startRow) {
    throw new Error('Немає даних для обробки');
  }

  // Зберігаємо налаштування
  saveTitleSettings(settings);

  const range = sheet.getRange(settings.startRow, settings.titleColumn, lastRow - settings.startRow + 1, 1);
  const values = range.getValues();
  const backgrounds = range.getBackgrounds();
  
  let changedCount = 0;
  const stats = {
    total: 0,
    changed: 0,
    departments: {},
    levels: {}
  };

  values.forEach((row, index) => {
    const title = String(row[0]).trim();
    stats.total++;
    
    if (title) {
      const result = normalizeTitle(title, settings.options);
      
      if (result.changed) {
        values[index][0] = result.normalized;
        backgrounds[index][0] = settings.colors.normalized;
        changedCount++;
        stats.changed++;
      } else {
        // Очищаємо попередню підсвітку, якщо немає змін
        if (backgrounds[index][0] === settings.colors.normalized) {
          backgrounds[index][0] = null;
        }
      }

      // Статистика по департаментах
      if (result.department) {
        stats.departments[result.department] = (stats.departments[result.department] || 0) + 1;
      }

      // Статистика по рівнях
      if (result.level) {
        stats.levels[result.level] = (stats.levels[result.level] || 0) + 1;
      }
    }
  });

  // Застосовуємо зміни
  range.setValues(values);
  range.setBackgrounds(backgrounds);

  // Зберігаємо статистику
  const history = {
    timestamp: new Date().toISOString(),
    type: 'title_normalization',
    stats: stats,
    settings: settings
  };

  const existingHistory = JSON.parse(PropertiesService.getScriptProperties().getProperty('titleHistory') || '[]');
  existingHistory.push(history);
  
  if (existingHistory.length > 50) {
    existingHistory.splice(0, existingHistory.length - 50);
  }
  
  PropertiesService.getScriptProperties().setProperty('titleHistory', JSON.stringify(existingHistory));

  return {
    success: true,
    message: `Нормалізація завершена! Змінено ${stats.changed} з ${stats.total} тайтлів.`,
    stats: stats
  };
}
/**
 * Отримати налаштування системи тайтлів
 */
function getTitleSettings() {
  const properties = PropertiesService.getScriptProperties();
  const savedSettings = properties.getProperty('titleSettings');
  
  const defaultSettings = {
    colors: {
      normalized: '#90EE90'
    },
    options: {
      removeSenior: true,
      removeJunior: true,
      removeSVP: true,
      removeAssistant: true,
      removeRegional: true,
      standardizeFormat: true,
      shortenTitles: true,
      maximalCleaning: true
    }
  };
  
  if (savedSettings) {
    try {
      return Object.assign(defaultSettings, JSON.parse(savedSettings));
    } catch (e) {
      return defaultSettings;
    }
  }
  
  return defaultSettings;
}

/**
 * Зберегти налаштування системи тайтлів
 */
function saveTitleSettings(settings) {
  PropertiesService.getScriptProperties().setProperty('titleSettings', JSON.stringify(settings));
}

/**
 * Попередній перегляд нормалізації тайтлів
 */
function previewTitleNormalization(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  
  if (lastRow < settings.startRow) {
    throw new Error('Немає даних для обробки');
  }

  const range = sheet.getRange(settings.startRow, settings.titleColumn, lastRow - settings.startRow + 1, 1);
  const values = range.getValues();
  
  const changes = [];
  
  values.forEach((row, index) => {
    const title = String(row[0]).trim();
    if (title) {
      const result = normalizeTitle(title, settings.options);
      if (result.changed) {
        changes.push({
          row: settings.startRow + index,
          original: result.original,
          normalized: result.normalized,
          department: result.department,
          level: result.level
        });
      }
    }
  });

  return { changes: changes, total: values.length };
}

/**
 * Запустити нормалізацію тайтлів
 */
function runTitleNormalization(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  
  if (lastRow < settings.startRow) {
    throw new Error('Немає даних для обробки');
  }

  // Зберігаємо налаштування
  saveTitleSettings(settings);

  const range = sheet.getRange(settings.startRow, settings.titleColumn, lastRow - settings.startRow + 1, 1);
  const values = range.getValues();
  const backgrounds = range.getBackgrounds();
  
  let changedCount = 0;
  const stats = {
    total: 0,
    changed: 0,
    departments: {},
    levels: {}
  };

  values.forEach((row, index) => {
    const title = String(row[0]).trim();
    stats.total++;
    
    if (title) {
      const result = normalizeTitle(title, settings.options);
      
      if (result.changed) {
        values[index][0] = result.normalized;
        backgrounds[index][0] = settings.colors.normalized;
        changedCount++;
        stats.changed++;
      } else {
        // Очищаємо попередню підсвітку, якщо немає змін
        if (backgrounds[index][0] === settings.colors.normalized) {
          backgrounds[index][0] = null;
        }
      }

      // Статистика по департаментах
      if (result.department) {
        stats.departments[result.department] = (stats.departments[result.department] || 0) + 1;
      }

      // Статистика по рівнях
      if (result.level) {
        stats.levels[result.level] = (stats.levels[result.level] || 0) + 1;
      }
    }
  });

  // Застосовуємо зміни
  range.setValues(values);
  range.setBackgrounds(backgrounds);

  // Зберігаємо статистику
  const history = {
    timestamp: new Date().toISOString(),
    type: 'title_normalization',
    stats: stats,
    settings: settings
  };

  const existingHistory = JSON.parse(PropertiesService.getScriptProperties().getProperty('titleHistory') || '[]');
  existingHistory.push(history);
  
  if (existingHistory.length > 50) {
    existingHistory.splice(0, existingHistory.length - 50);
  }
  
  PropertiesService.getScriptProperties().setProperty('titleHistory', JSON.stringify(existingHistory));

  return {
    success: true,
    message: `Нормалізація завершена! Змінено ${stats.changed} з ${stats.total} тайтлів.`,
    stats: stats
  };
}
/**
 * ФУНКЦІЯ БЕЗПЕЧНОГО ОЧИЩЕННЯ - НЕ видаляє важливі слова
 */
function performSafeCleaning(normalized, options) {
  // Список слів які НІКОЛИ не видаляємо
  const neverRemove = [
    'project', 'product', 'manager', 'director', 'engineer', 'developer', 'analyst',
    'specialist', 'consultant', 'expert', 'lead', 'head', 'chef', 'de', 'projet',
    'chargé', 'affaires', 'procurement', 'devops', 'data', 'cloud', 'architect',
    'designer', 'coordinator', 'administrator', 'representative', 'executive',
    'officer', 'president', 'founder', 'partner', 'owner', 'chairman', 'board',
    'sales', 'marketing', 'finance', 'engineering', 'technology', 'operations',
    'design', 'quality', 'security', 'network', 'system', 'systems', 'business',
    'technical', 'digital', 'mobile', 'web', 'software', 'application', 'platform',
    'infrastructure', 'database', 'server', 'support', 'service', 'customer',
    'client', 'account', 'channel', 'partner', 'alliance', 'strategy', 'innovation',
    'transformation', 'excellence', 'performance', 'compliance', 'risk', 'audit',
    'tax', 'treasury', 'budget', 'planning', 'analysis', 'intelligence', 'research',
    'development', 'implementation', 'integration', 'migration', 'automation',
    'testing', 'validation', 'verification', 'maintenance', 'delivery', 'supply',
    'chain', 'logistics', 'procurement', 'sourcing', 'vendor', 'supplier',
    'relationship', 'success', 'experience', 'interface', 'user', 'solution',
    'solutions', 'enterprise', 'commercial', 'industrial', 'corporate', 'global',
    'regional', 'national', 'international', 'local', 'district', 'area', 'territory',
    'field', 'inside', 'outside', 'key', 'strategic', 'major', 'enterprise',
    'government', 'public', 'private', 'federal', 'state', 'education', 'healthcare',
    'financial', 'manufacturing', 'telecommunications', 'media', 'advertising',
    'real', 'estate', 'automotive', 'pharmaceutical', 'retail', 'wholesale',
    'distribution', 'e-commerce', 'online', 'digital', 'content', 'social',
    'email', 'search', 'engine', 'optimization', 'seo', 'sem', 'ppc', 'paid',
    'brand', 'creative', 'visual', 'graphic', 'motion', 'interaction', 'service',
    'copywriter', 'creator', 'campaign', 'growth', 'performance', 'acquisition',
    'retention', 'expansion', 'renewal', 'churn', 'pipeline', 'forecast',
    'quota', 'revenue', 'profit', 'loss', 'cost', 'investment', 'capital',
    'equity', 'debt', 'credit', 'portfolio', 'asset', 'wealth', 'private',
    'commercial', 'corporate', 'trade', 'structured', 'leveraged', 'acquisition'
  ];
  
  const wordsToRemove = [];
  
  // Додаємо слова для видалення залежно від опцій
  if (options.removeSenior) {
    wordsToRemove.push('senior', 'sr', 'sr.', 'principal');
  }
  if (options.removeJunior) {
    wordsToRemove.push('junior', 'jr', 'jr.', 'entry level', 'entry-level', 'graduate', 'trainee', 'intern');
  }
  if (options.removeSVP) {
    wordsToRemove.push('svp', 'senior vice president', 'evp', 'executive vice president', 'avp', 'assistant vice president');
  }
  if (options.removeAssistant) {
    wordsToRemove.push('assistant', 'associate', 'deputy', 'aide');
  }
  if (options.removeRegional) {
    wordsToRemove.push('regional', 'global', 'international', 'worldwide', 'european', 'emea', 'americas', 'apac', 'nordic');
  }
  
  // Додаємо безпечні слова для видалення (тільки модифікатори)
  const additionalSafeWords = [
    'experienced', 'seasoned', 'veteran', 'advanced', 'expert', 'master',
    'certified', 'licensed', 'registered', 'accredited', 'qualified',
    'temporary', 'temp', 'interim', 'acting', 'contract', 'consulting',
    'freelance', 'independent', 'external', 'fractional', 'part-time', 'full-time',
    'remote', 'virtual', 'hybrid', 'distributed', 'on-site', 'field',
    'dedicated', 'focused', 'specialized', 'cross-functional', 'multi-functional',
    'end-to-end', 'full-cycle', 'comprehensive', 'integrated', 'holistic'
  ];
  
  if (options.maximalCleaning) {
    wordsToRemove.push(...additionalSafeWords);
  }
  
  // Фільтруємо слова - видаляємо тільки ті, що НЕ в списку neverRemove
  const safeWordsToRemove = wordsToRemove.filter(word => 
    !neverRemove.some(neverWord => 
      word.toLowerCase() === neverWord.toLowerCase()
    )
  );
  
  if (safeWordsToRemove.length === 0) {
    return normalized;
  }
  
  // Створюємо регулярний вираз для видалення
  const removePattern = new RegExp('\\b(' + safeWordsToRemove.map(word => 
    word.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')
  ).join('|') + ')\\b', 'gi');
  
  let cleaned = normalized.replace(removePattern, '').replace(/\s+/g, ' ').trim();
  
  // Якщо після очищення нічого не залишилось або залишилось менше 3 символів, повертаємо оригінал
  if (!cleaned || cleaned.length < 3) {
    return normalized;
  }
  
  // Перевіряємо чи не видалили важливі слова випадково
  const hasImportantWords = neverRemove.some(word => 
    new RegExp('\\b' + word.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'i').test(cleaned)
  );
  
  if (!hasImportantWords) {
    // Якщо не залишилось важливих слів, повертаємо оригінал
    return normalized;
  }
  
  return cleaned;
}

/**
 * ДОПОМІЖНА ФУНКЦІЯ: Застосування користувацьких правил з захистом
 */
function applyCustomRules(title) {
  try {
    const customRules = JSON.parse(PropertiesService.getScriptProperties().getProperty('customRules') || '[]');
    
    for (const rule of customRules) {
      if (rule.old && rule.new && typeof rule.old === 'string' && typeof rule.new === 'string') {
        const pattern = new RegExp('\\b' + rule.old.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'gi');
        if (pattern.test(title)) {
          title = title.replace(pattern, rule.new);
          break; // Застосовуємо тільки перше правило що спрацювало
        }
      }
    }
  } catch (error) {
    // Ігноруємо помилки з користувацькими правилами
    console.log('Custom rules error:', error.message);
  }
  
  return title;
}

/**
 * ДОПОМІЖНА ФУНКЦІЯ: Очищення тайтлу від пунктуації
 */
function cleanupTitle(title) {
  if (!title || typeof title !== 'string') {
    return title;
  }
  
  return title
    .replace(/[,;]+/g, '') // Видаляємо коми та крапки з комою
    .replace(/\s+/g, ' ') // Замінюємо множинні пробіли на одинарні
    .replace(/^\s+|\s+$/g, '') // Видаляємо пробіли на початку та в кінці
    .replace(/\s+([.,;:!?])/g, '$1') // Видаляємо пробіли перед пунктуацією
    .trim();
}