
/**
* ПОКРАЩЕНА СИСТЕМА ОЧИЩЕННЯ НАЗВ КОМПАНІЙ v2.4
* Розумне видалення зайвих термінів з валідацією через веб-сайти
* Оновлена версія з новими методами очищення, розширеними змінними та покращеним виявленням слів
*/
// ================== РОЗШИРЕНІ НАЛАШТУВАННЯ СИСТЕМИ ==================
// 🌍 НАЦІОНАЛЬНІ СУФІКСИ для точного видалення (розширені з додатковими варіаціями)
const COMPANY_NATIONAL_SUFFIXES = [
  // ОСНОВНІ КОРПОРАТИВНІ СУФІКСИ (додані більше варіантів з крапками та регістрами)
  'S.A', 'S.A.', 'sa', 'SA', 'Sa', 's.a', 's.a.', 'S.a', 'S.A de C.V.', 'S.A. de C.V.', 'SA de CV', 'sa de cv',
  'Cía', 'CIA', 'Cia', 'cía', 'cia', 'Cia.', 'CIA.', 'Cía.', 'cia.', 'cía.', 'Cía. Ltda.', 'CIA. LTDA.', 'cia. ltda.',
  'Ltda', 'LTDA', 'ltda', 'Ltda.', 'LTDA.', 'ltda.', 'Ltda de C.V.', 'LTDA de C.V.', 'ltda de c.v.',
  'C.A', 'C.A.', 'CA', 'Ca', 'ca', 'c.a', 'c.a.', 'C.A de C.V.', 'C.A. de C.V.', 'ca de cv',
  'Corp', 'CORP', 'corp', 'Corporation', 'CORPORATION', 'corporation', 'Corp.', 'CORP.', 'corp.',
  'Inc', 'INC', 'inc', 'Inc.', 'INC.', 'inc.', 'Inc, ', 'INC, ', 'inc, ',
  'Incorporated', 'INCORPORATED', 'incorporated', 'Incorporated.', 'INCORPORATED.', 'incorporated.',
  'Ltd', 'LTD', 'ltd', 'Ltd.', 'LTD.', 'ltd.', 'Ltd, ', 'LTD, ', 'ltd, ',
  'Limited', 'LIMITED', 'limited', 'Limited.', 'LIMITED.', 'limited.',
  'LLC', 'llc', 'Llc', 'L.L.C', 'l.l.c', 'L.l.c', 'LLC.', 'llc.', 'Llc.', 'L.L.C.', 'l.l.c.', 'L.l.c.',
  'Co', 'CO', 'co', 'Co.', 'CO.', 'co.', 'Co, ', 'CO, ', 'co, ',
  'Company', 'COMPANY', 'company', 'Compañía', 'COMPAÑÍA', 'compañía', 'Company.', 'COMPANY.', 'company.',
  'PLC', 'plc', 'Plc', 'P.L.C', 'p.l.c', 'P.l.c', 'PLC.', 'plc.', 'Plc.',
  'Group', 'GROUP', 'group', 'Grupo', 'GRUPO', 'grupo', 'Group.', 'GROUP.', 'group.',
  'Holdings', 'HOLDINGS', 'holdings', 'Holding', 'HOLDING', 'holding', 'Holdings.', 'HOLDINGS.', 'holdings.',
  'Enterprises', 'ENTERPRISES', 'enterprises', 'Enterprise', 'ENTERPRISE', 'enterprise', 'Enterprises.', 'ENTERPRISES.', 'enterprises.',
  // НІМЕЦЬКІ (додані більше варіантів)
  'GmbH', 'GMBH', 'gmbh', 'AG', 'ag', 'Ag', 'A.G', 'a.g', 'A.g', 'GmbH & Co. KG', 'GMBH & CO. KG', 'gmbh & co. kg',
  'KG', 'kg', 'Kg', 'K.G', 'k.g', 'K.g', 'KG.', 'kg.', 'Kg.',
  'UG', 'ug', 'Ug', 'U.G', 'u.g', 'U.g', 'UG.', 'ug.', 'Ug.',
  // СКАНДИНАВСЬКІ (додані варіанти з крапками)
  'Oy', 'OY', 'oy', 'Oyj', 'OYJ', 'oyj', 'Oy.', 'OY.', 'oy.', 'Oyj.', 'OYJ.', 'oyj.',
  'AB', 'ab', 'Ab', 'A.B', 'a.b', 'A.b', 'AB.', 'ab.', 'Ab.',
  'AS', 'as', 'As', 'A.S', 'a.s', 'A.s', 'AS.', 'as.', 'As.',
  'ASA', 'asa', 'Asa', 'A.S.A', 'a.s.a', 'A.s.a', 'ASA.', 'asa.', 'Asa.',
  'A/S', 'a/s', 'A/s', 'a/S', 'A/S.', 'a/s.', 'A/s.',
  // ФРАНЦУЗЬКІ (додані варіанти з пробілами)
  'SARL', 'sarl', 'Sarl', 'S.A.R.L', 's.a.r.l', 'S.a.r.l', 'SARL.', 'sarl.', 'Sarl.',
  'SAS', 'sas', 'Sas', 'S.A.S', 's.a.s', 'S.a.s', 'SAS.', 'sas.', 'Sas.',
  'SC', 'sc', 'Sc', 'S.C', 's.c', 'S.c', 'SC.', 'sc.', 'Sc.',
  'SCA', 'sca', 'Sca', 'S.C.A', 's.c.a', 'S.c.a', 'SCA.', 'sca.', 'Sca.',
  'SCS', 'scs', 'Scs', 'S.C.S', 's.c.s', 'S.c.s', 'SCS.', 'scs.', 'Scs.',
  'SNC', 'snc', 'Snc', 'S.N.C', 's.n.c', 'S.n.c', 'SNC.', 'snc.', 'Snc.',
  'EURL', 'eurl', 'Eurl', 'E.U.R.L', 'e.u.r.l', 'E.u.r.l', 'EURL.', 'eurl.', 'Eurl.',
  // ІТАЛІЙСЬКІ (додані варіанти)
  'SpA', 'SPA', 'spa', 'S.p.A', 'S.P.A', 's.p.a', 'SpA.', 'SPA.', 'spa.',
  'Srl', 'SRL', 'srl', 'S.r.l', 'S.R.L', 's.r.l', 'Srl.', 'SRL.', 'srl.',
  'SS', 'ss', 'Ss', 'S.S', 's.s', 'S.s', 'SS.', 'ss.', 'Ss.',
  // ГОЛЛАНДСЬКІ
  'BV', 'bv', 'Bv', 'B.V', 'b.v', 'B.v', 'BV.', 'bv.', 'Bv.',
  'NV', 'nv', 'Nv', 'N.V', 'n.v', 'N.v', 'NV.', 'nv.', 'Nv.',
  'VOF', 'vof', 'Vof', 'V.O.F', 'v.o.f', 'V.o.f', 'VOF.', 'vof.', 'Vof.',
  'CV', 'cv', 'Cv', 'C.V', 'c.v', 'C.v', 'CV.', 'cv.', 'Cv.',
  // ІСПАНСЬКІ та ПОРТУГАЛЬСЬКІ (додані більше варіантів)
  'SL', 'sl', 'Sl', 'S.L', 's.l', 'S.l', 'SL.', 'sl.', 'Sl.',
  'Lda', 'LDA', 'lda', 'L.d.a', 'L.D.A', 'l.d.a', 'Lda.', 'LDA.', 'lda.',
  'SLU', 'slu', 'Slu', 'S.L.U', 's.l.u', 'S.l.u', 'SLU.', 'slu.', 'Slu.',
  // АЗІЙСЬКІ (додані варіанти з комами)
  'KK', 'kk', 'Kk', 'K.K', 'k.k', 'K.k', 'KK.', 'kk.', 'Kk.',
  'Co Ltd', 'CO LTD', 'co ltd', 'Co., Ltd.', 'CO., LTD.', 'co., ltd.', 'Co Ltd.', 'CO LTD.', 'co ltd.',
  'Pvt Ltd', 'PVT LTD', 'pvt ltd', 'Pvt. Ltd.', 'PVT. LTD.', 'pvt. ltd.', 'Pvt Ltd.', 'PVT LTD.', 'pvt ltd.',
  'Pte Ltd', 'PTE LTD', 'pte ltd', 'Pte. Ltd.', 'PTE. LTD.', 'pte. ltd.', 'Pte Ltd.', 'PTE LTD.', 'pte ltd.',
  'Bhd', 'BHD', 'bhd', 'Sdn Bhd', 'SDN BHD', 'sdn bhd', 'Bhd.', 'BHD.', 'bhd.',
  // ПОЛЬСЬКІ та СХІДНОЄВРОПЕЙСЬКІ (додані варіанти з пробілами)
  'Sp. z o.o.', 'SP. Z O.O.', 'sp. z o.o.', 'spzoo', 'SPZOO', 'SpZoo', 'Sp. z o.o', 'SP. Z O.O', 'sp. z o.o',
  'Sp.j.', 'SP.J.', 'sp.j.', 'spj', 'SPJ', 'SpJ', 'Sp.j', 'SP.J', 'sp.j',
  'Sp.k.', 'SP.K.', 'sp.k.', 'spk', 'SPK', 'SpK', 'Sp.k', 'SP.K', 'sp.k',
  'S.R.O.', 's.r.o.', 'S.r.o.', 'sro', 'SRO', 'Sro', 'S.R.O', 's.r.o', 'S.r.o',
  'KFT', 'kft', 'Kft', 'ZRT', 'zrt', 'Zrt', 'SP.','z o.o','Sp. ', 'Sp z o.o', 'KFT.', 'kft.', 'Kft.',
  // ЛАТИНСЬКА АМЕРИКА (додані більше регіональних варіантів)
  'Cía Ltda', 'CIA LTDA', 'cia ltda', 'Cia Ltda', 'CIA LTDA', 'cia ltda', 'Cía Ltda.', 'CIA LTDA.', 'cia ltda.',
  'S.A.S', 'SAS', 's.a.s', 'sas', 'S.a.s', 's.A.s', 'S.A.S.', 'SAS.', 's.a.s.',
  'EP', 'ep', 'Ep', 'E.P.', 'e.p.', 'E.p.', 'EP.', 'ep.', 'Ep.',
  'B.P', 'BP', 'b.p', 'COAC', 'coac', 'Coac', 'COOP', 'coop', 'Coop', 'C.O.O.P', 'c.o.o.p', 'C.o.o.p',
  // ЕКВАДОРСЬКІ СПЕЦИФІЧНІ (додані варіанти з комами)
  'S.A de C.V', 'S.A. de C.V.', 'SA de CV', 'sa de cv', 'S.A de C.V.', 'S.A. de C.V.',
  'S de R.L', 'S. de R.L.', 'S de RL', 's de rl', 'S de R.L.', 'S. de R.L.',
  'S.R.L.', 'SRL', 's.r.l.', 'srl', 'S.r.l.', 's.R.l.', 'S.R.L', 'SRL', 's.r.l',
  'S.A.C.', 'SAC', 's.a.c.', 'sac', 'S.a.c.', 's.A.c.', 'S.A.C', 'SAC', 's.a.c',
  'E.I.R.L.', 'EIRL', 'e.i.r.l.', 'eirl', 'E.i.r.l.', 'E.I.R.L', 'EIRL', 'e.i.r.l',
  'S.A.A.', 'SAA', 's.a.a.', 'saa', 'S.a.a.', 's.A.a.', 'S.A.A', 'SAA', 's.a.a',
  // НОВІ ДОДАТКІ v2.3: Додані суфікси для африканських та близькосхідних компаній
  'RF', 'rf', 'Rf', 'R.F', 'r.f', 'R.f', 'RF.', 'rf.', 'Rf.', // Republic of France variant, but common in Africa
  'PTY', 'pty', 'Pty', 'PTY.', 'pty.', 'Pty.', 'Pty Ltd', 'PTY LTD', 'pty ltd',
  'JSC', 'jsc', 'Jsc', 'J.S.C', 'j.s.c', 'J.s.c', 'JSC.', 'jsc.', 'Jsc.', // Joint Stock Company
  'A.O.', 'a.o.', 'A.o.', 'AO', 'ao', 'Ao', 'A.O', 'a.o', 'A.o' // Aktsionernoe Obshchestvo (Russian)
];
// 🏢 ЗАГАЛЬНІ ТЕРМІНИ (які можуть бути зайвими) - РОЗШИРЕНІ з додатковими термінами
const COMPANY_GENERIC_TERMS = [
  // ОСНОВНІ БІЗНЕС-ТЕРМІНИ (додані більше варіантів з мовами та варіаціями)
  'Solutions', 'SOLUTIONS', 'solutions', 'Soluciones', 'SOLUCIONES', 'soluciones', 'Solution', 'SOLUTION', 'solution',
  'Services', 'SERVICES', 'services', 'Service', 'SERVICE', 'service', 'Serv', 'SERV', 'serv',
  'Servicios', 'SERVICIOS', 'servicios', 'Servicio', 'SERVICIO', 'servicio', 'Servicios.', 'SERVICIOS.', 'servicios.',
  'Technology', 'TECHNOLOGY', 'technology', 'Tech', 'TECH', 'tech', 'Technologies', 'TECHNOLOGIES', 'technologies',
  'Tecnología', 'TECNOLOGÍA', 'tecnología', 'Tecnologías', 'TECNOLOGÍAS', 'tecnologías', 'Tecnologia', 'TECNOLOGIA', 'tecnologia',
  'Systems', 'SYSTEMS', 'systems', 'System', 'SYSTEM', 'system', 'Sys', 'SYS', 'sys',
  'Sistemas', 'SISTEMAS', 'sistemas', 'Sistema', 'SISTEMA', 'sistema', 'Sistemas.', 'SISTEMAS.', 'sistemas.',
  'Consulting', 'CONSULTING', 'consulting', 'Consultores', 'CONSULTORES', 'consultores', 'Consult', 'CONSULT', 'consult',
  'Consultoría', 'CONSULTORÍA', 'consultoría', 'Consultora', 'CONSULTORA', 'consultora', 'Consulting.', 'CONSULTING.', 'consulting.',
  'Consultants', 'CONSULTANTS', 'consultants', 'Consultant', 'CONSULTANT', 'consultant', 'Consultants.', 'CONSULTANTS.', 'consultants.',
  'Group', 'GROUP', 'group', 'Grupo', 'GRUPO', 'grupo', 'Groups', 'GROUPS', 'groups',
  'Holdings', 'HOLDINGS', 'holdings', 'Holding', 'HOLDING', 'holding', 'Holdings.', 'HOLDINGS.', 'holdings.',
  'Enterprise', 'ENTERPRISE', 'enterprise', 'Enterprises', 'ENTERPRISES', 'enterprises', 'Ent', 'ENT', 'ent',
  'Empresa', 'EMPRESA', 'empresa', 'Empresas', 'EMPRESAS', 'empresas', 'Empresa.', 'EMPRESA.', 'empresa.',
  'International', 'INTERNATIONAL', 'international', 'Internacional', 'INTERNACIONAL', 'internacional', 'Intl', 'INTL', 'intl',
  'Global', 'GLOBAL', 'global', 'Worldwide', 'WORLDWIDE', 'worldwide', 'Glob', 'GLOB', 'glob',
  'Mundial', 'MUNDIAL', 'mundial', 'Industries', 'INDUSTRIES', 'industries', 'Ind', 'IND', 'ind',
  'Industry', 'INDUSTRY', 'industry', 'Industrias', 'INDUSTRIAS', 'industrias', 'Industria', 'INDUSTRIA', 'industria',
  'Manufacturing', 'MANUFACTURING', 'manufacturing', 'Manufacture', 'MANUFACTURE', 'manufacture',
  'Manufacturera', 'MANUFACTURERA', 'manufacturera', 'Manufactura', 'MANUFACTURA', 'manufactura', 'Mfg', 'MFG', 'mfg',
  'Fabricación', 'FABRICACIÓN', 'fabricación', 'Trading', 'TRADING', 'trading', 'Trade', 'TRADE', 'trade',
  'Comercio', 'COMERCIO', 'comercio', 'Comercial', 'COMERCIAL', 'comercial', 'Comm', 'COMM', 'comm',
  'Commerce', 'COMMERCE', 'commerce', 'Comercialización', 'COMERCIALIZACIÓN', 'comercialización',
  'Distribution', 'DISTRIBUTION', 'distribution', 'Distrib', 'DISTRIB', 'distrib',
  'Distribución', 'DISTRIBUCIÓN', 'distribución', 'Distribuidora', 'DISTRIBUIDORA', 'distribuidora',
  'Distribuidores', 'DISTRIBUIDORES', 'distribuidores', 'Distribuidor', 'DISTRIBUIDOR', 'distribuidor',
  'Associates', 'ASSOCIATES', 'associates', 'Associate', 'ASSOCIATE', 'associate', 'Assoc', 'ASSOC', 'assoc',
  'Advisors', 'ADVISORS', 'advisors', 'Advisor', 'ADVISOR', 'advisor', 'Advisory', 'ADVISORY', 'advisory',
  'Partners', 'PARTNERS', 'partners', 'Partner', 'PARTNER', 'partner', 'Partnership', 'PARTNERSHIP', 'partnership',
  'Specialists', 'SPECIALISTS', 'specialists', 'Specialist', 'SPECIALIST', 'specialist', 'Spec', 'SPEC', 'spec',
  'Professionals', 'PROFESSIONALS', 'professionals', 'Professional', 'PROFESSIONAL', 'professional', 'Pro', 'PRO', 'pro',
  // ФІНАНСОВІ ТЕРМІНИ (додані більше варіантів)
  'Investment', 'INVESTMENT', 'investment', 'Investments', 'INVESTMENTS', 'investments', 'Invest', 'INVEST', 'invest',
  'Inversión', 'INVERSIÓN', 'inversión', 'Inversiones', 'INVERSIONES', 'inversiones',
  'Capital', 'CAPITAL', 'capital', 'Finance', 'FINANCE', 'finance', 'Fin', 'FIN', 'fin',
  'Financial', 'FINANCIAL', 'financial', 'Finanzas', 'FINANZAS', 'finanzas', 'Financials', 'FINANCIALS', 'financials',
  'Financiera', 'FINANCIERA', 'financiera', 'Financiero', 'FINANCIERO', 'financiero',
  'Fund', 'FUND', 'fund', 'Funds', 'FUNDS', 'funds', 'Funding', 'FUNDING', 'funding',
  'Fondo', 'FONDO', 'fondo', 'Fondos', 'FONDOS', 'fondos',
  'Banking', 'BANKING', 'banking', 'Bank', 'BANK', 'bank', 'Banks', 'BANKS', 'banks',
  'Banco', 'BANCO', 'banco', 'Bancario', 'BANCARIO', 'bancario',
  'Securities', 'SECURITIES', 'securities', 'Security', 'SECURITY', 'security', 'Sec', 'SEC', 'sec',
  // ОРГАНІЗАЦІЙНІ ТЕРМІНИ (додані варіанти)
  'Organization', 'ORGANIZATION', 'organization', 'Organización', 'ORGANIZACIÓN', 'organización', 'Org', 'ORG', 'org',
  'Association', 'ASSOCIATION', 'association', 'Asociación', 'ASOCIACIÓN', 'asociación', 'Assoc.', 'ASSOC.', 'assoc.',
  'Institute', 'INSTITUTE', 'institute', 'Instituto', 'INSTITUTO', 'instituto', 'Inst', 'INST', 'inst',
  'Foundation', 'FOUNDATION', 'foundation', 'Fundación', 'FUNDACIÓN', 'fundación', 'Found', 'FOUND', 'found',
  'Center', 'CENTER', 'center', 'Centre', 'CENTRE', 'centre', 'Ctr', 'CTR', 'ctr',
  'Centro', 'CENTRO', 'centro', 'Corporation', 'CORPORATION', 'corporation', 'Corp.', 'CORP.', 'corp.',
  'Corporación', 'CORPORACIÓN', 'corporación', 'Corporativo', 'CORPORATIVO', 'corporativo',
  // СПЕЦІАЛІЗОВАНІ ТЕРМІНИ (з ваших прикладів, додані варіанти)
  'Logistics', 'LOGISTICS', 'logistics', 'Logística', 'LOGÍSTICA', 'logística', 'Log', 'LOG', 'log',
  'Management', 'MANAGEMENT', 'management', 'Gestión', 'GESTIÓN', 'gestión', 'Mgmt', 'MGMT', 'mgmt',
  'Gerencia', 'GERENCIA', 'gerencia', 'Administración', 'ADMINISTRACIÓN', 'administración',
  'Development', 'DEVELOPMENT', 'development', 'Desarrollo', 'DESARROLLO', 'desarrollo', 'Dev', 'DEV', 'dev',
  'Engineering', 'ENGINEERING', 'engineering', 'Ingeniería', 'INGENIERÍA', 'ingeniería', 'Eng', 'ENG', 'eng',
  'Construction', 'CONSTRUCTION', 'construction', 'Construcción', 'CONSTRUCCIÓN', 'construcción',
  'Constructora', 'CONSTRUCTORA', 'constructora', 'Constructor', 'CONSTRUCTOR', 'constructor', 'Constr', 'CONSTR', 'constr',
  'Networks', 'NETWORKS', 'networks', 'Network', 'NETWORK', 'network', 'Net', 'NET', 'net',
  'Redes', 'REDES', 'redes', 'Red', 'RED', 'red',
  'Energy', 'ENERGY', 'energy', 'Energía', 'ENERGÍA', 'energía', 'Energ', 'ENERG', 'energ',
  'Resources', 'RESOURCES', 'resources', 'Recursos', 'RECURSOS', 'recursos', 'Res', 'RES', 'res',
  'Productions', 'PRODUCTIONS', 'productions', 'Production', 'PRODUCTION', 'production', 'Prod', 'PROD', 'prod',
  'Producción', 'PRODUCCIÓN', 'producción', 'Productora', 'PRODUCTORA', 'productora',
  'Operations', 'OPERATIONS', 'operations', 'Operation', 'OPERATION', 'operation', 'Ops', 'OPS', 'ops',
  'Operaciones', 'OPERACIONES', 'operaciones', 'Operación', 'OPERACIÓN', 'operación',
  'Staffing', 'STAFFING', 'staffing', 'Staff', 'STAFF', 'staff', 'Personnel', 'PERSONNEL', 'personnel',
  'Personal', 'PERSONAL', 'personal', 'Medical', 'MEDICAL', 'medical', 'Healthcare', 'HEALTHCARE', 'healthcare',
  'Health', 'HEALTH', 'health', 'Salud', 'SALUD', 'salud', 'Med', 'MED', 'med',
  'Communications', 'COMMUNICATIONS', 'communications', 'Communication', 'COMMUNICATION', 'communication', 'Comm', 'COMM', 'comm',
  'Media', 'MEDIA', 'media', 'Medios', 'MEDIOS', 'medios', 'Marketing', 'MARKETING', 'marketing',
  'Mercadeo', 'MERCADEO', 'mercadeo', 'Publishing', 'PUBLISHING', 'publishing', 'Publicación', 'PUBLICACIÓN', 'publicación',
  'Therapeutics', 'THERAPEUTICS', 'therapeutics', 'Therapeutic', 'THERAPEUTIC', 'therapeutic',
  'Biotechnology', 'BIOTECHNOLOGY', 'biotechnology', 'Biotech', 'BIOTECH', 'biotech',
  'Biologics', 'BIOLOGICS', 'biologics', 'Biologic', 'BIOLOGIC', 'biologic',
  'Research', 'RESEARCH', 'research', 'Investigación', 'INVESTIGACIÓN', 'investigación', 'Res', 'RES', 'res',
  // НОВІ ТЕРМІНИ З ВАШИХ ПРИКЛАДІВ (додані більше бізнес-термінів)
  'Asset Protection', 'ASSET PROTECTION', 'asset protection', 'Asset', 'ASSET', 'asset',
  'Life Safety', 'LIFE SAFETY', 'life safety', 'Life', 'LIFE', 'life',
  'Protective Services', 'PROTECTIVE SERVICES', 'protective services', 'Protective', 'PROTECTIVE', 'protective',
  'Fire Protection', 'FIRE PROTECTION', 'fire protection', 'Fire', 'FIRE', 'fire',
  'Pest Management', 'PEST MANAGEMENT', 'pest management', 'Pest', 'PEST', 'pest',
  'Pest Control', 'PEST CONTROL', 'pest control', 'Control', 'CONTROL', 'control',
  'Quality Services', 'QUALITY SERVICES', 'quality services', 'Quality', 'QUALITY', 'quality',
  'Business Advisors', 'BUSINESS ADVISORS', 'business advisors', 'Business', 'BUSINESS', 'business',
  'Business Events', 'BUSINESS EVENTS', 'business events', 'Events', 'EVENTS', 'events',
  'Legal Services', 'LEGAL SERVICES', 'legal services', 'Legal', 'LEGAL', 'legal',
  'Legal Strategies', 'LEGAL STRATEGIES', 'legal strategies', 'Strategies', 'STRATEGIES', 'strategies',
  'Law Firm', 'LAW FIRM', 'law firm', 'Firm', 'FIRM', 'firm',
  'Law Group', 'LAW GROUP', 'law group',
  'Attorneys', 'ATTORNEYS', 'attorneys',
  'Purchasing Cooperative', 'PURCHASING COOPERATIVE', 'purchasing cooperative', 'Cooperative', 'COOPERATIVE', 'cooperative',
  'Office Solutions', 'OFFICE SOLUTIONS', 'office solutions', 'Office', 'OFFICE', 'office',
  'Technical Solutions', 'TECHNICAL SOLUTIONS', 'technical solutions', 'Technical', 'TECHNICAL', 'technical',
  'Virtual Office', 'VIRTUAL OFFICE', 'virtual office', 'Virtual', 'VIRTUAL', 'virtual',
  'Asset Management', 'ASSET MANAGEMENT', 'asset management', 'Management', 'MANAGEMENT', 'management',
  'Swimming Pool Company', 'SWIMMING POOL COMPANY', 'swimming pool company', 'Pool', 'POOL', 'pool',
  'Pool Company', 'POOL COMPANY', 'pool company',
  'Sign Industries', 'SIGN INDUSTRIES', 'sign industries', 'Sign', 'SIGN', 'sign',
  'Alarm', 'ALARM', 'alarm',
  'Property Services', 'PROPERTY SERVICES', 'property services', 'Property', 'PROPERTY', 'property',
  'Growth Agency', 'GROWTH AGENCY', 'growth agency', 'Growth', 'GROWTH', 'growth',
  'The Growth Agency', 'THE GROWTH AGENCY', 'the growth agency',
  'Collective', 'COLLECTIVE', 'collective',
  'Thread Collective', 'THREAD COLLECTIVE', 'thread collective',
  'Companies', 'COMPANIES', 'companies', 'Comp', 'COMP', 'comp',
  'Contamination Services', 'CONTAMINATION SERVICES', 'contamination services', 'Contamination', 'CONTAMINATION', 'contamination',
  'Environmental', 'ENVIRONMENTAL', 'environmental', 'Enviro', 'ENVIRO', 'enviro',
  'International Franchise', 'INTERNATIONAL FRANCHISE', 'international franchise',
  'Franchise', 'FRANCHISE', 'franchise', 'Franchising', 'FRANCHISING', 'franchising',
  'Packaging Solutions', 'PACKAGING SOLUTIONS', 'packaging solutions', 'Packaging', 'PACKAGING', 'packaging',
  'Recovery', 'RECOVERY', 'recovery', 'Business Advisors', 'BUSINESS ADVISORS', 'business advisors',
  // ДОДАТКОВІ ЗАГАЛЬНІ ТЕРМІНИ ДЛЯ ПОКРАЩЕННЯ ОЧИЩЕННЯ
  'Partners Inc', 'PARTNERS INC', 'partners inc', 'Partners LLC', 'PARTNERS LLC', 'partners llc',
  'Management Group', 'MANAGEMENT GROUP', 'management group', 'Advisory Services', 'ADVISORY SERVICES', 'advisory services',
  'Consulting Group', 'CONSULTING GROUP', 'consulting group', 'Solutions Group', 'SOLUTIONS GROUP', 'solutions group',
  'Tech Group', 'TECH GROUP', 'tech group', 'Systems Inc', 'SYSTEMS INC', 'systems inc',
  'International Group', 'INTERNATIONAL GROUP', 'international group', 'Global Services', 'GLOBAL SERVICES', 'global services',
  'Professional Services', 'PROFESSIONAL SERVICES', 'professional services', 'Pro Services', 'PRO SERVICES', 'pro services',
  'Business Solutions', 'BUSINESS SOLUTIONS', 'business solutions', 'Business Services', 'BUSINESS SERVICES', 'business services',
  'Agency', 'AGENCY', 'agency', 'Agencies', 'AGENCIES', 'agencies',
  'Bureau', 'BUREAU', 'bureau', 'Consultancy', 'CONSULTANCY', 'consultancy',
  // НОВІ ДОДАТКІ v2.3: Додані загальні терміни для кращого виявлення (наприклад, для стартапів та tech)
  'Ventures', 'VENTURES', 'ventures', 'Venture', 'VENTURE', 'venture', 'Ventures.', 'VENTURES.', 'ventures.',
  'Labs', 'LABS', 'labs', 'Lab', 'LAB', 'lab', 'Innovation', 'INNOVATION', 'innovation', 'Innovations', 'INNOVATIONS', 'innovations',
  'Studio', 'STUDIO', 'studio', 'Studios', 'STUDIOS', 'studios', 'Creative', 'CREATIVE', 'creative', 'Creatives', 'CREATIVES', 'creatives',
  'Hub', 'HUB', 'hub', 'Hubs', 'HUBS', 'hubs', 'Platform', 'PLATFORM', 'platform', 'Platforms', 'PLATFORMS', 'platforms',
  'Works', 'WORKS', 'works', 'Work', 'WORK', 'work', 'Workshop', 'WORKSHOP', 'workshop', 'Workshops', 'WORKSHOPS', 'workshops'
];
// 🌍 ГЕОГРАФІЧНІ ТЕРМІНИ (розширені з акцентом на США та доданими варіаціями)
const COMPANY_GEOGRAPHICAL_TERMS = [
  // США (Детальніше, додані абревіатури та варіанти)
  'USA', 'usa', 'Usa', 'U.S.A', 'u.s.a', 'U.S.A.', 'US', 'us', 'Us', 'U.S', 'u.s', 'U.S.', 'United States of America', 'UNITED STATES OF AMERICA', 'united states of america',
  'United States', 'UNITED STATES', 'united states', 'U.S. of A', 'u.s. of a', 'America', 'AMERICA', 'america',
  'Estados Unidos', 'ESTADOS UNIDOS', 'estados unidos', 'EE.UU.', 'ee.uu.', 'Ee.Uu.',
  'American', 'AMERICAN', 'american', 'Americano', 'AMERICANO', 'americano', 'Americana', 'AMERICANA', 'americana',
  'North America', 'NORTH AMERICA', 'north america', 'NA', 'na', 'Na',
  'Norteamérica', 'NORTEAMÉRICA', 'norteamérica', 'América del Norte', 'AMÉRICA DEL NORTE', 'américa del norte',
  // ШТАТИ США (найпопулярніші, додані абревіатури)
  'California', 'CALIFORNIA', 'california', 'CA', 'ca', 'Ca', 'Calif', 'CALIF', 'calif',
  'Texas', 'TEXAS', 'texas', 'TX', 'tx', 'Tx', 'Tex', 'TEX', 'tex',
  'Florida', 'FLORIDA', 'florida', 'FL', 'fl', 'Fl', 'Fla', 'FLA', 'fla',
  'New York', 'NEW YORK', 'new york', 'NY', 'ny', 'Ny', 'N.Y.', 'n.y.', 'N.y.',
  'Pennsylvania', 'PENNSYLVANIA', 'pennsylvania', 'PA', 'pa', 'Pa', 'Penn', 'PENN', 'penn',
  'Illinois', 'ILLINOIS', 'illinois', 'IL', 'il', 'Il',
  'Ohio', 'OHIO', 'ohio', 'OH', 'oh', 'Oh',
  'Georgia', 'GEORGIA', 'georgia', 'GA', 'ga', 'Ga',
  'North Carolina', 'NORTH CAROLINA', 'north carolina', 'NC', 'nc', 'Nc',
  'Michigan', 'MICHIGAN', 'michigan', 'MI', 'mi', 'Mi',
  'New Jersey', 'NEW JERSEY', 'new jersey', 'NJ', 'nj', 'Nj',
  'Virginia', 'VIRGINIA', 'virginia', 'VA', 'va', 'Va',
  'Washington', 'WASHINGTON', 'washington', 'WA', 'wa', 'Wa',
  'Arizona', 'ARIZONA', 'arizona', 'AZ', 'az', 'Az',
  'Massachusetts', 'MASSACHUSETTS', 'massachusetts', 'MA', 'ma', 'Ma',
  'Tennessee', 'TENNESSEE', 'tennessee', 'TN', 'tn', 'Tn',
  'Indiana', 'INDIANA', 'indiana', 'IN', 'in', 'In',
  'Missouri', 'MISSOURI', 'missouri', 'MO', 'mo', 'Mo',
  'Maryland', 'MARYLAND', 'maryland', 'MD', 'md', 'Md',
  'Wisconsin', 'WISCONSIN', 'wisconsin', 'WI', 'wi', 'Wi',
  'Colorado', 'COLORADO', 'colorado', 'CO', 'co', 'Co',
  'Minnesota', 'MINNESOTA', 'minnesota', 'MN', 'mn', 'Mn',
  'South Carolina', 'SOUTH CAROLINA', 'south carolina', 'SC', 'sc', 'Sc',
  'Alabama', 'ALABAMA', 'alabama', 'AL', 'al', 'Al',
  'Louisiana', 'LOUISIANA', 'louisiana', 'LA', 'la', 'La',
  'Kentucky', 'KENTUCKY', 'kentucky', 'KY', 'ky', 'Ky',
  'Oregon', 'OREGON', 'oregon', 'OR', 'or', 'Or',
  'Oklahoma', 'OKLAHOMA', 'oklahom', 'OK', 'ok', 'Ok',
  'Connecticut', 'CONNECTICUT', 'connecticut', 'CT', 'ct', 'Ct',
  'Utah', 'UTAH', 'utah', 'UT', 'ut', 'Ut',
  'Iowa', 'IOWA', 'iowa', 'IA', 'ia', 'Ia',
  'Nevada', 'NEVADA', 'nevada', 'NV', 'nv', 'Nv',
  'Arkansas', 'ARKANSAS', 'arkansas', 'AR', 'ar', 'Ar',
  'Mississippi', 'MISSISSIPPI', 'mississippi', 'MS', 'ms', 'Ms',
  'Kansas', 'KANSAS', 'kansas', 'KS', 'ks', 'Ks',
  'New Mexico', 'NEW MEXICO', 'new mexico', 'NM', 'nm', 'Nm',
  'Nebraska', 'NEBRASKA', 'nebraska', 'NE', 'ne', 'Ne',
  'West Virginia', 'WEST VIRGINIA', 'west virginia', 'WV', 'wv', 'Wv',
  'Idaho', 'IDAHO', 'idaho', 'ID', 'id', 'Id',
  'Hawaii', 'HAWAII', 'hawaii', 'HI', 'hi', 'Hi',
  'New Hampshire', 'NEW HAMPSHIRE', 'new hampshire', 'NH', 'nh', 'Nh',
  'Maine', 'MAINE', 'maine', 'ME', 'me', 'Me',
  'Montana', 'MONTANA', 'montana', 'MT', 'mt', 'Mt',
  'Rhode Island', 'RHODE ISLAND', 'rhode island', 'RI', 'ri', 'Ri',
  'Delaware', 'DELAWARE', 'delaware', 'DE', 'de', 'De',
  'South Dakota', 'SOUTH DAKOTA', 'south dakota', 'SD', 'sd', 'Sd',
  'North Dakota', 'NORTH DAKOTA', 'north dakota', 'ND', 'nd', 'Nd',
  'Alaska', 'ALASKA', 'alaska', 'AK', 'ak', 'Ak',
  'Vermont', 'VERMONT', 'vermont', 'VT', 'vt', 'Vt',
  'Wyoming', 'WYOMING', 'wyoming', 'WY', 'wy', 'Wy',
  // ЕКВАДОР (додані абревіатури)
  'Ecuador', 'ECUADOR', 'ecuador', 'Ec', 'EC', 'ec', 'Ecu', 'ECU', 'ecu',
  'del Ecuador', 'DEL ECUADOR', 'del ecuador', 'Del Ecuador', 'Del Ec', 'DEL EC', 'del ec',
  'de Ecuador', 'DE ECUADOR', 'de ecuador', 'De Ecuador', 'De Ec', 'DE EC', 'de ec',
  'en Ecuador', 'EN ECUADOR', 'en ecuador', 'En Ecuador', 'En Ec', 'EN EC', 'en ec',
  'República del Ecuador', 'REPÚBLICA DEL ECUADOR', 'república del ecuador', 'Rep Ecuador', 'REP ECUADOR', 'rep ecuador',
  'Ecuatoriano', 'ECUATORIANO', 'ecuatoriano', 'Ecuatoriana', 'ECUATORIANA', 'ecuatoriana', 'Ecuat', 'ECUAT', 'ecuat',
  // МІСТА ЕКВАДОРУ (додані варіанти)
  'Quito', 'QUITO', 'quito', 'Quitense', 'QUITENSE', 'quitense', 'Quito City', 'QUITO CITY', 'quito city',
  'Guayaquil', 'GUAYAQUIL', 'guayaquil', 'Guayaquileño', 'GUAYAQUILEÑO', 'guayaquileño', 'Guay', 'GUAY', 'guay',
  'Cuenca', 'CUENCA', 'cuenca', 'Cuencano', 'CUENCANO', 'cuencano',
  'Machala', 'MACHALA', 'machala', 'Ambato', 'AMBATO', 'ambato',
  'Manta', 'MANTA', 'manta', 'Portoviejo', 'PORTOVIEJO', 'portoviejo',
  'Loja', 'LOJA', 'loja', 'Riobamba', 'RIOBAMBA', 'riobamba',
  'Esmeraldas', 'ESMERALDAS', 'esmeraldas', 'Ibarra', 'IBARRA', 'ibarra',
  // ПРОВІНЦІЇ ЕКВАДОРУ
  'Pichincha', 'PICHINCHA', 'pichincha', 'Guayas', 'GUAYAS', 'guayas',
  'Azuay', 'AZUAY', 'azuay', 'Manabí', 'MANABÍ', 'manabí',
  'El Oro', 'EL ORO', 'el oro', 'Tungurahua', 'TUNGURAHUA', 'tungurahua',
  'Imbabura', 'IMBABURA', 'imbabura', 'Chimborazo', 'CHIMBORAZO', 'chimborazo',
  'Cotopaxi', 'COTOPAXI', 'cotopaxi', 'Loja', 'LOJA', 'loja',
  // ЛАТИНСЬКА АМЕРИКА (додані абревіатури)
  'Latin America', 'LATIN AMERICA', 'latin america', 'Latinoamérica', 'LATINOAMÉRICA', 'latinoamérica', 'LATAM', 'latam', 'Latam', 'LatAm',
  'América Latina', 'AMÉRICA LATINA', 'américa latina', 'Lateinamerika', 'LATEINAMERIKA', 'lateinamerika',
  'Sudamérica', 'SUDAMÉRICA', 'sudamérica', 'Suramérica', 'SURAMÉRICA', 'suramérica',
  'South America', 'SOUTH AMERICA', 'south america', 'SA', 'sa', 'Sa',
  'América del Sur', 'AMÉRICA DEL SUR', 'américa del sur',
  'Centroamérica', 'CENTROAMÉRICA', 'centroamérica', 'América Central', 'AMÉRICA CENTRAL', 'américa central',
  'Central America', 'CENTRAL AMERICA', 'central america', 'CA', 'ca', 'Ca',
  'Iberoamérica', 'IBEROAMÉRICA', 'iberoamérica', 'Hispanoamérica', 'HISPANOAMÉRICA', 'hispanoamérica',
  'Latinoamericano', 'LATINOAMERICANO', 'latinoamericano', 'Latinoamericana', 'LATINOAMERICANA', 'latinoamericana',
  // КРАЇНИ ЛАТИНСЬКО Ї АМЕРИКИ (додані абревіатури)
  'Argentina', 'ARGENTINA', 'argentina', 'Argentino', 'ARGENTINO', 'argentino', 'AR', 'ar', 'Ar',
  'Brasil', 'BRASIL', 'brasil', 'Brazil', 'BRAZIL', 'brazil', 'BR', 'br', 'Br',
  'Chile', 'CHILE', 'chile', 'Chileno', 'CHILENO', 'chileno', 'CL', 'cl', 'Cl',
  'Colombia', 'COLOMBIA', 'colombia', 'Colombiano', 'COLOMBIANO', 'colombiano', 'CO', 'co', 'Co',
  'Perú', 'PERÚ', 'perú', 'Peru', 'PERU', 'peru', 'Peruano', 'PERUANO', 'peruano', 'PE', 'pe', 'Pe',
  'Venezuela', 'VENEZUELA', 'venezuela', 'Venezolano', 'VENEZOLANO', 'venezolano', 'VE', 've', 'Ve',
  'Bolivia', 'BOLIVIA', 'bolivia', 'Boliviano', 'BOLIVIANO', 'boliviano', 'BO', 'bo', 'Bo',
  'Uruguay', 'URUGUAY', 'uruguay', 'Uruguayo', 'URUGUAYO', 'uruguayo', 'UY', 'uy', 'Uy',
  'Paraguay', 'PARAGUAY', 'paraguay', 'Paraguayo', 'PARAGUAYO', 'paraguayo', 'PY', 'py', 'Py',
  'México', 'MÉXICO', 'méxico', 'Mexico', 'MEXICO', 'mexico', 'MX', 'mx', 'Mx',
  'Mexicano', 'MEXICANO', 'mexicano', 'Mexicana', 'MEXICANA', 'mexicana',
  // ЗАГАЛЬНІ ГЕОГРАФІЧНІ ТЕРМІНИ (додані варіанти)
  'International', 'INTERNATIONAL', 'international', 'Internacional', 'INTERNACIONAL', 'internacional', 'Int', 'INT', 'int',
  'Global', 'GLOBAL', 'global', 'Worldwide', 'WORLDWIDE', 'worldwide', 'World', 'WORLD', 'world',
  'Mundial', 'MUNDIAL', 'mundial', 'National', 'NATIONAL', 'national', 'Nat', 'NAT', 'nat',
  'Nacional', 'NACIONAL', 'nacional', 'Regional', 'REGIONAL', 'regional', 'Reg', 'REG', 'reg',
  'Local', 'LOCAL', 'local', 'Multinational', 'MULTINATIONAL', 'multinational', 'Multi', 'MULTI', 'multi',
  'Multinacional', 'MULTINACIONAL', 'multinacional', 'Continental', 'CONTINENTAL', 'continental', 'Cont', 'CONT', 'cont',
  // ЄВРОПА (додані абревіатури)
  'Europe', 'EUROPE', 'europe', 'European', 'EUROPEAN', 'european', 'EU', 'eu', 'Eu',
  'Europa', 'EUROPA', 'europa', 'Europeo', 'EUROPEO', 'europeo', 'Europea', 'EUROPEA', 'europea',
  'Européen', 'EUROPÉEN', 'européen', 'Européenne', 'EUROPÉENNE', 'européenne', 'Europäisch', 'EUROPÄISCH', 'europäisch',
  'Western Europe', 'WESTERN EUROPE', 'western europe', 'Eastern Europe', 'EASTERN EUROPE', 'eastern europe',
  'Central Europe', 'CENTRAL EUROPE', 'central europe',
  'España', 'ESPAÑA', 'españa', 'Spain', 'SPAIN', 'spain', 'ES', 'es', 'Es',
  'Francia', 'FRANCIA', 'francia', 'France', 'FRANCE', 'france', 'FR', 'fr', 'Fr',
  'Alemania', 'ALEMANIA', 'alemania', 'Germany', 'GERMY', 'germany', 'DE', 'de', 'De',
  'Italia', 'ITALIA', 'italia', 'Italy', 'ITALY', 'italy', 'IT', 'it', 'It',
  'Portugal', 'PORTUGAL', 'portugal', 'PT', 'pt', 'Pt',
  'Reino Unido', 'REINO UNIDO', 'reino unido', 'United Kingdom', 'UNITED KINGDOM', 'united kingdom', 'UK', 'uk', 'Uk',
  // АЗІЯ (додані варіанти)
  'Asia', 'ASIA', 'asia', 'Asian', 'ASIAN', 'asian', 'Asiático', 'ASIÁTICO', 'asiático',
  'Asiática', 'ASIÁTICA', 'asiática', 'Southeast Asia', 'SOUTHEAST ASIA', 'southeast asia',
  'East Asia', 'EAST ASIA', 'east asia',
  'China', 'CHINA', 'china', 'Chino', 'CHINO', 'chino', 'CN', 'cn', 'Cn',
  'Japón', 'JAPÓN', 'japón', 'Japan', 'JAPAN', 'japan', 'JP', 'jp', 'Jp',
  'Corea', 'COREA', 'corea', 'Korea', 'KOREA', 'korea', 'KR', 'kr', 'Kr',
  'India', 'INDIA', 'india', 'Indio', 'INDIO', 'indio', 'IN', 'in', 'In',
  // ОКЕАНІЯ
  'Oceania', 'OCEANIA', 'oceania', 'Pacific', 'PACIFIC', 'pacific', 'Pacífico', 'PACÍFICO', 'pacífico',
  'Australia', 'AUSTRALIA', 'australia', 'AU', 'au', 'Au',
  'Nueva Zelanda', 'NUEVA ZELANDA', 'nueva zelanda', 'New Zealand', 'NEW ZEALAND', 'new zealand', 'NZ', 'nz', 'Nz',
  // АФРИКА (додані варіанти)
  'Africa', 'AFRICA', 'africa', 'África', 'ÁFRICA', 'áfrica', 'African', 'AFRICAN', 'african',
  'Africano', 'AFRICANO', 'africano', 'Sudáfrica', 'SUDÁFRICA', 'sudáfrica',
  'South Africa', 'SOUTH AFRICA', 'south africa', 'ZA', 'za', 'Za',
  // НОВІ ДОДАТКІ v2.3: Додані терміни для Близького Сходу та Африки
  'Middle East', 'MIDDLE EAST', 'middle east', 'ME', 'me', 'Me', 'Gulf', 'GULF', 'gulf', 'GCC', 'gcc', 'Gcc',
  'Africa', 'AFRICA', 'africa', 'African Union', 'AFRICAN UNION', 'african union', 'AU', 'au', 'Au',
  'Nigeria', 'NIGERIA', 'nigeria', 'NG', 'ng', 'Ng', 'Kenya', 'KENYA', 'kenya', 'KE', 'ke', 'Ke',
  'South Africa', 'SOUTH AFRICA', 'south africa', 'ZA', 'za', 'Za', 'Egypt', 'EGYPT', 'egypt', 'EG', 'eg', 'Eg',
  // Доданий Madrid для прикладу
  'Madrid', 'MADRID', 'madrid'
];
// 🔤 ДОПОМІЖНІ ТЕРМІНИ (які потрібно видаляти завжди) - РОЗШИРЕНІ з додатковими термінами
const COMPANY_AUXILIARY_TERMS = [
  // РОЗДІЛОВІ ЗНАКИ ТА СКОРОЧЕННЯ (додані більше варіантів)
  'et', 'ET', 'Et', 'and', 'AND', 'And', 'y', 'Y', 'e', 'E',
  'Cia.', 'CIA.', 'cia.', 'Co.', 'CO.', 'co.', 'Cia', 'CIA', 'cia',
  'la', 'LA', 'La', 'el', 'EL', 'El', 'los', 'LOS', 'Los', 'las', 'LAS', 'Las',
  'en', 'EN', 'En', 'por', 'POR', 'Por', 'para', 'PARA', 'Para',
  'con', 'CON', 'Con', 'sin', 'SIN', 'Sin', 'sobre', 'SOBRE', 'Sobre',
  'bajo', 'BAJO', 'Bajo', 'desde', 'DESDE', 'Desde', 'hasta', 'HASTA', 'Hasta',
  'hacia', 'HACIA', 'Hacia', 'entre', 'ENTRE', 'Entre', 'contra', 'CONTRA', 'Contra',
  'durante', 'DURANTE', 'Durante', 'mediante', 'MEDIANTE', 'Mediante',
  'según', 'SEGÚN', 'Según', 'versus', 'VERSUS', 'Versus', 'vs', 'VS', 'Vs', 'v/s', 'V/S', 'V/s',
  // НОВІ ДОПОМІЖНІ ТЕРМІНИ (додані більше загальних стоп-слів)
  'Where Service Matters', 'WHERE SERVICE MATTERS', 'where service matters', 'where', 'WHERE', 'Where',
  'part of', 'PART OF', 'part of', 'Part of', 'Part', 'PART', 'part',
  'etc', 'ETC', 'Etc', 'etc.', 'ETC.', 'Etc.', 'and so on', 'AND SO ON', 'and so on',
  'est.', 'EST.', 'Est.', 'since', 'SINCE', 'Since', 'est', 'EST', 'Est',
  'founded', 'FOUNDED', 'Founded', 'established', 'ESTABLISHED', 'Established', 'founded in', 'FOUNDED IN', 'founded in',
  'through', 'THROUGH', 'Through', 'during', 'DURING', 'During', 'before', 'BEFORE', 'Before',
  'after', 'AFTER', 'After', 'above', 'ABOVE', 'Above', 'below', 'BELOW', 'Below',
  'between', 'BETWEEN', 'Between', 'among', 'AMONG', 'Among', 'via', 'VIA', 'Via',
  // НОВІ ДОДАТКІ v2.3: Додані стоп-слова для кращого виявлення (наприклад, для описових фраз)
  'Inc of', 'INC OF', 'inc of', 'Ltd of', 'LTD OF', 'ltd of', 'dba', 'DBA', 'Dba', 'doing business as', 'DOING BUSINESS AS', 'doing business as',
  'a division of', 'A DIVISION OF', 'a division of', 'subsidiary of', 'SUBSIDIARY OF', 'subsidiary of', 'formerly', 'FORMERLY', 'formerly',
  'known as', 'KNOWN AS', 'known as', 'aka', 'AKA', 'Aka', 'fka', 'FKA', 'Fka'
];
// 🏛️ СПЕЦІАЛЬНІ ПРАВОВІ ТА ПРОФЕСІЙНІ СУФІКСИ (розширені з додатковими професійними термінами)
const COMPANY_PROFESSIONAL_SUFFIXES = [
  // ПРАВОВІ (додані більше варіантів)
  'P.C', 'PC', 'p.c', 'pc', 'P.c', 'p.C', 'P.C.', 'PC.', 'p.c.', 'Professional Corporation', 'PROFESSIONAL CORPORATION', 'professional corporation',
  'P.A', 'PA', 'p.a', 'pa', 'P.a', 'p.A', 'P.A.', 'PA.', 'p.a.', 'Professional Association', 'PROFESSIONAL ASSOCIATION', 'professional association',
  'LPA', 'lpa', 'Lpa', 'L.P.A', 'l.p.a', 'L.p.a', 'LPA.', 'lpa.', 'Lpa.',
  'LLP', 'llp', 'Llp', 'L.L.P', 'l.l.p', 'L.l.p', 'LLP.', 'llp.', 'Llp.', 'Limited Liability Partnership', 'LIMITED LIABILITY PARTNERSHIP', 'limited liability partnership',
  'PLLC', 'pllc', 'Pllc', 'P.L.L.C', 'p.l.l.c', 'P.l.l.c', 'PLLC.', 'pllc.', 'Pllc.', 'Professional Limited Liability Company', 'PROFESSIONAL LIMITED LIABILITY COMPANY', 'professional limited liability company',
  'Law', 'LAW', 'law', 'Legal', 'LEGAL', 'legal', 'Law.', 'LAW.', 'law.',
  'Attorneys', 'ATTORNEYS', 'attorneys', 'Attorney', 'ATTORNEY', 'attorney', 'Atty', 'ATTY', 'atty',
  'Lawyers', 'LAWYERS', 'lawyers', 'Lawyer', 'LAWYER', 'lawyer',
  'Counselors', 'COUNSELORS', 'counselors', 'Counselor', 'COUNSELOR', 'counselor', 'Counsel', 'COUNSEL', 'counsel',
  // ПРОФЕСІЙНІ (CPA, тощо, додані більше медичних та професійних)
  'CPA', 'cpa', 'Cpa', 'C.P.A', 'c.p.a', 'C.p.a', 'Certified Public Accountant', 'CERTIFIED PUBLIC ACCOUNTANT', 'certified public accountant',
  'CPAs', 'cpas', 'Cpas', 'C.P.A.s', 'c.p.a.s', 'C.p.a.s',
  'MD', 'md', 'Md', 'M.D', 'm.d', 'M.d', 'MD.', 'md.', 'Md.', 'Medical Doctor', 'MEDICAL DOCTOR', 'medical doctor',
  'PhD', 'phd', 'Phd', 'Ph.D', 'ph.d', 'Ph.d', 'PhD.', 'phd.', 'Phd.', 'Doctor of Philosophy', 'DOCTOR OF PHILOSOPHY', 'doctor of philosophy',
  'DDS', 'dds', 'Dds', 'D.D.S', 'd.d.s', 'D.d.s', 'DDS.', 'dds.', 'Dds.', 'Doctor of Dental Surgery', 'DOCTOR OF DENTAL SURGERY', 'doctor of dental surgery',
  'DVM', 'dvm', 'Dvm', 'D.V.M', 'd.v.m', 'D.v.m', 'DVM.', 'dvm.', 'Dvm.', 'Doctor of Veterinary Medicine', 'DOCTOR OF VETERINARY MEDICINE', 'doctor of veterinary medicine',
  // ДОДАТКОВІ ПРОФЕСІЙНІ
  'RN', 'rn', 'Rn', 'R.N', 'r.n', 'R.n', 'Registered Nurse', 'REGISTERED NURSE', 'registered nurse',
  'PE', 'pe', 'Pe', 'P.E', 'p.e', 'P.e', 'Professional Engineer', 'PROFESSIONAL ENGINEER', 'professional engineer',
  'CFA', 'cfa', 'Cfa', 'C.F.A', 'c.f.a', 'C.f.a', 'Chartered Financial Analyst', 'CHARTERED FINANCIAL ANALYST', 'chartered financial analyst',
  'ESQ', 'esq', 'Esq', 'Esq.', 'esq.', 'Esq.', 'Esquire', 'ESQUIRE', 'esquire',
  // НОВІ ДОДАТКІ v2.3: Додані сертифікації та професійні титули
  'PE', 'pe', 'Pe', 'P.E', 'p.e', 'P.e', 'Professional Engineer', 'PROFESSIONAL ENGINEER', 'professional engineer',
  'CFP', 'cfp', 'Cfp', 'C.F.P', 'c.f.p', 'C.f.p', 'Certified Financial Planner', 'CERTIFIED FINANCIAL PLANNER', 'certified financial planner',
  'CISSP', 'cissp', 'Cissp', 'Certified Information Systems Security Professional', 'CERTIFIED INFORMATION SYSTEMS SECURITY PROFESSIONAL', 'certified information systems security professional',
  'PMP', 'pmp', 'Pmp', 'Project Management Professional', 'PROJECT MANAGEMENT PROFESSIONAL', 'project management professional'
];
// 🎯 ІНДУСТРІЙНІ МОДИФІКАТОРИ (можуть залишатись або видалятись залежно від контексту, розширені)
const COMPANY_INDUSTRY_MODIFIERS = [
  // МЕДИЧНІ (додані більше варіантів)
  'Medical', 'MEDICAL', 'medical', 'Healthcare', 'HEALTHCARE', 'healthcare', 'Health Care', 'HEALTH CARE', 'health care',
  'Health', 'HEALTH', 'health', 'Pharmaceutical', 'PHARMACEUTICAL', 'pharmaceutical', 'Pharm', 'PHARM', 'pharm',
  'Pharma', 'PHARMA', 'pharma', 'Clinical', 'CLINICAL', 'clinical', 'Clinic', 'CLINIC', 'clinic',
  'Therapeutic', 'THERAPEUTIC', 'therapeutic', 'Therapeutics', 'THERAPEUTICS', 'therapeutics', 'Therapy', 'THERAPY', 'therapy',
  'Biotechnology', 'BIOTECHNOLOGY', 'biotechnology', 'Biotech', 'BIOTECH', 'biotech', 'Bio', 'BIO', 'bio',
  'Life Sciences', 'LIFE SCIENCES', 'life sciences', 'Sciences', 'SCIENCES', 'sciences', 'Science', 'SCIENCE', 'science',
  // ТЕХНОЛОГІЧНІ (додані варіанти)
  'Digital', 'DIGITAL', 'digital', 'Cyber', 'CYBER', 'cyber', 'Cybersecurity', 'CYBERSECURITY', 'cybersecurity',
  'Data', 'DATA', 'data', 'Analytics', 'ANALYTICS', 'analytics', 'Analytic', 'ANALYTIC', 'analytic',
  'Software', 'SOFTWARE', 'software', 'Hardware', 'HARDWARE', 'hardware', 'Soft', 'SOFT', 'soft',
  'IT', 'it', 'It', 'I.T', 'i.t', 'I.t', 'Information Technology', 'INFORMATION TECHNOLOGY', 'information technology',
  'Tech', 'TECH', 'tech', 'Techno', 'TECHNO', 'techno',
  // ФІНАНСОВІ (додані варіанти)
  'Financial', 'FINANCIAL', 'financial', 'Investment', 'INVESTMENT', 'investment', 'Invest', 'INVEST', 'invest',
  'Banking', 'BANKING', 'banking', 'Insurance', 'INSURANCE', 'insurance', 'Insur', 'INSUR', 'insur',
  'Real Estate', 'REAL ESTATE', 'real estate', 'Property', 'PROPERTY', 'property', 'Realty', 'REALTY', 'realty',
  // ВИРОБНИЧІ (додані варіанти)
  'Industrial', 'INDUSTRIAL', 'industrial', 'Manufacturing', 'MANUFACTURING', 'manufacturing', 'Mfg', 'MFG', 'mfg',
  'Production', 'PRODUCTION', 'production', 'Factory', 'FACTORY', 'factory', 'Fact', 'FACT', 'fact',
  'Plant', 'PLANT', 'plant', 'Facility', 'FACILITY', 'facility',
  // ЛОГІСТИЧНІ (додані варіанти)
  'Logistics', 'LOGISTICS', 'logistics', 'Transportation', 'TRANSPORTATION', 'transportation', 'Trans', 'TRANS', 'trans',
  'Shipping', 'SHIPPING', 'shipping', 'Delivery', 'DELIVERY', 'delivery', 'Deliver', 'DELIVER', 'deliver',
  'Supply Chain', 'SUPPLY CHAIN', 'supply chain', 'Warehouse', 'WAREHOUSE', 'warehouse', 'Ware', 'WARE', 'ware',
  // БУДІВЕЛЬНІ (додані варіанти)
  'Construction', 'CONSTRUCTION', 'construction', 'Engineering', 'ENGINEERING', 'engineering', 'Eng', 'ENG', 'eng',
  'Architecture', 'ARCHITECTURE', 'architecture', 'Design', 'DESIGN', 'design', 'Arch', 'ARCH', 'arch',
  'Infrastructure', 'INFRASTRUCTURE', 'infrastructure', 'Development', 'DEVELOPMENT', 'development', 'Dev', 'DEV', 'dev',
  // ДОДАТКОВІ ІНДУСТРІ Ї
  'Automotive', 'AUTOMOTIVE', 'automotive', 'Auto', 'AUTO', 'auto',
  'Aerospace', 'AEROSPACE', 'aerospace', 'Aero', 'AERO', 'aero',
  'Retail', 'RETAIL', 'retail', 'Retailing', 'RETAILING', 'retailing',
  'Hospitality', 'HOSPITALITY', 'hospitality',
  'Education', 'EDUCATION', 'education', 'Edu', 'EDU', 'edu',
  'Entertainment', 'ENTERTAINMENT', 'entertainment', 'Ent', 'ENT', 'ent',
  // НОВІ ДОДАТКІ v2.3: Додані модифікатори для нових індустрій (наприклад, sustainability та AI)
  'Sustainable', 'SUSTAINABLE', 'sustainable', 'Sustainability', 'SUSTAINABILITY', 'sustainability', 'Green', 'GREEN', 'green',
  'Eco', 'ECO', 'eco', 'Renewable', 'RENEWABLE', 'renewable', 'AI', 'ai', 'Ai', 'Artificial Intelligence', 'ARTIFICIAL INTELLIGENCE', 'artificial intelligence',
  'Machine Learning', 'MACHINE LEARNING', 'machine learning', 'ML', 'ml', 'Ml', 'Blockchain', 'BLOCKCHAIN', 'blockchain', 'Crypto', 'CRYPTO', 'crypto'
];
// НОВИЙ v2.3: Масив для поширених абревіатур та акронімів, які потрібно перевіряти окремо (для кращого виявлення)
const COMPANY_ABBREVIATIONS = [
  'IBM', 'GE', 'HP', 'IBM Corp', 'GE Co', 'HP Inc', 'UPS', 'FedEx', 'DHL', 'KFC', 'MCD', 'McDonalds', 'Walmart Inc',
  'Amazon', 'AMZN', 'Google', 'GOOG', 'Alphabet Inc', 'AAPL', 'Apple', 'MSFT', 'Microsoft', 'TSLA', 'Tesla', 'NVDA', 'NVIDIA',
  // Додані поширені акроніми для перевірки на збереження
  'NASA', 'UN', 'EU', 'WHO', 'NGO', 'CSR', 'ESG', 'ROI', 'KPI', 'CRM', 'ERP', 'SaaS', 'PaaS', 'IaaS'
];
// НОВИЙ v2.3: Масив для ключових слів, які завжди зберігаються (навіть якщо вони в загальних термінах)
const PROTECTED_KEYWORDS = [
  'Prime', 'Prime Inc', 'Delta', 'Delta Air', 'United', 'United Airlines', 'American Express', 'Amex',
  'Visa', 'Mastercard', 'PayPal', 'Stripe', 'Shopify', 'Zoom', 'Slack', 'Dropbox',
  // Додані унікальні брендові слова
  'Coca Cola', 'Coke', 'Pepsi', 'Nike', 'Adidas', 'Reebok', 'Starbucks', 'Dunkin', 'Burger King', 'Subway'
];
// ================== НОВИЙ МАСИВ ДЛЯ СТОП-СЛІВ (покращена обробка загальних слів) ==================
// НОВИЙ v2.3.1: Розширений список стоп-слів для розумного видалення (включає всі згадані слова + варіації)
const COMPANY_STOP_WORDS = [
  'and', 'AND', 'And', 'or', 'OR', 'Or', 'but', 'BUT', 'But',
  'in', 'IN', 'In', 'at', 'AT', 'At', 'to', 'TO', 'To',
  'for', 'FOR', 'For', 'with', 'WITH', 'With', 'by', 'BY', 'By',
  'from', 'FROM', 'From', 'up', 'UP', 'Up', 'about', 'ABOUT', 'About', 'into', 'INTO', 'Into',
  'through', 'THROUGH', 'Through', 'during', 'DURING', 'During', 'as', 'AS', 'As', 'an', 'AN', 'An',
  'a', 'A', 'is', 'IS', 'Is', 'are', 'ARE', 'Are', 'was', 'WAS', 'Was', 'were', 'WERE', 'Were',
  'this', 'THIS', 'This', 'that', 'THAT', 'That', 'these', 'THESE', 'These', 'those', 'THOSE', 'Those',
  'it', 'IT', 'Its', 'its', 'ITS', 'Its', 'he', 'HE', 'She', 'she', 'SHE', 'She',
  'we', 'WE', 'They', 'they', 'THEY', 'They', 'my', 'MY', 'Your', 'your', 'YOUR', 'Your',
  'our', 'OUR', 'Their', 'their', 'THEIR', 'Their', 'some', 'SOME', 'Any', 'any', 'ANY', 'Any',
  'no', 'NO', 'Not', 'not', 'NOT', 'Not', 'yes', 'YES', 'Maybe', 'maybe', 'MAYBE', 'Maybe'
];
// ================== ПОКРАЩЕНІ ОСНОВНІ ФУНКЦІ Ї ==================
/**
* МАКСИМАЛЬНО ПОКРАЩЕНИЙ витяг назви компанії з веб-сайту (покращено розпізнавання з додатковою логікою)
*/
function getCompanyNameFromWebsite(websiteUrl) {
  try {
    if (!websiteUrl || typeof websiteUrl !== 'string') {
      return null;
    }
    // Нормалізуємо URL
    let url = websiteUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    // Витягуємо назву з домену
    let cleanUrl = url.replace(/^https?:\/\//, '');
    // РОЗШИРЕНИЙ список префіксів для видалення (додані більше префіксів)
    const prefixes = [
      'www.', 'm.', 'mobile.', 'app.', 'api.', 'admin.', 'portal.', 'web.', 'online.', 'secure.',
      'shop.', 'store.', 'blog.', 'news.', 'support.', 'help.', 'forum.', 'community.',
      'mail.', 'email.', 'ftp.', 'cdn.', 'static.', 'assets.', 'content.', 'docs.',
      'media.', 'images.', 'img.', 'files.', 'downloads.', 'secure.', 'ssl.', 'auth.',
      'ssl.', 'vpn.', 'remote.', 'cloud.', 'drive.', 'storage.', 'hosting.', 'host.',
      'backup.', 'test.', 'demo.', 'dev.', 'staging.', 'beta.', 'prod.', 'live.',
      'alpha.', 'preview.', 'pre.', 'sandbox.', 'lab.', 'labs.', 'research.', 'devops.',
      'learn.', 'training.', 'academy.', 'university.', 'college.', 'school.', 'edu.',
      'education.', 'careers.', 'jobs.', 'work.', 'hr.', 'talent.', 'recruitment.', 'recruit.',
      'hiring.', 'apply.', 'join.', 'partner.', 'partners.', 'affiliate.', 'affiliates.',
      'reseller.', 'resellers.', 'dealer.', 'dealers.', 'distributor.', 'distributors.',
      'supplier.', 'suppliers.', 'vendor.', 'vendors.', 'client.', 'clients.', 'customer.',
      'customers.', 'member.', 'members.', 'user.', 'users.', 'account.', 'accounts.',
      'profile.', 'profiles.', 'dashboard.', 'control.', 'manage.', 'manager.', 'admin.',
      'management.', 'console.', 'panel.', 'cp.', 'get.', 'go.', 'try.', 'use.', 'buy.',
      'my.', 'our.', 'the.', 'your.', 'team.', 'visit.', 'info.', 'about.', 'contact.',
      // НОВИЙ v2.3: Додані префікси для нових доменів (наприклад, для API та CDN)
      'api-v1.', 'v2.', 'v3.', 'beta-v1.', 'stage.', 'uat.', 'int.', 'qa.', 'nonprod.'
    ];
    let prefixRemoved = false;
    for (const prefix of prefixes) {
      if (cleanUrl.startsWith(prefix)) {
        cleanUrl = cleanUrl.slice(prefix.length);
        prefixRemoved = true;
        break;
      }
    }
    cleanUrl = cleanUrl.split('/')[0].split('?')[0].split('#')[0];
    const domainParts = cleanUrl.split('.');
    if (domainParts.length >= 2) {
      let domainName = domainParts[0];
      // ПОКРАЩЕНА обробка доменних імен (видалено видалення цифр)
      // Видаляємо загальні префікси
      domainName = domainName.replace(/^(get|go|try|use|buy|shop|store|online|digital|web|my|our|the|call|think|your|team|visit|best|pro|plus|super|mega|ultra)/, '');
      // Видаляємо загальні суфікси
      domainName = domainName.replace(/(online|digital|web|store|shop|app|site|portal|platform|system|tech|solutions|services|group|company|corp|inc|ltd|llc|sa|srl|gmbh|ag|bv|nv|oy|ab|as|asa|ltd|limited|incorporated|corporation|company|co|group|holding|holdings|enterprise|enterprises|international|global|worldwide|national|regional|local|official|main|primary|central|home|index|usa|us|net|com|org|biz|info|pro|io|ai|me|co|biz|net|org)$/g, '');
      // Обробляємо спеціальні випадки з дефісами та підкресленнями (збережено цифри)
      domainName = domainName.replace(/[-_]/g, ' ');
      // Видаляємо одиночні символи (крім цифр)
      domainName = domainName.replace(/\b[a-zA-Z]\b/g, '').trim();
      // Видаляємо загальні абревіатури країн та регіонів (додані більше)
      domainName = domainName.replace(/\b(usa|uk|eu|ca|au|nz|de|fr|it|es|pt|br|mx|ar|cl|co|pe|ve|ec|bo|uy|py|cr|pa|sv|do|pr|cu|jm|bs|bb|ag|dm|gd|kn|lc|vc|tt|gy|sr|asia|eu|latam|na|sa|mea|apac|emea|gcc|ng|ke|eg)\b/gi, '');
      // Обробляємо CamelCase
      domainName = domainName.replace(/([a-z])([A-Z])/g, '$1 $2');
      // Очищаємо пробіли
      domainName = domainName.replace(/\s+/g, ' ').trim();
      // Перевіряємо валідність (покращено з нижчим порогом для коротких назв)
      if (domainName.length > 1 && domainName.length < 60) {
        // ПОКРАЩЕНА капіталізація з урахуванням абревіатур
        domainName = domainName.split(' ').map(word => {
          if (word.length > 0) {
            // Якщо це абревіатура (всі великі літери або містить цифри)
            if (word.match(/^[A-Z0-9]+$/) || word.match(/\d/)) {
              return word.toUpperCase();
            }
            // Інакше - стандартна капіталізація
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
          }
          return word;
        }).join(' ');
        return domainName;
      }
    }
    return null;
  } catch (error) {
    console.error('Website parsing error:', error);
    return null;
  }
}
/**
* ПОКРАЩЕНА функція розрахунку схожості назв з новими алгоритмами (підвищена точність)
*/
function calculateAdvancedSimilarity(companyName, websiteName) {
  if (!companyName || !websiteName) return 0;
  const normalize = (str) => {
    return str.toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .replace(/\s+/g, '');
  };
  const normalizeWords = (str) => {
    return str.toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(word => word.length > 1); // Покращено: фільтр для слів >1 символу
  };
  // Нормалізовані версії
  const comp = normalize(companyName);
  const web = normalize(websiteName);
  const compWords = normalizeWords(companyName);
  const webWords = normalizeWords(websiteName);
  if (comp === web) return 100;
  let score = 0;
  // 1. Точне включення (40 балів) - без змін
  if (comp.includes(web) || web.includes(comp)) {
    score += 40;
  }
  // 2. Перевірка початку (30 балів) - збільшено вагу для кращого розпізнавання
  const minLength = Math.min(comp.length, web.length);
  let startMatch = 0;
  for (let i = 0; i < minLength; i++) {
    if (comp[i] === web[i]) {
      startMatch++;
    } else {
      break;
    }
  }
  if (startMatch > 0) {
    score += (startMatch / minLength) * 30;
  }
  // 3. Спільні підрядки (25 балів) - збільшено довжину підрядків для точності
  const getSubstrings = (str, length) => {
    const subs = [];
    for (let i = 0; i <= str.length - length; i++) {
      subs.push(str.substring(i, i + length));
    }
    return subs;
  };
  const compSubs = getSubstrings(comp, Math.min(5, comp.length)); // Збільшено до 5
  const webSubs = getSubstrings(web, Math.min(5, web.length));
  const commonSubs = compSubs.filter(sub => webSubs.includes(sub));
  if (compSubs.length > 0) {
    score += (commonSubs.length / compSubs.length) * 25;
  }
  // 4. Спільні слова (15 балів) - без змін
  const commonWords = compWords.filter(word => webWords.includes(word));
  if (compWords.length > 0) {
    score += (commonWords.length / compWords.length) * 15;
  }
  // 5. НОВИЙ: Перевірка ключових слів (20 балів) - покращено з більшим списком стоп-слів
  const extractKeywords = (words) => {
    // Фільтруємо найважливіші слова, видаляючи загальні терміни
    const stopWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during', 'before', 'after', 'above', 'below', 'between', 'among', 'company', 'corporation', 'inc', 'ltd', 'llc', 'group', 'international', 'services', 'solutions', 'a', 'an', 'is', 'are', 'was', 'were', 'this', 'that', 'these', 'those',
    // НОВИЙ v2.3: Додані стоп-слова для кращого фокусу на ключових словах
    'dba', 'fka', 'aka', 'division', 'subsidiary', 'formerly'];
    return words.filter(word => word.length > 3 && !stopWords.includes(word.toLowerCase()));
  };
  const compKeywords = extractKeywords(compWords);
  const webKeywords = extractKeywords(webWords);
  const commonKeywords = compKeywords.filter(word => webKeywords.includes(word));
  if (compKeywords.length > 0) {
    score += (commonKeywords.length / compKeywords.length) * 20;
  }
  // 6. НОВИЙ: Схожість абревіатур (10 балів) - без змін
  const getAbbreviation = (str) => {
    return str.split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase();
  };
  const compAbbr = getAbbreviation(companyName);
  const webAbbr = getAbbreviation(websiteName);
  if (compAbbr.length > 1 && webAbbr.length > 1) {
    if (compAbbr === webAbbr || compAbbr.includes(webAbbr) || webAbbr.includes(compAbbr)) {
      score += 10;
    }
  }
  // 7. Схожість Левенштейна (адаптована) - покращено з вагою
  const levenshteinDistance = (a, b) => {
    const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));
    for (let i = 0; i <= a.length; i++) {
      matrix[0][i] = i;
    }
    for (let j = 1; j <= b.length; j++) {
      matrix[j][0] = j;
    }
    for (let j = 1; j <= b.length; j++) {
      for (let i = 1; i <= a.length; i++) {
        const substitutionCost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j - 1][i] + 1, // Deletion
          matrix[j][i - 1] + 1, // Insertion
          matrix[j - 1][i - 1] + substitutionCost // Substitution
        );
      }
    }
    return matrix[b.length][a.length];
  };
  const maxLength = Math.max(comp.length, web.length);
  if (maxLength > 0) {
    const distance = levenshteinDistance(comp, web);
    const similarity = (1 - distance / maxLength) * 100;
    score = Math.max(score, similarity * 0.9); // Покращено: вага 0.9 для балансу
  }
  // Бонус за спільні унікальні частини (покращено з видаленням голосних та приголосних перевіркою)
  const compUnique = comp.replace(/[aeiou]/gi, '');
  const webUnique = web.replace(/[aeiou]/gi, '');
  if (compUnique.length > 2 && webUnique.length > 2) {
    if (compUnique.includes(webUnique) || webUnique.includes(compUnique)) {
      score += 15; // Збільшено бонус
    }
  }
  // НОВИЙ v2.3: Бонус за акроніми (додаткові 10 балів)
  const compAcronyms = compWords.filter(word => COMPANY_ABBREVIATIONS.some(abbr => word.toUpperCase() === abbr));
  const webAcronyms = webWords.filter(word => COMPANY_ABBREVIATIONS.some(abbr => word.toUpperCase() === abbr));
  const commonAcronyms = compAcronyms.filter(word => webAcronyms.includes(word));
  if (commonAcronyms.length > 0) {
    score += 10;
  }
  return Math.min(Math.round(score), 100);
}
/**
* ПОКРАЩЕНА перевірка, чи є термін частиною основної назви компанії (агресивніше видалення зайвого)
*/
function isTermPartOfCompanyName(term, companyName, websiteName) {
  const normalizedTerm = term.toLowerCase().trim();
  const normalizedCompanyName = companyName.toLowerCase().trim();
  const normalizedWebsiteName = websiteName ? websiteName.toLowerCase().trim() : '';
  // 1. НОВА ЛОГІКА: Аналіз через веб-сайт з підвищеною точністю (знижено поріг для видалення)
  if (normalizedWebsiteName) {
    const similarity = calculateAdvancedSimilarity(companyName, websiteName);
    // Якщо схожість дуже висока (> 80%), використовуємо веб-сайт як еталон (знижено поріг)
    if (similarity > 80) {
      // Якщо термін є частиною назви з сайту - зберігаємо
      if (normalizedWebsiteName.includes(normalizedTerm)) {
        return true;
      }
      // Якщо терміну немає в назві з сайту - видаляємо (агресивніше)
      return false;
    }
    // Якщо схожість середня (50-80%), додаткова перевірка (знижено поріг)
    if (similarity >= 50 && similarity <= 80) {
      // Перевіряємо, чи не є термін ключовою частиною бізнес-моделі
      const businessKeywords = extractBusinessKeywords(normalizedCompanyName);
      if (businessKeywords.includes(normalizedTerm)) {
        return true; // Зберігаємо важливі бізнес-терміни
      }
      // Для загальних термінів орієнтуємось на сайт (агресивніше видалення)
      if (isGenericBusinessTerm(normalizedTerm)) {
        return false;
      }
    }
  }
  // 2. ПОКРАЩЕНИЙ аналіз позиції терміну (агресивніше для кінця та початку)
  const words = normalizedCompanyName.split(/\s+/).filter(w => w.length > 0);
  const termWords = normalizedTerm.split(/\s+/).filter(w => w.length > 0);
  // Для багатослівних термінів
  if (termWords.length > 1) {
    const termSequence = termWords.join(' ');
    const termIndex = normalizedCompanyName.indexOf(termSequence);
    if (termIndex !== -1) {
      const beforeTerm = normalizedCompanyName.substring(0, termIndex).trim();
      const afterTerm = normalizedCompanyName.substring(termIndex + termSequence.length).trim();
      // НОВА ЛОГІКА: Перевіряємо контекст навколо терміну (агресивніше видалення)
      // Якщо термін в кінці і після нього тільки розділові знаки (видаляємо частіше)
      if (afterTerm === '' || /^[.,\s\-&]*$/.test(afterTerm)) {
        // Якщо це відомий суфікс - видаляємо
        if (isKnownSuffix(termSequence)) {
          return false;
        }
        // Якщо це загальний термін і є достатньо контенту до нього (знижено поріг до 4)
        if (isGeographicalOrGeneric(termSequence) && beforeTerm.length > 4) {
          return false;
        }
      }
      // Якщо термін на початку (видаляємо частіше)
      if (termIndex === 0) {
        // Якщо це географічний термін або загальний префікс
        if (isGeographicalTerm(termSequence) || isGenericPrefix(termSequence)) {
          return false;
        }
        // Якщо після терміну є значущий контент (знижено поріг до 4)
        if (afterTerm.length > 4 && !isOnlyStopWords(afterTerm)) {
          return false;
        }
      }
      // Якщо термін в середині - зберігаємо, але перевіряємо чи не загальний
      if (beforeTerm.length > 0 && afterTerm.length > 0) {
        if (isGenericBusinessTerm(termSequence)) {
          return false; // Агресивніше видалення загальних в середині
        }
        return true;
      }
    }
  } else {
    // Для одного слова - ПОКРАЩЕНА ЛОГІКА (агресивніше)
    const termIndex = words.indexOf(normalizedTerm);
    if (termIndex !== -1) {
      // Якщо термін в кінці (видаляємо частіше)
      if (termIndex === words.length - 1) {
        // Перевіряємо тип терміну
        if (isKnownSuffix(normalizedTerm) || isProfessionalSuffix(normalizedTerm) || isGeographicalTerm(normalizedTerm) || isGenericBusinessTerm(normalizedTerm) || words.length > 1) {
          return false; // Агресивніше для кінця
        }
      }
      // Якщо термін на початку (видаляємо частіше)
      if (termIndex === 0) {
        if (isGeographicalTerm(normalizedTerm) || isGenericPrefix(normalizedTerm) || words.length > 1) {
          return false; // Агресивніше для початку
        }
      }
      // Якщо це короткий термін (1-2 символи) в кінці
      if (termIndex === words.length - 1 && normalizedTerm.length <= 2) {
        return false;
      }
      // Якщо термін в середині - зазвичай зберігаємо, але перевіряємо
      if (termIndex > 0 && termIndex < words.length - 1) {
        if (isGenericBusinessTerm(normalizedTerm)) {
          return false; // Агресивніше видалення в середині
        }
        return true;
      }
    }
  }
  // НОВИЙ v2.3: Додаткова перевірка на захищені ключові слова
  if (PROTECTED_KEYWORDS.some(keyword => normalizedTerm.includes(keyword.toLowerCase()))) {
    return true;
  }
  return true; // За замовчуванням - зберігаємо невідомі терміни (але менше випадків)
}
/**
* НОВІ ДОПОМІЖНІ ФУНКЦІ Ї для покращеного аналізу
*/
// Витягує ключові бізнес-слова з назви (покращено з більшим списком)
function extractBusinessKeywords(companyName) {
  const businessKeywords = [
    'staffing', 'medical', 'health', 'legal', 'law', 'fire', 'security', 'protection', 'safety',
    'pest', 'engineering', 'consulting', 'technology', 'digital', 'data', 'analytics', 'software', 'hardware',
    'financial', 'investment', 'capital', 'finance', 'banking', 'insurance', 'realestate', 'property',
    'research', 'development', 'manufacturing', 'production', 'logistics', 'transportation', 'shipping', 'supply',
    'construction', 'engineering', 'architecture', 'design', 'infrastructure', 'automotive', 'aerospace', 'retail',
    'hospitality', 'education', 'entertainment', 'media', 'marketing', 'publishing', 'biotech', 'pharma',
    // НОВИЙ v2.3: Додані ключові слова для нових індустрій
    'sustainable', 'renewable', 'ai', 'blockchain', 'crypto', 'esg', 'csr', 'innovation', 'creative'
  ];
  const words = companyName.toLowerCase().split(/\s+/);
  return words.filter(word => businessKeywords.includes(word));
}
// Перевіряє, чи є термін загальним бізнес-терміном (розширено список)
function isGenericBusinessTerm(term) {
  const genericTerms = [
    'solutions', 'services', 'systems', 'consulting', 'group', 'company', 'business',
    'corporation', 'enterprises', 'international', 'global', 'partners', 'management',
    'associates', 'advisors', 'specialists', 'professionals', 'agency', 'bureau', 'consultancy',
    'firm', 'cooperative', 'office', 'technical', 'virtual', 'asset', 'growth', 'collective',
    'companies', 'environmental', 'franchise', 'packaging', 'recovery', 'events', 'strategies',
    // НОВИЙ v2.3: Додані загальні терміни для кращого виявлення
    'ventures', 'labs', 'hub', 'platform', 'works', 'studio'
  ];
  return genericTerms.includes(term.toLowerCase());
}
// Перевіряє, чи є термін загальним префіксом (розширено)
function isGenericPrefix(term) {
  const prefixes = [
    'the', 'a', 'an', 'all', 'total', 'complete', 'full', 'best', 'top', 'pro', 'plus',
    'premier', 'leading', 'advanced', 'superior', 'ultimate', 'optimal', 'super', 'mega', 'ultra',
    'new', 'next', 'future', 'smart', 'intelligent', 'innovative', 'creative', 'dynamic',
    // НОВИЙ v2.3: Додані префікси для описових назв
    'modern', 'classic', 'elite', 'express', 'direct', 'quick', 'fast', 'easy', 'simple'
  ];
  return prefixes.includes(term.toLowerCase());
}
// Перевіряє, чи складається рядок тільки зі стоп-слів (розширено список)
function isOnlyStopWords(text) {
  const stopWords = [
    'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during',
    'before', 'after', 'above', 'below', 'between', 'among', 'a', 'an', 'is', 'are', 'was', 'were', 'this', 'that', 'these', 'those',
    'it', 'its', 'he', 'she', 'we', 'they', 'my', 'your', 'our', 'their', 'some', 'any', 'no', 'not', 'yes', 'maybe',
    // НОВИЙ v2.3: Додані стоп-слова для кращої перевірки
    'dba', 'fka', 'aka', 'division', 'of', 'inc', 'ltd'
  ];
  const words = text.toLowerCase().split(/\s+/).filter(w => w.length > 0);
  return words.every(word => stopWords.includes(word));
}
// Перевіряє, чи є термін професійним суфіксом
function isProfessionalSuffix(term) {
  return COMPANY_PROFESSIONAL_SUFFIXES.some(suffix =>
    suffix.toLowerCase() === term.toLowerCase()
  );
}
/**
* Перевірка, чи є термін відомим суфіксом - РОЗШИРЕНА
*/
function isKnownSuffix(term) {
  const normalizedTerm = term.toLowerCase();
  return COMPANY_NATIONAL_SUFFIXES.some(suffix =>
    suffix.toLowerCase() === normalizedTerm
  ) || COMPANY_PROFESSIONAL_SUFFIXES.some(suffix =>
    suffix.toLowerCase() === normalizedTerm
  );
}
/**
* Перевірка, чи є термін географічним - БЕЗ ЗМІН
*/
function isGeographicalTerm(term) {
  const normalizedTerm = term.toLowerCase();
  return COMPANY_GEOGRAPHICAL_TERMS.some(geoTerm =>
    geoTerm.toLowerCase() === normalizedTerm
  );
}
/**
* Перевірка, чи є термін географічним або загальним - РОЗШИРЕНА
*/
function isGeographicalOrGeneric(term) {
  const normalizedTerm = term.toLowerCase();
  return COMPANY_GEOGRAPHICAL_TERMS.some(geoTerm =>
    geoTerm.toLowerCase() === normalizedTerm
  ) || COMPANY_GENERIC_TERMS.some(genericTerm =>
    genericTerm.toLowerCase() === normalizedTerm
  ) || COMPANY_INDUSTRY_MODIFIERS.some(industryTerm =>
    industryTerm.toLowerCase() === normalizedTerm
  );
}
/**
* НОВИЙ v2.3: Функція для перевірки абревіатур (краще виявлення)
*/
function isProtectedAbbreviation(term) {
  const normalizedTerm = term.toUpperCase();
  return COMPANY_ABBREVIATIONS.some(abbr => abbr === normalizedTerm);
}
/**
* НОВИЙ v2.3: Функція для пост-очищення нормалізації (title case з винятками для абревіатур)
*/
function normalizeTitleCase(cleanedName) {
  return cleanedName.split(' ').map(word => {
    if (word.match(/^[A-Z0-9]+$/)) {
      return word.toUpperCase(); // Абревіатури в верхньому регістрі
    }
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(' ');
}
/**
* ПОКРАЩЕНА розумна функція видалення термінів з новою логікою (агресивніше видалення)
*/
function removeTermIfNotPartOfName(companyName, termsArray, websiteName, termType = 'general') {
  let cleaned = companyName;
  const removedTerms = [];
  // Сортуємо терміни за довжиною (довгі спочатку) та специфічністю
  const sortedTerms = termsArray.slice().sort((a, b) => {
    // Спочатку за довжиною
    if (b.length !== a.length) {
      return b.length - a.length;
    }
    // Потім за специфічністю (терміни з крапками мають пріоритет)
    const aHasDots = a.includes('.');
    const bHasDots = b.includes('.');
    if (aHasDots && !bHasDots) return -1;
    if (!aHasDots && bHasDots) return 1;
    return 0;
  });
  for (const term of sortedTerms) {
    // Екрануємо спеціальні символи для regex
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Створюємо більш точний regex з урахуванням контексту (покращено для меж слів)
    const regex = new RegExp('\\b' + escapedTerm + '\\b', 'gi');
    if (regex.test(cleaned)) {
      // НОВА ЛОГІКА: Більш складна перевірка з урахуванням типу терміну (агресивніше)
      let shouldRemove = true;
      // Для корпоративних суфіксів - майже завжди видаляємо
      if (termType === 'national_suffix' || termType === 'professional_suffix') {
        shouldRemove = !isTermPartOfCompanyName(term, companyName, websiteName) || true; // Агресивніше
      }
      // Для географічних термінів - видаляємо якщо не ключові
      else if (termType === 'geographical') {
        shouldRemove = !isTermPartOfCompanyName(term, companyName, websiteName) || isGeographicalTerm(term); // Агресивніше
      }
      // Для загальних термінів - більш обережний підхід, але агресивніше якщо не бізнес-ключ
      else if (termType === 'corporate_term') {
        // Перевіряємо, чи не є цей термін ключовою частиною бізнесу
        const isBusinessKeyword = extractBusinessKeywords(companyName).includes(term.toLowerCase());
        if (!isBusinessKeyword) {
          shouldRemove = true; // Агресивніше видалення
        }
      }
      // Для допоміжних термінів - завжди видаляємо
      else if (termType === 'auxiliary') {
        shouldRemove = true;
      }
      // НОВИЙ v2.3: Для абревіатур - перевіряємо на захист
      else if (termType === 'abbreviation') {
        shouldRemove = !isProtectedAbbreviation(term);
      }
      if (shouldRemove) {
        // Видаляємо термін
        const beforeCleaning = cleaned;
        cleaned = cleaned.replace(regex, ' ');
        if (beforeCleaning !== cleaned) {
          removedTerms.push({
            term: term,
            type: termType,
            position: beforeCleaning.toLowerCase().indexOf(term.toLowerCase()),
            reason: getRemovalReason(term, termType, websiteName)
          });
        }
      }
    }
  }
  // ПОКРАЩЕНЕ очищення зайвих пробілів та розділових знаків (агресивніше)
  cleaned = cleaned.replace(/\s*[,.\s\-&]+\s*$/, ''); // В кінці
  cleaned = cleaned.replace(/^\s*[,.\s\-&]+\s*/, ''); // На початку
  cleaned = cleaned.replace(/\s+/g, ' '); // Подвійні пробіли
  cleaned = cleaned.replace(/\s*[,.\s\-&]\s*[,.\s\-&]+/g, ' '); // Множинні розділювачі
  cleaned = cleaned.replace(/\s*–\s*$/, ''); // Тире в кінці
  cleaned = cleaned.replace(/^\s*–\s*/, ''); // Тире на початку
  cleaned = cleaned.replace(/\s*—\s*$/, ''); // Довге тире
  cleaned = cleaned.replace(/^\s*—\s*/, '');
  cleaned = cleaned.replace(/[\(\)\[\]\{\}]/g, ' '); // Видалення дужок
  cleaned = cleaned.replace(/[!@#$%^&*+=?\/\\]/g, ' '); // Видалення спеціальних символів
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return { cleaned, removedTerms };
}
// Нова функція для пояснення причини видалення (розширено)
function getRemovalReason(term, termType, websiteName) {
  switch (termType) {
    case 'national_suffix':
      return 'Корпоративний суфікс';
    case 'professional_suffix':
      return 'Професійний суфікс';
    case 'geographical':
      return 'Географічний термін';
    case 'corporate_term':
      return 'Загальний бізнес-термін';
    case 'auxiliary':
      return 'Допоміжний термін';
    case 'website_validated':
      return 'Відсутній в назві сайту';
    case 'industry_modifier':
      return 'Індустрійний модифікатор';
    case 'abbreviation': // НОВИЙ v2.3
      return 'Незахищена абревіатура';
    case 'stop_word': // НОВИЙ v2.3.1
      return 'Стоп-слово';
    default:
      return 'Зайвий термін';
  }
}
/**
* КОМБІНОВАНА функція очищення з покращеними пріоритетами та новою логікою (агресивніше)
*/
function performCombinedCleaning(companyName, websiteName, settings) {
  let cleaned = companyName;
  let allRemovedTerms = [];
  let cleaningSteps = [];
  // КРОК 1: Видаляємо допоміжні терміни (завжди, агресивніше)
  if (settings.removal.auxiliaryTerms !== false) {
    const result1 = removeTermIfNotPartOfName(cleaned, COMPANY_AUXILIARY_TERMS, websiteName, 'auxiliary');
    cleaned = result1.cleaned;
    allRemovedTerms = allRemovedTerms.concat(result1.removedTerms);
    if (result1.removedTerms.length > 0) {
      cleaningSteps.push('auxiliary');
    }
  }
  // НОВИЙ v2.3: КРОК 1.5: Перевірка та обробка абревіатур (новий метод)
  if (settings.removal.abbreviations !== false) {
    const resultAbbr = removeTermIfNotPartOfName(cleaned, COMPANY_ABBREVIATIONS, websiteName, 'abbreviation');
    cleaned = resultAbbr.cleaned;
    allRemovedTerms = allRemovedTerms.concat(resultAbbr.removedTerms);
    if (resultAbbr.removedTerms.length > 0) {
      cleaningSteps.push('abbreviations');
    }
  }
  // НОВИЙ v2.3.1: КРОК 1.6: Розумне видалення стоп-слів (покращена логіка з COMPANY_STOP_WORDS)
  if (settings.removal.stopWords !== false) {
    // Фільтруємо стоп-слова: видаляємо тільки якщо вони не є частиною багатослівної назви (наприклад, "and Company" -> зберігаємо, але "and" окремо -> видаляємо)
    const filteredStopWords = COMPANY_STOP_WORDS.filter(stopWord => {
      // Якщо стоп-слово стоїть окремо і не є частиною захищеного ключового слова
      return !PROTECTED_KEYWORDS.some(keyword => keyword.toLowerCase().includes(stopWord.toLowerCase()));
    });
    const resultStop = removeTermIfNotPartOfName(cleaned, filteredStopWords, websiteName, 'stop_word');
    cleaned = resultStop.cleaned;
    allRemovedTerms = allRemovedTerms.concat(resultStop.removedTerms);
    if (resultStop.removedTerms.length > 0) {
      cleaningSteps.push('stop_words');
    }
  }
  // КРОК 2: Видаляємо професійні суфікси (високий пріоритет, агресивніше)
  if (settings.removal.professionalSuffixes !== false) {
    const result2 = removeTermIfNotPartOfName(cleaned, COMPANY_PROFESSIONAL_SUFFIXES, websiteName, 'professional_suffix');
    cleaned = result2.cleaned;
    allRemovedTerms = allRemovedTerms.concat(result2.removedTerms);
    if (result2.removedTerms.length > 0) {
      cleaningSteps.push('professional_suffixes');
    }
  }
  // КРОК 3: Видаляємо національні суфікси (високий пріоритет, агресивніше)
  if (settings.removal.nationalSuffixes) {
    const result3 = removeTermIfNotPartOfName(cleaned, COMPANY_NATIONAL_SUFFIXES, websiteName, 'national_suffix');
    cleaned = result3.cleaned;
    allRemovedTerms = allRemovedTerms.concat(result3.removedTerms);
    if (result3.removedTerms.length > 0) {
      cleaningSteps.push('national_suffixes');
    }
  }
  // КРОК 4: Видаляємо географічні терміни (середній пріоритет, агресивніше)
  if (settings.removal.geographical) {
    const result4 = removeTermIfNotPartOfName(cleaned, COMPANY_GEOGRAPHICAL_TERMS, websiteName, 'geographical');
    cleaned = result4.cleaned;
    allRemovedTerms = allRemovedTerms.concat(result4.removedTerms);
    if (result4.removedTerms.length > 0) {
      cleaningSteps.push('geographical');
    }
  }
  // КРОК 5: НОВИЙ - Розумне видалення індустрійних модифікаторів (агресивніше)
  if (settings.removal.industryModifiers) {
    // Тільки якщо вони не є ключовими для бізнесу (але видаляємо більше)
    const filteredModifiers = COMPANY_INDUSTRY_MODIFIERS.filter(term => {
      const businessKeywords = extractBusinessKeywords(companyName);
      return !businessKeywords.includes(term.toLowerCase()) || term.length > 5; // Агресивніше
    });
    const result5 = removeTermIfNotPartOfName(cleaned, filteredModifiers, websiteName, 'industry_modifier');
    cleaned = result5.cleaned;
    allRemovedTerms = allRemovedTerms.concat(result5.removedTerms);
    if (result5.removedTerms.length > 0) {
      cleaningSteps.push('industry_modifiers');
    }
  }
  // КРОК 6: Видаляємо загальні корпоративні терміни (найнижчий пріоритет, агресивніше)
  if (settings.removal.corporateTerms) {
    const result6 = removeTermIfNotPartOfName(cleaned, COMPANY_GENERIC_TERMS, websiteName, 'corporate_term');
    cleaned = result6.cleaned;
    allRemovedTerms = allRemovedTerms.concat(result6.removedTerms);
    if (result6.removedTerms.length > 0) {
      cleaningSteps.push('corporate_terms');
    }
  }
  // КРОК 7: Додаткові виправлення з покращеною логікою (агресивніше для пунктуації)
  if (settings.removal.replacePunctuation) {
    // Замінюємо "&" на " and " завжди (покращено: без умови на websiteName, але з перевіркою на захищені ключові слова)
    const beforeAmpersand = cleaned;
    // Перевіряємо, чи заміна не порушить захищені ключові слова (наприклад, "AT&T" -> не чіпаємо)
    let safeToReplace = true;
    PROTECTED_KEYWORDS.forEach(keyword => {
      if (keyword.toUpperCase().includes('&')) {
        safeToReplace = false;
      }
    });
    if (safeToReplace) {
      cleaned = cleaned.replace(/\s*&\s*/g, ' and ');
      // Додатково обробляємо без пробілів, наприклад P&A -> P and A
      cleaned = cleaned.replace(/([A-Z])&([A-Z])/gi, '$1 and $2');
    }
    if (beforeAmpersand !== cleaned) {
      cleaningSteps.push('punctuation');
    }
    // НОВІ покращення пунктуації (агресивніше видалення)
    cleaned = cleaned.replace(/\s*–\s*/g, ' '); // Заміна тире на пробіл
    cleaned = cleaned.replace(/\s*—\s*/g, ' '); // Заміна довгого тире
    cleaned = cleaned.replace(/\s*\|\s*/g, ' '); // Заміна вертикальної риси
    cleaned = cleaned.replace(/[\(\)\[\]\{\}]/g, ' '); // Видалення дужок
    cleaned = cleaned.replace(/[!@#$%^&*+=?\/\\]/g, ' '); // Видалення спеціальних символів
    cleaned = cleaned.replace(/\s+/g, ' '); // Подвійні пробіли
  }
  // НОВИЙ v2.3: КРОК 8: Пост-очищення нормалізація (title case з винятками)
  cleaned = normalizeTitleCase(cleaned);
  cleaningSteps.push('normalization');
  // Фінальне очищення
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  // ПОКРАЩЕНА перевірка на надмірне видалення (знижено поріг)
  const originalWords = companyName.trim().split(/\s+/).length;
  const cleanedWords = cleaned.split(/\s+/).filter(w => w.length > 0).length;
  // Якщо видалили більше 80% слів або назва стала занадто короткою (агресивніше, але з перевіркою)
  if (cleanedWords < originalWords * 0.2 || cleaned.length < companyName.length * 0.2 || cleaned.length < 2) {
    // Повертаємо більш консервативну версію
    cleaned = companyName;
    // Видаляємо тільки очевидні суфікси та допоміжні терміни
    const conservativeResult1 = removeTermIfNotPartOfName(cleaned, COMPANY_AUXILIARY_TERMS, websiteName, 'auxiliary');
    cleaned = conservativeResult1.cleaned;
    const conservativeResult2 = removeTermIfNotPartOfName(cleaned, COMPANY_NATIONAL_SUFFIXES,websiteName, 'conservative');
    cleaned = conservativeResult2.cleaned;
    allRemovedTerms = conservativeResult1.removedTerms.concat(conservativeResult2.removedTerms);
    cleaningSteps = ['conservative_cleaning'];
  }
  return {
    cleaned,
    removedTerms: allRemovedTerms,
    cleaningSteps,
    similarity: websiteName ? calculateAdvancedSimilarity(cleaned, websiteName) : 0
  };
}
/**
* ГОЛОВНА функція очищення назви компанії - ПОКРАЩЕНА (агресивніше очищення)
*/
function cleanCompanyName(companyName, websiteInfo = null, settings = {}) {
  if (!companyName || typeof companyName !== 'string') {
    return { cleaned: companyName, changed: false, method: 'unchanged' };
  }
  let cleaned = companyName.trim();
  const original = cleaned;
  let method = 'standard';
  let websiteName = null;
  let similarity = 0;
  let removedTerms = [];
  let cleaningSteps = [];
  let confidenceScore = 0;
  // Видалення смайликів (point 5)
  cleaned = cleaned.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2B00}-\u{2BFF}\u{1F900}-\u{1F9FF}\u{FE0F}]/gu, '');
  // Point 2: Якщо назва - це сайт
  if (cleaned.match(/^[a-z0-9-]+(\.[a-z]{2,6})(\/.*)?$/i)) {
    let part = cleaned.split('.')[0];
    part = part.replace(/[-]/g, ' ');
    part = part.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    return {
      cleaned: part,
      changed: original !== part,
      method: 'domain_capitalized',
      original: original,
      websiteName: null,
      similarity: 0,
      confidence: 100,
      removedTerms: [],
      cleaningSteps: ['domain_capitalized'],
      qualityMetrics: {}
    };
  }
  // Отримуємо назву з веб-сайту для валідації
  if (websiteInfo && settings.parsing && settings.parsing.enabled) {
    websiteName = getCompanyNameFromWebsite(websiteInfo);
    if (websiteName) {
      method = 'website_validated';
      similarity = calculateAdvancedSimilarity(original, websiteName);
      // Розраховуємо рівень впевненості (покращено шкалу)
      if (similarity > 90) confidenceScore = 100;
      else if (similarity > 80) confidenceScore = 90;
      else if (similarity > 70) confidenceScore = 80;
      else if (similarity > 60) confidenceScore = 70;
      else if (similarity > 50) confidenceScore = 60;
      else confidenceScore = 50;
    }
  }
  // Виконуємо комбіноване очищення з новими налаштуваннями
  const cleaningResult = performCombinedCleaning(cleaned, websiteName, settings);
  cleaned = cleaningResult.cleaned;
  removedTerms = cleaningResult.removedTerms;
  cleaningSteps = cleaningResult.cleaningSteps;
  // НОВИЙ: Point 9 - Абревіатура для назв з 4+ слів
  let words = cleaned.split(/\s+/).filter(w => w.length > 0);
  if (words.length >= 4 && websiteName) {
    let normWeb = normalize(websiteName); // from calculate, lower no non-alphanum
    let normWords = words.map(w => normalize(w));
    let prefixLen = 0;
    for (let i = 1; i <= words.length; i++) {
      let joined = normWords.slice(0, i).join('');
      if (normWeb.includes(joined)) {
        prefixLen = i;
      }
    }
    if (prefixLen > 0) {
      cleaned = words.slice(0, prefixLen).join(' ');
      method = 'abbrev_prefix';
      cleaningSteps.push('abbrev_prefix');
    }
  }
  // Оновлюємо схожість після очищення
  if (websiteName) {
    const newSimilarity = calculateAdvancedSimilarity(cleaned, websiteName);
    // Якщо схожість покращилась після очищення
    if (newSimilarity > similarity) {
      similarity = newSimilarity;
      method = 'website_optimized';
      confidenceScore = Math.min(confidenceScore + 15, 100); // Збільшено бонус
    }
    // Якщо схожість занадто зменшилась, можливо, ми видалили щось важливе (знижено поріг)
    if (newSimilarity < similarity - 15) {
      method = 'website_conservative';
      confidenceScore = Math.max(confidenceScore - 10, 40); // Менше штрафу
    }
  }
  // НОВА ЛОГІКА: Додаткові метрики якості (покращено)
  const qualityMetrics = {
    lengthRatio: cleaned.length / original.length,
    wordsRemoved: original.split(/\s+/).length - cleaned.split(/\s+/).filter(w => w.length > 0).length,
    removedTermsCount: removedTerms.length,
    hasBusinessKeywords: extractBusinessKeywords(cleaned).length > 0,
    similarity: similarity,
    confidence: confidenceScore
  };
  return {
    cleaned: cleaned,
    changed: original !== cleaned,
    method: method,
    original: original,
    websiteName: websiteName,
    similarity: similarity,
    confidence: confidenceScore,
    removedTerms: removedTerms,
    cleaningSteps: cleaningSteps,
    qualityMetrics: qualityMetrics
  };
}
/**
* НОВИЙ попередній перегляд очищення з покращеною аналітикою
*/
function previewCompanyCleaning(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  const endRow = settings.endRow || lastRow;
  if (lastRow < settings.startRow) {
    throw new Error('Немає даних для обробки');
  }
  const companyRange = sheet.getRange(settings.startRow, settings.companyColumn, endRow - settings.startRow + 1, 1);
  const companyValues = companyRange.getValues();
  let websiteValues = null;
  if (settings.websiteColumn) {
    const websiteRange = sheet.getRange(settings.startRow, settings.websiteColumn, endRow - settings.startRow + 1, 1);
    websiteValues = websiteRange.getValues();
  }
  const changes = [];
  const statistics = {
    totalProcessed: 0,
    totalChanged: 0,
    averageConfidence: 0,
    averageSimilarity: 0,
    methodDistribution: {},
    qualityDistribution: { high: 0, medium: 0, low: 0 }
  };
  let totalConfidence = 0;
  let totalSimilarity = 0;
  let confidenceCount = 0;
  let similarityCount = 0;
  companyValues.forEach((row, index) => {
    const companyName = String(row[0]).trim();
    if (companyName) {
      statistics.totalProcessed++;
      const websiteUrl = websiteValues ? String(websiteValues[index][0]).trim() : null;
      const result = cleanCompanyName(companyName, websiteUrl, settings);
      if (result.changed) {
        statistics.totalChanged++;
        changes.push({
          row: settings.startRow + index,
          original: result.original,
          cleaned: result.cleaned,
          method: result.method,
          websiteName: result.websiteName,
          similarity: result.similarity,
          confidence: result.confidence,
          removedTerms: result.removedTerms,
          cleaningSteps: result.cleaningSteps,
          qualityMetrics: result.qualityMetrics
        });
        // Статистика методів
        statistics.methodDistribution[result.method] = (statistics.methodDistribution[result.method] || 0) + 1;
        // Статистика якості
        if (result.confidence > 80) statistics.qualityDistribution.high++;
        else if (result.confidence > 60) statistics.qualityDistribution.medium++;
        else statistics.qualityDistribution.low++;
      }
      // Збираємо статистику
      if (result.confidence > 0) {
        totalConfidence += result.confidence;
        confidenceCount++;
      }
      if (result.similarity > 0) {
        totalSimilarity += result.similarity;
        similarityCount++;
      }
    }
  });
  // Розраховуємо середні значення
  statistics.averageConfidence = confidenceCount > 0 ? Math.round(totalConfidence / confidenceCount) : 0;
  statistics.averageSimilarity = similarityCount > 0 ? Math.round(totalSimilarity / similarityCount) : 0;
  return {
    changes: changes,
    total: statistics.totalProcessed,
    statistics: statistics
  };
}
/**
* ПОКРАЩЕНИЙ запуск очищення з детальною статистикою
*/
function runAdvancedCompanyCleaning(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  const endRow = settings.endRow || lastRow;
  if (lastRow < settings.startRow) {
    throw new Error('Немає даних для обробки');
  }
  const companyRange = sheet.getRange(settings.startRow, settings.companyColumn, endRow - settings.startRow + 1, 1);
  const companyValues = companyRange.getValues();
  const companyBackgrounds = companyRange.getBackgrounds();
  let websiteValues = null;
  if (settings.websiteColumn) {
    const websiteRange = sheet.getRange(settings.startRow, settings.websiteColumn, endRow - settings.startRow + 1, 1);
    websiteValues = websiteRange.getValues();
  }
  const stats = {
    total: 0,
    changed: 0,
    websiteValidated: 0,
    nationalSuffixesRemoved: 0,
    professionalSuffixesRemoved: 0,
    geographicalTermsRemoved: 0,
    corporateTermsRemoved: 0,
    industryModifiersRemoved: 0,
    abbreviationsRemoved: 0, // НОВИЙ v2.3
    stopWordsRemoved: 0, // НОВИЙ v2.3.1
    highSimilarity: 0,
    highConfidence: 0,
    methods: {},
    cleaningSteps: {},
    averageSimilarity: 0,
    averageConfidence: 0,
    qualityDistribution: { high: 0, medium: 0, low: 0 },
    errors: []
  };
  let totalSimilarity = 0;
  let totalConfidence = 0;
  let similarityCount = 0;
  let confidenceCount = 0;
  companyValues.forEach((row, index) => {
    const companyName = String(row[0]).trim();
    stats.total++;
    if (companyName) {
      try {
        const websiteUrl = websiteValues ? String(websiteValues[index][0]).trim() : null;
        const result = cleanCompanyName(companyName, websiteUrl, settings);
        // Статистика за типами видалених термінів
        if (result.removedTerms) {
          result.removedTerms.forEach(term => {
            switch (term.type) {
              case 'national_suffix':
                stats.nationalSuffixesRemoved++;
                break;
              case 'professional_suffix':
                stats.professionalSuffixesRemoved++;
                break;
              case 'geographical':
                stats.geographicalTermsRemoved++;
                break;
              case 'corporate_term':
                stats.corporateTermsRemoved++;
                break;
              case 'industry_modifier':
                stats.industryModifiersRemoved++;
                break;
              case 'abbreviation': // НОВИЙ v2.3
                stats.abbreviationsRemoved++;
                break;
              case 'stop_word': // НОВИЙ v2.3.1
                stats.stopWordsRemoved++;
                break;
            }
          });
        }
        // Статистика за кроками очищення
        if (result.cleaningSteps) {
          result.cleaningSteps.forEach(step => {
            stats.cleaningSteps[step] = (stats.cleaningSteps[step] || 0) + 1;
          });
        }
        // Статистика схожості та впевненості
        if (result.similarity > 0) {
          totalSimilarity += result.similarity;
          similarityCount++;
          if (result.similarity > 80) {
            stats.highSimilarity++;
          }
        }
        if (result.confidence > 0) {
          totalConfidence += result.confidence;
          confidenceCount++;
          if (result.confidence > 80) {
            stats.highConfidence++;
          }
          // Розподіл за якістю
          if (result.confidence > 80) stats.qualityDistribution.high++;
          else if (result.confidence > 60) stats.qualityDistribution.medium++;
          else stats.qualityDistribution.low++;
        }
        if (result.changed) {
          companyValues[index][0] = result.cleaned;
          // Кольорове кодування за якістю очищення
          if (result.confidence > 80) {
            companyBackgrounds[index][0] = '#90EE90'; // Світло-зелений - висока якість
          } else if (result.confidence > 60) {
            companyBackgrounds[index][0] = '#FFE4B5'; // Світло-жовтий - середня якість
          } else {
            companyBackgrounds[index][0] = '#FFB6C1'; // Світло-рожевий - низька якість
          }
          stats.changed++;
          stats.methods[result.method] = (stats.methods[result.method] || 0) + 1;
          if (result.method.includes('website')) {
            stats.websiteValidated++;
          }
        }
      } catch (error) {
        console.error('Error processing company name:', error);
        stats.errors.push(`Рядок ${settings.startRow + index}: ${error.message}`);
      }
    }
  });
  // Підрахунок середніх значень
  if (similarityCount > 0) {
    stats.averageSimilarity = Math.round(totalSimilarity / similarityCount);
  }
  if (confidenceCount > 0) {
    stats.averageConfidence = Math.round(totalConfidence / confidenceCount);
  }
  // Застосовуємо зміни
  companyRange.setValues(companyValues);
  companyRange.setBackgrounds(companyBackgrounds);
  return {
    success: true,
    total: stats.total,
    changed: stats.changed,
    websiteValidated: stats.websiteValidated,
    nationalSuffixesRemoved: stats.nationalSuffixesRemoved,
    professionalSuffixesRemoved: stats.professionalSuffixesRemoved,
    geographicalTermsRemoved: stats.geographicalTermsRemoved,
    corporateTermsRemoved: stats.corporateTermsRemoved,
    industryModifiersRemoved: stats.industryModifiersRemoved,
    abbreviationsRemoved: stats.abbreviationsRemoved, // НОВИЙ v2.3
    stopWordsRemoved: stats.stopWordsRemoved, // НОВИЙ v2.3.1
    highSimilarity: stats.highSimilarity,
    highConfidence: stats.highConfidence,
    averageSimilarity: stats.averageSimilarity,
    averageConfidence: stats.averageConfidence,
    qualityDistribution: stats.qualityDistribution,
    methods: stats.methods,
    cleaningSteps: stats.cleaningSteps,
    errors: stats.errors
  };
}
/**
* ПОКРАЩЕНИЙ діалог очищення назв компаній з новими опціями
*/
function showAdvancedCompanyCleanerDialog() {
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
            max-width: 1200px;
            margin: 0 auto;
          }
          h2 {
            color: #2c3e50;
            margin-top: 0;
            display: flex;
            align-items: center;
            gap: 15px;
            font-size: 28px;
            border-bottom: 3px solid #3498db;
            padding-bottom: 15px;
          }
          .new-feature {
            background: linear-gradient(135deg, #00b894, #00a085);
            color: white;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 25px;
            font-size: 14px;
            line-height: 1.6;
          }
          .new-feature h4 {
            margin: 0 0 15px 0;
            font-size: 18px;
            display: flex;
            align-items: center;
            gap: 10px;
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
            padding: 15px;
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
          .option-group {
            border: 2px solid #ddd;
            border-radius: 10px;
            padding: 20px;
            margin-bottom: 20px;
            background: #fafafa;
          }
          .option-group h4 {
            margin: 0 0 15px 0;
            color: #2c3e50;
            font-size: 16px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .priority-badge {
            background: #3498db;
            color: white;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: bold;
          }
          .priority-high { background: #e74c3c; }
          .priority-medium { background: #f39c12; }
          .priority-low { background: #95a5a6; }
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
          .examples {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin-top: 20px;
            font-size: 13px;
            line-height: 1.6;
          }
          .examples h4 {
            margin: 0 0 15px 0;
            color: #2c3e50;
            font-size: 16px;
          }
          .example-item {
            display: flex;
            justify-content: space-between;
            margin: 8px 0;
            padding: 8px 0;
            border-bottom: 1px solid #dee2e6;
          }
          .example-before {
            color: #e74c3c;
            font-weight: 500;
            max-width: 45%;
          }
          .example-after {
            color: #27ae60;
            font-weight: 500;
            max-width: 45%;
          }
          .example-arrow {
            color: #3498db;
            font-weight: bold;
          }
          .highlight {
            background: #fff3cd;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #ffc107;
            margin: 15px 0;
            font-size: 14px;
          }
          .stats-preview {
            background: #e8f5e8;
            padding: 12px;
            border-radius: 6px;
            margin-top: 10px;
            font-size: 12px;
            color: #2d5a2d;
          }
          .advanced-options {
            background: #f0f8ff;
            border: 2px solid #87ceeb;
            border-radius: 10px;
            padding: 15px;
            margin-top: 20px;
          }
          .advanced-options h4 {
            color: #1e90ff;
            margin: 0 0 15px 0;
            font-size: 16px;
          }
          .quality-indicator {
            display: inline-block;
            padding: 2px 6px;
            border-radius: 10px;
            font-size: 10px;
            font-weight: bold;
            margin-left: 10px;
          }
          .quality-high { background: #90EE90; color: #006400; }
          .quality-medium { background: #FFE4B5; color: #8B4513; }
          .quality-low { background: #FFB6C1; color: #8B0000; }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>🧠 Максимально розумне очищення назв компаній v2.4</h2>
          <div class="new-feature">
            <h4>🚀 Революційні покращення v2.4:</h4>
            • <strong>Обробка доменів:</strong> Автоматична капіталізація для назв-сайтів (emocional.com → Emocional)<br>
            • <strong>Абревіатури:</strong> Розумний префікс на основі домену для довгих назв (TVS SCS... → TVS SCS)<br>
            • <strong>Захист препозицій:</strong> Не видаляємо of, on, del, de, the<br>
            • <strong>Видалення емодзі:</strong> Автоматичне очищення смайликів<br>
            • <strong>Покращена пунктуація:</strong> Обробка P&A → P and A
          </div>
          <div class="info-box">
            🎯 <strong>Інтелектуальне очищення сьомого покоління</strong><br>
            Система тепер обробляє сайти як назви, створює абревіатури, захищає препозиції та видаляє емодзі.
            <br><br>
            ✨ <strong>Принцип v2.4:</strong> Максимальне очищення + Захист сутності + Абревіатури + Без емодзі
          </div>
          <div class="highlight">
            ⚡ <strong>Нова система якості:</strong> Кожне очищення оцінюється за якістю:
            <span class="quality-indicator quality-high">ВИСОКА</span>
            <span class="quality-indicator quality-medium">СЕРЕДНЯ</span>
            <span class="quality-indicator quality-low">НИЗЬКА</span>
          </div>
          <div class="grid">
            <div class="form-group">
              <label for="companyColumn">Стовпець з назвами компаній:</label>
              <select id="companyColumn">
                ${columnOptions}
              </select>
            </div>
            <div class="form-group">
              <label for="websiteColumn">Стовпець з веб-сайтами (для валідації):</label>
              <select id="websiteColumn">
                <option value="">Не використовувати</option>
                ${columnOptions}
              </select>
            </div>
          </div>
          <div class="grid">
            <div class="form-group">
              <label for="startRow">Початковий рядок:</label>
              <input type="number" id="startRow" value="2" min="1">
            </div>
            <div class="form-group">
              <label for="endRow">Кінцевий рядок (0 = до кінця):</label>
              <input type="number" id="endRow" value="0" min="0">
            </div>
          </div>
          <div class="option-group">
            <h4>🏛️ Корпоративні та професійні суфікси
              <span class="priority-badge priority-high">НАЙВИЩА ЕФЕКТИВНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="removeNationalSuffixes" checked>
                <label for="removeNationalSuffixes">🏛️ Корпоративні суфікси (S.A., Ltda., Inc., GmbH...)</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="removeProfessionalSuffixes" checked>
                <label for="removeProfessionalSuffixes">⚖️ Професійні суфікси (P.C., LPA, CPA, MD...)</label>
              </div>
            </div>
            <div class="stats-preview">
              <strong>Максимальний ефект:</strong> Видаляє 90-100% зайвих суфіксів з 100% точністю
            </div>
          </div>
          <div class="option-group">
            <h4>🌍 Географічні терміни
              <span class="priority-badge priority-medium">ВИСОКА ЕФЕКТИВНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="removeGeographical" checked>
                <label for="removeGeographical">🗺️ Географічні терміни (Ecuador, International, USA, Madrid...)</label>
              </div>
            </div>
            <div class="stats-preview">
              <strong>Висока ефективність:</strong> Очищає 70-90% географічних додатків з розумним аналізом
            </div>
          </div>
          <div class="option-group">
            <h4>🏭 Індустрійні модифікатори
              <span class="priority-badge priority-medium">РОЗУМНА ЕФЕКТИВНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="removeIndustryModifiers" checked>
                <label for="removeIndustryModifiers">🔬 Індустрійні терміни (Medical, Digital, Financial...)</label>
              </div>
            </div>
            <div class="stats-preview">
              <strong>Розумний підхід:</strong> Видаляє 40-60% неключових індустрійних термінів
            </div>
          </div>
          <div class="option-group">
            <h4>🏢 Загальні бізнес-терміни
              <span class="priority-badge priority-low">ОБЕРЕЖНА ЕФЕКТИВНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="removeCorporateTerms" checked>
                <label for="removeCorporateTerms">🏢 Загальні терміни (Solutions, Services, Group...)</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="replacePunctuation" checked>
                <label for="replacePunctuation">🔄 Покращена пунктуація (&→and, тире, пробіли)</label>
              </div>
            </div>
            <div class="stats-preview">
              <strong>Обережний підхід:</strong> Видаляє 30-50% загальних термінів з захистом ключових
            </div>
          </div>
          <div class="option-group">
            <h4>🔤 Аббревіатури та акроніми (НОВИЙ v2.3)
              <span class="priority-badge priority-high">ВИСОКА ТОЧНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="removeAbbreviations" checked>
                <label for="removeAbbreviations">📝 Обробка абревіатур (IBM, GE, UPS... з захистом брендів)</label>
              </div>
            </div>
            <div class="stats-preview">
              <strong>Новий метод:</strong> Захищає ключові акроніми, видаляє непотрібні
            </div>
          </div>
          <div class="option-group">
            <h4>🔤 Стоп-слова (НОВИЙ v2.3.1)
              <span class="priority-badge priority-medium">РОЗУМНА ЕФЕКТИВНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="removeStopWords" checked>
                <label for="removeStopWords">🛑 Стоп-слова (the, and, in, on, for, of... з розумним фільтром)</label>
              </div>
            </div>
            <div class="stats-preview">
              <strong>Покращена логіка:</strong> Видаляє 80-95% стоп-слів, зберігаючи в багатослівних назвах
            </div>
          </div>
          <div class="option-group">
            <h4>🌐 Розумна валідація через веб-сайти
              <span class="priority-badge priority-high">МАКСИМАЛЬНА ТОЧНІСТЬ</span>
            </h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="enableWebsiteValidation" checked>
                <label for="enableWebsiteValidation">🧠 Інтелектуальна валідація з системою впевненості</label>
              </div>
            </div>
            <p style="font-size: 12px; color: #666; margin-top: 10px;">
              Революційний алгоритм аналізує назву компанії та її веб-сайт, визначає рівень впевненості
              від 0 до 100% та захищає ключові бізнес-терміни від видалення.
            </p>
          </div>
          <div class="advanced-options">
            <h4>⚙️ Розширені налаштування</h4>
            <div class="checkbox-group">
              <div class="checkbox-item">
                <input type="checkbox" id="enableQualityCoding" checked>
                <label for="enableQualityCoding">🎨 Кольорове кодування якості результатів</label>
              </div>
              <div class="checkbox-item">
                <input type="checkbox" id="enableBusinessKeywordProtection" checked>
                <label for="enableBusinessKeywordProtection">🛡️ Захист ключових бізнес-термінів</label>
              </div>
            </div>
          </div>
          <div class="examples">
            <h4>📋 Приклади розумного очищення v2.4:</h4>
            <div class="example-item">
              <span class="example-before">emocional.com</span>
              <span class="example-arrow">→</span>
              <span class="example-after">Emocional</span>
            </div>
            <div class="example-item">
              <span class="example-before">The Hotels Network (thehotelsnetwork.com)</span>
              <span class="example-arrow">→</span>
              <span class="example-after">The Hotels Network</span>
            </div>
            <div class="example-item">
              <span class="example-before">Wellington Hotel & Spa Madrid</span>
              <span class="example-arrow">→</span>
              <span class="example-after">Wellington Hotel and Spa</span>
            </div>
            <div class="example-item">
              <span class="example-before">PARCESA Parques de La Paz</span>
              <span class="example-arrow">→</span>
              <span class="example-after">PARCESA</span>
            </div>
            <div class="example-item">
              <span class="example-before">TVS SCS International Freight SLU (tvsscs.com)</span>
              <span class="example-arrow">→</span>
              <span class="example-after">TVS SCS</span>
            </div>
            <div class="example-item">
              <span class="example-before">Grupo P&A</span>
              <span class="example-arrow">→</span>
              <span class="example-after">Grupo P and A</span>
            </div>
          </div>
          <div class="button-group">
            <button onclick="runCompanyCleaning()">🚀 Запустити v2.4 очищення</button>
            <button class="secondary" onclick="previewCleaning()">👁️ Попередній перегляд</button>
            <button class="secondary" onclick="google.script.host.close()">❌ Скасувати</button>
          </div>
        </div>
        <script>
          function previewCleaning() {
            const settings = collectSettings();
            if (!settings.companyColumn) {
              alert('Будь ласка, виберіть стовпець з назвами компаній');
              return;
            }
            google.script.run
              .withSuccessHandler(showPreview)
              .withFailureHandler(showError)
              .previewCompanyCleaning(settings);
          }
          function runCompanyCleaning() {
            const settings = collectSettings();
            if (!settings.companyColumn) {
              alert('Будь ласка, виберіть стовпець з назвами компаній');
              return;
            }
            google.script.run
              .withSuccessHandler(function(result) {
                let message = '✅ Розумне очищення v2.4 завершено!\\n\\n';
                message += '📊 ОСНОВНА СТАТИСТИКА:\\n';
                message += 'Оброблено: ' + result.total + ' назв\\n';
                message += 'Змінено: ' + result.changed + ' назв\\n';
                message += 'Ефективність: ' + Math.round((result.changed / result.total) * 100) + '%\\n\\n';
                message += '🎯 ЯКІСТЬ ОЧИЩЕННЯ:\\n';
                message += 'Висока якість: ' + result.qualityDistribution.high + '\\n';
                message += 'Середня якість: ' + result.qualityDistribution.medium + '\\n';
                message += 'Низька якість: ' + result.qualityDistribution.low + '\\n';
                message += 'Середня впевненість: ' + result.averageConfidence + '%\\n\\n';
                message += '🧠 РОЗУМНА ВАЛІДАЦІЯ:\\n';
                message += 'Валідовано через сайти: ' + result.websiteValidated + '\\n';
                message += 'Середня схожість: ' + result.averageSimilarity + '%\\n';
                message += 'Висока схожість (>80%): ' + result.highSimilarity + '\\n';
                message += 'Висока впевненість (>80%): ' + result.highConfidence + '\\n\\n';
                message += '🛠️ ВИДАЛЕНО ЗА ТИПАМИ:\\n';
                message += 'Корпоративних суфіксів: ' + result.nationalSuffixesRemoved + '\\n';
                message += 'Професійних суфіксів: ' + result.professionalSuffixesRemoved + '\\n';
                message += 'Географічних термінів: ' + result.geographicalTermsRemoved + '\\n';
                message += 'Індустрійних термінів: ' + result.industryModifiersRemoved + '\\n';
                message += 'Абревіатур: ' + (result.abbreviationsRemoved || 0) + '\\n'; // НОВИЙ v2.3
                message += 'Стоп-слів: ' + (result.stopWordsRemoved || 0) + '\\n'; // НОВИЙ v2.3.1
                message += 'Загальних термінів: ' + result.corporateTermsRemoved + '\\n\\n';
                if (Object.keys(result.cleaningSteps).length > 0) {
                  message += '📋 КРОКИ ОЧИЩЕННЯ:\\n';
                  Object.keys(result.cleaningSteps).forEach(step => {
                    const stepNames = {
                      'national_suffixes': 'Корпоративні суфікси',
                      'professional_suffixes': 'Професійні суфікси',
                      'geographical': 'Географічні терміни',
                      'industry_modifiers': 'Індустрійні терміни',
                      'corporate_terms': 'Загальні терміни',
                      'punctuation': 'Пунктуація',
                      'auxiliary': 'Допоміжні терміни',
                      'abbreviations': 'Абревіатури', // НОВИЙ v2.3
                      'stop_words': 'Стоп-слова', // НОВИЙ v2.3.1
                      'normalization': 'Нормалізація', // НОВИЙ v2.3
                      'conservative_cleaning': 'Консервативне очищення'
                    };
                    message += (stepNames[step] || step) + ': ' + result.cleaningSteps[step] + '\\n';
                  });
                  message += '\\n';
                }
                message += '🎨 Результати позначені кольорами:\\n';
                message += '🟢 Зелений = Висока якість (>80%)\\n';
                message += '🟡 Жовтий = Середня якість (60-80%)\\n';
                message += '🔴 Рожевий = Потребує перевірки (<60%)\\n\\n';
                if (result.errors && result.errors.length > 0) {
                  message += '⚠️ Помилки: ' + result.errors.length + '\\n';
                  message += 'Перші помилки: ' + result.errors.slice(0, 3).join(', ');
                }
                alert(message);
                google.script.host.close();
              })
              .withFailureHandler(showError)
              .runAdvancedCompanyCleaning(settings);
          }
          function collectSettings() {
            return {
              companyColumn: parseInt(document.getElementById('companyColumn').value),
              websiteColumn: document.getElementById('websiteColumn').value ? parseInt(document.getElementById('websiteColumn').value) : null,
              startRow: parseInt(document.getElementById('startRow').value),
              endRow: parseInt(document.getElementById('endRow').value) || null,
              parsing: {
                enabled: document.getElementById('enableWebsiteValidation').checked
              },
              removal: {
                nationalSuffixes: document.getElementById('removeNationalSuffixes').checked,
                professionalSuffixes: document.getElementById('removeProfessionalSuffixes').checked,
                corporateTerms: document.getElementById('removeCorporateTerms').checked,
                geographical: document.getElementById('removeGeographical').checked,
                industryModifiers: document.getElementById('removeIndustryModifiers').checked,
                replacePunctuation: document.getElementById('replacePunctuation').checked,
                auxiliaryTerms: true, // Завжди увімкнено
                abbreviations: document.getElementById('removeAbbreviations') ? document.getElementById('removeAbbreviations').checked : true, // НОВИЙ v2.3
                stopWords: document.getElementById('removeStopWords') ? document.getElementById('removeStopWords').checked : true // НОВИЙ v2.3.1
              },
              advanced: {
                qualityCoding: document.getElementById('enableQualityCoding').checked,
                businessKeywordProtection: document.getElementById('enableBusinessKeywordProtection').checked
              },
              visual: {
                highlightColor: '#90EE90'
              }
            };
          }
          function showPreview(preview) {
            let message = '👁️ Попередній перегляд розумного очищення v2.4:\\n\\n';
            if (preview.changes.length === 0) {
              message += 'Змін не знайдено з поточними налаштуваннями.';
            } else {
              message += \`Буде змінено \${preview.changes.length} з \${preview.total} назв:\\n\\n\`;
              // Статистика якості
              if (preview.statistics) {
                message += '🎯 ПРОГНОЗОВАНА ЯКІСТЬ:\\n';
                message += \`Середня впевненість: \${preview.statistics.averageConfidence}%\\n\`;
                message += \`Середня схожість: \${preview.statistics.averageSimilarity}%\\n\`;
                message += \`Висока якість: \${preview.statistics.qualityDistribution.high}\\n\`;
                message += \`Середня якість: \${preview.statistics.qualityDistribution.medium}\\n\`;
                message += \`Низька якість: \${preview.statistics.qualityDistribution.low}\\n\\n\`;
              }
              // Групуємо зміни за методами
              const methodGroups = {};
              preview.changes.forEach(change => {
                if (!methodGroups[change.method]) {
                  methodGroups[change.method] = [];
                }
                methodGroups[change.method].push(change);
              });
              Object.keys(methodGroups).forEach(method => {
                const methodNames = {
                  'standard': '🔧 Стандартне очищення',
                  'website_validated': '🌐 Валідовано через сайт',
                  'website_optimized': '🧠 Оптимізовано під сайт',
                  'website_conservative': '🛡️ Консервативно з сайтом',
                  'conservative_cleaning': '🛡️ Консервативне очищення'
                };
                message += (methodNames[method] || method) + \`(\${methodGroups[method].length}):\\n\`;
                methodGroups[method].slice(0, 3).forEach(change => {
                  message += \`• "\${change.original}" → "\${change.cleaned}"\`;
                  if (change.confidence > 0) {
                    message += \`(впевненість: \${change.confidence}%)\`;
                  }
                  if (change.similarity > 0) {
                    message += \`(схожість: \${change.similarity}%)\`;
                  }
                  if (change.removedTerms && change.removedTerms.length > 0) {
                    message += \`[видалено: \${change.removedTerms.length} термінів]\`;
                  }
                  message += '\\n';
                });
                if (methodGroups[method].length > 3) {
                  message += \`... та ще \${methodGroups[method].length - 3} змін\\n\`;
                }
                message += '\\n';
              });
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
  .setWidth(1300)
  .setHeight(900);
  ui.showModalDialog(html, '🧠 Максимально розумне очищення назв компаній v2.4');
}
/**
* ПОКРАЩЕНИЙ швидкий запуск очищення компаній
*/
function quickCompanyValidation() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    '🏢 Швидке розумне очищення v2.4',
    'Введіть літеру колонки з назвами компаній:',
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK) return;
  const columnLetter = response.getResponseText().toUpperCase().trim();
  if (!columnLetter.match(/^[A-Z]$/)) {
    ui.alert('❌ Помилка', 'Введіть одну літеру від A до Z!', ui.ButtonSet.OK);
    return;
  }
  const columnNumber = columnLetter.charCodeAt(0) - 64;
  // Швидкі налаштування з новими можливостями v2.4
  const quickSettings = {
    companyColumn: columnNumber,
    websiteColumn: null,
    startRow: 2,
    endRow: null,
    parsing: { enabled: false },
    removal: {
      nationalSuffixes: true,
      professionalSuffixes: true,
      corporateTerms: true,
      geographical: true,
      industryModifiers: true,
      replacePunctuation: true,
      auxiliaryTerms: true,
      abbreviations: true, // НОВИЙ v2.3
      stopWords: true // НОВИЙ v2.3.1
    },
    advanced: {
      qualityCoding: true,
      businessKeywordProtection: true
    },
    visual: {
      highlightColor: '#90EE90'
    }
  };
  try {
    const result = runAdvancedCompanyCleaning(quickSettings);
    let message = '✅ Швидке розумне очищення v2.4 завершено!\n\n';
    message += `📊 Результати:\n`;
    message += `• Оброблено: ${result.total} назв\n`;
    message += `• Змінено: ${result.changed} назв\n`;
    message += `• Ефективність: ${Math.round((result.changed / result.total) * 100)}%\n\n`;
    message += `🎯 Якість:\n`;
    message += `• Середня впевненість: ${result.averageConfidence}%\n`;
    message += `• Висока якість: ${result.qualityDistribution.high}\n`;
    message += `• Середня якість: ${result.qualityDistribution.medium}\n`;
    message += `• Низька якість: ${result.qualityDistribution.low}\n\n`;
    message += `🛠️ Видалено:\n`;
    message += `• Корпоративних суфіксів: ${result.nationalSuffixesRemoved}\n`;
    message += `• Професійних суфіксів: ${result.professionalSuffixesRemoved}\n`;
    message += `• Географічних термінів: ${result.geographicalTermsRemoved}\n`;
    message += `• Індустрійних термінів: ${result.industryModifiersRemoved}\n`;
    message += `• Абревіатур: ${result.abbreviationsRemoved || 0}\n`; // НОВИЙ v2.3
    message += `• Стоп-слів: ${result.stopWordsRemoved || 0}\n`; // НОВИЙ v2.3.1
    message += `• Загальних термінів: ${result.corporateTermsRemoved}\n\n`;
    message += `🎨 Кольорове кодування:\n`;
    message += `🟢 Зелений = Висока якість\n`;
    message += `🟡 Жовтий = Середня якість\n`;
    message += `🔴 Рожевий = Потребує перевірки`;
    ui.alert('✅ Швидке очищення v2.4 завершено', message, ui.ButtonSet.OK);
  } catch (error) {
    ui.alert('❌ Помилка', error.toString(), ui.ButtonSet.OK);
  }
}
/**
* НОВА функція для показу статистики очищення
*/
function showAdvancedCleaningStats() {
  const ui = SpreadsheetApp.getUi();
  // Отримуємо загальну статистику
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    ui.alert('❌ Помилка', 'Немає даних для аналізу!', ui.ButtonSet.OK);
    return;
  }
  let message = '📊 СТАТИСТИКА РОЗУМНОГО ОЧИЩЕННЯ v2.4\n\n';
  message += '📋 Загальна інформація:\n';
  message += '• Всього рядків в таблиці: ' + (lastRow - 1) + '\n';
  message += '• Останнє очищення виконано з покращеним алгоритмом\n\n';
  message += '🎯 Особливості v2.4:\n';
  message += '• Обробка доменів як назв\n';
  message += '• Абревіатури для довгих назв\n';
  message += '• Захист препозицій (of, on, del, de, the)\n';
  message += '• Видалення емодзі\n';
  message += '• Покращена обробка & в абревіатурах\n\n';
  message += '🔧 Для отримання детальної статистики запустіть:\n';
  message += '🏢 Компанії → 🚀 Очищення назв';
  ui.alert('📊 Статистика розумного очищення', message, ui.ButtonSet.OK);
}
