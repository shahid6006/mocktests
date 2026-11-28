import {
  DirectBlockConfig,
  parseBundleBlock,
  parseChronoBlock,
  parseDirectBlocks,
  parseMatchBlock,
  RawQuestionDraft,
} from './helpers';

const GK_DIRECT_BLOCKS: DirectBlockConfig[] = [
  // 1. Modern History Years (18)
  {
    sec: 'gk',
    sub: 'History & Freedom Struggle',
    catLabel: 'Historical Years',
    stemTpl: 'In which year did the historic <strong>{E}</strong> occur?',
    rows: `Partition of Bengal (Lord Curzon)|1905|Announced by Lord Curzon in July 1905 and implemented on 16 October 1905.
Foundation of All-India Muslim League|1906|Founded at Dhaka under Nawab Salimullah Khan and Aga Khan.
Surat Split of Indian National Congress|1907|Moderates and Extremists split at Surat under Rash Behari Ghosh.
Lucknow Pact between INC & Muslim League|1916|Joint constitutional scheme adopted under Ambica Charan Mazumdar.
Champaran Satyagraha in Bihar|1917|Mahatma Gandhi's first civil disobedience in India against the tinkathia indigo system.
Jallianwala Bagh Massacre in Amritsar|1919|Brigadier-General Dyer ordered firing on 13 April 1919 (Baisakhi day).
Chauri Chaura Incident (Gorakhpur)|1922|Prompted Mahatma Gandhi to suspend the Non-Cooperation Movement in February.
Kakori Train Action (HRA)|1925|Executed by Ram Prasad Bismil, Ashfaqulla Khan and HRA associates on 9 August.
Dandi Salt March (Civil Disobedience)|1930|Gandhi marched 240 miles from Sabarmati Ashram to Dandi in March–April.
Gandhi-Irwin Pact (Delhi Pact)|1931|Signed on 5 March 1931 preceding the Second Round Table Conference.
Poona Pact (Yerwada Jail)|1932|Signed between Gandhi and Dr. B.R. Ambedkar replacing separate electorates with reserved seats.
Quit India Resolution (Gowalia Tank)|1942|Adopted by AICC in Bombay on 8 August 1942 with the call 'Do or Die'.
Royal Indian Navy (RIN) Ratings Mutiny|1946|Naval ratings revolted aboard HMIS Talwar in Bombay in February 1946.
First Battle of Panipat|1526|Babur defeated Ibrahim Lodi, establishing the Mughal Empire in India.
Battle of Plassey|1757|Robert Clive's forces defeated Nawab Siraj-ud-Daulah of Bengal on 23 June.
Third Battle of Panipat|1761|Ahmad Shah Abdali defeated the Maratha forces led by Sadashivrao Bhau.
Battle of Buxar|1764|Hector Munro defeated Mir Qasim, Shuja-ud-Daulah and Mughal Emperor Shah Alam II.
Great Revolt of Meerut & Delhi|1857|Began on 10 May 1857 at Meerut before spreading across northern and central India.`,
  },
  // 2. Reform & Revolutionary Founders (18)
  {
    sec: 'gk',
    sub: 'History & Freedom Struggle',
    catLabel: 'Historical Leaders & Founders',
    stemTpl: 'Who founded or spearheaded the <strong>{E}</strong>?',
    rows: `Brahmo Samaj (1828, Calcutta)|Raja Ram Mohan Roy|Campaigned against sati, caste rigidity and idol worship.
Arya Samaj (1875, Bombay)|Swami Dayananda Saraswati|Promoted Vedic rationalism with the motto 'Go back to the Vedas'.
Satyashodhak Samaj (1873, Pune)|Jyotirao Phule|Advocated social equality and education for marginalised communities.
Ramakrishna Mission (1897, Belur)|Swami Vivekananda|Established in honour of Sri Ramakrishna Paramahamsa for spiritual service.
Servants of India Society (1905)|Gopal Krishna Gokhale|Trained dedicated Indians in constitutional public service.
Ghadar Party (1913, San Francisco)|Lala Har Dayal|Formed with Sohan Singh Bhakna as president and Yugantar Ashram as HQ.
All India Forward Bloc (1939)|Subhas Chandra Bose|Organised after Bose resigned from the Tripuri Congress presidency.
Congress-Khilafat Swaraj Party (1923)|C.R. Das & Motilal Nehru|Advocated legislative council entry to oppose British budgets from within.
Hindustan Socialist Republican Association (1928)|Chandrashekhar Azad|Reorganised HRA at Feroz Shah Kotla, Delhi with Bhagat Singh.
Poona Home Rule League (April 1916)|Bal Gangadhar Tilak|Launched in Belgaum months before Annie Besant's All-India Home Rule League.
Indian National Army (Azad Hind Fauj)|Rash Behari Bose & Mohan Singh|Initially raised in Southeast Asia in 1942 before Netaji assumed supreme command in 1943.
Khudai Khidmatgar (Red Shirt Movement)|Khan Abdul Ghaffar Khan|Non-violent Pashtun movement in the North-West Frontier Province.
Prarthana Samaj (1867, Bombay)|Atmaram Pandurang|Inspired by Keshab Chandra Sen; later guided by M.G. Ranade.
Young Bengal Movement (Hindu College)|Henry Louis Vivian Derozio|Radical free-thinking intellectual movement in 1820s Calcutta.
Aligarh Movement (MAO College, 1875)|Sir Syed Ahmad Khan|Promoted modern scientific education among Indian Muslims; evolved into AMU.
Self-Respect Movement (1925, Tamil Nadu)|E.V. Ramasamy (Periyar)|Anti-caste rationalist movement challenging social hierarchy.
Abhinav Bharat Society (1904)|Vinayak Damodar Savarkar|Secret revolutionary society evolved from Mitra Mela in Maharashtra.
Indian Association of Calcutta (1876)|Surendranath Banerjea|Pre-Congress nationalist body formed with Ananda Mohan Bose.`,
  },
  // 3. British Governor-Generals & Viceroys (18)
  {
    sec: 'gk',
    sub: 'History & Freedom Struggle',
    catLabel: 'Governor-Generals & Viceroys',
    stemTpl: 'Which British Governor-General, Viceroy, or administrator is associated with <strong>{E}</strong>?',
    rows: `Regulating Act & Ring-Fence Policy|Warren Hastings|First Governor-General of Bengal (1773–1785); established Calcutta Madrasa.
Permanent Settlement of Bengal (1793)|Lord Cornwallis|Fixed zamindari land revenue and introduced the Cornwallis Code.
Subsidiary Alliance System (1798)|Lord Wellesley|Compelled Indian states to maintain British troops and a Resident.
Abolition of Sati Regulation XVII (1829)|Lord William Bentinck|First Governor-General of India (Charter Act 1833); suppressed thuggee.
Doctrine of Lapse & Wood's Despatch (1854)|Lord Dalhousie|Annexed Satara, Jhansi and Nagpur; launched railways and telegraph.
Queen's Proclamation & Indian Councils Act 1861|Lord Canning|Last Governor-General and first Viceroy of India after 1857.
First Census Attempt & Financial Decentralisation|Lord Mayo|Assassinated at Port Blair (Andaman Islands) in 1872.
Vernacular Press Act & Arms Act (1878)|Lord Lytton|Curbed Indian-language newspapers and restricted arms possession.
Ilbert Bill & Local Self-Government Resolution (1882)|Lord Ripon|Repealed the Vernacular Press Act and championed municipal bodies.
Formation of Indian National Congress (1885)|Lord Dufferin|Viceroy when 72 delegates met at Gokuldas Tejpal Sanskrit College, Bombay.
Ancient Monuments Preservation Act (1904)|Lord Curzon|Created the Archaeological Survey of India framework and partitioned Bengal.
Rowlatt Act & Montagu-Chelmsford Reforms (1919)|Lord Chelmsford|Viceroy during Home Rule, Jallianwala Bagh and Non-Cooperation launch.
Simon Commission Arrival & Dandi March|Lord Irwin|Signed the Gandhi-Irwin Pact (1931) and inaugurated New Delhi.
Communal Award & Second/Third RTCs (1932)|Lord Willingdon|Presided during the Poona Pact and Government of India Act 1935.
August Offer & Quit India Movement (1940–42)|Lord Linlithgow|Longest-serving Viceroy of India (1936–1943).
Simla Conference & Cabinet Mission (1945–46)|Lord Wavell|Oversaw the formation of the Interim Government in September 1946.
June 3 Partition Plan (1947)|Lord Mountbatten|Last Viceroy of British India and first Governor-General of independent India.
Ryotwari Land Revenue Settlement (Madras)|Sir Thomas Munro|Direct revenue settlement with individual cultivators (ryots).`,
  },
  // 4. Ancient & Medieval History (18)
  {
    sec: 'gk',
    sub: 'History & Freedom Struggle',
    catLabel: 'Ancient & Medieval Historical Figures',
    stemTpl: 'Identify the ruler, dynasty, or scholar directly linked with <strong>{E}</strong>:',
    rows: `Arthashastra (treatise on statecraft)|Kautilya (Chanakya)|Chief advisor to Chandragupta Maurya; details Mauryan polity and espionage.
Indica (Greek account of Pataliputra)|Megasthenes|Ambassador of Seleucus Nicator to the Mauryan court.
Allahabad Pillar Inscription (Prayag Prashasti)|Harishena|Court poet of Samudragupta who composed the Sanskrit eulogy.
Brihadeeswarar Temple at Thanjavur (c. 1010 CE)|Rajaraja Chola I|Masterpiece of Dravidian granite architecture; UNESCO World Heritage Site.
Market Control & Diwan-i-Riyasat|Alauddin Khalji|Fixed prices of grains, cloth and horses to sustain a large standing army.
Token Copper Currency Experiment (1329–30)|Muhammad bin Tughluq|Issued bronze/copper tokens equivalent to silver tankas, later withdrawn.
Ashtapradhan Council of Eight Ministers|Chhatrapati Shivaji Maharaj|Apex administrative council of the Maratha Swarajya headed by the Peshwa.
Din-i-Ilahi & Sulh-i-Kul (Universal Peace)|Akbar|Syncretic ethical framework initiated at Fatehpur Sikri in 1582.
Monolithic Kailasa Temple (Ellora Cave 16)|Krishna I (Rashtrakuta)|Carved top-down from a single basalt rock face in Maharashtra.
First Battle of Tarain Victory (1191)|Prithviraj Chauhan|Defeated Muhammad Ghori in 1191 before losing the Second Battle in 1192.
Ashtadiggajas (Eight Telugu Literary Luminaries)|Krishnadevaraya|Patronised Telugu classics at the Vijayanagara court.
Ashtadhyayi (Eight-Chapter Sanskrit Grammar)|Panini|Systematised classical Sanskrit morphology in ~4,000 sutras.
Harshacharita & Kadambari|Banabhatta|Court poet of Emperor Harshavardhana of Kannauj in the 7th century CE.
Kitab-ul-Hind (Tahqiq-i-Hind)|Al-Biruni|11th-century Central Asian polymath who studied Indian astronomy and philosophy.
Rihla (14th-century Arabic Travelogue)|Ibn Battuta|Moroccan traveller who served as Qazi of Delhi under Muhammad bin Tughluq.
Grand Trunk Road & Silver Rupiya|Sher Shah Suri|Standardised coinage and rebuilt the imperial highway from Bengal to Punjab.
Foundation of Vijayanagara Empire (1336)|Harihara I & Bukka Raya I|Established the Sangama dynasty on the banks of the Tungabhadra River.
Saka Era (78 CE) & Patronage of Ashvaghosha|Kanishka (Kushan)|Convened the Fourth Buddhist Council in Kashmir.`,
  },
  // 5. Constitutional Articles (18)
  {
    sec: 'gk',
    sub: 'Constitution & Polity',
    catLabel: 'Constitutional Provisions',
    stemTpl: 'Which constitutional provision or institution is established under <strong>{E}</strong> of the Indian Constitution?',
    rows: `Article 14|Equality before law & equal protection of laws|Applies to both Indian citizens and foreigners within Indian territory.
Article 17|Abolition of untouchability|Absolute right forbidding untouchability in any form; enforced via PCR Act 1955.
Article 21A|Right to free & compulsory education (6–14 yrs)|Inserted by the 86th Constitutional Amendment Act, 2002.
Article 32|Right to Constitutional Remedies (5 Writs)|Called the 'heart and soul of the Constitution' by Dr. B.R. Ambedkar.
Article 40|Organisation of Village Panchayats|Gandhian Directive Principle later operationalised via the 73rd Amendment.
Article 44|Uniform Civil Code for citizens|Directs the State to endeavour to secure a UCC throughout India.
Article 50|Separation of Judiciary from Executive|Mandates separation in the public services of the State.
Article 51A|Fundamental Duties of citizens|Inserted in Part IVA by the 42nd Amendment Act (1976) on Swaran Singh panel advice.
Article 76|Attorney General of India|Highest law officer of the Union, holding office during President's pleasure.
Article 110|Definition of Money Bills|Speaker's certification on Money Bills is final and binding.
Article 112|Annual Financial Statement (Union Budget)|Lays down estimated receipts and expenditure for every financial year.
Article 123|President's Ordinance-Making Power|Valid for up to 6 weeks from Parliament's reassembly unless approved.
Article 148|Comptroller & Auditor General (CAG)|Independent guardian of the public purse auditing Union and State accounts.
Article 280|Finance Commission of India|Quasi-judicial body constituted every 5 years for vertical and horizontal tax devolution.
Article 315|Union & State Public Service Commissions|Establishes UPSC and State PSCs for merit-based civil recruitment.
Article 324|Election Commission of India (ECI)|Superintends elections to Parliament, State Assemblies, President & Vice-President.
Article 352|Proclamation of National Emergency|Grounds: war, external aggression or armed rebellion (substituted in 1978).
Article 368|Power & Procedure to Amend the Constitution|Part XX lays down special majority and state ratification procedures.`,
  },
  // 6. Constitutional Amendments (18)
  {
    sec: 'gk',
    sub: 'Constitution & Polity',
    catLabel: 'Constitutional Amendments',
    stemTpl: 'Which landmark reform was enacted by the <strong>{E}</strong>?',
    rows: `1st Amendment Act (1951)|Ninth Schedule & agrarian reform protection|Added reasonable restrictions under Article 19(2) and Articles 31A/31B.
7th Amendment Act (1956)|Linguistic Reorganisation of States|Abolished Part A/B/C/D categories and created 14 States and 6 UTs.
42nd Amendment Act (1976)|Added Socialist, Secular, Integrity & Part IVA|Known as the 'Mini-Constitution' during the 1975–77 Emergency.
44th Amendment Act (1978)|Moved Right to Property to Article 300A|Replaced 'internal disturbance' with 'armed rebellion' under Article 352.
52nd Amendment Act (1985)|Anti-Defection Law (Tenth Schedule)|Empowered Presiding Officers to disqualify defecting legislators.
61st Amendment Act (1988)|Reduced voting age from 21 to 18 years|Amended Article 326 for Lok Sabha and State Assembly elections.
69th Amendment Act (1991)|Special status & Assembly for NCT of Delhi|Inserted Articles 239AA and 239AB.
73rd Amendment Act (1992)|Constitutional status to Panchayati Raj|Inserted Part IX (Articles 243–243O) and Eleventh Schedule (29 items).
74th Amendment Act (1992)|Constitutional status to Urban Local Bodies|Inserted Part IXA and Twelfth Schedule (18 items).
86th Amendment Act (2002)|Right to Education (Art. 21A) & 11th Duty|Made elementary education (ages 6–14) a Fundamental Right.
91st Amendment Act (2003)|15% ceiling on size of Council of Ministers|Also tightened Tenth Schedule split/merger exceptions.
97th Amendment Act (2011)|Constitutional status to Cooperative Societies|Added 'co-operative societies' to Article 19(1)(c) and Part IXB.
101st Amendment Act (2016)|Goods and Services Tax (GST) & GST Council|Inserted Article 279A creating a federal indirect tax council.
102nd Amendment Act (2018)|Constitutional status to NCBC (Art. 338B)|Conferred constitutional status on the National Commission for Backward Classes.
103rd Amendment Act (2019)|10% EWS Reservation in Education & Jobs|Amended Articles 15(6) and 16(6) for Economically Weaker Sections.
104th Amendment Act (2020)|Ended Anglo-Indian nominations & extended SC/ST seats|Extended SC/ST reservation in Lok Sabha and Assemblies until 2030.
105th Amendment Act (2021)|Restored States' power to identify SEBCs|Clarified state authority to maintain State OBC lists.
106th Amendment Act (2023)|Nari Shakti Vandan Adhiniyam (33% Women Quota)|Reserves one-third seats for women in Lok Sabha and State Assemblies.`,
  },
  // 7. Constitutional Schedules & Borrowed Features (18)
  {
    sec: 'gk',
    sub: 'Constitution & Polity',
    catLabel: 'Schedules & Constitutional Sources',
    stemTpl: 'Which constitutional subject or foreign inspiration corresponds to <strong>{E}</strong>?',
    rows: `First Schedule|Names & territorial extent of 28 States and 8 UTs|Any creation or alteration of state boundaries under Art. 2–3 amends this schedule.
Second Schedule|Emoluments & allowances of constitutional heads|Covers President, Governors, Judges, Speaker and CAG.
Third Schedule|Forms of Oaths and Affirmations|Applies to Union/State Ministers, MPs, MLAs, Judges and CAG.
Fourth Schedule|Allocation of Rajya Sabha seats to States & UTs|Seats are distributed roughly in proportion to state population.
Fifth Schedule|Administration of Scheduled Areas & Tribes (non-NE)|Operates in 10 states via Tribes Advisory Councils.
Sixth Schedule|Tribal Autonomous Districts of AMTM States|Applies exclusively to Assam, Meghalaya, Tripura and Mizoram.
Seventh Schedule|Union, State and Concurrent Legislative Lists|Divides legislative competence under Article 246.
Eighth Schedule|22 Officially Recognised Languages|Latest 4 additions (Bodo, Dogri, Maithili, Santhali) came via 92nd Amend (2003).
Eleventh Schedule|29 Functional Subjects of Panchayats|Added by the 73rd Constitutional Amendment Act, 1992.
Twelfth Schedule|18 Functional Subjects of Municipalities|Added by the 74th Constitutional Amendment Act, 1992.
Parliamentary Government & Single Citizenship|British Constitutional Tradition|Also inspired Rule of Law, cabinet system and prerogative writs.
Fundamental Rights & Judicial Review|United States Constitution|Also inspired Presidential impeachment and removal of SC/HC judges.
Directive Principles of State Policy (DPSP)|Irish Constitution|Also inspired Rajya Sabha nominations and Presidential election method.
Federation with a Strong Centre & Residuary Powers|Canadian Constitution|Centre appoints State Governors and retains residuary legislative power.
Concurrent List & Joint Sitting of Parliament|Australian Constitution|Also inspired freedom of trade and commerce under Art. 301.
Fundamental Duties & Five-Year Planning Ideals|Soviet (USSR) Constitution|Social, economic and political justice ideals in Preamble came from USSR.
Republic & Liberty-Equality-Fraternity Ideals|French Constitution|Rooted in the 1789 French Revolution's political philosophy.
Constitutional Amendment Procedure & RS Election|South African Constitution|Governs special majority amendments under Article 368.`,
  },
  // 8. Indian Mountain Passes & Peaks (18)
  {
    sec: 'gk',
    sub: 'Geography & Economy',
    catLabel: 'Indian States & Union Territories',
    stemTpl: 'In which State or Union Territory is the strategic mountain pass or peak <strong>{E}</strong> situated?',
    rows: `Nathu La Pass|Sikkim|Connects Sikkim with Tibet's Chumbi Valley along the historic Silk Route.
Jelep La Pass|Sikkim|High mountain pass connecting Kalimpong/Sikkim with Lhasa via Chumbi Valley.
Shipki La Pass|Himachal Pradesh|Sutlej River enters India from Tibet through this Kinnaur pass.
Rohtang Pass|Himachal Pradesh|Links Kullu Valley with Lahaul and Spiti; bypassed by the Atal Tunnel.
Bara-lacha la Pass|Himachal Pradesh|High Zanskar-range pass along the Leh–Manali Highway.
Lipulekh Pass|Uttarakhand|Tri-junction pass near India, Nepal and Tibet used for Kailash Mansarovar Yatra.
Mana Pass (Dungri La)|Uttarakhand|Located in the Nanda Devi Biosphere Reserve on the Indo-Tibetan border.
Bomdi La Pass|Arunachal Pradesh|Connects West Kameng district with Tawang and Lhasa.
Diphu Pass|Arunachal Pradesh|Strategic tri-junction pass between India, China and Myanmar.
Sela Pass & Sela Tunnel|Arunachal Pradesh|Provides all-weather connectivity to Tawang at 13,700 feet.
Zoji La Pass|Ladakh|High Himalayan pass on NH-1 connecting Sonamarg (J&K) with Dras and Kargil.
Khardung La Pass|Ladakh|High motorable pass north of Leh linking Indus valley with Shyok/Nubra valleys.
Palakkad Gap (Palghat)|Kerala|Major low break in the Western Ghats linking Coimbatore and Palakkad.
Thal Ghat (Kasara Ghat)|Maharashtra|Western Ghats pass carrying road and rail routes between Mumbai and Nashik.
Bhor Ghat|Maharashtra|Connects Mumbai and Pune across the Sahyadri escarpment.
Guru Shikhar (1,722 m)|Rajasthan|Highest peak of the ancient Aravalli Range at Mount Abu.
Nanda Devi (7,816 m)|Uttarakhand|Highest mountain peak located entirely within India's undisputed territory.
Kangchenjunga (8,586 m)|Sikkim|Third-highest mountain in the world on the Sikkim–Nepal border.`,
  },
  // 9. Indian River Origins (18)
  {
    sec: 'gk',
    sub: 'Geography & Economy',
    catLabel: 'River Source Regions',
    stemTpl: 'Where does the major Indian river <strong>{E}</strong> originate?',
    rows: `Godavari (Dakshin Ganga)|Trimbakeshwar (Nashik, Maharashtra)|Longest peninsular river (1,465 km) draining into the Bay of Bengal.
Krishna River|Mahabaleshwar (Western Ghats, Maharashtra)|Second-longest east-flowing peninsular river; tributaries include Bhima & Tungabhadra.
Kaveri (Cauvery) River|Talakaveri (Brahmagiri Hills, Karnataka)|Fed by both Southwest and Northeast monsoons, making it nearly perennial.
Narmada River|Amarkantak Plateau (Madhya Pradesh)|Largest west-flowing peninsular river flowing through a rift valley to Arabian Sea.
Mahanadi River|Sihawa Hills (Dhamtari, Chhattisgarh)|Forms a fertile delta in Odisha and hosts the Hirakud Dam.
Ganga (as Bhagirathi)|Gangotri Glacier (Gomukh, Uttarakhand)|Becomes Ganga after Bhagirathi meets Alaknanda at Devprayag.
Yamuna River|Yamunotri Glacier (Bandarpunch, Uttarakhand)|Longest tributary of the Ganga (1,376 km), joining it at Prayagraj.
Brahmaputra (Yarlung Tsangpo)|Chemayungdung / Angsi Glacier (Tibet)|Enters Arunachal Pradesh as Siang/Dihang and enters Bangladesh as Jamuna.
Tapti (Tapi) River|Multai (Betul district, Madhya Pradesh)|Flows westwards through a rift valley south of Satpura into Gulf of Khambhat.
Luni River|Pushkar Valley (Aravalli Range, Ajmer)|Largest river of the Thar Desert; exhibits inland drainage into Rann of Kutch.
Son River|Amarkantak Plateau (near Narmada source)|Major south-bank tributary of the Ganga flowing northeastward to Patna.
Damodar River|Chota Nagpur Plateau (Palamau, Jharkhand)|Joins Hooghly in West Bengal; site of India's first multipurpose DVC project (1948).
Mahi River|Vindhya Range (Dhar, Madhya Pradesh)|Only river in India that crosses the Tropic of Cancer twice.
Subarnarekha River|Ranchi Plateau (Nagri, Jharkhand)|Flows independently through Jharkhand, West Bengal and Odisha into Bay of Bengal.
Periyar River|Sivagiri Hills (Western Ghats, Kerala)|Longest river of Kerala ('Lifeline of Kerala'); hosts Idukki Arch Dam.
Chambal River|Janapav Hills (Vindhya Range, Indore)|Famous for deep badland ravines and Gharial sanctuary before joining Yamuna.
Ghaghara (Karnali) River|Mapchachungo Glacier (near Mansarovar)|Largest tributary of the Ganga by water volume.
Kosi River ('Sorrow of Bihar')|Gosainthan / Sun Kosi (Nepal Himalayas)|Notorious for shifting alluvial channels across northern Bihar.`,
  },
  // 10. National Parks & Biosphere Reserves (18)
  {
    sec: 'gk',
    sub: 'Geography & Economy',
    catLabel: 'Indian Wildlife States',
    stemTpl: 'Which Indian State is home to the renowned <strong>{E}</strong>?',
    rows: `Kaziranga National Park|Assam|UNESCO site holding two-thirds of the world's greater one-horned rhinoceroses.
Jim Corbett National Park|Uttarakhand|India's first national park (1936, Hailey NP) and launch site of Project Tiger (1973).
Sundarbans National Park|West Bengal|World's largest estuarine mangrove forest and Royal Bengal Tiger habitat.
Gir National Park|Gujarat|Sole natural wild habitat of the Asiatic Lion (Panthera leo persica).
Keibul Lamjao National Park|Manipur|World's only floating national park (phumdis) on Loktak Lake, protecting Sangai deer.
Silent Valley National Park|Kerala|Preserves undisturbed tropical evergreen rainforest in the Nilgiri Hills.
Bandipur National Park|Karnataka|Core tiger reserve forming part of the Nilgiri Biosphere Reserve.
Simlipal Biosphere Reserve|Odisha|Located in Mayurbhanj; renowned for rare pseudo-melanistic tigers.
Ranthambore National Park|Rajasthan|Located at the junction of Aravalli and Vindhya ranges in Sawai Madhopur.
Kanha National Park|Madhya Pradesh|Saved the hard-ground Barasingha (swamp deer) from extinction.
Namdapha National Park|Arunachal Pradesh|Easternmost tiger reserve harbouring four big cat species.
Pin Valley National Park|Himachal Pradesh|Cold desert park in Spiti Valley protecting snow leopards and ibex.
Bhitarakanika National Park|Odisha|Second-largest mangrove ecosystem in India, famous for saltwater crocodiles.
Velavadar Blackbuck National Park|Gujarat|Bhal grassland sanctuary protecting the Indian blackbuck and lesser florican.
Khangchendzonga National Park|Sikkim|India's only 'Mixed' UNESCO World Heritage Site (natural and cultural).
Manas National Park|Assam|Transboundary Himalayan foothill reserve along the Manas River; golden langur habitat.
Nokrek Biosphere Reserve|Meghalaya|Located in the Garo Hills; protects wild citrus gene pool and red pandas.
Great Himalayan National Park|Himachal Pradesh|UNESCO site in Kullu district protecting western tragopan and snow leopard.`,
  },
  // 11. Economy & Financial Institutions (18)
  {
    sec: 'gk',
    sub: 'Geography & Economy',
    catLabel: 'Economic Milestones & Years',
    stemTpl: 'In which year was the landmark Indian economic institution or reform <strong>{E}</strong> established or launched?',
    rows: `Reserve Bank of India (RBI) Establishment|1935|Commenced operations on 1 April 1935 under the RBI Act, 1934.
Nationalisation of RBI|1949|Transferred to public ownership on 1 January 1949 after independence.
First Bank Nationalisation (14 Major Banks)|1969|Implemented on 19 July 1969 for banks with deposits of Rs 50 crore or more.
Regional Rural Banks (RRBs) Launch|1975|First five RRBs (led by Prathama Bank) were founded on 2 October 1975.
NABARD Establishment|1982|Created on 12 July 1982 on B. Sivaraman Committee recommendation for rural credit.
SIDBI (Small Industries Dev. Bank) Setup|1990|Set up in Lucknow as the apex financial institution for MSMEs.
New Economic Policy (LPG Reforms)|1991|Liberalisation, Privatisation & Globalisation initiated during the 1991 BoP crisis.
SEBI Statutory Status (SEBI Act)|1992|Securities market regulator vested with statutory powers on 30 January 1992.
MGNREGA (Rural Employment Guarantee Act)|2005|Enacted in August 2005 guaranteeing 100 days of unskilled wage employment.
Pradhan Mantri Jan Dhan Yojana (PMJDY)|2014|Flagship financial inclusion mission launched on 28 August 2014.
NITI Aayog Formation|2015|Replaced the Planning Commission on 1 January 2015 to foster cooperative federalism.
Insolvency and Bankruptcy Code (IBC)|2016|Unified time-bound corporate insolvency framework under IBBI and NCLT.
Goods and Services Tax (GST) Rollout|2017|Implemented nationwide on 1 July 2017 subsuming cascading indirect taxes.
15th Finance Commission Award Period Start|2021|Chaired by N.K. Singh covering 2021–26 with 41% vertical devolution to States.
Open Network for Digital Commerce (ONDC) Incorporation|2021|Non-profit open protocol unbundling e-commerce across India.
National Logistics Policy (NLP) Launch|2022|Aimed at reducing India's logistics cost to single digits of GDP.
16th Finance Commission Constitution|2023|Constituted on 31 December 2023 under Dr. Arvind Panagariya for 2026–31.
Unified Lending Interface (ULI) RBI Pilot Expansion|2024|Frictionless digital credit platform analogous to UPI for farmers & MSMEs.`,
  },
  // 12. World Geography: Straits, Canals & Deserts (18)
  {
    sec: 'gk',
    sub: 'Geography & Economy',
    catLabel: 'World Water Bodies & Straits',
    stemTpl: 'Which two water bodies are linked by the strategic waterway <strong>{E}</strong>?',
    rows: `Strait of Malacca|Andaman Sea and South China Sea|Separates Malay Peninsula and Sumatra; vital East Asian maritime chokepoint.
Strait of Hormuz|Persian Gulf and Gulf of Oman|Separates Iran from Oman/UAE; handles roughly a fifth of global petroleum.
Bab-el-Mandeb|Red Sea and Gulf of Aden|Separates Yemen (Arabia) and Djibouti/Eritrea (Horn of Africa).
Strait of Gibraltar|Atlantic Ocean and Mediterranean Sea|Separates southern Spain from northern Morocco.
Bering Strait|Arctic Ocean (Chukchi Sea) and Bering Sea|Separates Russia and Alaska near the International Date Line.
Bosphorus Strait|Black Sea and Sea of Marmara|Divides European and Asian sides of Istanbul in Turkey.
Palk Strait|Bay of Bengal and Gulf of Mannar|Shallow strait separating Tamil Nadu (India) from Jaffna (Sri Lanka).
Strait of Dover|English Channel and North Sea|Narrowest section separating Great Britain and France.
Suez Canal (Egypt, 1869)|Mediterranean Sea and Red Sea|Lock-free 193-km artificial canal cutting Europe–Asia voyage distance.
Panama Canal (1914)|Caribbean Sea (Atlantic) and Pacific Ocean|82-km lock-system waterway crossing the Isthmus of Panama.
Cook Strait|Tasman Sea and South Pacific Ocean|Separates the North and South Islands of New Zealand.
Davis Strait|Baffin Bay and Labrador Sea (Atlantic)|Lies between Greenland and Nunavut's Baffin Island in Canada.
Strait of Tartary|Sea of Okhotsk and Sea of Japan|Separates Sakhalin Island from mainland eastern Russia.
Kerch Strait|Black Sea and Sea of Azov|Separates the Crimean Peninsula from mainland Russia's Taman Peninsula.
Bass Strait|Tasman Sea and Great Australian Bight|Separates Tasmania from mainland southern Australia.
Dardanelles Strait|Sea of Marmara and Aegean Sea|Part of the Turkish Straits linking Black Sea shipping to the Mediterranean.
Yucatan Channel|Gulf of Mexico and Caribbean Sea|Lies between Mexico's Yucatan Peninsula and western Cuba.
Torres Strait|Coral Sea and Arafura Sea|Separates northern Australia (Cape York) from Papua New Guinea.`,
  },
  // 13. International Organisations HQ (18)
  {
    sec: 'gk',
    sub: 'International Organisations',
    catLabel: 'Headquarters Cities',
    stemTpl: 'Where is the permanent headquarters of <strong>{E}</strong> situated?',
    rows: `United Nations (UN Secretariat & Security Council)|New York (USA)|Principal organs except the ICJ sit in Manhattan, New York.
International Court of Justice (ICJ)|The Hague (Netherlands)|Sits at the Peace Palace; adjudicates inter-state legal disputes.
World Health Organization (WHO)|Geneva (Switzerland)|UN specialised agency for global health founded on 7 April 1948.
International Labour Organization (ILO)|Geneva (Switzerland)|Tripartite UN agency founded in 1919 under the Treaty of Versailles.
UNESCO|Paris (France)|Promotes international cooperation in education, science and culture.
International Monetary Fund (IMF) & World Bank|Washington, D.C. (USA)|Twin Bretton Woods institutions established in 1944–45.
Food and Agriculture Organization (FAO)|Rome (Italy)|Leads global hunger eradication and food security metrics.
International Atomic Energy Agency (IAEA)|Vienna (Austria)|Independent nuclear safeguards and peaceful atomic energy body.
SAARC Secretariat|Kathmandu (Nepal)|Established in 1987 following the 1985 Dhaka founding summit.
ASEAN Secretariat|Jakarta (Indonesia)|Supports the 10-member Southeast Asian regional bloc (1967 Bangkok Decl.).
Shanghai Cooperation Organisation (SCO)|Beijing (China)|Eurasian security and economic group; India joined as full member in 2017.
BRICS New Development Bank (NDB)|Shanghai (China)|Multilateral bank launched by BRICS nations to finance infrastructure.
Asian Development Bank (ADB)|Manila (Philippines)|Regional development lender operating from Mandaluyong, Metro Manila.
Interpol (ICPO)|Lyon (France)|Global police coordination network linking 196 member countries.
International Maritime Organization (IMO)|London (United Kingdom)|UN agency setting global shipping safety and emission rules.
United Nations Environment Programme (UNEP)|Nairobi (Kenya)|Only major UN programme headquartered in the Global South (1972).
International Solar Alliance (ISA)|Gurugram (India)|Co-founded by India and France at COP21; India's first treaty-based HQ.
NATO (North Atlantic Treaty Organization)|Brussels (Belgium)|Transatlantic collective defence alliance founded in 1949.`,
  },
  // 14. International Organisations & Conventions (18)
  {
    sec: 'gk',
    sub: 'International Organisations',
    catLabel: 'International Groupings & Treaties',
    stemTpl: 'Which international grouping or multilateral convention is uniquely defined by <strong>{E}</strong>?',
    rows: `Admission of the African Union as permanent member (New Delhi 2023)|G20|Expanded from 19 countries + EU to include the 55-nation African Union.
Indo-Pacific strategic dialogue of India, USA, Japan & Australia|QUAD|Coordinates maritime security, critical tech and resilient supply chains.
1997 Bangkok Declaration linking Bay of Bengal states|BIMSTEC|Connects South Asia (ex-Pakistan/Maldives) with Myanmar and Thailand.
Collective defence pledge under Article 5 of 1949 Washington Treaty|NATO|Attack on one member is treated as an attack on all; Sweden joined in 2024.
West Asian cooperation forum of India, Israel, UAE & USA|I2U2 Grouping|Focuses on joint food, water, space and clean-energy investments.
1971 treaty conserving wetlands of international importance|Ramsar Convention|Adopted in Ramsar, Iran; India hosts over 85 designated Ramsar wetlands.
1987 treaty phasing out ozone-depleting CFCs & halons|Montreal Protocol|Universally ratified; extended to HFCs via the 2016 Kigali Amendment.
1995 Marrakesh Agreement replacing GATT|World Trade Organization (WTO)|Rules-based multilateral trading system with Dispute Settlement Body.
Vienna-based cartel coordinating petroleum policies since 1960|OPEC|Founded at Baghdad Conference by Iran, Iraq, Kuwait, Saudi Arabia & Venezuela.
Paris-based watchdog maintaining Grey & Black Lists against terror financing|FATF|Sets global AML/CFT standards across jurisdictions.
Eight-nation Arctic Council (where India holds Observer status)|Arctic Council|Established via the 1996 Ottawa Declaration for polar governance.
Coalition for Disaster Resilient Infrastructure (CDRI) launched by India (2019)|CDRI|Headquartered in New Delhi to climate-proof critical infrastructure.
1973 Washington Convention regulating endangered wildlife trade|CITES|Classifies threatened species under Appendices I, II and III.
1992 Rio Earth Summit treaty stabilising greenhouse concentrations|UNFCCC|Parent treaty for annual COP summits including Kyoto and Paris Agreements.
Asian Infrastructure Investment Bank (AIIB) multilateral lender|AIIB|Headquartered in Beijing; India is its second-largest shareholder after China.
East Asia Summit (EAS) leader-led forum|East Asia Summit|Comprises 10 ASEAN states plus 8 dialogue partners including India.
Indian Ocean Rim Association (IORA) secretariat in Ebene (Mauritius)|IORA|Promotes blue economy and maritime safety across 23 Indian Ocean states.
International Criminal Court (ICC) established by 1998 Rome Statute|ICC|Tries individuals for genocide and war crimes; India is not a State Party.`,
  },
  // 15. General Science: Biology & Health (18)
  {
    sec: 'gk',
    sub: 'General Science',
    catLabel: 'Vitamins, Pathogens & Human Biology',
    stemTpl: 'Which vitamin, mineral, or pathogen is directly responsible for <strong>{E}</strong>?',
    rows: `Scurvy (bleeding gums & poor wound healing)|Vitamin C (Ascorbic Acid)|Water-soluble vitamin essential for collagen cross-linking.
Rickets in children & Osteomalacia in adults|Vitamin D (Calciferol)|Synthesised in skin under UV-B exposure; regulates calcium homeostasis.
Beriberi (peripheral neuropathy & heart failure)|Vitamin B1 (Thiamine)|Coenzyme vital for carbohydrate oxidation and nerve conduction.
Night Blindness (Nyctalopia) & Xerophthalmia|Vitamin A (Retinol)|Precursor of rhodopsin photopigment in retinal rod cells.
Megaloblastic / Pernicious Anaemia|Vitamin B12 (Cyanocobalamin)|Cobalt-containing vitamin needed for DNA synthesis and RBC maturation.
Delayed Blood Clotting & Haemorrhage|Vitamin K (Phylloquinone)|Required by liver for synthesising clotting factors II, VII, IX and X.
Pellagra (Dermatitis, Diarrhoea, Dementia)|Vitamin B3 (Niacin)|Key precursor of NAD+/NADP+ cellular electron carriers.
Endemic Goitre (Thyroid Enlargement)|Iodine deficiency|Necessary trace element for thyroxine (T3/T4) hormone synthesis.
Malaria (periodic chills & high fever)|Plasmodium (Protozoa)|Transmitted by female Anopheles mosquitoes; affects RBCs and liver.
Tuberculosis (pulmonary bacterial infection)|Mycobacterium tuberculosis|Prevented in infants by BCG vaccine and treated via DOTS therapy.
Dengue (breakbone fever & low platelets)|Flavivirus (via Aedes aegypti)|Day-biting mosquito vector breeding in clean stagnant water.
Typhoid Fever (enteric fever)|Salmonella enterica serovar Typhi|Diagnosed using the Widal serological agglutination test.
Kala-azar (Visceral Leishmaniasis)|Leishmania donovani (via Sandfly)|Protozoan infection targeted for elimination across eastern India.
Sleeping Sickness (African Trypanosomiasis)|Trypanosoma brucei (via Tsetse fly)|Flagellated protozoan invading the central nervous system.
Cholera (acute watery diarrhoea)|Vibrio cholerae (Bacterium)|Comma-shaped bacterium managed urgently with Oral Rehydration Solution (ORS).
Rabies (Hydrophobia)|Lyssavirus (RNA Virus)|Fatal neurotropic viral infection prevented by post-exposure vaccination.
Anaemia due to impaired haemoglobin oxygen binding|Iron (Fe) deficiency|Haemoglobin's central haem porphyrin ring binds oxygen via ferrous iron (Fe2+).
Kwashiorkor (oedema & stunted growth in children)|Severe Protein deficiency|Distinct from Marasmus, which involves overall calorie-protein starvation.`,
  },
  // 16. General Science: Physics & Chemistry (18)
  {
    sec: 'gk',
    sub: 'General Science',
    catLabel: 'SI Units & Chemical Names',
    stemTpl: 'Identify the standard SI unit or exact chemical identity of <strong>{E}</strong>:',
    rows: `Electrical Resistance|Ohm (Ω)|Defined as 1 volt per ampere under Ohm's Law.
Electric Charge|Coulomb (C)|Quantity of charge transported by 1 ampere in 1 second.
Wave Frequency|Hertz (Hz)|Cycles per second (s^-1).
Luminous Intensity|Candela (cd)|One of the seven fundamental SI base units.
Magnetic Flux|Weber (Wb)|Magnetic flux density is measured in Tesla (Wb/m^2).
Radioactive Activity|Becquerel (Bq)|One nuclear decay per second.
Optical Power of a Lens|Dioptre (D)|Reciprocal of focal length in metres (1/f).
Pressure (Stress)|Pascal (Pa)|One newton per square metre (N/m^2).
Washing Soda|Sodium Carbonate Decahydrate (Na2CO3·10H2O)|Used in glassmaking and removing permanent water hardness.
Baking Soda|Sodium Bicarbonate (NaHCO3)|Amphoteric mild base used in leavening and soda-acid extinguishers.
Plaster of Paris (POP)|Calcium Sulphate Hemihydrate (CaSO4·½H2O)|Produced by controlled heating of gypsum at 373 K.
Heavy Water (Nuclear Moderator)|Deuterium Oxide (D2O)|Slows down fast neutrons in pressurised heavy water reactors (PHWRs).
Bleaching Powder|Calcium Oxychloride (CaOCl2)|Prepared by passing chlorine gas over dry slaked lime.
Blue Vitriol|Copper Sulphate Pentahydrate (CuSO4·5H2O)|Used as an agricultural fungicide and in electroplating.
Quicklime|Calcium Oxide (CaO)|Reacts exothermically with water to yield slaked lime Ca(OH)2.
Dry Ice|Solid Carbon Dioxide (CO2)|Sublimes directly from solid to gas at atmospheric pressure.
Vinegar (4–8% aqueous solution)|Acetic (Ethanoic) Acid (CH3COOH)|Weak carboxylic acid produced via ethanol fermentation.
Laughing Gas (medical anaesthetic)|Nitrous Oxide (N2O)|Also acts as a potent long-lived greenhouse gas.`,
  },
  // 17. Awards, Literature & Heritage (18)
  {
    sec: 'gk',
    sub: 'Awards, Sports & Books',
    catLabel: 'Authors & Award Laureates',
    stemTpl: 'Who authored the landmark book or received the distinction <strong>{E}</strong>?',
    rows: `Bharat Ratna 2024 (Father of Indian Green Revolution)|M.S. Swaminathan|Honoured posthumously alongside Karpoori Thakur, L.K. Advani, P.V. Narasimha Rao & Charan Singh.
First Asian Nobel Laureate (Literature, 1913)|Rabindranath Tagore|Honoured for the English prose-poem collection 'Gitanjali'.
First Woman Bharat Ratna Awardee (1971)|Indira Gandhi|Conferred following the 1971 war victory.
International Booker Prize 2022 ('Tomb of Sand')|Geetanjali Shree|Hindi novel 'Ret Samadhi' translated by Daisy Rockwell.
Wings of Fire (Autobiography)|Dr. A.P.J. Abdul Kalam|Co-authored with Arun Tiwari; chronicles India's space and missile journeys.
The Discovery of India (1946)|Jawaharlal Nehru|Composed during imprisonment at Ahmednagar Fort (1942–46).
The Story of My Experiments with Truth|Mahatma Gandhi|Originally serialised in Gujarati ('Satyana Prayogo') and translated by Mahadev Desai.
Gulamgiri (Slavery, 1873)|Jyotirao Phule|Critique of caste hierarchy dedicated to American anti-slavery abolitionists.
Satyarth Prakash (Light of Truth, 1875)|Swami Dayananda Saraswati|Foundational Hindi philosophical text of Arya Samaj.
54th Dadasaheb Phalke Award (for 2022, presented 2024)|Mithun Chakraborty|India's highest cinema honour; Waheeda Rehman won the 53rd award.
Nobel Peace Prize 2024|Nihon Hidankyo|Japanese confederation of Hiroshima & Nagasaki atomic bomb survivors.
First Jnanpith Awardee (1965)|G. Sankara Kurup|Malayalam poet honoured for 'Odakkuzhal' (The Bamboo Flute).
Nobel Prize in Physics 1930 (Scattering of Light)|Sir C.V. Raman|Discovered the Raman Effect on 28 February 1928 (National Science Day).
First Indian Individual Olympic Gold Medallist (2008)|Abhinav Bindra|Won the men's 10m Air Rifle event at Beijing 2008.
Anandamath (1882, containing 'Vande Mataram')|Bankim Chandra Chatterjee|Set against the Sannyasi-Fakir rebellion in 18th-century Bengal.
Godaan (The Gift of a Cow, 1936)|Munshi Premchand|Classic Hindi realist novel depicting rural agrarian debt.
Poverty and Un-British Rule in India (1901)|Dadabhai Naoroji|Formulated the Drain of Wealth critique of colonial extraction.
Annihilation of Caste (1936)|Dr. B.R. Ambedkar|Prepared as a presidential address for Jat-Pat Todak Mandal of Lahore.`,
  },
  // 18. Sports & Current Affairs (18)
  {
    sec: 'gk',
    sub: 'Sports & Current Affairs',
    catLabel: 'Sports, Space & Legal Milestones',
    stemTpl: 'Which discipline, space landmark, or national milestone is associated with <strong>{E}</strong>?',
    rows: `Thomas Cup & Uber Cup|Badminton|India lifted its maiden Men's Thomas Cup title in Bangkok in 2022.
Durand Cup & Santosh Trophy|Football|Durand Cup (1888) is Asia's oldest football tournament.
Irani Cup & Syed Mushtaq Ali Trophy|Cricket|Premier Indian domestic red-ball and T20 competitions.
Beighton Cup & Sultan Azlan Shah Cup|Field Hockey|Beighton Cup (1895) is among the oldest hockey tournaments globally.
Ryder Cup & Solheim Cup|Golf|Biennial Europe vs USA team competitions.
Davis Cup & Billie Jean King Cup|Lawn Tennis|Premier international men's and women's national team tennis events.
Aditya-L1 Mission (PSLV-C57)|Sun-Earth Lagrange Point L1|India's first dedicated solar observatory positioned ~1.5 million km from Earth.
Chandrayaan-3 Touchdown Site ('Shiv Shakti Point')|Lunar South Polar Region|23 August (2023 landing date) is celebrated annually as National Space Day.
Bharatiya Nyaya Sanhita (BNS), 2023|Replaced Indian Penal Code (IPC), 1860|Took effect on 1 July 2024 alongside BNSS and BSA.
Manu Bhaker at Paris 2024 Olympics|10m Air Pistol Shooting (2 Bronze Medals)|First post-independence Indian athlete to win two medals in one Olympic Games.
FIDE World Chess Champion 2024|D. Gukesh (Youngest Champion at 18)|Defeated Ding Liren in Singapore in December 2024.
ISRO SpaDeX Mission (Jan 2025)|Autonomous Space Docking Experiment|Made India the 4th country globally to dock two satellites in orbit.
ICC Men's T20 World Cup 2024 Winner|India (Barbados Final vs South Africa)|India won undefeated to end an 11-year ICC trophy wait.
NISAR Mission (joint NASA-ISRO)|Dual-Frequency Synthetic Aperture Radar Satellite|Maps Earth's crust, ice sheets and ecosystems every 12 days.
Namo Drone Didi Scheme|Agricultural Drones for Women SHGs|Provides 15,000+ drones to Women Self-Help Groups for nano-fertiliser spraying.
PM Surya Ghar: Muft Bijli Yojana|Rooftop Solar (up to 300 free units/month)|Targets 1 crore households with capital subsidies.
One Nation One Subscription (ONOS)|Unified National Access to International Research Journals|Approved by Union Cabinet for government higher-education institutions.
Major Dhyan Chand Khel Ratna (2024, announced Jan 2025)|D. Gukesh, Manu Bhaker, Harmanpreet Singh & Praveen Kumar|Recognised stellar Olympic, Paralympic and World Chess performances.`,
  },
  // 19. Analytical Polity (18 - Medium)
  {
    sec: 'gk',
    sub: 'Constitution & Polity',
    catLabel: 'Writs & Parliamentary Procedures',
    stemTpl: 'Which specific constitutional writ or parliamentary instrument corresponds to <strong>{E}</strong>?',
    rows: `Habeas Corpus ('To have the body of')|Order producing an illegally detained person before court|Unique among writs in being issuable against both State and private individuals.
Mandamus ('We command')|Command directing a public authority to perform a legal duty|Cannot be issued against the President, Governors or private non-duty persons.
Certiorari ('To be certified')|Quashes an existing order of a lower court/tribunal|Issued both preventively and curatively for jurisdictional excess or error of law.
Prohibition ('To forbid')|Stops an ongoing lower court proceeding exceeding jurisdiction|Issued solely against judicial/quasi-judicial bodies before final order.
Quo-Warranto ('By what authority')|Inquires into legality of a person's claim to public office|Can be sought by any interested citizen, not solely the aggrieved person.
Zero Hour in Parliament|Informal unlisted period right after Question Hour|Allows MPs to raise urgent matters of public importance without prior 10-day notice.
Adjournment Motion|Interrupts normal House business for urgent public matter|Requires 50 members' support in Lok Sabha; carries an element of censure.
Privilege Motion|Notice against a Minister for withholding/distorting facts|Guards collective and individual parliamentary immunities under Art. 105.
Policy Cut Motion|Proposes reducing a Demand for Grant to Re 1|Signifies fundamental disapproval of the underlying government policy.
Token Cut Motion|Proposes reducing a Demand for Grant by Rs 100|Used to ventilate a specific administrative grievance.
Pro-tem Speaker|Temporary presiding officer of newly elected Lok Sabha|Administers oaths to new MPs and conducts election of the regular Speaker.
Guillotine in Budget Voting|Putting all remaining Demands for Grants to vote at once|Applied on the final allotted day regardless of pending discussion.
Starred Question (Oral Answer)|Receives oral reply in Parliament allowing supplementary questions|Marked with an asterisk (*); limited to 20 questions per day in Lok Sabha.
Unstarred Question (Written Answer)|Receives written reply with no supplementary questions|Permits up to 230 questions in the daily Lok Sabha list.
Calling Attention Motion|Draws Minister's attention to urgent matter for authoritative statement|Indian parliamentary innovation introduced in 1954; involves no censure.
Censure Motion|Specific criticism of a Minister or Council of Ministers|Unlike No-Confidence Motion, it must state specific reasons and need not resign immediately.
Sine Die Adjournment|Terminating a sitting without fixing a date for next meeting|Power rests with the Presiding Officer (Speaker/Chairman), unlike prorogation.
Lame-Duck Session|Final session of existing Lok Sabha after new House is elected|Refers to outgoing members who failed to win re-election.`,
  },
  // 20. Analytical Geography & Science (18 - Medium)
  {
    sec: 'gk',
    sub: 'General Science',
    catLabel: 'Alloys, Instruments & Earth Phenomena',
    stemTpl: 'Identify the exact scientific composition, instrument role, or physical phenomenon of <strong>{E}</strong>:',
    rows: `Brass Alloy|Copper (Cu) and Zinc (Zn)|Corrosion-resistant alloy used in hardware, fittings and acoustic instruments.
Bronze Alloy|Copper (Cu) and Tin (Sn)|Historic alloy prized for statues, marine bearings and bells.
Solder Alloy|Lead (Pb) and Tin (Sn)|Eutectic low-melting alloy used to bond electronic joints.
Stainless Steel|Iron, Chromium (Cr) and Nickel (Ni)|Chromium forms a self-healing passive oxide film preventing rust.
Nichrome Wire|Nickel, Chromium and Iron|High electrical resistivity and oxidation stability for heating coils.
Duralumin|Aluminium, Copper, Magnesium & Manganese|Lightweight age-hardened alloy used in aircraft fuselages.
Hygrometer|Measures atmospheric relative humidity|Compares wet-bulb/dry-bulb temperatures or capacitive moisture sensors.
Sphygmomanometer|Measures arterial systolic & diastolic blood pressure|Standard cuff instrument calibrated in millimetres of mercury (mmHg).
Anemometer|Measures wind speed and velocity|Cup-vane or ultrasonic sensor mounted at meteorological stations.
Fathometer (SONAR Echo Sounder)|Measures ocean depth via acoustic reflection|Calculates seabed depth using speed of sound in seawater (~1,500 m/s).
Lactometer|Measures specific gravity / purity of milk|Works on Archimedes' principle of buoyancy.
Pyrometer|Measures extreme furnace temperatures via thermal radiation|Operates remotely without touching molten metals.
Regur (Black Cotton Soil)|Weathering of Deccan Trap basaltic lava|High clay content retains moisture and develops deep summer cracks.
Laterite Soil|Intense tropical leaching under heavy rain & heat|Rich in iron/aluminium sesquioxides; supports cashew, tea and coffee.
El Nino Event|Abnormal warming of central/eastern equatorial Pacific|Weakens trade winds and often suppresses the Indian Southwest Monsoon.
Positive Indian Ocean Dipole (IOD)|Warmer western Indian Ocean relative to eastern|Frequently bolsters Indian monsoon rainfall even during moderate El Nino.
Kuroshio Current|Warm western boundary current in North Pacific|Flows northward past Taiwan and Japan toward the North Pacific.
Humboldt (Peru) Current|Cold upwelling current off western South America|Sustains rich anchovy fisheries along the coasts of Peru and Chile.`,
  },
];

const GK_MATCH_RAW = `
History & Freedom Struggle|Match the following Socio-Religious Reform Movements with their Founders|Brahmo Samaj:Raja Ram Mohan Roy|Arya Samaj:Swami Dayananda Saraswati|Satyashodhak Samaj:Jyotirao Phule|Prarthana Samaj:Atmaram Pandurang|All four 19th-century reform movements fought social orthodoxy and promoted modern education.
History & Freedom Struggle|Match the following Nationalist Newspapers with their Editors/Founders|Kesari:Bal Gangadhar Tilak|Young India:Mahatma Gandhi|Al-Hilal:Maulana Abul Kalam Azad|New India:Annie Besant|These periodicals mobilised public opinion during India's freedom struggle.
History & Freedom Struggle|Match the following INC Sessions with their Historic Presidents|1907 Surat:Rash Behari Ghosh|1924 Belgaum:Mahatma Gandhi|1925 Kanpur:Sarojini Naidu|1929 Lahore:Jawaharlal Nehru|Belgaum (1924) was the sole session presided by Gandhi; Kanpur (1925) had the first Indian woman president.
History & Freedom Struggle|Match the following Classical Sanskrit Works with their Authors|Mudrarakshasa:Vishakhadatta|Mrichchhakatika:Shudraka|Ratnavali:Harshavardhana|Rajatarangini:Kalhana|These texts span Mauryan statecraft drama, social comedy and Kashmir's chronicle.
History & Freedom Struggle|Match the following Peasant/Tribal Uprisings with their Leaders|Santhal Rebellion (1855):Sidhu & Kanhu Murmu|Munda Ulgulan (1899):Birsa Munda|Rampa Rebellion (1922):Alluri Sitarama Raju|Bardoli Satyagraha (1928):Vallabhbhai Patel|These movements resisted colonial revenue, forest laws and zamindari oppression.
History & Freedom Struggle|Match the following Harappan Urban Sites with their Rivers|Harappa:Ravi|Mohenjo-daro:Indus|Lothal:Bhogava|Kalibangan:Ghaggar|Indus Valley centres relied on riverine floodplains and maritime inlets.
History & Freedom Struggle|Match the following Mughal Emperors with their Tomb Locations|Babur:Kabul|Humayun:Delhi|Akbar:Sikandra (Agra)|Jahangir:Shahdara (Lahore)|Babur's body was moved from Agra to Bagh-e-Babur in Kabul according to his will.
History & Freedom Struggle|Match the following Ancient Dynasties with their Founders|Maurya Dynasty:Chandragupta Maurya|Gupta Dynasty:Sri Gupta|Imperial Chola Dynasty:Vijayalaya|Slave (Mamluk) Dynasty:Qutb-ud-din Aibak|Each founder initiated an influential imperial state in Indian history.
History & Freedom Struggle|Match the following Foreign Travellers with the Rulers they Visited|Fa-Hien (Faxian):Chandragupta II|Hiuen Tsang (Xuanzang):Harshavardhana|Niccolo de Conti:Deva Raya I|Sir Thomas Roe:Jahangir|Foreign chronicles provide essential cross-checks for Indian chronology.
History & Freedom Struggle|Match the following Classical Dances with their Home States|Bharatanatyam:Tamil Nadu|Kathakali:Kerala|Kuchipudi:Andhra Pradesh|Sattriya:Assam|Sattriya grew out of the 15th-century neo-Vaishnavite monasteries (Sattras) of Assam.
History & Freedom Struggle|Match the following Buddhist Councils with their Royal Patrons|First Council (Rajagriha):Ajatashatru|Second Council (Vaishali):Kalashoka|Third Council (Pataliputra):Ashoka|Fourth Council (Kashmir):Kanishka|The councils compiled the Tripitaka and shaped Mahayana and Theravada traditions.
History & Freedom Struggle|Match the following 1857 Revolt Centres with their Leaders|Kanpur:Nana Saheb|Lucknow:Begum Hazrat Mahal|Jhansi:Rani Lakshmibai|Jagdishpur (Arrah):Kunwar Singh|Regional commanders sustained the 1857 uprising across northern and central India.
History & Freedom Struggle|Match the following Revolutionary Events with their Years|Alipore Bomb Case:1908|Ghadar Mutiny Plan:1915|Chittagong Armoury Raid:1930|INA Red Fort Trials:1945|Revolutionary activism ran alongside mass Gandhian campaigns.
History & Freedom Struggle|Match the following Colonial Acts with their Landmark Features|Regulating Act 1773:Created Governor-General of Bengal|Charter Act 1833:Created Governor-General of India|Govt of India Act 1919:Provincial Dyarchy|Govt of India Act 1935:Provincial Autonomy & Federal Court|These British statutes reshaped colonial constitutional machinery.
History & Freedom Struggle|Match the following Maratha Confederacy Houses with their Capitals|Peshwa:Pune|Scindia:Gwalior|Holkar:Indore|Gaekwad:Baroda|The 18th-century Maratha confederacy functioned through five regional seats.
History & Freedom Struggle|Match the following Indus Valley Sites with Signature Discoveries|Mohenjo-daro:Great Bath & Bronze Dancing Girl|Lothal:Brick Tidal Dockyard|Kalibangan:Ploughed Agricultural Field|Dholavira:Three-tier City & Stone Reservoirs|Dholavira in Gujarat received UNESCO World Heritage status in 2021.
History & Freedom Struggle|Match the following Mughal/Medieval Memoirs with their Authors|Baburnama:Babur (Chagatai Turkic)|Humayun-nama:Gulbadan Begum|Akbarnama & Ain-i-Akbari:Abul Fazl|Tuzuk-i-Jahangiri:Jahangir (Persian)|Gulbadan Begum wrote Humayun-nama at Emperor Akbar's request.
History & Freedom Struggle|Match the following Social Reform Acts with their Enactment Years|Bengal Sati Regulation:1829|Hindu Widows' Remarriage Act:1856|Age of Consent Act:1891|Sarda Act (Child Marriage Restraint):1929|Reformers like Ram Mohan Roy, Vidyasagar and Malabari championed these statutes.
History & Freedom Struggle|Match the following Temple Architectural Styles with Iconic Monuments|Nagara Style:Kandariya Mahadeva (Khajuraho)|Dravida Style:Shore Temple (Mahabalipuram)|Vesara Style:Hoysaleswara Temple (Halebidu)|Kalinga Style:Konark Sun Temple|Regional temple styles differ in tower curvature (shikhara/vimana) and gateway gopurams.
History & Freedom Struggle|Match the following Peasant Movements with their Regions|Indigo Revolt (1859–60):Nadia (Bengal)|Pabna Agrarian League (1873):East Bengal|Deccan Riots (1875):Poona & Ahmednagar|Moplah Uprising (1921):Malabar (Kerala)|Oppressive indigo contracts and usurious debt sparked widespread peasant resistance.
History & Freedom Struggle|Match the following Pre-Congress Political Bodies with Founders|Indian Association (1876):Surendranath Banerjea|Poona Sarvajanik Sabha (1870):M.G. Ranade & G.V. Joshi|Madras Mahajana Sabha (1884):G. Subramania Iyer & Ananda Charlu|Bombay Presidency Association (1885):Pherozeshah Mehta & K.T. Telang|These regional associations paved the way for the first INC session in 1885.
History & Freedom Struggle|Match the following Bhakti Saints with their Traditions/Regions|Kabir:Nirguna Bhakti (Varanasi)|Mirabai:Saguna Krishna Bhakti (Mewar)|Srimanta Sankardev:Ekasarana Dharma (Assam)|Basavanna:Lingayat / Veerashaiva (Karnataka)|Bhakti poetry democratised devotion using regional vernaculars.
History & Freedom Struggle|Match the following Ancient Indian Universities with their Founders/Regions|Nalanda Mahavihara:Kumaragupta I (Bihar)|Vikramashila University:Dharmapala (Bihar)|Takshashila:Ancient Gandhara (NW India)|Valabhi University:Maitraka Dynasty (Gujarat)|Monastic centres drew international scholars from China, Korea and Tibet.
History & Freedom Struggle|Match the following Sufi Orders (Silsilas) with Pioneers in India|Chishti Silsila:Khwaja Moinuddin Chishti|Suhrawardi Silsila:Bahauddin Zakariya|Naqshbandi Silsila:Khwaja Baqi Billah|Qadiri Silsila:Shah Niamatullah / Miyan Mir|Chishti shrines at Ajmer and Delhi became major centres of spiritual music and charity.
History & Freedom Struggle|Match the following South Indian Dynasties with their Capitals|Pallavas:Kanchipuram|Imperial Cholas:Thanjavur|Early Chalukyas:Badami (Vatapi)|Kakatiyas:Warangal (Orugallu)|Peninsular kingdoms promoted temple patronage and overseas Indian Ocean trade.
History & Freedom Struggle|Match the following Social Reformers with their Initiatives|Ishwar Chandra Vidyasagar:Widow Remarriage & Girls' Schools|Pandita Ramabai:Arya Mahila Samaj & Mukti Mission|Savitribai Phule:First Girls' School in Pune (1848)|Kandukuri Veeresalingam:Telugu Social Reform Movement|19th-century reformers prioritised women's education and legal protection.
History & Freedom Struggle|Match the following Gandhian Satyagrahas with Core Causes|Champaran (1917):Indigo Tinkathia system|Ahmedabad Mill Strike (1918):Plague bonus wage dispute|Kheda Satyagraha (1918):Crop failure tax remission|Salt Satyagraha (1930):Colonial salt monopoly|Gandhi tested non-violent civil resistance in local disputes before launching national movements.
History & Freedom Struggle|Match the following Colonial Commissions with their Mandates|Hunter Commission (1882):Primary & Secondary Education|Raleigh Commission (1902):Indian Universities Reform|Sadler Commission (1917):Calcutta University & 10+2+3 model|Hartog Committee (1929):Growth & Wastage in Education|Colonial committees periodically reviewed Indian educational policy.
History & Freedom Struggle|Match the following Newspapers with their Publication Languages|Sambad Kaumudi:Bengali|Mirat-ul-Akhbar:Persian|Rast Goftar:Gujarati|Amrita Bazar Patrika:Bengali (switched to English 1878)|Amrita Bazar Patrika famously switched to English overnight to bypass the Vernacular Press Act.
History & Freedom Struggle|Match the following Vedic/Mauryan Administrative Terms with Meanings|Gavishti (Rigvedic):Search for cows / Battle|Bali (Vedic):Voluntary tribute / later tax|Sabha & Samiti:Vedic Tribal Assemblies|Sita (Mauryan):State agricultural crown land|Early pastoral terms evolved into formal fiscal categories under state formation.
Constitution & Polity|Match the following Constitutional Articles with Institutions|Article 148:Comptroller & Auditor General|Article 280:Finance Commission|Article 315:UPSC & State PSCs|Article 324:Election Commission of India|These four provisions safeguard independent constitutional oversight.
Constitution & Polity|Match the following Constitutional Amendments with Core Reforms|52nd Amendment:Anti-Defection Law|61st Amendment:Voting Age Reduced to 18|73rd Amendment:Panchayati Raj Institutions|101st Amendment:Goods & Services Tax|Each amendment introduced structural democratic or fiscal changes.
Constitution & Polity|Match the following Parliamentary Committees with their Composition|Public Accounts Committee:22 members (15 LS + 7 RS)|Estimates Committee:30 members (all Lok Sabha)|Public Undertakings Committee:22 members (15 LS + 7 RS)|Business Advisory Committee (LS):15 members chaired by Speaker|Estimates Committee contains zero Rajya Sabha members.
Constitution & Polity|Match the following Fundamental Rights Groups with Articles|Right against Exploitation:Articles 23–24|Freedom of Religion:Articles 25–28|Cultural & Educational Rights:Articles 29–30|Constitutional Remedies:Article 32|Part III guarantees six broad clusters of enforceable Fundamental Rights.
Constitution & Polity|Match the following Constitutional Parts with their Subjects|Part III:Fundamental Rights|Part IV:Directive Principles (DPSP)|Part IX:The Panchayats|Part XV:Elections|The 42nd, 73rd and 97th Amendments added Parts IVA, IX, IXA, IXB and XIVA.
Constitution & Polity|Match the following Emergency Provisions with their Articles|Article 352:National Emergency|Article 356:President's Rule in States|Article 360:Financial Emergency|Article 359:Suspension of FR Enforcement|Article 360 (Financial Emergency) has never been invoked in independent India.
Constitution & Polity|Match the following Parliamentary Motions/Procedures with Meanings|Adjournment:Suspends sitting for hours/days|Prorogation:Ends a Parliamentary session|Dissolution:Terminates Lok Sabha term|Quorum:Minimum 1/10th House strength|Only the President prorogues Parliament or dissolves the Lok Sabha.
Constitution & Polity|Match the following High Courts with their Multi-State/UT Jurisdictions|Bombay High Court:Maharashtra, Goa, DNH & DD|Guwahati High Court:Assam, Nagaland, Mizoram, Arunachal|Calcutta High Court:West Bengal & Andaman-Nicobar|Kerala High Court:Kerala & Lakshadweep|Parliament may establish a common High Court for two or more States/UTs under Art. 231.
Constitution & Polity|Match the following Panchayati/Electoral Panels with Key Ideas|Balwant Rai Mehta (1957):Three-tier Panchayati Raj|Ashok Mehta (1977):Two-tier Panchayati Raj|L.M. Singhvi (1986):Constitutional Status for PRIs|Dinesh Goswami (1990):Electoral Reforms & EVMs|L.M. Singhvi's blueprint culminated in the 73rd and 74th Amendments.
Constitution & Polity|Match the following Constitutional Commissions with Articles|NCSC (Scheduled Castes):Article 338|NCST (Scheduled Tribes):Article 338A|NCBC (Backward Classes):Article 338B|Linguistic Minorities Officer:Article 350B|Articles 338A and 338B were created by the 89th and 102nd Amendments.
Constitution & Polity|Match the following Landmark Supreme Court Verdicts with Doctrines|Kesavananda Bharati (1973):Basic Structure Doctrine|Maneka Gandhi (1978):Expanded Article 21 Due Process|S.R. Bommai (1994):Judicial Review of Art. 356|K.S. Puttaswamy (2017):Right to Privacy as Fundamental Right|Constitution Bench precedents safeguard constitutional supremacy and liberty.
Constitution & Polity|Match the following Seventh Schedule Entries with Lists|Defence & Atomic Energy:Union List|Public Order & Police:State List|Education & Forests:Concurrent List|Foreign Affairs & Railways:Union List|The 42nd Amendment shifted Education and Forests from State to Concurrent List.
Constitution & Polity|Match the following Federal Fiscal Bodies with Articles|Finance Commission:Article 280|GST Council:Article 279A|Inter-State Council:Article 263|Consolidated Fund of India:Article 266|Cooperative federalism relies on constitutional revenue-sharing and coordination councils.
Constitution & Polity|Match the following Legislative Bills with Joint Sitting & Amendment Rules|Ordinary Bill (Art. 107):Joint sitting permitted under Art. 108|Money Bill (Art. 110):RS cannot amend; 14-day limit|Constitutional Amend. Bill (Art. 368):No joint sitting allowed|Financial Bill I (Art. 117(1)):Needs President's nod; RS can amend|Joint sittings apply only to Ordinary Bills and Financial Bills, never Money or Amendment Bills.
Constitution & Polity|Match the following Special State Provisions with Articles|Article 371A:Nagaland|Article 371D:Andhra Pradesh & Telangana|Article 371F:Sikkim|Article 371G:Mizoram|Part XXI safeguards customary laws and regional administrative arrangements.
Constitution & Polity|Match the following Types of Majorities with Parliamentary Uses|Simple Majority:Ordinary Bills & No-Confidence Motion|Absolute Majority:Forming Council of Ministers|Effective Majority:Removal of Vice-President in RS|Special Majority + Half States:Amending Federal Clauses (Art. 368)|Higher thresholds protect federal structure and constitutional officers.
Constitution & Polity|Match the following DPSP Articles with Specific Directives|Article 39A:Equal Justice & Free Legal Aid|Article 43A:Workers' Participation in Management|Article 48A:Environment & Wildlife Protection|Article 51:International Peace & Security|Articles 39A, 43A and 48A were added by the 42nd Amendment Act, 1976.
Constitution & Polity|Match the following Constitutional Authorities with Appointing Heads|Chief Justice of India:President of India|Advocate General of a State:Governor of the State|State Election Commissioner:Governor of the State|Chief Information Commissioner:President on PM-led 3-member panel|Removal of State Election Commissioner follows High Court judge-like protection.
Constitution & Polity|Match the following Union-State Financial Articles with Provisions|Article 265:No tax without authority of law|Article 267:Contingency Fund of India|Article 275:Statutory Grants-in-aid to States|Article 293:Borrowing powers of State Govts|No tax can be levied or collected except by legislative authority.
Constitution & Polity|Match the following Parliamentary Officers with Historic Milestones|G.V. Mavalankar:First Speaker of Lok Sabha|M.A. Ayyangar:First Deputy Speaker of Lok Sabha|Meira Kumar:First Woman Speaker of Lok Sabha|Dr. S. Radhakrishnan:First Chairman of Rajya Sabha|G.V. Mavalankar guided early Lok Sabha conventions and procedure.
Geography & Economy|Match the following Nuclear Power Stations with their States|Kudankulam:Tamil Nadu|Tarapur:Maharashtra|Kakrapar:Gujarat|Rawatbhata:Rajasthan|Tarapur (1969) was India's earliest commercial nuclear plant.
Geography & Economy|Match the following Major Indian Seaports with their States|Kandla (Deendayal Port):Gujarat|Paradip Port:Odisha|Tuticorin (V.O. Chidambaranar):Tamil Nadu|Mormugao Port:Goa|India's 12 major ports handle the bulk of overseas cargo.
Geography & Economy|Match the following Agricultural Revolutions with Commodities|White Revolution:Milk & Dairy|Blue Revolution:Fisheries & Aquaculture|Yellow Revolution:Oilseeds|Silver Revolution:Eggs & Poultry|Operation Flood transformed India into the world's largest milk producer.
Geography & Economy|Match the following River Valley Projects with Rivers|Bhakra Nangal:Sutlej|Hirakud:Mahanadi|Nagarjuna Sagar:Krishna|Sardar Sarovar:Narmada|Hirakud is among the longest earthen dams globally.
Geography & Economy|Match the following Peninsular Mountain Peaks with Ranges|Guru Shikhar:Aravalli Range|Doddabetta:Nilgiri Hills|Anamudi:Anaimalai Hills|Dhupgarh:Satpura Range|Anamudi (2,695 m) is the highest peak of Peninsular India.
Geography & Economy|Match the following Temperate Grasslands with Continents|Prairies:North America|Pampas:South America (Argentina)|Steppes:Eurasia|Veld:South Africa|Temperate grasslands serve as major global wheat and livestock belts.
Geography & Economy|Match the following Mineral Belts with their States|Jharia & Bokaro (Coal):Jharkhand|Raniganj (Coal):West Bengal|Bailadila (Iron Ore):Chhattisgarh|Neyveli (Lignite):Tamil Nadu|Gondwana basins hold nearly 98% of India's coal reserves.
Geography & Economy|Match the following Biosphere Reserves with their States|Nokrek:Meghalaya|Pachmarhi:Madhya Pradesh|Agasthyamalai:Kerala & Tamil Nadu|Dibru-Saikhowa:Assam|India has 18 Biosphere Reserves, 12 of which belong to UNESCO's MAB network.
Geography & Economy|Match the following Deserts with Continents/Regions|Atacama:South America (Chile)|Kalahari:Southern Africa|Great Victoria:Australia|Gobi:East Asia (Mongolia/China)|Cold ocean currents and rain-shadow effects generate subtropical and continental deserts.
Geography & Economy|Match the following Active Volcanoes with Countries|Mount Etna:Italy|Mount Fuji:Japan|Krakatoa (Anak Krakatau):Indonesia|Cotopaxi:Ecuador|Ring of Fire subduction zones host most explosive stratovolcanoes.
Geography & Economy|Match the following Solar System Planets with Characteristics|Venus:Hottest planet & retrograde spin|Mars:Iron-oxide red surface|Saturn:Mean density lower than water|Jupiter:Largest planet & Great Red Spot|Inner four are rocky; outer four are gas and ice giants.
Geography & Economy|Match the following Atmospheric Layers with Key Phenomena|Troposphere:Weather & convective clouds|Stratosphere:Ozone layer & jet cruise|Mesosphere:Meteorites burn on entry|Thermosphere:Auroras & radio reflection|Stratospheric ozone absorbs harmful solar UV-B/UV-C radiation.
Geography & Economy|Match the following Five-Year Plans with Core Strategies|First Plan (1951–56):Agriculture & Harrod-Domar|Second Plan (1956–61):Heavy Industry & Mahalanobis|Fifth Plan (1974–78):Garibi Hatao & Self-Reliance|Eighth Plan (1992–97):Human Dev. & Indicative Planning|NITI Aayog replaced Five-Year Plans after the Twelfth Plan (2012–17).
Geography & Economy|Match the following Economic Curves with Relationships|Lorenz Curve:Income distribution inequality|Phillips Curve:Inflation vs Unemployment|Laffer Curve:Tax rate vs Tax revenue|Kuznets Curve:Inequality vs Per-capita income|Empirical curves guide fiscal, monetary and welfare modelling.
Geography & Economy|Match the following RBI Monetary Instruments with Roles|Repo Rate:Short-term liquidity lending to banks|Standing Deposit Facility (SDF):Collateral-free liquidity absorption|Cash Reserve Ratio (CRR):Cash held by banks with RBI|Statutory Liquidity Ratio (SLR):Liquid gold/G-secs held by banks|MPC adjusts the policy repo rate to keep CPI inflation around 4%.
Geography & Economy|Match the following Taxes with Classifications|Personal Income Tax:Direct Progressive Tax|GST:Indirect Destination-based Tax|Customs Duty:Indirect Border Tariff|Corporate Tax:Direct Tax on Company Profits|Direct tax incidence cannot be shifted to consumers.
Geography & Economy|Match the following Indian Waterfalls with Rivers/States|Jog Falls:Sharavathi (Karnataka)|Dhuandhar Falls:Narmada (Madhya Pradesh)|Hundru Falls:Subarnarekha (Jharkhand)|Dudhsagar Falls:Mandovi (Goa)|Waterfalls often mark hard-rock knickpoints or fault scarps.
Geography & Economy|Match the following Indian Tribes with Primary Regions|Toda:Nilgiris (Tamil Nadu)|Bhil:Rajasthan & Madhya Pradesh|Apatani:Ziro Valley (Arunachal Pradesh)|Jarawa:Andaman Islands|Apatani wet-rice-cum-fish terrace farming is renowned for sustainability.
Geography & Economy|Match the following Ramsar Wetlands with their States|Chilika Lake:Odisha|Keoladeo National Park:Rajasthan|Sambhar Salt Lake:Rajasthan|Kolleru Lake:Andhra Pradesh|Chilika and Keoladeo were India's first Ramsar designations in 1981.
Geography & Economy|Match the following Ocean Trenches with their Oceans|Mariana Trench:Pacific Ocean|Puerto Rico Trench:Atlantic Ocean|Sunda (Java) Trench:Indian Ocean|Molloy Deep:Arctic Ocean|Ocean trenches form at convergent oceanic subduction margins.
Geography & Economy|Match the following Indian Islands with Unique Distinctions|Majuli:Largest river island (Brahmaputra)|Barren Island:Only active volcano in India|Pamban Island:Links Rameswaram to Tamil Nadu|Abdul Kalam (Wheeler) Island:DRDO missile test range off Odisha|India's island chains span riverine, volcanic and coral formations.
Geography & Economy|Match the following National Waterways with River Stretches|NW-1:Prayagraj to Haldia (Ganga)|NW-2:Sadiya to Dhubri (Brahmaputra)|NW-3:Kollam to Kottapuram (Kerala)|NW-4:Kakinada to Puducherry (Godavari-Krishna)|IWAI promotes inland water freight to cut road logistics emissions.
Geography & Economy|Match the following Degree Channels with Separated Islands|10 Degree Channel:Andaman & Nicobar Islands|9 Degree Channel:Minicoy & Lakshadweep|8 Degree Channel:Minicoy & Maldives|Duncan Passage:South Andaman & Little Andaman|Maritime channels align closely with lines of latitude in Indian waters.
Geography & Economy|Match the following Indian Railway Zones with Headquarters|Northern Railway:New Delhi|Western Railway:Mumbai (Churchgate)|Southern Railway:Chennai|Northeast Frontier Railway:Maligaon (Guwahati)|Northern Railway serves Jammu & Kashmir rail connectivity via Firozpur division.
Geography & Economy|Match the following Cyclonic Storm Names with Ocean Basins|Typhoon:Western North Pacific|Hurricane:North Atlantic & NE Pacific|Willy-Willy:North-western Australia|Tropical Cyclone:Indian Ocean|Regional naming reflects local meteorological conventions for intense warm-core lows.
Geography & Economy|Match the following Macro/Trade Terms with Definitions|Current Account:Goods, services & remittances|Capital Account:FDI, FPI & external loans|FDI:Long-term equity with control|FPI:Short-term tradable financial securities|Balance of Payments balances current and capital flows alongside forex changes.
Geography & Economy|Match the following Indian Soil Types with Key Features|Alluvial Soil:Covers ~40% of India, potash-rich|Red & Yellow Soil:Iron diffusion in crystalline rocks|Arid Soil:Saline with subsurface kankar layer|Peaty Soil:High organic humus in marshy tracts|ICAR recognises eight major soil groups across India.
Geography & Economy|Match the following Farming & Conservation Methods with Meanings|Contour Ploughing:Ploughing along elevation lines|Terrace Farming:Cutting flat steps on hill slopes|Shelter Belts:Tree rows blocking wind erosion|Jhum Cultivation:Shifting slash-and-burn farming|Contour and terrace techniques curb topsoil runoff on Himalayan slopes.
Geography & Economy|Match the following Industrial Clusters with Specialisations|Jamshedpur:Iron & Steel (TISCO)|Surat:Diamond Cutting & Textiles|Tiruppur:Cotton Knitwear Exports|Pithampur:Automotive Manufacturing|Industrial corridors connect regional manufacturing clusters to ports.
Geography & Economy|Match the following Minerals with Leading Indian Producing States|Bauxite:Odisha|Copper Ore:Madhya Pradesh (Malanjkhand)|Uranium:Jharkhand (Jaduguda) & AP|Gold:Karnataka (Hutti)|Odisha leads India in bauxite, chromite and iron ore output.
International Organisations|Match the following UN Agencies with their Specialised Mandates|UNHCR:Refugee Protection|UNFPA:Population & Reproductive Health|UNCTAD:Trade & Development|WIPO:Intellectual Property Rights|Geneva hosts UNHCR, UNCTAD and WIPO.
International Organisations|Match the following Environmental Conventions with Regulated Hazards|Stockholm Convention:Persistent Organic Pollutants|Basel Convention:Hazardous Waste Transboundary Movement|Minamata Convention:Mercury Emissions & Use|Bonn Convention:Migratory Wildlife Conservation|Multilateral treaties target cross-border ecological threats.
International Organisations|Match the following Global Indices with Publishing Institutions|Human Development Index (HDI):UNDP|World Economic Outlook:IMF|Global Gender Gap Report:World Economic Forum|World Development Report:World Bank|Indices benchmark health, education, macroeconomic and gender outcomes.
International Organisations|Match the following Multilateral Development Banks with HQ Cities|World Bank (IBRD):Washington, D.C.|AIIB:Beijing|EBRD:London|African Development Bank:Abidjan|India borrows from and co-funds infrastructure through IBRD, ADB and AIIB.
International Organisations|Match the following Export Control Regimes with Scope|NSG:Nuclear Material & Equipment|MTCR:Missile & Unmanned Delivery Systems|Australia Group:Chemical & Biological Precursors|Wassenaar Arrangement:Conventional Arms & Dual-Use Tech|India is a member of MTCR, Australia Group and Wassenaar Arrangement.
International Organisations|Match the following Landmark Summits with Host Cities|Kyoto Protocol (1997):Kyoto (Japan)|Paris Climate Agreement (2015):Paris (France)|Bretton Woods (1944):New Hampshire (USA)|Earth Summit / Agenda 21 (1992):Rio de Janeiro (Brazil)|International conventions commonly adopt their drafting city's name.
International Organisations|Match the following UN Bodies with Headquarters Cities|IAEA:Vienna|FAO:Rome|UNESCO:Paris|ICJ:The Hague|Rome hosts FAO, WFP and IFAD as the UN food-security hub.
International Organisations|Match the following Regional Organisations with Founding Years|ASEAN:1967|SAARC:1985|BIMSTEC:1997|SCO:2001|SCO evolved out of the 1996 Shanghai Five mechanism in 2001.
General Science|Match the following Endocrine Glands with Secreted Hormones|Pancreas (Islets):Insulin|Thyroid Gland:Thyroxine|Adrenal Medulla:Adrenaline|Anterior Pituitary:Growth Hormone|Hormones act as chemical messengers transported via blood plasma.
General Science|Match the following Cell Organelles with Primary Functions|Mitochondria:Cellular Respiration & ATP|Ribosome:Protein Synthesis|Lysosome:Intracellular Digestion|Golgi Apparatus:Modification & Packaging|Lysosomes are often called suicidal bags due to hydrolytic enzymes.
General Science|Match the following Organic Acids with Natural Sources|Formic Acid:Ant & Bee Sting|Oxalic Acid:Tomato & Spinach|Tartaric Acid:Tamarind & Grapes|Lactic Acid:Curd / Sour Milk|Weak organic acids confer sourness or chemical defence.
General Science|Match the following Physics Breakthroughs with Discoverers|X-Rays:Wilhelm Roentgen|Electron:J.J. Thomson|Neutron:James Chadwick|Radium & Polonium:Marie & Pierre Curie|These discoveries between 1895 and 1932 unlocked nuclear and atomic physics.
General Science|Match the following Biological Disciplines with Study Objects|Mycology:Fungi|Phycology:Algae|Ornithology:Birds|Entomology:Insects|Systematic biology classifies organisms across kingdoms and phyla.
General Science|Match the following Blood Components/Groups with Roles|O Negative:Universal RBC Donor|AB Positive:Universal RBC Recipient|Rh Antigen:Discovered in Rhesus monkey|Thrombocytes (Platelets):Blood Clotting|Compatibility avoids fatal haemolytic agglutination during transfusions.
General Science|Match the following Optical Phenomena with Real Examples|Total Internal Reflection:Optical Fibres & Mirage|Rayleigh Scattering:Blue Colour of Clear Sky|Atmospheric Refraction:Twinkling of Stars|Thin-Film Interference:Soap Bubble Colours|Wave and ray optics explain diverse natural light effects.
General Science|Match the following Radioisotopes with Applications|Cobalt-60:Cancer Radiotherapy|Iodine-131:Thyroid Activity & Therapy|Carbon-14:Archaeological Radiocarbon Dating|Uranium-235:Nuclear Fission Reactor Fuel|Isotopes share proton count while differing in neutron number.
General Science|Match the following Synthetic/Natural Polymers with Monomers|Polythene:Ethene|PVC:Vinyl Chloride|Teflon (PTFE):Tetrafluoroethylene|Natural Rubber:Isoprene|Polymerisation links thousands of small monomers into macromolecules.
General Science|Match the following Metals with their Principal Ores|Aluminium:Bauxite|Iron:Haematite|Mercury:Cinnabar|Lead:Galena|Concentration by froth flotation or leaching precedes metal reduction.
General Science|Match the following Derived SI Quantities with Base/Unit Formulas|Force (Newton):kg·m·s^-2|Work / Energy (Joule):N·m|Power (Watt):J·s^-1|Electric Potential (Volt):J·C^-1|Dimensional analysis links mechanical and electrical quantities cleanly.
General Science|Match the following Brain Regions with Functions|Cerebrum:Memory & Voluntary Thought|Cerebellum:Posture & Motor Balance|Medulla Oblongata:Heart Rate & Breathing|Hypothalamus:Thermoregulation & Hunger|Hindbrain centres maintain vital involuntary reflexes.
General Science|Match the following Acid-Base Indicators with Colour Shifts|Phenolphthalein:Colourless in acid, pink in base|Methyl Orange:Red in acid, yellow in base|Blue Litmus:Turns red in acid|Turmeric:Turns reddish-brown in base|Indicators signal equivalence points across distinct pH ranges.
General Science|Match the following Eye Refractive Errors with Corrective Lenses|Myopia (Near-sighted):Concave Lens|Hypermetropia (Far-sighted):Convex Lens|Presbyopia:Bifocal Lens|Astigmatism:Cylindrical Lens|Corrective optics refocus light rays directly onto the retina.
General Science|Match the following Plant Hormones with Physiological Effects|Auxin:Phototropism & Cell Elongation|Gibberellin:Stem Growth & Bolting|Cytokinin:Cell Division & Leaf Retention|Abscisic Acid (ABA):Dormancy & Stomatal Closure|Ethylene is the gaseous hormone accelerating fruit ripening.
General Science|Match the following Vaccines with Prevented Diseases|BCG:Tuberculosis|OPV / IPV:Poliomyelitis|MMR:Measles, Mumps & Rubella|DPT:Diphtheria, Pertussis & Tetanus|Immunisation primes adaptive memory B and T cells.
General Science|Match the following Carbon Allotropes/Forms with Structures|Diamond:Tetrahedral sp3 Crystal|Graphite:Layered Hexagonal sp2 Sheets|Buckminsterfullerene (C60):Geodesic Cage Molecule|Graphene:Single-Atom 2D Sheet|Delocalised pi electrons make graphite and graphene conductive.
General Science|Match the following Noble Gases with Practical Uses|Helium:Cryogenic MRI Cooling & Balloons|Neon:High-voltage Glow Advertising|Argon:Inert Shielding & Bulb Filler|Xenon:Camera Flashes & Ion Thrusters|Group 18 inert gases possess filled valence shells.
General Science|Match the following Diagnostic Assays with Target Conditions|Widal Test:Typhoid Fever|ELISA:HIV / Viral Antigens|Mantoux Test:Tuberculosis Exposure|Spirometry:Pulmonary Lung Function|Rapid diagnostic accuracy guides targeted antimicrobial therapy.
General Science|Match the following Electromagnetic Waves with Applications|Microwaves:Radar & Satellite Links|Infrared Waves:Thermal Cameras & Remotes|Ultraviolet Rays:Water Purifiers & Forensics|Gamma Rays:Medical Sterilisation|All EM waves travel at speed c in vacuum regardless of wavelength.
Sports & Awards|Match the following Indian Athletes with Sports Disciplines|Neeraj Chopra:Javelin Throw|P.V. Sindhu:Badminton|Koneru Humpy:Chess|Mirabai Chanu:Weightlifting|These athletes have won Olympic or World titles for India.
Sports & Awards|Match the following Tennis Grand Slams with Court Surfaces|Wimbledon:Grass|French Open:Clay|US Open:Hard Court|Australian Open:Hard Court|Surface speed alters bounce height and rally duration.
Sports & Awards|Match the following Bilateral Military Exercises with Partner Countries|Yudh Abhyas:USA|Garuda Shakti:Indonesia|Varuna / Shakti:France|Dharma Guardian:Japan|Joint drills strengthen interoperability and humanitarian disaster response.
Sports & Awards|Match the following Gallantry & Sporting Honours with Ranks|Param Vir Chakra:Highest Wartime Gallantry Award|Ashoka Chakra:Highest Peacetime Gallantry Award|Major Dhyan Chand Khel Ratna:Highest National Sporting Honour|Dronacharya Award:Outstanding Sports Coaching|Major Somnath Sharma received India's first Param Vir Chakra posthumously (1947 Budgam).
Sports & Awards|Match the following Sports Technical Terms with Games|Gambit / Stalemate:Chess|Deuce / Let:Tennis & Badminton|Chinaman / Googly:Cricket|Scoop / Penalty Corner:Field Hockey|Mastery of rules includes domain-specific officiating terminology.
Books & Authors|Match the following Modern Indian English Novels with Authors|A Suitable Boy:Vikram Seth|The God of Small Things:Arundhati Roy|Midnight's Children:Salman Rushdie|Train to Pakistan:Khushwant Singh|Arundhati Roy and Salman Rushdie won the Booker Prize for these works.
Books & Authors|Match the following Political & Economic Classics with Authors|The Wealth of Nations:Adam Smith|Das Kapital:Karl Marx|General Theory of Employment:J.M. Keynes|Planned Economy for India:M. Visvesvaraya|M. Visvesvaraya's 1934 book pioneered systematic planning thought in India.
Books & Authors|Match the following Ancient Scientific/Literary Works with Fields|Charaka Samhita:Ayurvedic Medicine|Sushruta Samhita:Surgical Procedures|Lilavati (Bhaskara II):Mathematics|Natyashastra (Bharata Muni):Dramaturgy & Music|Classical Sanskrit texts codified empirical medicine and mathematics.
Books & Authors|Match the following Modern Political Works with Authors|India After Gandhi:Ramachandra Guha|Why I Am an Atheist:Bhagat Singh|Hind Swaraj:Mahatma Gandhi|Discovery of India (abridged) / Glimpses of World History:Jawaharlal Nehru|These works frame major ideological debates of modern India.
Current Affairs|Match the following Digital Public Infrastructure (DPI) Tools with Functions|UPI:Instant Interbank Mobile Payments|ONDC:Open E-Commerce Network|DigiLocker:Authentic Cloud Document Wallet|U-WIN:Digital Universal Immunisation Registry|DPI platforms leverage open APIs for population-scale delivery.
Current Affairs|Match the following National S&T Missions with Objectives|Gaganyaan:Indigenous Human Spaceflight|Samudrayaan (Matsya 6000):6,000m Deep Ocean Submersible|Bhashini:AI Indian Language Translation|Anusandhan NRF:National Research & Innovation Funding|These flagship missions anchor India's scientific roadmap.
Current Affairs|Match the following Recently Notified Tiger Reserves with States|Veerangana Durgavati TR:Madhya Pradesh|Guru Ghasidas-Tamor Pingla TR:Chhattisgarh|Ramgarh Vishdhari TR:Rajasthan|Ranipur TR:Uttar Pradesh|India's tiger conservation network expanded beyond 55 reserves.
Current Affairs|Match the following Supreme Court Constitution Bench Verdicts (2023–24) with Themes|Electoral Bonds Judgment (Feb 2024):Struck down anonymous bond scheme|Sub-classification Verdict (Aug 2024):Allowed SC/ST sub-categorisation|Article 370 Judgment (Dec 2023):Upheld Presidential Orders & Reorganisation|Industrial Alcohol Verdict (Oct 2024):Upheld States' regulatory/taxing power|Major Constitution Bench rulings clarified federalism and transparency norms.
Current Affairs|Match the following Classical Languages Recognised in Oct 2024 with Regions|Marathi:Maharashtra|Bengali:West Bengal|Assamese:Assam|Pali & Prakrit:Ancient Pan-Indian Heritage Texts|The Union Cabinet expanded Classical Language status from 6 to 11 languages.
`;

const GK_BUNDLES_MED_RAW = `
History & Freedom Struggle|S|Non-Cooperation Movement (1920–22)|T:Approved at Calcutta special session and ratified at Nagpur session (1920)|T:Involved boycott of British schools, courts, titles and foreign cloth|F:Continued uninterrupted until the Gandhi-Irwin Pact of 1931|Withdrawn by Gandhi in Feb 1922 following Chauri Chaura violence.
History & Freedom Struggle|S|Swadeshi Movement (1905–08)|T:Triggered by Lord Curzon's partition of Bengal in 1905|T:Spurred indigenous ventures like Bengal Chemicals and National Council of Education|F:Opposed the boycott of imported British textiles|Boycott of foreign goods was its central economic strategy.
History & Freedom Struggle|S|Government of India Act, 1935|T:Abolished dyarchy in provinces and introduced provincial autonomy|T:Provided for a Federal Court (1937) and All-India Federation framework|F:Immediately granted Purna Swaraj (complete independence) to India|Full independence arrived in August 1947.
History & Freedom Struggle|S|Cabinet Mission Plan (1946)|T:Rejected the demand for a fully sovereign partition of Pakistan|T:Proposed grouping provinces into Sections A, B and C under a weak Union|F:Was headed by Viceroy Lord Mountbatten|Headed by Secretary of State Lord Pethick-Lawrence with Cripps and Alexander.
History & Freedom Struggle|S|Indus Valley Urban Planning|T:Featured grid-pattern streets and covered brick street drainage|T:Cultivated wheat, barley and the earliest known Old World cotton|F:Relied extensively on iron ploughs and spoked war chariots|Harappan civilisation belonged to the Bronze Age before iron metallurgy.
History & Freedom Struggle|S|Ashoka's Dhamma & Rock Edicts|T:Major Rock Edict XIII records remorse over casualties in the Kalinga War|T:Inscriptions used Prakrit in Brahmi script across most of India|F:Banned all non-Buddhist sects across the Mauryan Empire|Rock Edict XII explicitly preached respect and tolerance for all sects.
History & Freedom Struggle|S|Akbar's Mansabdari System|T:Assigned dual numerical ranks of Zat (status) and Sawar (cavalry quota)|T:Mansabdars were appointed, promoted or transferred directly by the Emperor|F:Mansab ranks were automatically inherited by eldest sons|Mansabs were strictly non-hereditary and escheated upon death.
History & Freedom Struggle|S|Ryotwari Land Settlement|T:Assessed revenue directly with individual peasant cultivators (ryots)|T:Implemented primarily across Madras and Bombay Presidencies|F:Fixed the land tax permanently forever without periodic revision|Rates were periodically revised every 20 to 30 years.
History & Freedom Struggle|S|Quit India Movement (1942)|T:Launched immediately after the failure of the Cripps Mission|T:Saw parallel underground governments in Ballia, Tamluk and Satara|F:Was officially joined and endorsed by the Muslim League|Muslim League stayed aloof and opposed the Quit India call.
History & Freedom Struggle|S|Vedic Period Transition|T:Early Rigvedic economy centred on pastoral cattle wealth (Gavishti)|T:Later Vedic society expanded settled plough agriculture and iron (Krishna Ayas)|F:Rigvedic Aryans constructed monumental baked-brick cities|Urbanisation re-emerged only during the 6th-century BCE Mahajanapada era.
History & Freedom Struggle|S|Mauryan State Administration|T:Ashoka appointed Dhamma Mahamatras to propagate ethical welfare|T:Samaharta acted as chief revenue collector and Sannidhata as treasurer|F:Mauryan Empire maintained no standing army or intelligence network|Kautilya's Arthashastra details an elaborate army and espionage network.
History & Freedom Struggle|S|Chola Local Governance|T:Uttaramerur inscriptions describe Sabha elections via Kudavolai pot-tickets|T:Chola naval expeditions reached Sri Lanka and Southeast Asia (Srivijaya)|F:Cholas abolished village assemblies in favour of feudal barons|Local bodies (Ur, Sabha, Nagaram) exercised substantial autonomy.
History & Freedom Struggle|S|Dadabhai Naoroji's Drain Theory|T:Articulated systematically in 'Poverty and Un-British Rule in India'|T:Identified Home Charges, unrequited exports and official remittances as drain|F:Argued British capital inflows enriched Indian per-capita income|Naoroji demonstrated continuous unilateral transfer of wealth to Britain.
History & Freedom Struggle|S|Poona Pact (1932)|T:Replaced separate electorates for Depressed Classes under the Communal Award|T:Substantially increased reserved seats within general Hindu electorates|F:Was signed in London during the Third Round Table Conference|Signed at Yerwada Central Jail, Poona on 24 September 1932.
History & Freedom Struggle|S|Simon Commission (1927–28)|T:Consisted exclusively of seven British parliamentarians without any Indian member|T:Faced nationwide boycott by Congress, Hindu Mahasabha and Jinnah's League|F:Recommended immediate Dominion Status and abolition of British control at Centre|It rejected Dominion Status and kept Central executive irresponsible.
Constitution & Polity|S|Money Bill (Article 110)|T:Can only be introduced in Lok Sabha with prior Presidential recommendation|T:Rajya Sabha cannot reject or amend it and must return it within 14 days|F:Triggers a joint sitting if Rajya Sabha withholds approval|Article 108 excludes Money Bills from joint sittings.
Constitution & Polity|S|Preamble of the Indian Constitution|T:Declares India a Sovereign, Socialist, Secular, Democratic Republic|T:Amended only once by the 42nd Constitutional Amendment Act, 1976|F:Is directly enforceable by writ petitions independently of Articles|Preamble is non-justiciable though integral to Basic Structure.
Constitution & Polity|S|Election Commission of India (Art. 324)|T:Conducts elections to Parliament, State Assemblies, President & Vice-President|T:Functions as a multi-member body comprising CEC and Election Commissioners|F:Conducts Gram Panchayat and Municipal Corporation elections across States|Local body elections are run by State Election Commissions (Art. 243K/243ZA).
Constitution & Polity|S|Comptroller & Auditor General (CAG)|T:Audits accounts of both the Union Government and all State Governments|T:Submits Union audit reports to the President to be laid before Parliament|F:Can be removed at will by an executive order of the Prime Minister|CAG is removed only like a Supreme Court Judge on proved misbehaviour/incapacity.
Constitution & Polity|S|Governor of an Indian State|T:Appointed by the President by warrant under his hand and seal|T:Can reserve certain State bills for the consideration of the President (Art. 200)|F:Exercises constitutional power to pardon a sentence of death|Only the President can pardon a death sentence under Article 72.
Constitution & Polity|S|Rajya Sabha (Council of States)|T:Permanent House not subject to dissolution; one-third retire every two years|T:Vice-President of India serves as its ex-officio Chairman|F:Shares equal power with Lok Sabha in passing a No-Confidence Motion|No-Confidence Motion can be moved exclusively in the Lok Sabha.
Constitution & Polity|S|73rd Amendment & Panchayats|T:Mandates a three-tier structure in states with population above 20 lakh|T:Reserves at least one-third of all seats and chairperson offices for women|F:Fixes the normal term of every Panchayat at six years|Standard term is five years from the date of first meeting.
Constitution & Polity|S|Fundamental Rights vs DPSP|T:Fundamental Rights are justiciable whereas DPSPs are non-justiciable|T:Articles 20 and 21 cannot be suspended even during a National Emergency|F:Fundamental Rights carry zero reasonable restrictions|Rights under Article 19 carry explicit constitutional restrictions.
Constitution & Polity|S|Supreme Court of India|T:Original jurisdiction (Art. 131) covers federal disputes between Centre and States|T:Functions as a Court of Record (Art. 129) with contempt powers|F:Fixes the mandatory retirement age of Supreme Court judges at 62 years|Supreme Court judges retire at 65; High Court judges retire at 62.
Constitution & Polity|S|Vice-President of India|T:Elected by an electoral college of both elected and nominated MPs|T:Acts as President for a maximum of six months if a vacancy arises|F:State Legislative Assembly MLAs participate in electing the Vice-President|MLAs vote in the Presidential election, not the Vice-Presidential election.
Constitution & Polity|S|Anti-Defection Law (Tenth Schedule)|T:Applies if an elected legislator voluntarily gives up party membership|T:Disqualifies independent members if they join any political party|F:Prohibits nominated members from joining a party even within six months|Nominated members may join a political party within 6 months of taking their seat.
Constitution & Polity|S|Attorney General of India (Art. 76)|T:Enjoys the right to speak in proceedings of both Houses of Parliament|T:Is not barred from private legal practice outside Union briefs|F:Holds the right to vote inside Parliamentary House divisions|Article 88 grants speaking rights without voting rights.
Constitution & Polity|S|Writ of Mandamus|T:May be issued against public officials, corporations and inferior tribunals|T:Cannot be issued to enforce a purely private contract|F:May be issued directly against the President or State Governors|Article 361 shields the President and Governors from writ mandamus.
Constitution & Polity|S|Ordinance Power (Article 123)|T:Can be promulgated when either House of Parliament is not in session|T:Carries the same legal force as an Act subject to 6-week reassembly approval|F:Can be used to enact Constitutional Amendments under Article 368|Ordinances cannot amend the Constitution.
Constitution & Polity|S|Directive Principles (Part IV)|T:Direct the State to promote free legal aid (Art. 39A) and environment (Art. 48A)|T:Are fundamental in the governance of the country (Article 37)|F:Automatically invalidate every law passed by Parliament on their own|They are non-justiciable policy directives balanced with Part III.
Geography & Economy|S|Indian Southwest Monsoon|T:Splits into Arabian Sea and Bay of Bengal branches at the peninsula tip|T:Produces extreme orographic rainfall at Mawsynram in Meghalaya|F:Brings maximum annual rainfall to Tamil Nadu's Coromandel Coast in July|Coromandel Coast gets peak rainfall from Oct–Dec Northeast Monsoon.
Geography & Economy|S|Himalayan vs Peninsular Rivers|T:Himalayan rivers are largely perennial via snowmelt and monsoon rain|T:Peninsular rivers flow through broad, mature, graded valleys|F:All major Peninsular rivers empty into the Arabian Sea|Godavari, Krishna, Kaveri and Mahanadi empty into the Bay of Bengal.
Geography & Economy|S|Reserve Bank of India (RBI)|T:Acts as lender of last resort to scheduled commercial banks|T:Issues all currency notes except one-rupee notes and coins|F:Directly accepts retail savings deposits from individual households|RBI is the central monetary authority, not a retail bank.
Geography & Economy|S|GST Council (Article 279A)|T:Chaired by the Union Finance Minister with State Finance Ministers|T:Makes recommendations on tax rates, exemptions and thresholds|F:Passes decisions by simple 50% majority of the Union Government alone|Decisions require a 3/4th weighted majority (Centre 1/3, States 2/3).
Geography & Economy|S|Western vs Eastern Ghats|T:Western Ghats are relatively continuous and rise southward to Anamudi|T:Deccan Trap consists of layered Cretaceous basaltic lava flows|F:Eastern Ghats are taller and more continuous than Western Ghats|Eastern Ghats are lower, discontinuous and cut by major rivers.
Geography & Economy|S|Inflation & Monetary Anchoring|T:RBI targets CPI (Combined) inflation at 4% within a +/- 2% band|T:Stagflation pairs high inflation with stagnant output and joblessness|F:Cost-push inflation is caused exclusively by excess consumer demand|Cost-push arises from supply/input shocks; demand-pull from excess demand.
Geography & Economy|S|Mangrove Ecosystems in India|T:Exhibit breathing pneumatophores and viviparous seed germination|T:Sundarbans in West Bengal holds India's largest mangrove expanse|F:Grow strictly in high-altitude alpine freshwater lakes|Mangroves are halophytic intertidal coastal ecosystems.
Geography & Economy|S|Seismic Waves & Earthquakes|T:Primary (P) waves propagate through solids, liquids and gases|T:Secondary (S) waves are blocked by Earth's liquid outer core|F:Richter scale measures structural damage intensity rather than energy|Richter measures magnitude; Mercalli measures observed intensity.
Geography & Economy|S|India's Green Revolution|T:Combined HYV seeds with assured irrigation and synthetic fertilisers|T:Achieved earliest dramatic wheat gains in Punjab, Haryana and western UP|F:Eliminated regional yield disparities across rainfed eastern India at once|Rainfed tracts initially lagged behind irrigated northwestern plains.
Geography & Economy|S|Coral Reefs in India|T:Coral bleaching occurs when heat stress expels symbiotic zooxanthellae|T:Reefs span Gulf of Mannar, Andaman-Nicobar, Gulf of Kutch & Lakshadweep|F:Lakshadweep islands are formed primarily of volcanic basalt peaks|Lakshadweep consists of coral atolls and reefs.
Geography & Economy|S|Cropping Seasons in India|T:Kharif crops (rice, cotton, maize) are sown with monsoon onset|T:Rabi crops (wheat, mustard, gram) are harvested in spring|F:Zaid crops are cultivated strictly under winter snowfall|Zaid (watermelon, cucumber) is grown in the warm March–June gap.
Geography & Economy|S|Jet Streams & Indian Climate|T:Subtropical Westerly Jet shifts north of Himalayas in summer|T:Tropical Easterly Jet develops over peninsular India during monsoon|F:Strong Somali Jet weakens moisture transport into the Arabian Sea|Somali Jet accelerates cross-equatorial moisture feed toward India.
Geography & Economy|S|Fiscal & Primary Deficit|T:Fiscal deficit equals total expenditure minus non-borrowing receipts|T:Primary deficit equals fiscal deficit minus interest payments|F:Disinvestment proceeds are classified as tax revenue receipts|Disinvestment proceeds are non-debt capital receipts.
Geography & Economy|S|Priority Sector Lending (PSL)|T:Domestic commercial banks must direct 40% of ANBC to priority sectors|T:Covers agriculture, MSMEs, housing, education and renewable energy|F:Contains zero dedicated sub-target for small and marginal farmers|RBI enforces a dedicated 10% sub-target for small & marginal farmers.
Geography & Economy|S|Forest Types of India|T:Tropical evergreen forests flourish where annual rainfall exceeds 200 cm|T:Tropical moist deciduous (teak, sal) form India's largest forest biome|F:Tropical evergreen trees shed all leaves simultaneously every March|Evergreen canopies lack a synchronised leafless season.
International Organisations|S|United Nations Security Council|T:Comprises five permanent veto-holding members (USA, UK, France, Russia, China)|T:Elects ten non-permanent members for staggered two-year terms|F:Grants individual veto rights to rotating non-permanent members|Only P5 members possess the substantive veto.
International Organisations|S|SAARC Regional Grouping|T:Includes eight South Asian members after Afghanistan joined in 2007|T:Adopted the South Asian Free Trade Area (SAFTA) framework|F:Maintains its permanent Secretariat in New Delhi|SAARC Secretariat is located in Kathmandu, Nepal.
International Organisations|S|World Trade Organization (WTO)|T:Operates on Most-Favoured-Nation (MFN) and National Treatment rules|T:Resolves trade disputes through its Dispute Settlement Body|F:Operates without any Ministerial Conference|Ministerial Conference is the WTO's apex decision-making organ.
International Organisations|S|BRICS Grouping (2024–25)|T:Originally united Brazil, Russia, India, China and South Africa|T:Expanded to add Egypt, Ethiopia, Iran, UAE and Indonesia (2025)|F:Mandates every member to replace its national currency with the Euro|BRICS encourages local-currency trade rather than a single union currency.
International Organisations|S|International Court of Justice|T:Consists of 15 judges elected for nine-year terms by UNGA and UNSC|T:Judge Dalveer Bhandari of India has served consecutive terms|F:Prosecutes individual heads of state for criminal genocide charges|Individual criminal trials occur at the ICC; ICJ resolves inter-state disputes.
General Science|S|Human Heart & Circulation|T:Right ventricle pumps deoxygenated blood via pulmonary artery to lungs|T:Left ventricle possesses the thickest myocardium to pump into aorta|F:Pulmonary veins carry deoxygenated blood into the right atrium|Pulmonary veins carry oxygenated blood from lungs into the left atrium.
General Science|S|Photosynthesis Mechanism|T:Takes place inside chloroplasts containing chlorophyll pigments|T:Photolysis of water during light reactions releases oxygen gas|F:Calvin cycle (dark reaction) cannot proceed when sunlight is present|Light-independent Calvin cycle operates in the stroma during daylight using ATP/NADPH.
General Science|S|pH Scale & Acidity|T:Pure neutral water at 25°C registers pH 7.0|T:Tooth enamel corrodes when oral pH drops below 5.5|F:A solution at pH 2 is less acidic than a solution at pH 5|Because pH is negative log10[H+], pH 2 is 1,000 times more acidic than pH 5.
General Science|S|Sound vs Light Waves|T:Sound is a longitudinal mechanical wave requiring a material medium|T:Sound travels fastest in solids and slowest in gases|F:Light requires air or glass to propagate and stops in vacuum|Light is a transverse electromagnetic wave travelling fastest in vacuum.
General Science|S|Vaccines & Immunity|T:Active immunity arises when the body generates antibodies after antigen exposure|T:Colostrum delivers natural passive IgA antibodies to newborns|F:Antibiotics effectively cure viral common colds and influenza|Antibiotics target bacterial processes and do not kill viruses.
General Science|S|Spherical Mirrors|T:Concave mirrors focus parallel beams and are used in vehicle headlights|T:Convex mirrors always form virtual, erect, diminished wide-field images|F:Convex mirrors are used in solar furnaces to concentrate heat|Concave parabolic mirrors concentrate solar radiation at the focal point.
General Science|S|Hardness of Water|T:Temporary hardness stems from dissolved Ca/Mg bicarbonates|T:Boiling decomposes bicarbonates to remove temporary hardness|F:Permanent hardness (sulphates/chlorides) is removed simply by boiling|Permanent hardness requires washing soda, ion-exchange or Calgon.
General Science|S|Nuclear Fission vs Fusion|T:Commercial reactors rely on controlled fission of U-235 or Pu-239|T:Solar energy originates from nuclear fusion of hydrogen into helium|F:Fusion reactions generate far more long-lived actinide waste than fission|Fusion yields virtually no long-lived high-level actinide waste.
General Science|S|Osmosis in Living Cells|T:Osmosis moves solvent across a semi-permeable membrane toward higher solute|T:Freshwater exposes marine RBCs to swelling via endosmosis|F:Root hairs pump soil water inward solely against a zero gradient|Root hair uptake relies largely on passive osmotic water potential gradients.
General Science|S|Electrochemical Cells|T:Dilute sulphuric acid acts as electrolyte in lead-acid car batteries|T:Oxidation takes place at the anode and reduction at the cathode|F:Standard zinc-carbon dry cells are secondary rechargeable batteries|Zinc-carbon dry cells are primary non-rechargeable cells.
`;

const GK_BUNDLES_HARD_M_RAW = `
History & Freedom Struggle|M|Regulating Act of 1773|T:Designated Governor of Bengal as Governor-General of Bengal|T:Created a four-member Executive Council to assist the Governor-General|T:Provided for establishing a Supreme Court at Calcutta (1774)|All three statements accurately reflect the 1773 Regulating Act.
History & Freedom Struggle|M|Pitt's India Act of 1784|T:Separated the East India Company's commercial and political functions|T:Created a six-member Board of Control in Britain for political affairs|F:Abolished the Company's trade monopoly in tea and China trade|Trade monopoly with India ended in 1813 and China/tea in 1833.
History & Freedom Struggle|M|Charter Act of 1833|T:Elevated the Governor-General of Bengal to Governor-General of India|T:Deprived Bombay and Madras Presidencies of legislative powers|T:Added a fourth Law Member (Lord Macaulay) to the Council|All three provisions were enacted in 1833.
History & Freedom Struggle|M|Morley-Minto Reforms (1909)|T:Enlarged the Central and Provincial Legislative Councils|T:Introduced separate communal electorates for Muslims|F:Established a bicameral Central Legislature with direct elections|Bicameralism at the Centre came under the 1919 Act.
History & Freedom Struggle|M|Montagu-Chelmsford Reforms (1919)|T:Introduced provincial Dyarchy dividing subjects into Reserved and Transferred|T:Provided for establishing a Public Service Commission in India (1926)|T:Extended separate electorates to Sikhs, Christians, Anglo-Indians & Europeans|All three provisions belong to the 1919 Act.
History & Freedom Struggle|M|Harappan Seals & Script|T:Seals were predominantly carved from steatite bearing animal motifs|T:The script is pictographic and commonly written boustrophedon|F:The Indus script has been fully deciphered using bilingual tablets|No bilingual Rosetta-style Indus tablet has been found; script remains undeciphered.
History & Freedom Struggle|M|Buddhism & Jainism Comparison|T:Both rejected Vedic infallibility and elaborate animal sacrifices|F:Both completely denied the doctrines of Karma and rebirth|T:Jainism teaches Syadvada while Buddhism teaches Pratityasamutpada|Both traditions retained Karma and rebirth while rejecting caste birth privilege.
History & Freedom Struggle|M|Gupta Period Achievements|T:Aryabhata approximated pi and explained eclipses via Earth-Moon shadows|T:Gupta monarchs minted extensive gold coins termed Dinaras|F:Structural brick and stone temples had not yet begun in North India|Early structural temples like Bhitargaon and Dashavatara (Deogarh) began under Guptas.
History & Freedom Struggle|M|Iltutmish's Reign|T:Shifted the Delhi Sultanate seat from Lahore to Delhi|T:Organised the Turkan-i-Chahalgani (Corps of Forty) nobility|T:Introduced standard silver Tanka and copper Jital currency|All three measures consolidated Delhi Sultanate governance.
History & Freedom Struggle|M|Firoz Shah Tughlaq|T:Established Diwan-i-Khairat for charity and Dar-ul-Shifa free hospital|T:Levied Haqq-i-Sharb irrigation tax and imposed Jizya separately on Brahmins|F:Dismantled all state canals to reduce agricultural expenditure|He built an extensive canal network from the Sutlej and Yamuna.
History & Freedom Struggle|M|Krishnadevaraya of Vijayanagara|T:Composed 'Amuktamalyada' in Telugu and 'Jambavati Kalyanam' in Sanskrit|T:Cultivated Portuguese trade ties to secure Arabian warhorses|F:Ascended the throne as founder of the Aravidu dynasty|He belonged to the Tuluva dynasty.
History & Freedom Struggle|M|Subsidiary Alliance Treaties|T:Allied Indian rulers disbanded independent troops and funded British forces|T:Stationed a British Resident at the ruler's court supervising foreign ties|T:Nizam of Hyderabad signed the first Subsidiary Alliance in 1798|All three historical facts are accurate.
History & Freedom Struggle|M|Swarajists vs No-Changers (1922–24)|T:Swarajists advocated entering legislative councils to expose colonial budgets|T:No-Changers focused on khadi, village upliftment and Hindu-Muslim unity|T:Vithalbhai Patel was elected President of Central Legislative Assembly (1925)|All three accurately capture post-Chauri Chaura Congress politics.
History & Freedom Struggle|M|Cripps Mission Proposals (1942)|T:Promised Dominion Status with a post-war Constituent Assembly|T:Allowed unwilling provinces to opt out and frame a separate union|F:Transferred immediate wartime control of Defence Ministry to Indians|Churchill's War Cabinet insisted on retaining British control over defence.
History & Freedom Struggle|M|Subhas Chandra Bose & Azad Hind|T:Proclaimed the Provisional Government of Free India in Singapore (1943)|T:Raised the all-women Rani of Jhansi Regiment led by Capt. Lakshmi Sahgal|F:Refrained from operating any external radio station during WWII|Azad Hind Radio broadcast regularly from Berlin and Southeast Asia.
History & Freedom Struggle|M|Temple Entry Movements in Kerala|T:Vaikom Satyagraha (1924–25) sought access to public roads around Vaikom temple|T:Travancore Temple Entry Proclamation was issued in 1936|F:Mahatma Gandhi opposed the Vaikom Satyagraha as premature|Gandhi visited Vaikom in 1925 and negotiated peacefully for the satyagrahis.
History & Freedom Struggle|M|Permanent Settlement of 1793|T:Converted zamindars into hereditary proprietors subject to the Sunset Law|F:Legally capped cultivator rents from day one in 1793|F:Was implemented across Bombay and Punjab Presidencies|It left ryots exposed to rack-renting and applied to Bengal/Bihar/Odisha.
History & Freedom Struggle|M|Ghadar Movement (1913–15)|T:Published the weekly newspaper 'Ghadar' in Urdu and Gurmukhi|T:Maintained a fiercely secular and anti-imperialist character|T:Counted Kartar Singh Sarabha and Rash Behari Bose among key activists|All three statements are correct.
History & Freedom Struggle|M|Tebhaga & Telangana Struggles|T:Tebhaga (1946–47) demanded two-thirds harvest share for Bengal bargadars|T:Telangana armed peasant revolt resisted Vetti forced labour under Razakars|F:Both agrarian struggles occurred prior to the 1905 Partition of Bengal|Both took place during 1946–51.
History & Freedom Struggle|M|Indian Epigraphy & Numismatics|T:James Prinsep deciphered Brahmi and Kharoshthi scripts in 1837|T:Punch-marked silver coins (Karshapanas) were earliest metallic coins|T:Indo-Greeks first issued Indian coins bearing named portraits of kings|All three statements are accurate.
History & Freedom Struggle|M|Round Table Conferences (1930–32)|T:Congress boycotted the First RTC while attending only the Second RTC|T:Dr. B.R. Ambedkar and Tej Bahadur Sapru attended all three conferences|F:Mahatma Gandhi led the Congress delegation at all three RTCs|Gandhi attended only the Second Round Table Conference (1931).
History & Freedom Struggle|M|Royal Indian Navy Mutiny (1946)|T:Began aboard HMIS Talwar in Bombay over racial discrimination and poor food|T:Received spontaneous solidarity hartals from Bombay textile workers|F:Was endorsed as an armed revolution by both Congress and Muslim League|Both Patel and Jinnah persuaded ratings to surrender to avoid bloodshed.
History & Freedom Struggle|M|Ilbert Bill Controversy (1883)|T:Drafted under Lord Ripon to remove racial judicial disqualifications|T:Enabled senior Indian magistrates to try European British subjects|F:Was enacted untouched without any compromise|Fierce European agitation forced an amendment allowing Europeans a half-European jury.
History & Freedom Struggle|M|Brahmo Samaj Splits|T:Debendranath Tagore founded Tattvabodhini Sabha to revitalise Brahmo Samaj|T:Keshab Chandra Sen's progressive faction formed Brahmo Samaj of India (1866)|T:Sadharan Brahmo Samaj broke away in 1878 after Cooch Behar marriage dispute|All three historical stages are correct.
History & Freedom Struggle|M|Sangam Literature & Polity|T:Comprises Ettuthogai (Eight Anthologies) and Pattuppattu (Ten Idylls)|T:Mentions the Muvendar—Cheras, Cholas and Pandyas|F:Contains zero references to Roman maritime trade or Yavanas|Sangam poems vividly describe Yavana ships bringing gold for pepper at Muziris.
Constitution & Polity|M|Basic Structure Doctrine|T:Formulated by a 13-judge Supreme Court bench in Kesavananda Bharati (1973)|T:The phrase 'Basic Structure' is nowhere defined inside the Constitution text|T:Secularism, federalism and judicial review are recognised elements|All three statements are correct.
Constitution & Polity|M|Presidential Electoral College|T:Excludes nominated MPs and nominated MLAs from voting|T:Weights each MLA's vote according to state population in the 1971 census|T:Excludes Members of State Legislative Councils (MLCs)|All three constitutional rules under Articles 54–55 are correct.
Constitution & Polity|M|Joint Sitting of Parliament (Art. 108)|T:Summoned by the President to resolve legislative deadlock on ordinary bills|T:Presided over by Lok Sabha Speaker, or Deputy Speaker in his absence|F:Presided over by the Chairman of Rajya Sabha if the Speaker is absent|Vice-President (Chairman RS) never presides over a joint sitting.
Constitution & Polity|M|Office of Profit & MP Disqualification|T:The Constitution does not define the term 'Office of Profit'|T:Parliament (Prevention of Disqualification) Act, 1959 lists exemptions|T:President decides under Art. 103 bindingly per ECI opinion|All three statements are accurate.
Constitution & Polity|M|President's Rule (Article 356)|T:Requires parliamentary approval within two months by simple majority|T:Cannot ordinarily exceed one year without EC certification/Emergency|F:Dissolves the State High Court and transfers cases to Delhi|High Court powers remain completely unaffected under Art. 356.
Constitution & Polity|M|Constitutional Amendment Bill (Art. 368)|T:May be introduced in either House by a Minister or Private Member|T:Requires no prior recommendation from the President of India|T:24th Amendment (1971) made Presidential assent mandatory|All three procedural rules are correct.
Constitution & Polity|M|Speaker of Lok Sabha|T:Holds final authority to certify whether a bill is a Money Bill|T:Exercises a casting vote solely in the event of an equality of votes|F:Vacates office on the exact day the Lok Sabha is dissolved|Speaker remains in office until immediately before the first sitting of the new House.
Constitution & Polity|M|Finance Commission (Article 280)|T:Consists of a Chairperson and four other members appointed by President|T:Submits advisory recommendations that are conventionally respected|T:16th Finance Commission is chaired by Dr. Arvind Panagariya|All three statements are accurate.
Constitution & Polity|M|Inter-State Water Disputes (Art. 262)|T:Authorises Parliament to bar Supreme Court jurisdiction in river water cases|T:Inter-State River Water Disputes Act, 1956 creates dedicated tribunals|F:Assigns final adjudication of river water sharing to the GST Council|GST Council handles indirect taxes, not river waters.
Constitution & Polity|M|Citizenship Law in India|T:Constitution defined citizenship only at its commencement (26 Jan 1950)|T:Citizenship Act, 1955 outlines five modes of acquisition and three of loss|T:Indian law prohibits simultaneous dual citizenship of another nation|All three statements are accurate.
Constitution & Polity|M|Right to Property (Article 300A)|T:Originally stood as a Fundamental Right under Articles 19(1)(f) and 31|T:Remains a constitutional legal right since the 44th Amendment (1978)|F:Can be extinguished by an executive circular without legislative law|Art. 300A protects property against deprivation 'save by authority of law'.
Constitution & Polity|M|Fifth vs Sixth Schedule|T:Both schedules stem from Article 244 for tribal governance|T:Allow Governors to adapt or restrict application of Parliamentary laws|F:Sixth Schedule governs Jharkhand, Chhattisgarh and Odisha|Those states fall under the Fifth Schedule; Sixth covers Assam, Meghalaya, Tripura & Mizoram.
Constitution & Polity|M|Parliamentary Privileges (Art. 105)|T:Guarantees freedom of speech inside Parliament subject to House rules|T:Protects MPs from civil arrest 40 days before and after a session|F:Shields MPs from arrest on criminal charges and preventive detention|Civil immunity does not cover criminal offences or preventive detention.
Constitution & Polity|M|Judicial Appointments & NJAC|T:Collegium system evolved via Three Judges Cases rather than explicit text|T:99th Amendment (NJAC) was struck down in 2015 for judicial independence|F:Supreme Court judges can be dismissed solely by a Union Cabinet resolution|Removal requires a Presidential order after special-majority addresses by both Houses.
Constitution & Polity|M|Public Interest Litigation (PIL)|T:Pioneered in India by Justices P.N. Bhagwati and V.R. Krishna Iyer|T:Relaxes strict locus standi so public-spirited citizens can move courts|F:Is explicitly codified as a numbered chapter inside Part IV of Constitution|PIL is judge-developed jurisprudence under Articles 32 and 226.
Constitution & Polity|M|Gram Sabha (Article 243A)|T:Includes every person registered in the electoral rolls of the village|T:Exercises powers and functions assigned by the State Legislature|F:Comprises strictly elected Ward Panches and Sarpanch only|All adult registered village voters constitute the Gram Sabha.
Constitution & Polity|M|Model Code of Conduct (MCC)|T:Operates from election schedule announcement until result declaration|F:Derives all penalties from a standalone Parliamentary statute named MCC Act|T:Overlapping corrupt practices are enforced via RPA 1951 and BNS|MCC itself is consensus guidelines rather than a standalone statute.
Constitution & Polity|M|Leader of Opposition (LoP)|T:Recognised under the 1977 Salary and Allowances Act|T:Sits on statutory selection panels for CVC, NHRC, Lokpal and CBI Director|F:Has its 10% seat threshold written verbatim inside Article 75|The 10% threshold comes from Speaker's Directions (Mavalankar Rule).
Constitution & Polity|M|Public Finance Budgeting|T:Zero-Base Budgeting justifies every expenditure item afresh from zero|T:Gender Budgeting Statement was introduced in Union Budget 2005–06|T:Outcome Budget pairs financial allocations with physical targets|All three public finance concepts are accurate.
Constitution & Polity|M|Delimitation Commission|T:Appointed by the President and operates alongside Election Commission|T:Its final orders carry the force of law and cannot be questioned in court|F:Reallocates total Lok Sabha seats among States after every decennial census|84th Amendment froze state-wise Lok Sabha seat totals until post-2026 census.
Constitution & Polity|M|National Emergency (Article 352)|T:44th Amendment requires written Cabinet advice before Presidential proclamation|T:Must be approved by both Houses by special majority within one month|T:Article 19 freedoms suspend automatically only on war/external aggression|All three safeguards introduced by the 44th Amendment are correct.
Constitution & Polity|M|Attorney General vs Advocate General|T:Both hold constitutional offices under Articles 76 and 165 respectively|T:Both enjoy speaking rights without voting rights in respective legislatures|F:Both enjoy a fixed five-year non-terminable constitutional tenure|Both hold office during the pleasure of the President / Governor respectively.
Constitution & Polity|M|Special Leave Petition (Article 136)|T:Discretionary extraordinary power of the Supreme Court|T:Applies to judgments of any court or tribunal except military tribunals|F:Can be claimed by litigants as an automatic statutory right of appeal|Art. 136 is discretionary, not a matter of right.
Constitution & Polity|M|Contingency & Public Account|T:Consolidated Fund (Art. 266(1)) requires Parliamentary appropriation for spending|T:Public Account (Art. 266(2)) holds provident funds and small savings|T:Contingency Fund (Art. 267) is held by President for unforeseen expenses|All three public fund rules are accurate.
Constitution & Polity|M|Central Vigilance Commission (CVC)|T:Set up in 1964 on Santhanam Committee recommendation; statutory since 2003|T:Appointed by President on recommendation of PM, Home Minister and LoP LS|F:Maintains its own large field police force to arrest private citizens|CVC is an apex advisory/supervisory vigilance body, not an arresting police force.
Geography & Economy|M|Himalayan Orogeny & Structure|T:Resulted from continent-continent convergence of Indian and Eurasian plates|T:Marine Tethys limestone fossils occur high in the Himalayan strata|T:Exhibits sharp syntaxial bends near Nanga Parbat and Namcha Barwa|All three geological facts are accurate.
Geography & Economy|M|Western Disturbances|T:Extratropical low-pressure systems originating over the Mediterranean region|T:Steered eastward across northern India by the Subtropical Westerly Jet|T:Deliver vital winter snow to J&K and winter moisture to Rabi wheat|All three meteorological facts are accurate.
Geography & Economy|M|Indian Standard Time (IST)|T:Anchored on 82°30' E meridian passing near Mirzapur (UP)|T:Stands 5 hours 30 minutes ahead of Coordinated Universal Time (UTC)|F:India officially operates two statutory time zones including Assam tea time|India operates a single official national time zone (IST).
Geography & Economy|M|Tropic of Cancer in India|T:Passes through exactly eight Indian states from Gujarat to Mizoram|T:Splits India roughly into tropical south and subtropical north|F:Passes directly through Jammu & Kashmir and Himachal Pradesh|States crossed: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram.
Geography & Economy|M|Monetary Policy Transmission|T:Cutting the policy Repo Rate reduces banks' marginal cost of borrowing|T:Raising Cash Reserve Ratio (CRR) drains lendable liquidity from banks|F:Open Market Purchase of G-secs by RBI absorbs liquidity from markets|Buying G-secs injects rupees into the banking system; selling absorbs liquidity.
Geography & Economy|M|GDP vs GNP Accounting|T:GDP measures output produced within domestic territory regardless of nationality|T:GNP equals GDP plus Net Factor Income from Abroad (NFIA)|F:Transfer payments like old-age pensions are added directly into GDP|Transfer payments represent redistribution without current production and are excluded.
Geography & Economy|M|Tidal & Estuarine Geography|T:Narmada and Tapi form estuaries rather than deltas along the west coast|T:Spring tides occur at Full Moon and New Moon syzygy alignments|T:Neap tides occur at quadrature when Sun and Moon pull at right angles|All three coastal-oceanographic statements are correct.
Geography & Economy|M|El Nino & La Nina Cycle|T:El Nino warms central/eastern Pacific waters and weakens Peruvian upwelling|T:La Nina intensifies Pacific trade winds and often strengthens Indian monsoon|F:El Nino always guarantees above-normal flood rainfall across all India|El Nino correlates with weaker Indian monsoons and drought risk.
Geography & Economy|M|Indian Coal & Energy Resources|T:Gondwana bituminous coal accounts for nearly 98% of India's reserves|T:Tertiary coal occurs mainly in Assam, Meghalaya and Arunachal Pradesh|F:Anthracite is India's most abundant commercial coal grade|Bituminous is most abundant; small anthracite deposits occur in Kalakot (J&K).
Geography & Economy|M|Minimum Support Price (MSP)|T:Recommended by the Commission for Agricultural Costs & Prices (CACP)|T:Approved finally by the Cabinet Committee on Economic Affairs (CCEA)|F:Covers 100% of perishable fruits and vegetables by mandatory law|MSP is announced for 22 mandated crops plus Fair & Remunerative Price for sugarcane.
Geography & Economy|M|Ganga-Brahmaputra Delta (Sundarbans)|T:World's largest arcuate delta formed by Ganga, Brahmaputra and Meghna|T:Home to Sundari (Heritiera fomes) mangrove trees|F:Devoid of tidal creeks and salinity variations|It is criss-crossed by dynamic estuarine tidal channels.
Geography & Economy|M|Deccan Basalt & Black Soil|T:Formed by fissure volcanic eruptions during the late Cretaceous|T:Black soil retains moisture well and is rich in lime, iron and alumina|F:Black soil is naturally rich in nitrogen and phosphorus|Regur soil is typically deficient in nitrogen, phosphorus and organic humus.
Geography & Economy|M|Foreign Exchange Reserves of India|T:Managed by RBI under the RBI Act, 1934 and FEMA, 1999|T:Includes Foreign Currency Assets, Gold, SDRs and Reserve Tranche Position|F:Consists solely of physical US Dollar banknotes stored in Mumbai|Bulk consists of foreign sovereign securities, deposits, gold and IMF SDRs.
Geography & Economy|M|Coral Atolls & Lagoons|T:Atolls are ring-shaped coral reefs enclosing a central lagoon|T:Reef-building corals require warm (20–27°C), clear, shallow saline water|F:Corals flourish near muddy freshwater river mouths|Silt and freshwater choke coral polyps; reefs avoid turbid river deltas.
Geography & Economy|M|Plate Tectonics & Volcanism|T:Mid-ocean ridges mark divergent plate boundaries creating new crust|T:Deep ocean trenches form where denser oceanic crust subducts|F:Transform faults generate huge volcanic mountain chains like the Andes|Andes arise from oceanic-continental subduction; transform faults are mostly non-volcanic.
Geography & Economy|M|Demographic Transition & Census|T:1921 is known as the 'Year of Great Divide' in Indian population history|T:Total Fertility Rate (TFR) of 2.1 approximates replacement-level fertility|F:India's decennial census is conducted under the Ministry of Finance|Census is conducted by Registrar General & Census Commissioner under Ministry of Home Affairs.
Geography & Economy|M|Atmospheric Pressure Belts|T:Equatorial Low (Doldrums) arises from intense thermal heating and uplift|T:Subtropical High (Horse Latitudes) features descending dry air and deserts|T:Coriolis deflection turns Northern Hemisphere winds to their right|All three planetary circulation principles are accurate.
Geography & Economy|M|Capital vs Revenue Budget|T:Interest payments, subsidies and salaries fall under Revenue Expenditure|T:Construction of highways, railways and ports constitutes Capital Expenditure|F:Loans recovered from States are classified under Revenue Receipts|Loan recoveries reduce financial assets and count as Capital Receipts.
Geography & Economy|M|Indian Millets (Shree Anna)|T:Millets (Jowar, Bajra, Ragi) are drought-resilient dryland crops|T:India spearheaded the UN International Year of Millets in 2023|F:Ragi requires flooded paddy fields throughout its growing cycle|Finger millet (Ragi) thrives in rainfed upland soils.
Geography & Economy|M|Special Economic Zones (SEZs)|T:Treated as foreign territory for trade operations, duties and tariffs|T:Established under the Special Economic Zones Act, 2005|F:Prohibit 100% foreign direct investment in manufacturing units|SEZs actively permit 100% FDI across most manufacturing activities.
International Organisations|M|International Monetary Fund (IMF)|T:Provides short-to-medium-term balance of payments support to members|T:Issues Special Drawing Rights (SDRs) valued against a 5-currency basket|F:Grants non-repayable long-term school-building aid to villages|Long-term poverty/development grants belong to World Bank/IDA, not IMF.
International Organisations|M|UNESCO World Heritage in India|T:Includes cultural, natural and mixed sites (Khangchendzonga)|T:Moidams of Assam (Ahom mound-burial system) gained inscription in 2024|F:India holds fewer than 20 UNESCO World Heritage Sites|India holds over 40 UNESCO World Heritage Sites.
International Organisations|M|SCO (Shanghai Cooperation Organisation)|T:Began in 2001 with six founding members and RATS counter-terror body in Tashkent|T:Includes India, Iran (2023) and Belarus (2024) as full members|F:Operates as a mutual military defence treaty identical to NATO Art. 5|SCO explicitly states it is not a military alliance directed against third parties.
International Organisations|M|International Atomic Energy Agency (IAEA)|T:Verifies peaceful compliance under Non-Proliferation Treaty (NPT) safeguards|T:Awarded the Nobel Peace Prize in 2005 alongside Mohamed ElBaradei|F:Maintains an independent stockpile of nuclear weapons for UN deterrence|IAEA promotes nuclear safety and non-proliferation, possessing zero weapons.
International Organisations|M|United Nations Charter & Organs|T:Six principal organs include UNGA, UNSC, ECOSOC, ICJ, Secretariat & Trusteeship|T:Trusteeship Council suspended operations in 1994 after Palau's independence|F:UNGA resolutions are always legally binding like Security Council Chapter VII orders|UNGA resolutions are generally recommendatory, unlike UNSC Chapter VII mandates.
International Organisations|M|World Health Organization (WHO)|T:Maintains the International Health Regulations (IHR) for pandemic alerts|T:South-East Asia Regional Office (SEARO) is located in New Delhi|F:Exercises direct sovereign police power to lock down national borders|WHO issues technical guidance and IHR notifications without overriding sovereignty.
International Organisations|M|Ramsar Wetlands & Montreux Record|T:Montreux Record registers Ramsar sites facing adverse ecological changes|T:Keoladeo NP (Rajasthan) and Loktak Lake (Manipur) lie on the Montreux Record|F:Chilika Lake remains permanently trapped on the Montreux Record today|Chilika was removed from the Montreux Record in 2002 after successful restoration.
International Organisations|M|Basel, Rotterdam & Stockholm Conventions|T:Cover hazardous wastes, prior informed consent for chemicals, and POPs|T:Are legally binding global chemical and waste management treaties|F:Apply exclusively to member states of the European Union|All three are global UN-administered conventions ratified by India.
International Organisations|M|ASEAN & India Dialogue|T:ASEAN comprises 10 Southeast Asian nations under the ASEAN Charter|T:India-ASEAN partnership was elevated to a Comprehensive Strategic Partnership (2022)|F:India is a full geographic founding member of ASEAN since 1967|India is a Sectoral/Summit Dialogue Partner, not one of the 10 ASEAN members.
International Organisations|M|International Labour Organization (ILO)|T:Follows a unique tripartite structure of governments, employers and workers|T:Became the UN's first specialised agency in 1946 after founding in 1919|F:Allows only sovereign governments to vote in its International Labour Conference|Employer and worker delegates vote independently alongside governments.
General Science|M|Human Blood & Immunity|T:RBCs lack nuclei in mature mammals to maximise haemoglobin space|T:B-lymphocytes mature in bone marrow and drive humoral antibody immunity|T:T-lymphocytes mature in the thymus gland and drive cell-mediated immunity|All three haematological facts are accurate.
General Science|M|Newton's Laws & Momentum|T:First law defines inertia as resistance to change in state of motion|T:Second law relates net force to rate of change of linear momentum (F = dp/dt)|T:Action and reaction forces in the Third Law act on two distinct bodies|All three classical mechanics principles are exact.
General Science|M|Total Internal Reflection (TIR)|T:Occurs only when light travels from a denser medium to a rarer medium|T:Requires the angle of incidence to exceed the critical angle|T:Powers optical fibre telecom cables and explains diamond brilliance|All three conditions/applications of TIR are correct.
General Science|M|CRISPR-Cas9 Gene Editing|T:Adapted from a natural bacterial immune defence against bacteriophages|T:Uses a guide RNA (gRNA) to direct Cas9 endonuclease to a target DNA site|F:Can only edit single-stranded RNA and never cleaves double-stranded DNA|Cas9 induces precise double-strand breaks in DNA.
General Science|M|Greenhouse Effect & Gases|T:CO2, methane (CH4), nitrous oxide and water vapour trap outgoing IR radiation|T:Methane has a higher 100-year Global Warming Potential per tonne than CO2|F:Nitrogen (N2) and Oxygen (O2) are the strongest infrared-absorbing greenhouse gases|Homonuclear diatomic N2 and O2 do not absorb thermal infrared radiation effectively.
General Science|M|Human Digestive Enzymes|T:Salivary amylase initiates starch breakdown in the mouth|T:Pepsin activated by gastric HCl digests proteins in the stomach|T:Bile salts emulsify fats in the small intestine without containing digestive enzymes|All three digestive physiology statements are correct.
General Science|M|Electric Circuits & Safety|T:Household appliances are wired in parallel so each receives full 220V|T:A fuse wire uses a low-melting-point alloy connected in series with live wire|F:Earth wire carries normal return current continuously during appliance operation|Neutral wire completes normal circuit; Earth wire conducts only during insulation fault.
General Science|M|Rusting & Corrosion Prevention|T:Rusting of iron requires simultaneous presence of both oxygen and moisture|T:Galvanisation coats iron with zinc for sacrificial cathodic protection|F:Painting or oiling iron accelerates galvanic oxidation|Coatings act as physical barriers excluding oxygen and water.
General Science|M|Mitosis vs Meiosis|T:Mitosis yields two genetically identical diploid daughter cells for growth|T:Meiosis yields four haploid gametes and introduces crossing-over variation|F:Meiosis occurs exclusively in somatic skin cells during wound healing|Somatic repair relies on mitosis; meiosis occurs in germ cells.
General Science|M|Hydrogen & Green Ammonia|T:Green hydrogen is produced by water electrolysis powered by renewables|T:Hydrogen fuel cells combine H2 and O2 electrochemically yielding only water|F:Grey hydrogen emits zero carbon dioxide during steam methane reforming|Grey hydrogen releases substantial CO2 from natural gas reforming.
General Science|M|Antibiotic Resistance (AMR)|T:Overuse and incomplete courses select for resistant bacterial mutations|T:Horizontal gene transfer via plasmids spreads resistance among bacteria|F:Stopping antibiotics early as soon as fever drops prevents resistance|Incomplete courses leave partially resistant bacteria to multiply.
General Science|M|Acoustics & Doppler Effect|T:Human audible frequency range spans roughly 20 Hz to 20,000 Hz|T:Ultrasound (>20 kHz) is used in echocardiography and SONAR|T:Doppler effect shifts perceived pitch higher as a sound source approaches|All three acoustic statements are exact.
General Science|M|Plant Transpiration & Stomata|T:Guard cells swell turgidly to open stomatal pores for CO2 uptake|T:Transpiration pull generates negative tension drawing xylem sap upward|F:Closing stomata increases daytime transpirational water loss|Stomatal closure conserves water by curbing transpiration.
General Science|M|Semiconductors & LEDs|T:Silicon and Germanium are intrinsic elemental semiconductors|T:Doping silicon with pentavalent phosphorus creates n-type semiconductor|F:LEDs emit light primarily by heating a tungsten filament to incandescence|LEDs emit light via electroluminescence across a p-n junction.
General Science|M|Space Physics & Orbits|T:Geostationary satellites orbit ~35,786 km above the equator with 24h period|T:Escape velocity from Earth's surface is approximately 11.2 km/s|F:Astronauts in the ISS experience zero gravitational pull from Earth|Gravity at ISS altitude (~400 km) is ~89% of surface gravity; weightlessness arises from continuous free fall.
History & Freedom Struggle|M|Indigo & Deccan Peasant Revolts|T:Dinabandhu Mitra's play 'Nil Darpan' exposed indigo planters' atrocities|T:Indigo Commission (1860) led to freeing Bengal ryots from forced indigo|T:Deccan Agriculturists' Relief Act (1879) followed the 1875 moneylender riots|All three historical facts are accurate.
Constitution & Polity|M|Central Administrative Tribunal (CAT)|T:Created under Article 323A inserted by the 42nd Amendment Act, 1976|T:Adjudicates recruitment and service disputes of All-India & Central services|F:Decisions of CAT are completely immune from High Court writ review under Art. 226|L. Chandra Kumar (1997) held CAT decisions remain subject to High Court division-bench review.
Geography & Economy|M|Insolation & Temperature Inversion|T:Temperature inversion reverses normal lapse rate so cold air sits under warm air|T:Long clear winter nights with calm air favour radiation inversion in valleys|T:Valley inversion explains why hill-slope orchards escape frost on valley floors|All three microclimatic facts are accurate.
General Science|M|mRNA vs Inactivated Vaccines|T:mRNA vaccines deliver genetic instructions for host cells to make a harmless antigen|T:Inactivated vaccines use killed pathogens unable to replicate in the body|F:mRNA vaccines permanently integrate into and alter human nuclear DNA|mRNA stays in the cytoplasm, never enters the nucleus, and degrades rapidly.
Current Affairs|M|Digital Personal Data Protection (DPDP) Act 2023|T:Applies to processing of digital personal data within India|T:Establishes the Data Protection Board of India to adjudicate breaches|F:Grants citizens zero right to withdraw consent once given|Data Principals hold an explicit right to withdraw consent anytime.
History & Freedom Struggle|M|Indus Valley Town Planning & Crafts|T:Mohenjo-daro featured the Great Bath built with watertight baked bricks and bitumen|T:Lothal in Gujarat preserved a brick-lined tidal dockyard connected to Sabarmati|F:Harappan cities used iron ploughshares and iron swords across all excavated strata|Indus Valley belongs to the Bronze Age; iron metallurgy appeared centuries later.
History & Freedom Struggle|M|Buddhism & Early Councils|T:First Buddhist Council convened at Rajagriha under Ajatashatru shortly after Buddha's Parinirvana|T:Fourth Buddhist Council at Kundalvana (Kashmir) patronised by Kanishka systematised Mahayana|F:Theravada Pali Canon (Tripitaka) was originally composed in classical Latin prose|The Tripitaka was preserved in Pali by Theravada traditions.
History & Freedom Struggle|M|Gupta Period Science & Culture|T:Aryabhata wrote Aryabhatiya explaining planetary rotation and solar/lunar eclipses|T:Kalidasa composed Shakuntala, Meghaduta and Raghuvamsha during the Gupta era|F:The Mehrauli Iron Pillar near Qutub Minar rusted completely within fifty years|The pillar's phosphorus-rich wrought iron resisted corrosion for over 1,600 years.
History & Freedom Struggle|M|Permanent Settlement & Land Revenue (1793)|T:Introduced by Lord Cornwallis across Bengal, Bihar and Orissa making Zamindars hereditary owners|T:Under the Sunset Law, estates failing to deposit fixed revenue by dusk were auctioned|F:Rayatwari system eliminated peasants directly and paid state revenue exclusively through Bengali Zamindars|Ryotwari (Munro/Read) settled revenue directly with cultivators (ryots) in Madras/Bombay.
History & Freedom Struggle|M|Socio-Religious Reform Movements|T:Raja Ram Mohan Roy founded the Brahmo Samaj (1828) and campaigned against Sati|T:Jyotiba Phule founded Satyashodhak Samaj (1873) and authored Gulamgiri|F:Swami Dayananda Saraswati rejected the Vedas completely in favour of English canon law|Dayananda founded Arya Samaj (1875) with the slogan 'Back to the Vedas'.
Constitution & Polity|M|Schedules of the Indian Constitution|T:Seventh Schedule divides legislative powers into Union, State and Concurrent Lists|T:Eighth Schedule currently recognises 22 official languages including Dogri and Kashmiri|F:Tenth Schedule exclusively allocates Rajya Sabha seats among Indian States|Fourth Schedule allocates Rajya Sabha seats; Tenth Schedule contains Anti-Defection rules.
Constitution & Polity|M|Money Bills (Article 110)|T:Requires prior Presidential recommendation before introduction strictly in the Lok Sabha|T:The Speaker of the Lok Sabha's certification that a bill is a Money Bill is final|F:Rajya Sabha may hold a Money Bill indefinitely for up to twelve months without returning it|Rajya Sabha must return a Money Bill within 14 days, with non-binding recommendations.
Constitution & Polity|M|Public Accounts Committee (PAC)|T:Examines the annual audit reports of the Comptroller and Auditor General (CAG)|T:Consists of 22 members (15 from Lok Sabha and 7 from Rajya Sabha) with no Minister|F:The Union Finance Minister chairs the PAC to approve their own ministry spending|By convention since 1967, an Opposition Lok Sabha MP chairs the PAC.
Constitution & Polity|M|National Emergency (Article 352)|T:Requires written recommendation from the Union Cabinet under the 44th Amendment|T:Parliament must approve the proclamation by special majority within one month|F:Articles 20 and 21 can be completely suspended during any National Emergency|44th Amendment ensures Articles 20 and 21 can never be suspended even during emergency.
Constitution & Polity|M|Governor's Pardoning Power (Article 161)|T:Governor can grant pardons or remissions for offences under State Executive jurisdiction|T:Unlike the President under Article 72, a Governor cannot pardon court-martial sentences|F:A Governor holds constitutional power to commute or pardon death sentences unilaterally|Only the President under Article 72 can grant absolute pardon for a death sentence.
Geography & Economy|M|River Deltas vs Estuaries|T:Ganga-Brahmaputra forms the Sundarbans, the world's largest arcuate delta|T:Narmada and Tapi flow westward through rift valleys forming estuaries on the Arabian Sea|F:Godavari and Krishna flow westward into the Arabian Sea without forming deltas|Both Godavari and Krishna flow eastward into the Bay of Bengal forming fertile deltas.
Geography & Economy|M|Indian Forest & Mangrove Ecosystems|T:Sundarbans (West Bengal) holds India's largest mangrove forest cover and Royal Bengal Tigers|T:Mangroves possess specialised pneumatophores (breathing roots) adapted to tidal salinity|F:Tropical thorn scrubs dominate the rain-drenched windward slopes of Western Ghats|Western Ghats windward slopes support dense Tropical Evergreen forests.
Geography & Economy|M|Repo Rate & Monetary Transmission|T:Cutting the RBI Repo Rate lowers commercial banks' marginal borrowing cost against G-secs|T:Raising the Cash Reserve Ratio (CRR) withdraws idle liquidity from commercial bank lending|F:Open Market Sale of government securities by RBI injects fresh cash into the banking system|Selling G-secs absorbs cash from commercial banks, tightening system liquidity.
Geography & Economy|M|Balance of Payments (BoP)|T:Current Account tracks merchandise trade, services, remittances and primary income transfers|T:Capital Account records Foreign Direct Investment (FDI), FPI and external commercial borrowings|F:Persistent trade deficit in physical goods automatically causes total Forex Reserves to drop to zero|Software service exports, remittances and capital inflows frequently offset merchandise deficits.
International Organisations|M|SCO (Shanghai Cooperation Organisation)|T:India and Pakistan became full members in 2017 while Iran joined in 2023 and Belarus in 2024|T:Its permanent counter-terrorism structure RATS is headquartered in Tashkent, Uzbekistan|F:SCO headquarters is permanently located inside the United Nations Palais in Geneva|SCO Secretariat is headquartered in Beijing, China.
International Organisations|M|WHO & Global Health Governance|T:World Health Organization is headquartered in Geneva, Switzerland (founded 7 April 1948)|T:International Health Regulations (IHR) coordinate cross-border Public Health Emergencies|F:WHO retains authority to deploy national armed forces across member borders without consent|WHO is an advisory and technical UN agency with no military enforcement wing.
General Science|M|Human Blood Groups & Circulation|T:Type O-negative red blood cells lack A, B and Rh surface antigens (universal RBC donor)|T:Type AB-positive plasma lacks anti-A and anti-B antibodies (universal RBC recipient)|F:Pulmonary artery carries bright oxygenated blood from the lungs to the left atrium|Pulmonary artery carries deoxygenated blood from right ventricle to lungs; pulmonary vein carries oxygenated blood.
General Science|M|CRISPR-Cas9 Gene Editing|T:Uses a programmable guide RNA to direct the Cas9 endonuclease to target DNA sequences|T:Emmanuelle Charpentier and Jennifer Doudna won the 2020 Chemistry Nobel Prize for CRISPR-Cas9|F:CRISPR requires surgical organ transplantation for every single bacterial laboratory edit|CRISPR edits DNA sequences directly at molecular scale inside cells.
General Science|M|Nuclear Fission vs Fusion|T:Nuclear power reactors harness controlled fission of heavy isotopes like Uranium-235|T:Stellar cores like the Sun release vast energy by fusing light hydrogen nuclei into helium|F:Fission reactors burn fossil coal inside steam boilers rather than splitting atomic nuclei|Fission heat comes from nuclear chain reactions moderated by heavy water or graphite.
Current Affairs|M|One Nation, One Subscription (ONOS)|T:Approved by Union Cabinet in late 2024 to provide nationwide institutional access to scholarly journals|T:Covers central and state government universities and R&D laboratories via a unified portal|F:Abolishes all Indian public universities' science libraries in favour of paid print magazines|ONOS expands digital research journal equity across Indian public academia.
`;

const GK_BUNDLES_HARD_E_RAW = `
History & Freedom Struggle|E|Harappan Civilisation|T:Cities typically featured a raised western Citadel and larger Lower Town|T:Standardised chert weights followed a binary and decimal ratio system|T:Bronze Lost-Wax casting produced the famous Mohenjo-daro Dancing Girl|F:Harappans worshipped inside massive pyramidal stone temples resembling Egypt|
History & Freedom Struggle|E|Mauryan Emperor Ashoka|T:Preached Dhamma emphasising non-violence, filial respect and religious tolerance|T:Erected monolithic polished sandstone pillars topped with animal capitals|T:Sent Buddhist missions including Mahendra and Sanghamitra to Sri Lanka|F:Renounced his entire army and abolished capital punishment completely|
History & Freedom Struggle|E|Delhi Sultanate Administration|T:Iqta system assigned land revenue tracts to nobles in lieu of cash salaries|T:Ziauddin Barani authored Tarikh-i-Firoz Shahi chronicling Sultanate politics|T:Diwan-i-Arz functioned as the central military department under Balban|F:All Delhi Sultans strictly abolished land revenue collection on Muslim peasants|
History & Freedom Struggle|E|Mughal Emperor Akbar|T:Organised land revenue through Todar Mal's Dahsala (Zabt) ten-year settlement|T:Built the Ibadat Khana at Fatehpur Sikri for interfaith philosophical debate|T:Abolished pilgrimage tax (1563) and Jizya (1564) to foster Rajput integration|F:Compiled the Razmnama as an original Arabic treatise prohibiting Sanskrit|
History & Freedom Struggle|E|Revolt of 1857|T:Immediate trigger involved greased Enfield rifle cartridges offending religious sentiments|T:Rebels proclaimed aged Mughal Emperor Bahadur Shah Zafar as symbolic leader|T:Educated urban middle classes largely stayed aloof from the armed uprising|F:Scindia of Gwalior and Nizam of Hyderabad led the rebel armies against Delhi|
History & Freedom Struggle|E|Indian National Congress Foundation (1885)|T:First session met in December 1885 at Bombay with 72 delegates|T:Womesh Chandra Bonnerjee served as the first INC President|T:Retired British civil servant A.O. Hume played a key organisational role|F:Demand for immediate Purna Swaraj (complete independence) was passed in 1885|
History & Freedom Struggle|E|Swadeshi & Boycott Movement (1905–08)|T:Rabindranath Tagore promoted Raksha Bandhan to symbolise Hindu-Muslim unity|T:Lala Lajpat Rai, Bal Gangadhar Tilak and Bipin Chandra Pal championed extremism|T:Abanindranath Tagore broke away from Victorian styles to pioneer Bengal School art|F:British Parliament immediately reversed the Bengal Partition in 1906|
History & Freedom Struggle|E|Home Rule League Movement (1916)|T:Tilak's League covered Maharashtra (ex-Bombay city), Karnataka, Central Provinces & Berar|T:Annie Besant's League covered the rest of India with George Arundale as secretary|T:Prepared nationwide political cadre later mobilised by Mahatma Gandhi|F:Refused to admit any Moderate leaders into the Home Rule campaign|
History & Freedom Struggle|E|Non-Cooperation & Khilafat (1920–22)|T:Gandhi returned the Kaiser-i-Hind medal granted for earlier ambulance work|T:Subhas Chandra Bose resigned from the ICS and headed National College in Calcutta|T:Thousands of students left government schools to join Jamia Millia & Kashi Vidyapith|F:Madan Mohan Malaviya and C.R. Das opposed the entire Khilafat-Non-Cooperation alliance|
History & Freedom Struggle|E|Civil Disobedience Movement (1930–34)|T:C. Rajagopalachari led a salt march from Trichinopoly to Vedaranyam in Tamil Nadu|T:K. Kelappan led the Vaikom/Payyanur salt satyagraha in Malabar|T:Sarojini Naidu led peaceful raid demonstrations at Dharasana Salt Works|F:Khan Abdul Ghaffar Khan's volunteers launched violent bomb attacks in Peshawar|
History & Freedom Struggle|E|Subhas Chandra Bose|T:Elected INC President at Haripura (1938) and re-elected at Tripuri (1939)|T:Established the National Planning Committee in 1938 chaired by Jawaharlal Nehru|T:Addressed Mahatma Gandhi as 'Father of the Nation' in a 1944 radio broadcast|F:Served as Deputy Prime Minister in the 1946 Interim Government of India|
History & Freedom Struggle|E|Mountbatten Plan & Independence (1947)|T:Accepted partition of India alongside division of Bengal and Punjab|T:Granted princely states no option of sovereign UN membership outside India/Pakistan|T:Advanced the transfer of power date from June 1948 to 15 August 1947|F:Retained British Parliament veto power over Indian Constituent Assembly laws after 1947|
History & Freedom Struggle|E|Bhakti & Sufi Heritage|T:Guru Nanak Dev founded Sikhism emphasising Ik Onkar, Langar and Kirat Karo|T:Tulsidas composed Ramcharitmanas in Awadhi during Akbar's reign|T:Nizamuddin Auliya witnessed the reigns of multiple Delhi Sultans without seeking court patronage|F:Kabir composed his verses exclusively in classical Sanskrit prose for court scholars|
History & Freedom Struggle|E|Vijayanagara Empire|T:Amara-nayaka military commanders collected land revenue and maintained troop contingents|T:Hampi ruins include the Virupaksha Temple and Vittala Temple stone chariot|T:Battle of Talikota (1565) shattered Vijayanagara's central power against Deccan Sultanates|F:Vijayanagara kings strictly banned foreign merchants from visiting their ports|
History & Freedom Struggle|E|Constituent Assembly of India|T:Met for the first time on 9 December 1946 with Dr. Sachchidananda Sinha as temporary chair|T:Dr. Rajendra Prasad was elected permanent President on 11 December 1946|T:B.N. Rau served as Constitutional Advisor preparing the initial draft|F:All members were elected directly by universal adult franchise in 1946|
Constitution & Polity|E|Preamble & Constitutional Philosophy|T:Draws authority from 'We, the People of India' reflecting popular sovereignty|T:Dates adoption to 26 November 1949 (Constitution Day / Samvidhan Divas)|T:Secularism implies equal state respect and protection for all religions (Sarva Dharma Sambhava)|F:Declared India a Republic before 26 January 1950 under the Government of India Act 1935|
Constitution & Polity|E|Fundamental Rights (Part III)|T:Article 15 bars state discrimination solely on religion, race, caste, sex or place of birth|T:Article 19 freedoms are guaranteed exclusively to Indian citizens, not foreigners|T:Article 24 prohibits employing children below age 14 in any hazardous work|F:Article 21 right to life applies solely to Indian citizens and excludes foreign nationals|
Constitution & Polity|E|Union Executive (President & PM)|T:President is the constitutional head while Council of Ministers exercises real executive power|T:Prime Minister must command the confidence of the Lok Sabha|T:A non-MP appointed as Minister must get elected to either House within 6 months|F:President can dismiss the Prime Minister even when the PM retains clear Lok Sabha majority|
Constitution & Polity|E|Parliament of India|T:Consists of the President, the Council of States (Rajya Sabha) and House of the People (Lok Sabha)|T:Maximum gap between two Parliamentary sessions cannot exceed six months|T:Lok Sabha holds exclusive power over introduction of Money Bills and No-Confidence Motions|F:Rajya Sabha can amend any Money Bill unilaterally and force a joint sitting|
Constitution & Polity|E|Supreme Court & Judicial Review|T:Guards Fundamental Rights as original protector under Article 32|T:Law declared by the Supreme Court is binding on all courts within India (Art. 141)|T:Exercises advisory jurisdiction when President seeks opinion under Article 143|F:Supreme Court is constitutionally bound to accept every Presidential Art. 143 reference unconditionally|
Constitution & Polity|E|Centre-State Legislative Relations|T:Parliament legislates on Union List and States ordinarily legislate on State List|T:In case of conflict on a Concurrent List subject, Parliamentary law normally prevails|T:Parliament can legislate on State List if Rajya Sabha passes a resolution (Art. 249)|F:State Legislatures possess residuary powers over subjects absent from all three Lists|
Constitution & Polity|E|73rd & 74th Amendments (Local Bodies)|T:Created State Election Commissions and State Finance Commissions every five years|T:Mandated one-third reservation for women across seats and chairperson posts|T:Fixed five-year term with fresh elections within six months of premature dissolution|F:Made Panchayati Raj strictly optional for states with populations above 50 lakh|
Constitution & Polity|E|Election Commission & Electoral System|T:First-Past-The-Post (FPTP) applies to Lok Sabha and State Assembly constituencies|T:Proportional Representation via Single Transferable Vote applies to Presidential elections|T:NOTA option was introduced following the 2013 PUCL Supreme Court judgment|F:Chief Election Commissioner can be removed at pleasure by the Prime Minister without Parliament|
Constitution & Polity|E|Anti-Defection Law (Tenth Schedule)|T:Exempts a merger if at least two-thirds of a legislature party agrees to merge|T:Applies equally to Lok Sabha, Rajya Sabha and State Legislatures|T:Speaker's disqualification decision is subject to judicial review (Kihoto Hollohan, 1992)|F:Continues to exempt splits by one-third of party legislators after the 91st Amendment|
Constitution & Polity|E|Union Public Service Commission (UPSC)|T:Members hold office for six years or until reaching age 65, whichever is earlier|T:Chairman is ineligible for any further employment under Government of India or States|T:Submits its annual performance report to the President of India|F:UPSC directly determines reservation quotas and cadre strength unilaterally without government|
Constitution & Polity|E|Governor & State Legislature|T:Governor appoints Chief Minister and other Ministers on the CM's advice|T:Governor summons, prorogues and can dissolve the State Legislative Assembly|T:State Legislative Council (Vidhan Parishad) is a permanent chamber, currently in 6 States|F:Every Indian State is constitutionally required to have a bicameral Legislative Council|
Constitution & Polity|E|National Human Rights Commission (NHRC)|T:Statutory body established in 1993 under the Protection of Human Rights Act|T:Can inquire into human rights violations suo motu or on petitions|T:Its recommendations are advisory and non-binding on governments|F:Possesses independent authority to sentence convicted police officers directly to prison|
Constitution & Polity|E|Official Languages (Part XVII)|T:Article 343 designates Hindi in Devanagari script as official language of the Union|T:English continues for official Union purposes alongside Hindi under the 1963 Act|T:Supreme Court proceedings take place in English under Article 348 unless Parliament provides|F:Constitution declares Hindi as the sole exclusive National Language banning English in High Courts|
Constitution & Polity|E|Goods & Services Tax (GST) Architecture|T:Subsumed central excise, service tax, VAT and octroi into a unified framework|T:Operates as Dual GST with CGST/SGST for intra-state and IGST for inter-state trade|T:Compensates States' initial revenue transition via GST Compensation Cess|F:Taxes petroleum crude, petrol, diesel and alcohol for human consumption under uniform GST today|
Constitution & Polity|E|Constitutional Writs & Rights|T:Article 20(1) bars retrospective criminal punishment (ex-post-facto penal laws)|T:Article 20(2) prohibits double jeopardy (punishing twice for the same offence)|T:Article 20(3) protects an accused against compelled self-incrimination|F:Article 22 permits police to detain an arrested citizen for 30 days without producing before a magistrate|
Geography & Economy|E|Indian Monsoon Mechanism|T:Differential heating creates low pressure over NW Indian plains by May–June|T:Cross-equatorial SE trade winds deflect right into SW Monsoon winds|T:Western Ghats windward slopes receive heavy orographic rain while Deccan lies in rain shadow|F:Northeast Monsoon delivers 80% of India's total annual national rainfall|
Geography & Economy|E|Himalayan Physiographic Divisions|T:Greater Himalayas (Himadri) contain the loftiest snow-clad peaks like Kangchenjunga|T:Lesser Himalayas (Himachal) host Pir Panjal and Dhauladhar ranges and Kashmir valley|T:Shiwaliks (Outer Himalayas) comprise unconsolidated alluvial gravels and longitudinal Duns|F:Trans-Himalayan Karakoram range lies south of the Shiwalik foothills|
Geography & Economy|E|Indus & Ganga River Basins|T:Indus rises near Bokhar Chu glacier in Tibet and flows through Ladakh|T:Beas is the only major Indus tributary originating and ending completely inside India|T:Yamuna, Chambal, Son and Damodar ultimately contribute to the Ganga drainage|F:Sutlej originates within Himachal Pradesh's Kullu hills and flows eastward into Yamuna|
Geography & Economy|E|Indian Soils & Fertility|T:Alluvial soils in the Indo-Gangetic plain support intensive rice, wheat and sugarcane|T:Red soils derive their hue from wide diffusion of iron in metamorphic rocks|T:Saline/alkaline (Usar/Kallar) soils can be reclaimed using gypsum and drainage|F:Desert (Arid) soils of western Rajasthan contain high natural nitrogen and organic humus|
Geography & Economy|E|RBI & Banking System|T:Commercial banks borrow overnight via Marginal Standing Facility (MSF) against SLR securities|T:Statutory Liquidity Ratio (SLR) requires banks to hold liquid cash, gold or approved G-secs|T:NBFCs cannot accept demand deposits (chequable savings/current accounts) like banks|F:Deposit Insurance (DICGC) covers deposits only in public-sector banks and excludes private banks|
Geography & Economy|E|Inflation Types & Indices|T:Wholesale Price Index (WPI) tracks goods prices at bulk level excluding services|T:Core inflation excludes volatile food and fuel prices to measure underlying trend|T:Deflation refers to a persistent fall in the general price level across the economy|F:Disinflation means negative economic growth accompanied by hyperinflation|
Geography & Economy|E|Indian Agriculture & Irrigation|T:Drip and sprinkler micro-irrigation raise water-use efficiency in arid zones|T:MSP reduces farmers' price uncertainty across 22 mandated Kharif and Rabi crops|T:Soil Health Card scheme guides balanced NPK and micronutrient fertiliser use|F:Zero-budget natural farming mandates intensive aerial spraying of synthetic urea|
Geography & Economy|E|Mineral & Energy Geography|T:Mumbai High offshore basin is a major source of Indian crude oil and natural gas|T:Singhbhum (Jharkhand) and Bastar (Chhattisgarh) hold rich iron ore deposits|T:Solar and wind capacity have driven India's rapid non-fossil power expansion|F:India meets over 90% of its domestic crude oil demand solely from onshore Assam wells|
Geography & Economy|E|Earthquakes & Plate Boundaries|T:Focus (hypocentre) is the subterranean origin while epicentre lies directly above on surface|T:Pacific Ring of Fire accounts for the vast majority of global earthquakes and volcanoes|T:Himalayan seismic belt (Zones IV–V) stems from ongoing Indian-Eurasian collision|F:Tsunamis are triggered exclusively by lunar high tides rather than submarine displacement|
Geography & Economy|E|Atmospheric Circulation & Humidity|T:Relative humidity rises as air cools without losing moisture until reaching dew point|T:Land breezes blow from land toward sea at night due to faster terrestrial cooling|T:Orographic rain occurs when moist air rises over mountain barriers and cools adiabatically|F:Absolute atmospheric pressure increases steadily as altitude climbs into the stratosphere|
Geography & Economy|E|Biodiversity Conservation in India|T:In-situ conservation protects species inside natural habitats like National Parks|T:Ex-situ conservation includes seed banks, botanical gardens and zoological parks|T:Western Ghats & Sri Lanka and Eastern Himalayas are recognised global Biodiversity Hotspots|F:Wildlife Protection Act, 1972 permits unrestricted commercial hunting of Schedule I animals|
Geography & Economy|E|World Climatic Regions|T:Mediterranean climate features warm dry summers and mild wet winters (citrus/olives)|T:Equatorial rainforests experience daily afternoon convectional rainfall year-round|T:Taiga (Boreal) biome consists of vast coniferous forests across high northern latitudes|F:Tundra biome supports dense tropical hardwood canopies above the Arctic Circle|
Geography & Economy|E|Indian Tax & Fiscal Policy|T:GST is a destination-based value-added tax with input tax credit across stages|T:Progressive income tax levies higher marginal rates on higher income slabs|T:FRBM Act seeks medium-term fiscal consolidation and limits deficit financing|F:Excise duty on petrol and GST on restaurant meals are classic direct taxes|
Geography & Economy|E|Transport & Ports of India|T:Golden Quadrilateral connects Delhi, Mumbai, Chennai and Kolkata via NH corridors|T:Cochin, Mumbai, Chennai and Visakhapatnam are major sea ports along India's coast|T:Dedicated Freight Corridors (Eastern & Western) separate heavy freight from passenger rail|F:Mormugao and Mangalore ports sit along the Bay of Bengal coast|
Geography & Economy|E|Solar & Planetary Motions|T:Earth's 23.5° axial tilt causes seasonal variation across hemispheres|T:Summer Solstice (June 21) brings longest daylight to the Northern Hemisphere|T:Equinoxes (March 21 & Sept 23) yield nearly equal day and night globally|F:Winter and summer seasons occur primarily because Earth's orbit swings wildly near Mars|
International Organisations|E|United Nations Organisation|T:Founded on 24 October 1945 after ratification of the San Francisco Charter|T:Recognises six official languages: Arabic, Chinese, English, French, Russian & Spanish|T:Secretary-General is appointed by UNGA on the recommendation of the Security Council|F:Hindi is currently one of the six official languages written into the 1945 UN Charter|
International Organisations|E|World Bank Group|T:IBRD lends primarily to middle-income and creditworthy low-income countries|T:IDA provides zero/low-interest concessional credits and grants to poorest nations|T:IFC focuses on financing private-sector enterprises in developing countries|F:World Bank Group exclusively funds military defence hardware for NATO allies|
International Organisations|E|SAARC & Neighbourhood Diplomacy|T:Includes India, Pakistan, Bangladesh, Sri Lanka, Nepal, Bhutan, Maldives & Afghanistan|T:Established the SAARC Development Fund and South Asian University in New Delhi|T:Requires consensus among all member states for summit decisions|F:Has successfully implemented a single common currency across all eight members|
International Organisations|E|ASEAN & Regional Connectivity|T:Founding five members in 1967 were Indonesia, Malaysia, Philippines, Singapore & Thailand|T:Adopted the ASEAN Community blueprint spanning Political-Security, Economic & Socio-Cultural pillars|T:Hosts the annual East Asia Summit (EAS) attended by India and major powers|F:Includes China, Japan and South Korea as full statutory members of ASEAN|
International Organisations|E|Global Climate Governance|T:Paris Agreement (2015) aims to hold warming well below 2°C and pursue 1.5°C|T:Nationally Determined Contributions (NDCs) represent each country's self-defined pledges|T:India's Panchamrit targets include achieving Net Zero emissions by 2070|F:Paris Agreement imposes uniform legally binding emission caps identical for India and USA|
General Science|E|Human Digestive & Excretory Systems|T:Small intestine villi vastly expand surface area for nutrient absorption|T:Liver produces bile and performs detoxification and glycogen storage|T:Kidneys filter nitrogenous urea from blood via millions of nephrons|F:Stomach absorbs 95% of digested glucose and amino acids directly into hepatic portal vein|
General Science|E|Human Respiratory & Nervous Systems|T:Diaphragm contracts and flattens during inhalation, expanding thoracic volume|T:Synapses transmit nerve impulses across neurons using chemical neurotransmitters|T:Myelin sheath insulates axons to accelerate saltatory nerve conduction|F:Gas exchange in lungs takes place across thick muscular tracheal cartilage rings|
General Science|E|Light, Lenses & Colour|T:Dispersion splits white light through a prism because refractive index varies by wavelength|T:Violet light bends most and red light bends least inside a glass prism|T:Plane mirrors form laterally inverted virtual images equal in size to the object|F:Convex lenses always produce diminished virtual images regardless of object distance|
General Science|E|Electricity & Magnetism|T:Like magnetic poles repel while opposite poles attract|T:Electric current in metallic wires flows via drift of free conduction electrons|T:Transformers step AC voltages up or down using electromagnetic mutual induction|F:Step-up transformers efficiently amplify steady constant DC battery voltages|
General Science|E|Acids, Bases & Salts|T:Acids turn blue litmus red and react with active metals to liberate hydrogen gas|T:Neutralisation between a strong acid and strong base yields salt and water|T:Milk of Magnesia (Mg(OH)2) acts as a mild antacid neutralising excess stomach HCl|F:Sodium hydroxide (NaOH) is a weak acid commonly found in citrus lemons|
General Science|E|Metals & Non-Metals|T:Sodium and potassium are stored under kerosene to prevent violent reaction with air/water|T:Aqua regia (3 parts HCl : 1 part HNO3) dissolves noble metals like gold and platinum|T:Thermite reaction uses aluminium powder to reduce iron oxide for railway welding|F:Copper reacts vigorously with cold water to release explosive hydrogen flames|
General Science|E|Microorganisms & Diseases|T:Rhizobium bacteria in legume root nodules fix atmospheric nitrogen into usable nitrates|T:Yeast (Saccharomyces cerevisiae) performs anaerobic fermentation yielding ethanol and CO2|T:Penicillin produced by Penicillium mould inhibits bacterial cell wall synthesis|F:Viruses possess independent cellular ribosomes and multiply freely on agar plates without hosts|
General Science|E|Indian Space Programme (ISRO)|T:Satish Dhawan Space Centre at Sriharikota is India's primary orbital launchport|T:PSLV is known as ISRO's workhorse rocket placing sun-synchronous & interplanetary payloads|T:NavIC (IRNSS) provides regional positioning coverage across India and 1,500 km beyond|F:Chandrayaan-3 carried three Indian astronauts into lunar orbit in 2023|
General Science|E|Heat & States of Matter|T:Evaporation causes cooling because high-kinetic-energy surface molecules escape|T:Water exhibits anomalous expansion between 4°C and 0°C, enabling ice to float|T:Conduction transfers heat in solids without bulk movement of matter|F:Boiling occurs strictly at the liquid surface at all temperatures below freezing|
Current Affairs|E|Recent Constitutional & Legal Updates (2023–25)|T:106th Amendment reserves one-third seats for women in Lok Sabha and State Assemblies|T:Bharatiya Nyaya Sanhita (BNS) replaced the colonial Indian Penal Code from July 2024|T:Chief Election Commissioner & Other ECs Act, 2023 restructured the selection panel|F:Bharatiya Sakshya Adhiniyam abolished all electronic and digital evidence in Indian courts|
History & Freedom Struggle|E|Chola Administration & Temple Architecture|T:Uttaramerur inscriptions detail democratic village Sabha committees selected via Kudavolai lots|T:Brihadeeswarar Temple at Thanjavur was built by Rajaraja I in granite Dravida style|T:Chola bronze Nataraja sculptures employed the lost-wax (madhuchista vidhana) technique|F:Chola kings forbade maritime trade guilds like Manigramam from sailing to Southeast Asia|
History & Freedom Struggle|E|19th-Century Peasant & Tribal Uprisings|T:Santhal Hul (1855–56) led by Sidhu and Kanhu challenged zamindari and diku exploitation|T:Indigo Revolt (1859–60) in Bengal was chronicled in Dinabandhu Mitra's play Nil Darpan|T:Munda Ulgulan (1899–1900) led by Birsa Munda protested against forced labour (beth begari)|F:Moplah and Pabna peasants received immediate tax abolition decrees directly from Queen Victoria in 1860|
Constitution & Polity|E|Directive Principles of State Policy (Part IV)|T:Inspired by the Irish Constitution and placed in Articles 36 to 51|T:Non-justiciable in courts yet declared fundamental in the governance of the country (Art. 37)|T:Include Uniform Civil Code (Art. 44), Village Panchayats (Art. 40) and Free Legal Aid (Art. 39A)|F:Allow citizens to obtain Supreme Court writs to compel immediate cash disbursement of Art. 41 pensions|
Constitution & Polity|E|Comptroller & Auditor General (CAG - Art. 148)|T:Audits accounts of the Union, States and bodies substantially financed from Consolidated Funds|T:Holds a six-year tenure or until age 65, removable only like a Supreme Court Judge|T:Barred from further office under Government of India or any State after demitting office|F:Authorises every single rupee of government cheque expenditure BEFORE money leaves the treasury in India|
Geography & Economy|E|Coral Reefs & Marine Ecosystems of India|T:Lakshadweep Islands are coral atolls built upon submerged volcanic ridges|T:Gulf of Mannar, Gulf of Kachchh and Andaman-Nicobar host fringing coral formations|T:Coral bleaching occurs when thermal stress expels symbiotic zooxanthellae algae|F:Great Nicobar Island consists solely of arid cold-desert sand dunes with zero mangrove coastline|
Geography & Economy|E|SEBI & Indian Capital Markets|T:Gained statutory regulatory powers under the SEBI Act, 1992 after the 1988 launch|T:Mandates T+1 settlement cycle across Indian equity exchanges to speed up clearing|T:Protects retail investors against insider trading and fraudulent IPO disclosures|F:Sets the daily commercial bank Repo Rate and prints Indian rupee currency notes|
International Organisations|E|BIMSTEC & Indo-Pacific Regionalism|T:Comprises Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka and Thailand|T:Permanent BIMSTEC Secretariat is located in Dhaka, Bangladesh|T:Adopted the BIMSTEC Charter establishing formal legal personality in 2022/2024|F:Includes China and Russia as founding treaty members of BIMSTEC|
General Science|E|Vitamins & Deficiency Disorders|T:Vitamin A (Retinol) deficiency causes xerophthalmia and night blindness|T:Vitamin C (Ascorbic acid) deficiency causes bleeding gums and scurvy|T:Vitamin D (Calciferol) aids calcium absorption and prevents childhood rickets|F:Vitamin B12 is naturally abundant exclusively inside pure refined white table sugar|
General Science|E|Newton's Laws & Gravitation|T:First Law defines inertia: uniform velocity persists absent net external force|T:Third Law pairs equal and opposite forces acting on two distinct interacting bodies|T:Geostationary satellites orbit above the Equator matching Earth's 24-hour sidereal spin|F:An astronaut inside the ISS floats because Earth's gravitational pull drops to exact zero at 400 km|
Awards & Sports|E|2024–25 Indian Sports & Literary Landmarks|T:India clinched the ICC Men's T20 World Cup 2024 defeating South Africa in Barbados|T:Manu Bhaker became the first independent-India athlete to win two medals at one Olympics (Paris 2024)|T:D. Gukesh became the youngest undisputed World Chess Champion in December 2024|F:Sumit Nagal won the FIFA Ballon d'Or 2024 representing Indian football|
`;

const GK_CHRONO_HARD_RAW = `
History & Freedom Struggle|Arrange the following British Constitutional Acts in chronological order|Regulating Act|Pitt's India Act|Charter Act of 1833|Government of India Act 1858|1773 → 1784 → 1833 → 1858.
History & Freedom Struggle|Arrange the following Early Nationalist Events in chronological order|Foundation of Indian Association|First Session of INC (Bombay)|Partition of Bengal|Surat Split of Congress|1876 → 1885 → 1905 → 1907.
History & Freedom Struggle|Arrange the following Gandhian Struggles in chronological order|Champaran Satyagraha|Rowlatt Satyagraha|Chauri Chaura Incident|Dandi Salt March|1917 → 1919 → 1922 → 1930.
History & Freedom Struggle|Arrange the following Freedom Struggle Milestones (1927–1932) in chronological order|Appointment of Simon Commission|Lahore Congress Purna Swaraj Resolution|Gandhi-Irwin Pact|Poona Pact|Nov 1927 → Dec 1929 → Mar 1931 → Sep 1932.
History & Freedom Struggle|Arrange the following Pre-Independence Events (1940–1946) in chronological order|August Offer|Cripps Mission|Quit India Resolution|Cabinet Mission Plan|1940 → Mar 1942 → Aug 1942 → Mar 1946.
History & Freedom Struggle|Arrange the following Medieval Battles in chronological order|First Battle of Tarain|First Battle of Panipat|Battle of Khanwa|Battle of Haldighati|1191 → 1526 → 1527 → 1576.
History & Freedom Struggle|Arrange the following 18th-Century Colonial Battles in chronological order|Battle of Plassey|Battle of Wandiwash|Third Battle of Panipat|Battle of Buxar|1757 → 1760 → 1761 → 1764.
History & Freedom Struggle|Arrange the following Ancient Dynasties in chronological order|Nanda Dynasty|Maurya Dynasty|Shunga Dynasty|Gupta Dynasty|4th c. BCE → 322 BCE → 185 BCE → 4th c. CE.
History & Freedom Struggle|Arrange the following Mughal Emperors' Reigns in chronological order|Babur|Humayun|Akbar|Shah Jahan|1526–30 → 1530–40/1555–56 → 1556–1605 → 1628–58.
History & Freedom Struggle|Arrange the following Socio-Religious Organisations by Founding Year|Brahmo Samaj|Prarthana Samaj|Satyashodhak Samaj|Arya Samaj|1828 → 1867 → 1873 → 1875.
Constitution & Polity|Arrange the following Constitutional Amendments in chronological order|1st Amendment (Ninth Schedule)|42nd Amendment (Mini-Constitution)|52nd Amendment (Anti-Defection)|73rd Amendment (Panchayati Raj)|1951 → 1976 → 1985 → 1992.
Constitution & Polity|Arrange the following Recent Constitutional Amendments in chronological order|86th Amendment (Right to Education)|101st Amendment (GST)|103rd Amendment (EWS Quota)|106th Amendment (Women's Reservation)|2002 → 2016 → 2019 → 2023.
Constitution & Polity|Arrange the following States by Year of Formation/Reorganisation|Andhra State (first linguistic state)|Gujarat & Maharashtra bifurcation|Goa granted full Statehood|Telangana State formed|1953 → 1960 → 1987 → 2014.
Constitution & Polity|Arrange the following Landmark Supreme Court Cases in chronological order|Golaknath Case|Kesavananda Bharati Case|Maneka Gandhi Case|S.R. Bommai Case|1967 → 1973 → 1978 → 1994.
Geography & Economy|Arrange the following Indian Economic Institutions by Year of Establishment|Reserve Bank of India (RBI)|Industrial Finance Corp. (IFCI) / SBI Nationalisation|NABARD|NITI Aayog|1935 → 1948/1955 → 1982 → 2015.
Geography & Economy|Arrange the following Economic Policy Milestones in chronological order|First Bank Nationalisation (14 Banks)|New Economic Policy (LPG Reforms)|MGNREGA Enactment|Goods and Services Tax Rollout|1969 → 1991 → 2005 → 2017.
International Organisations|Arrange the following International Treaties/Organisations by Founding/Adoption Year|United Nations Charter|ASEAN (Bangkok Declaration)|SAARC (Dhaka Charter)|World Trade Organization (WTO)|1945 → 1967 → 1985 → 1995.
International Organisations|Arrange the following Global Climate & Conservation Treaties by Year|Ramsar Wetland Convention|Montreal Protocol (Ozone)|Rio Earth Summit (UNFCCC)|Paris Climate Agreement|1971 → 1987 → 1992 → 2015.
General Science|Arrange the following Indian Space Milestones in chronological order|Aryabhata Satellite Launch|Chandrayaan-1 (Lunar Water Discovery)|Mangalyaan (Mars Orbiter Mission)|Aditya-L1 (Solar Observatory)|1975 → 2008 → 2013 → 2023.
Sports & Awards|Arrange the following Indian Sporting/Nobel Landmarks in chronological order|C.V. Raman's Nobel Prize in Physics|Abhinav Bindra's Olympic Gold|Neeraj Chopra's Tokyo Olympic Gold|D. Gukesh's World Chess Championship|1930 → 2008 → 2021 → 2024.
`;

export function buildGkBank(): {
  direct: RawQuestionDraft[];
  match: RawQuestionDraft[];
  stmtMed: RawQuestionDraft[];
  stmtHard: RawQuestionDraft[];
  excHard: RawQuestionDraft[];
  chronoHard: RawQuestionDraft[];
} {
  const direct = parseDirectBlocks(GK_DIRECT_BLOCKS, 1);
  const match = parseMatchBlock('gk', GK_MATCH_RAW, 10001);
  const stmtMed = parseBundleBlock('gk', GK_BUNDLES_MED_RAW, 20001);
  const stmtHard = parseBundleBlock('gk', GK_BUNDLES_HARD_M_RAW, 30001);
  const excHard = parseBundleBlock('gk', GK_BUNDLES_HARD_E_RAW, 40001);
  const chronoHard = parseChronoBlock('gk', GK_CHRONO_HARD_RAW, 50001);
  return { direct, match, stmtMed, stmtHard, excHard, chronoHard };
}
