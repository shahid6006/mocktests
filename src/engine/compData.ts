import {
  type DirectBlockConfig,
  type RawQuestionDraft,
  parseBundleBlock,
  parseDirectBlocks,
  parseMatchBlock,
} from './helpers';

// ============================================================
// 1. EASY TIER (80 Direct + 20 Matching = 100 Unique MCQs)
// ============================================================

const COMP_EASY_DIRECT_BLOCKS: DirectBlockConfig[] = [
  {
    sec: 'comp',
    sub: 'Terminology',
    catLabel: 'Computer Generations & Core Technologies',
    stemTpl: 'Which electronic switching technology characterised the <strong>{E}</strong> of computers?',
    rows: `
First Generation (1940s–1956)|Vacuum Tubes|ENIAC and UNIVAC I relied on bulky glass vacuum tubes consuming high power.
Second Generation (1956–1963)|Transistors|Invented at Bell Labs, transistors made computers smaller, faster and cooler.
Third Generation (1964–1971)|Integrated Circuits (ICs)|Jack Kilby and Robert Noyce pioneered silicon ICs carrying multiple transistors.
Fourth Generation (1971–Present)|VLSI Microprocessors|Very Large Scale Integration packed millions of transistors onto a single chip.
Fifth Generation (Present–AI)|ULSI & Artificial Intelligence|Ultra Large Scale Integration coupled with parallel processing and AI inference.
    `,
  },
  {
    sec: 'comp',
    sub: 'Storage & Operating Systems',
    catLabel: 'Binary & Digital Storage Units',
    stemTpl: 'In binary data measurement, what does <strong>{E}</strong> equal?',
    rows: `
1 Nibble|4 Bits|Half a byte (4 binary digits), representing one hexadecimal digit.
1 Byte|8 Bits|Standard addressable unit capable of encoding 256 distinct values (one ASCII character).
1 Kilobyte (binary IEC/JEDEC)|1024 Bytes|2^10 bytes used historically for main memory sizing.
1 Megabyte (binary)|1024 Kilobytes|Equals 2^20 (1,048,576) bytes.
1 Gigabyte (binary)|1024 Megabytes|Equals 2^30 bytes in RAM and OS partition reporting.
1 Terabyte (binary)|1024 Gigabytes|Equals 2^40 bytes, standard in modern solid-state and hard drives.
1 Petabyte (binary)|1024 Terabytes|Equals 2^50 bytes, used in enterprise data centres and cloud archives.
    `,
  },
  {
    sec: 'comp',
    sub: 'Hardware & Software',
    catLabel: 'CPU & Motherboard Registers / Components',
    stemTpl: 'Which CPU or system component is responsible for <strong>{E}</strong>?',
    rows: `
performing arithmetic calculations and bitwise logic comparisons|Arithmetic Logic Unit (ALU)|The ALU executes addition, subtraction, AND, OR and comparison ops inside the CPU.
fetching instructions, decoding opcodes and directing data timing signals|Control Unit (CU)|The Control Unit orchestrates instruction cycles across registers and buses.
holding the memory address of the next instruction to be fetched|Program Counter (PC)|Automatically increments after each instruction fetch unless altered by a branch.
holding the current instruction while it is decoded by the CPU|Instruction Register (IR)|Stores the fetched opcode and operand specifiers during execution.
storing intermediate arithmetic results inside the CPU|Accumulator (AC)|Primary general-purpose register interacting directly with ALU outputs.
storing firmware needed during power-on self-test (POST)|ROM / UEFI Flash Chip|Non-volatile read-only memory holding boot instructions before OS load.
providing ultra-fast static RAM directly between CPU cores and DRAM|L1 / L2 Cache Memory|SRAM cache reduces latency compared to accessing main DRAM.
    `,
  },
  {
    sec: 'comp',
    sub: 'Input/Output Devices',
    catLabel: 'Input & Output Peripheral Devices',
    stemTpl: 'Which specialised peripheral device is used primarily for <strong>{E}</strong>?',
    rows: `
reading bank cheques printed with magnetic iron-oxide ink characters|MICR (Magnetic Ink Character Recognition)|Banks rely on MICR readers to process cheque routing codes accurately.
evaluating multiple-choice bubble answer sheets in competitive exams|OMR (Optical Mark Reader)|OMR senses reflected light from darkened pencil/pen bubbles on grid sheets.
converting printed text documents into editable digital text characters|OCR (Optical Character Recognition)|OCR software parses scanned glyph shapes into ASCII/Unicode strings.
decoding vertical black-and-white stripe widths on retail product labels|Barcode Reader|Uses laser or optical sensors to translate EAN/UPC bar widths into product IDs.
producing large-scale architectural blueprints and vector engineering drawings|Plotter|Drives precision pens or wide-format vector heads across engineering sheets.
capturing live analogue audio waveforms into digital computer signals|Microphone|Input transducer converting acoustic air vibrations into electrical audio streams.
    `,
  },
  {
    sec: 'comp',
    sub: 'MS Word & MS Excel',
    catLabel: 'Standard Windows & MS Office Keyboard Shortcuts',
    stemTpl: 'In MS Word and Windows productivity suites, what action does the shortcut <strong>{E}</strong> perform?',
    rows: `
Ctrl + S|Save the active document|Writes pending changes in the open file to disk.
Ctrl + Z|Undo the last editing action|Reverts the most recent typing or formatting change.
Ctrl + Y|Redo or repeat the undone action|Restores an action previously reversed with Ctrl + Z.
Ctrl + F|Open the Find text search pane|Locates matching characters or words inside the current document.
Ctrl + H|Open Find and Replace dialog|Allows batch substitution of matched strings across the file.
Ctrl + K|Insert or edit a Hyperlink|Attaches a web URL, email or bookmark target to selected text.
Ctrl + E|Center-align the selected paragraph|Centres text horizontally between left and right margins in MS Word.
Ctrl + J|Justify paragraph alignment|Aligns text evenly along both left and right page margins.
F12 (in MS Word)|Open the Save As dialog box|Prompts for a new file name, folder path or file format.
F7 (in MS Office)|Launch Spelling & Grammar check|Scans the document for orthographic and syntax errors.
    `,
  },
  {
    sec: 'comp',
    sub: 'MS Word & MS Excel',
    catLabel: 'Core MS Excel Worksheet Functions',
    stemTpl: 'In MS Excel, which built-in function is used to <strong>{E}</strong>?',
    rows: `
add all numeric values across a specified cell range|=SUM()|Sums numbers inside ranges such as =SUM(A1:A10), ignoring text cells.
calculate the arithmetic mean of numeric cells in a range|=AVERAGE()|Divides the total of numeric entries by the count of numeric cells.
count only the cells that contain numbers within a range|=COUNT()|Use =COUNTA() to count non-empty cells including text; =COUNT() counts numbers only.
return the highest numeric value from a selected cell range|=MAX()|Identifies the single largest numeric figure in the argument range.
return the lowest numeric value from a selected cell range|=MIN()|Identifies the single smallest numeric figure in the argument range.
test a logical condition and return one value if true, another if false|=IF()|Core branching formula structured as =IF(condition, true_val, false_val).
insert the current system date (updating dynamically)|=TODAY()|Returns the current date without timestamp; =NOW() includes both date and time.
    `,
  },
  {
    sec: 'comp',
    sub: 'Internet & Search Engines',
    catLabel: 'Standard Internet & Web Protocols',
    stemTpl: 'Which network protocol handles <strong>{E}</strong> on TCP/IP networks?',
    rows: `
encrypted transmission of web pages over TLS (port 443)|HTTPS|Hypertext Transfer Protocol Secure encrypts browser-server traffic against eavesdropping.
unencrypted hypertext web page transfer (port 80)|HTTP|Stateless request-response application protocol powering the World Wide Web.
transferring files reliably between client and remote server (ports 20/21)|FTP|File Transfer Protocol moves binary or text files across hosts.
translating human-readable domain names into numeric IP addresses (port 53)|DNS|Domain Name System acts as the Internet's distributed directory.
automatically assigning dynamic IP addresses to hosts joining a LAN|DHCP|Dynamic Host Configuration Protocol leases IP, subnet mask and gateway settings.
resolving a known IPv4 address to its local physical MAC address|ARP|Address Resolution Protocol maps Layer-3 IPv4 to Layer-2 Ethernet MACs.
sending outgoing email from a mail client to a mail relay server|SMTP|Simple Mail Transfer Protocol pushes outbound messages across mail servers.
downloading email messages onto a local client and typically deleting from server|POP3|Post Office Protocol v3 retrieves mail for single-device offline reading.
synchronising folders and messages across multiple devices directly on the server|IMAP|Internet Message Access Protocol keeps mail state synced across web and phones.
    `,
  },
  {
    sec: 'comp',
    sub: 'Cyber Safety & Security',
    catLabel: 'Common Malware & Cyber Attack Categories',
    stemTpl: 'Which cybersecurity threat is specifically defined as <strong>{E}</strong>?',
    rows: `
encrypting a victim's files and demanding payment for the decryption key|Ransomware|Locks critical systems or data until a ransom (often cryptocurrency) is paid.
deceiving users via spoofed emails or fake portals to steal passwords or OTPs|Phishing|Social-engineering attack masquerading as trusted banks, portals or employers.
self-replicating across network links automatically without requiring host file attachment|Worm|Unlike a file-infecting virus, a worm spreads autonomously across network vulnerabilities.
disguising malicious payloads inside seemingly legitimate utility software|Trojan Horse|Named after the Greek myth; relies on user execution rather than self-replication.
secretly recording every keystroke typed by a user to harvest credentials|Keylogger|Captures keyboard inputs including passwords, PINs and chat messages.
overwhelming a server with massive coordinated traffic from a botnet to halt service|DDoS Attack|Distributed Denial of Service exhausts bandwidth or server threads using compromised bots.
inserting a malicious script or SQL payload into an untrusted web input form|SQL Injection|Exploits unparameterised database queries to read or alter backend records.
    `,
  },
  {
    sec: 'comp',
    sub: 'Terminology',
    catLabel: 'Standard File Format Extensions',
    stemTpl: 'What type of content is primarily stored in a file bearing the <strong>{E}</strong> extension?',
    rows: `
.docx|Microsoft Word XML Document|Modern default Office Open XML word-processing document format.
.xlsx|Microsoft Excel Spreadsheet Workbook|Compressed XML workbook storing worksheets, formulas and charts.
.pptx|Microsoft PowerPoint Presentation|Slide deck format supporting multimedia, transitions and notes.
.pdf|Portable Document Format|Created by Adobe to preserve fixed typography and layout across platforms.
.csv|Comma-Separated Values Plain Text|Lightweight tabular interchange format separating fields with commas.
.png|Portable Network Graphics Image|Lossless raster image format supporting alpha transparency without patents.
.exe|Windows Executable Program|Portable Executable binary launched directly by the Microsoft Windows OS.
    `,
  },
  {
    sec: 'comp',
    sub: 'E-mail',
    catLabel: 'Email Message Addressing & Header Fields',
    stemTpl: 'In standard electronic mail composition, what is the function of the <strong>{E}</strong> field?',
    rows: `
To:|Primary recipients directly addressed by the message|Visible to all recipients and expects primary action or attention.
Cc: (Carbon Copy)|Secondary recipients kept informed transparently|Visible to every To and Cc recipient in the message header.
Bcc: (Blind Carbon Copy)|Hidden recipients whose addresses remain concealed from others|Protects recipient privacy when mailing large distribution lists.
Subject:|Concise one-line summary of the email's topic|Displayed in inbox previews and helps recipients prioritise or filter mail.
Attachment|Binary or document files bundled alongside the message body|Encoded via MIME (Multipurpose Internet Mail Extensions) for transmission.
Reply-All|Responds simultaneously to the sender and every visible To/Cc address|Excludes Bcc recipients because their addresses were hidden.
    `,
  },
  {
    sec: 'comp',
    sub: 'Storage & Operating Systems',
    catLabel: 'Operating System Types & Core Utilities',
    stemTpl: 'Which operating system or system software tool matches the description: <strong>{E}</strong>?',
    rows: `
the central core component managing CPU scheduling, memory and hardware drivers|Kernel|Acts as the privileged bridge between user applications and physical hardware.
converting high-level source code wholly into machine code before execution|Compiler|Translates an entire C/C++ program into an executable binary ahead of run time.
translating and executing high-level program statements line by line|Interpreter|Reads and runs Python or JavaScript code dynamically statement by statement.
translating mnemonic assembly language instructions into binary machine code|Assembler|Converts low-level opcodes like MOV and ADD into CPU-executable machine bytes.
rearranging fragmented file clusters on an HDD into contiguous sectors|Disk Defragmenter|Reduces mechanical read/write head seek latency on magnetic hard drives.
an open-source Unix-like kernel created by Linus Torvalds in 1991|Linux|Powers Android phones, cloud servers and supercomputers worldwide.
    `,
  },
  {
    sec: 'comp',
    sub: 'Internet & Search Engines',
    catLabel: 'Web Navigation & Search Engine Terms',
    stemTpl: 'In web browsing and search engines, which term refers to <strong>{E}</strong>?',
    rows: `
the complete formatted web address specifying protocol, host and resource path|URL (Uniform Resource Locator)|Identifies exact resources on the web such as https://jkssb.nic.in/notices.
the clickable highlighted text or button linking one web page to another|Hyperlink|Enables non-linear navigation across hypertext documents on the World Wide Web.
the default opening landing page displayed when visiting a website root domain|Home Page|Usually served from index.html at the website root directory.
an automated software agent scanning websites to catalogue pages for a search engine|Web Crawler (Spider)|Continuously discovers new or updated URLs for indexing.
a saved shortcut stored inside the browser to revisit a favourite webpage quickly|Bookmark (Favourite)|Allows one-tap access to frequently visited study or exam portals.
    `,
  },
];

// Easy Matching (20 questions)
const COMP_EASY_MATCH_RAW = `
Terminology|Match the following Computer Pioneers with their Landmark Contributions|Charles Babbage:Analytical Engine ('Father of Computer')|Ada Lovelace:First Computer Programmer|Tim Berners-Lee:World Wide Web & HTML|Alan Turing:Turing Machine & Modern CS Foundations|Foundational pioneers shaped hardware architecture, software and the web.
Hardware & Software|Match the following Memory Types with their Characteristics|SRAM:Used in CPU Cache; fast, no refresh needed|DRAM:Main system RAM; requires periodic refresh|EEPROM / Flash:Non-volatile electrically erasable USB/SSD memory|Magnetic HDD:Spinning platters read by electromagnetic heads|Speed, cost and volatility dictate each layer of the memory hierarchy.
Input/Output Devices|Match the following Printer Technologies with their Mechanisms|Dot Matrix Printer:Impact pins striking an inked ribbon|Inkjet Printer:Spraying microscopic liquid ink droplets|Laser Printer:Electrostatic drum + dry toner + heated fuser|Thermal Printer:Heat-sensitive paper used at POS bill counters|Printers are classified broadly as impact (Dot Matrix) or non-impact (Inkjet/Laser/Thermal).
Storage & Operating Systems|Match the following Secondary Media with Approximate Capacities|3.5-inch Floppy Disk:1.44 MB|Standard CD-ROM:700 MB|Single-Layer DVD:4.7 GB|Single-Layer Blu-ray Disc:25 GB|Optical discs evolved from infrared CD lasers to blue-violet Blu-ray optics.
MS Word & MS Excel|Match the following Excel Symbols with their Formula Roles|= (Equals sign):Starts every Excel formula or function|$ (Dollar sign):Locks row/column into Absolute Cell Reference|: (Colon):Defines a continuous rectangular cell range|, (Comma):Separates distinct arguments or list items|Mastering absolute ($A$1) vs relative (A1) references prevents copy-paste errors.
MS Word & MS Excel|Match the following MS Word Ribbon Tabs with their Primary Tools|Insert Tab:Tables, Pictures, Page Numbers, Headers|Layout (Page Layout) Tab:Margins, Orientation, Page Size, Columns|Review Tab:Spelling & Grammar, Track Changes, Comments|View Tab:Read Mode, Print Layout, Ruler, Zoom|The Office Ribbon groups related commands logically across task-oriented tabs.
Cyber Safety & Security|Match the following Security Mechanisms with their Functions|Firewall:Filters incoming/outgoing packets by rule sets|Antivirus Software:Scans files against signatures and heuristics|Two-Factor Authentication (2FA):Requires password plus OTP or hardware token|CAPTCHA:Turing test blocking automated bot submissions|Layered defence combines perimeter filtering, endpoint scanning and strong authentication.
E-mail|Match the following Email Folder Names with their Purpose|Inbox:Incoming delivered messages|Sent:Copies of messages successfully dispatched|Drafts:Unfinished messages saved before sending|Spam / Junk:Suspected unsolicited or phishing mail filtered out|Organised mail folders separate trusted communication from automated junk.
Internet & Search Engines|Match the following Web Browsers with their Developers|Google Chrome:Google (Chromium / Blink engine)|Mozilla Firefox:Mozilla Foundation (Gecko engine)|Safari:Apple (WebKit engine)|Microsoft Edge:Microsoft (Chromium engine)|Modern browsers render HTML/CSS/JS inside sandboxed tabs.
Internet & Search Engines|Match the following Top-Level Domains (TLDs) with their Intended Sectors|.gov.in:Indian Government Ministries & Departments|.ac.in / .edu:Academic & Educational Institutions|.org:Non-profit & International Organisations|.com:Commercial Entities|Domain suffixes communicate institutional affiliation alongside DNS routing.
Terminology|Match the following Number Systems with their Radix (Base)|Binary:Base 2 (Digits 0, 1)|Octal:Base 8 (Digits 0–7)|Decimal:Base 10 (Digits 0–9)|Hexadecimal:Base 16 (Digits 0–9, A–F)|Hexadecimal condenses every 4 binary bits into a single compact digit.
Hardware & Software|Match the following Hardware Ports/Buses with their Uses|HDMI:High-definition uncompressed digital video + audio|RJ-45:8-pin Ethernet twisted-pair LAN connector|USB-C:Reversible universal data, video & power port|VGA (15-pin):Legacy analogue video monitor connector|Physical interfaces have steadily unified around high-speed digital USB-C and HDMI.
Input/Output Devices|Match the following Keyboard Key Categories with Examples|Modifier Keys:Ctrl, Alt, Shift, Windows Key|Toggle Keys:Caps Lock, Num Lock, Scroll Lock|Function Keys:F1 through F12|Navigation Keys:Home, End, Page Up, Page Down, Arrows|Toggle keys switch stateful modes with indicator LEDs.
Storage & Operating Systems|Match the following Desktop Operating Systems with their Creators|Windows 11:Microsoft|macOS Sonoma:Apple Inc.|Ubuntu Linux:Canonical Ltd.|BOSS Linux:C-DAC (India's Bharat Operating System Solutions)|BOSS Linux is an Indian government-backed Debian derivative supporting regional languages.
MS Word & MS Excel|Match the following MS Word Text Formatting Shortcuts with Actions|Ctrl + B:Bold selected text|Ctrl + I:Italicise selected text|Ctrl + U:Underline selected text|Ctrl + Shift + >:Increase font size incrementally|Keyboard formatting shortcuts speed up editorial document styling.
MS Word & MS Excel|Match the following Common Excel Error Codes with their Causes|#DIV/0!:Formula attempts division by zero or blank cell|#NAME?:Excel does not recognise formula name or text without quotes|#REF!:Formula points to a deleted or invalid cell reference|#VALUE!:Wrong data type supplied (e.g., adding text to number)|Reading error prefixes helps diagnose broken spreadsheet models quickly.
Cyber Safety & Security|Match the following Indian Cyber Bodies & Laws with their Roles|CERT-In:National nodal agency for cyber incident response|IT Act, 2000:India's primary legal framework for cybercrime & e-signatures|National Cyber Crime Helpline:1930 (financial cyber fraud reporting)|Sanchar Saathi / Chakshu:DoT portal to report fraud calls & lost phones|India's cyber governance combines IT Act statutes with rapid helpline response (1930).
E-mail|Match the following Email Etiquette & Protocol Terms with Meanings|MIME:Standard enabling non-ASCII text & file attachments|Signature Block:Automatic footer with sender's name & designation|Bounce Message:Automated error notice when mail delivery fails|Thread:Grouped chain of original message and replies|MIME extended plain-text SMTP to support rich media and documents.
Internet & Search Engines|Match the following Search Engine Operators with their Behaviour|Quotes ("exact phrase"):Matches words in that exact consecutive order|site:jkssb.nic.in:Restricts search results strictly to that domain|filetype:pdf:Finds downloadable PDF documents matching query|Minus sign (-word):Excludes pages containing that unwanted term|Boolean and search operators sharpen academic and regulatory lookups.
Terminology|Match the following Software Licensing Models with Descriptions|Freeware:Copyrighted software free to use, source code closed|Open-Source Software:Source code publicly inspectable, modifiable and redistributable|Shareware:Trial-limited software requiring fee for full use|Proprietary Software:Paid commercial licence restricting copying and code inspection|GPL, MIT and Apache are prominent open-source licences.
`;

// ============================================================
// 2. MEDIUM TIER (50 Direct + 30 Matching + 20 S-mode = 100)
// ============================================================

const COMP_MED_DIRECT_BLOCKS: DirectBlockConfig[] = [
  {
    sec: 'comp',
    sub: 'Storage & Operating Systems',
    catLabel: 'OS Memory & Process Scheduling Mechanisms',
    stemTpl: 'In Operating Systems theory, which mechanism refers to <strong>{E}</strong>?',
    rows: `
allowing a program larger than physical RAM to execute by swapping pages to disk|Virtual Memory|Maps virtual addresses to physical frames and page files seamlessly.
excessive disk page-swapping that degrades CPU execution throughput|Thrashing|Occurs when active working sets exceed available physical RAM frames.
a deadlock situation where processes wait indefinitely for resources held by one another|Deadlock|Requires four Coffman conditions: mutual exclusion, hold-and-wait, no preemption, circular wait.
a CPU scheduling policy giving each ready process an equal fixed time quantum|Round Robin (RR)|Prevents starvation in interactive time-sharing systems using preemptive slices.
keeping the shortest-burst-time job next in the execution queue to minimise average wait|Shortest Job First (SJF)|Provably optimal for minimum average waiting time among non-preemptive queues.
a process that has finished execution but still retains an entry in the process table|Zombie Process|Awaits the parent process to read its exit status via wait().
a non-preemptive scheduling defect where low-priority jobs wait indefinitely|Starvation (Indefinite Blocking)|Mitigated by 'ageing', which gradually boosts priority of waiting processes.
    `,
  },
  {
    sec: 'comp',
    sub: 'Internet & Search Engines',
    catLabel: 'OSI 7-Layer Model Functional Layers',
    stemTpl: 'Which layer of the ISO/OSI reference model is responsible for <strong>{E}</strong>?',
    rows: `
routing packets across heterogeneous networks using logical IP addresses|Network Layer (Layer 3)|Routers operate at Layer 3 using IP headers and routing tables.
reliable end-to-end delivery, flow control and TCP port multiplexing|Transport Layer (Layer 4)|TCP and UDP segments reside at the Transport Layer.
physical-link framing, error detection (CRC) and MAC addressing via switches|Data Link Layer (Layer 2)|Divided into LLC and MAC sublayers governing Ethernet frames.
converting bit streams into electrical voltages, optical pulses or radio waves|Physical Layer (Layer 1)|Hubs, repeaters and RJ-45 copper/fibre cables operate at Layer 1.
data encryption, compression and character encoding translation (e.g., ASCII/TLS)|Presentation Layer (Layer 6)|Prepares syntax and security formatting for application payloads.
managing dialogue checkpoints and synchronised communication sessions|Session Layer (Layer 5)|Establishes, maintains and tears down persistent application dialogues.
interfacing directly with end-user services like HTTP, SMTP and DNS|Application Layer (Layer 7)|Topmost OSI layer consumed by browsers and mail clients.
    `,
  },
  {
    sec: 'comp',
    sub: 'MS Word & MS Excel',
    catLabel: 'Intermediate & Analytical Excel Functions',
    stemTpl: 'Which MS Excel function accurately solves the requirement: <strong>{E}</strong>?',
    rows: `
look up a value vertically in the leftmost column of a table and return a corresponding column value|=VLOOKUP()|Searches column 1 of table_array; use FALSE (0) for exact key match.
count cells in a range that satisfy a single criterion such as marks >= 40|=COUNTIF()|Applies conditional matching like =COUNTIF(B2:B50, ">=40").
combine text strings from multiple cells into a single joined string|=CONCAT()|Replaces legacy CONCATENATE to merge strings across cells.
extract a specified number of characters starting from the left of a text cell|=LEFT()|Syntax =LEFT(text, num_chars) pulls leading prefixes such as district codes.
remove extra irregular leading, trailing and repeated spaces from text|=TRIM()|Leaves only single spaces between words—vital when cleaning imported data.
round a number cleanly to a fixed number of decimal places|=ROUND()|Unlike display formatting, =ROUND(num, digits) alters the actual stored value.
check if a cell formula evaluated to any Excel error and return a fallback text|=IFERROR()|Wraps formulas like =IFERROR(A1/B1, "N/A") to suppress #DIV/0!.
    `,
  },
  {
    sec: 'comp',
    sub: 'Cyber Safety & Security',
    catLabel: 'Cryptography & Security Concepts',
    stemTpl: 'In information security, which term describes <strong>{E}</strong>?',
    rows: `
using the exact same secret key for both encryption and decryption (e.g., AES)|Symmetric Encryption|Fast bulk data encryption where sender and receiver share a secret key.
using a mathematically linked public key to encrypt and private key to decrypt (e.g., RSA)|Asymmetric (Public-Key) Encryption|Enables secure key exchange and digital signatures without sharing private keys.
generating a fixed-length irreversible digital fingerprint of data (e.g., SHA-256)|Cryptographic Hashing|Even a single-bit input change produces an entirely different hash digest.
verifying document authenticity, sender identity and non-repudiation via private key|Digital Signature|Decryptable with the signer's public key to prove integrity and origin.
an attacker secretly intercepting and possibly altering communications between two parties|Man-in-the-Middle (MitM) Attack|Common over unsecured public Wi-Fi without strict TLS certificate checks.
gaining unauthorised access by systematically trying all possible character combinations|Brute-Force Attack|Slowed dramatically by long passphrases, account lockouts and rate limiting.
a previously unknown software flaw exploited by attackers before a vendor patch exists|Zero-Day Vulnerability|Leaves zero days of warning before active exploitation begins.
    `,
  },
  {
    sec: 'comp',
    sub: 'Terminology',
    catLabel: 'Binary Arithmetic, Logic Gates & Codes',
    stemTpl: 'Which digital logic or encoding standard matches: <strong>{E}</strong>?',
    rows: `
a logic gate outputting 1 ONLY when both binary inputs are 1|AND Gate|Boolean multiplication Y = A · B.
a universal logic gate whose output is 0 ONLY when all inputs are 1|NAND Gate|Any Boolean circuit can be built exclusively from NAND gates.
a logic gate outputting 1 exclusively when its two binary inputs differ|XOR Gate|Fundamental building block for binary half-adders and parity checkers.
a universal 16-to-32-bit character encoding standard covering all world scripts and emojis|UTF-8 / Unicode|Supersedes 7-bit ASCII (128 chars) with backward-compatible variable encoding.
converting decimal number 25 into its exact 8-bit binary representation|00011001|16 + 8 + 1 = 25 (bits 4, 3 and 0 set).
the 2's complement representation mechanism used by CPUs for signed integers|Invert all bits and add 1|Eliminates the dual zero (+0/-0) problem and simplifies subtraction into addition.
    `,
  },
  {
    sec: 'comp',
    sub: 'Hardware & Software',
    catLabel: 'System Bus, BIOS/UEFI & Architecture Concepts',
    stemTpl: 'In computer architecture, which concept describes <strong>{E}</strong>?',
    rows: `
the bidirectional parallel pathway carrying actual data bytes between CPU, RAM and I/O|Data Bus|Bus width (e.g., 64-bit) governs how much data transfers per bus cycle.
the unidirectional pathway carrying physical memory locations specified by the CPU|Address Bus|An n-bit address bus directly addresses 2^n memory locations.
the stored-program computer model sharing one memory space for instructions and data|Von Neumann Architecture|Faces the 'Von Neumann bottleneck' over shared instruction/data fetch bus.
an architecture separating physical instruction memory and data memory buses|Harvard Architecture|Common in DSPs and microcontrollers for simultaneous instruction/data fetch.
enabling hardware devices to transfer blocks directly to RAM without constant CPU intervention|Direct Memory Access (DMA)|Frees CPU cores while NVMe or network adapters stream data to memory.
the modern extensible firmware interface replacing legacy 16-bit BIOS with GPT boot support|UEFI|Supports drives above 2 TB, Secure Boot and graphical setup menus.
    `,
  },
  {
    sec: 'comp',
    sub: 'E-mail',
    catLabel: 'Email Authentication & Security Standards',
    stemTpl: 'Which email infrastructure standard ensures <strong>{E}</strong>?',
    rows: `
publishing authorised sending IP addresses inside DNS TXT records to prevent domain spoofing|SPF (Sender Policy Framework)|Receiving servers verify whether the sending mail IP is listed by the domain owner.
attaching a cryptographic RSA signature in mail headers to prove message integrity in transit|DKIM (DomainKeys Identified Mail)|Confirms the email body and selected headers were unaltered since leaving the domain.
telling receiving servers how to quarantine or reject mail failing both SPF and DKIM|DMARC|Provides domain alignment policy and reporting back to domain administrators.
encrypting connections opportunistically or strictly between SMTP relays|STARTTLS|Upgrades plaintext port 25/587 SMTP sessions into encrypted TLS tunnels.
flagging forged sender display names crafted to mimic senior officials|Whaling / BEC Detection|Business Email Compromise targets finance or leadership teams via lookalike domains.
    `,
  },
  {
    sec: 'comp',
    sub: 'Input/Output Devices',
    catLabel: 'Display, Port & Storage Interface Specifications',
    stemTpl: 'Which technical interface or display parameter measures <strong>{E}</strong>?',
    rows: `
how many times per second a monitor redraws its screen image (measured in Hz)|Refresh Rate|A 120 Hz display updates twice as frequently as a standard 60 Hz panel.
the physical diagonal pixel grid density of a printed or scanned image|DPI / PPI (Dots or Pixels Per Inch)|Higher DPI yields sharper text and finer raster print detail.
the ultra-fast NVMe protocol running directly over PCIe lanes instead of legacy SATA|NVMe over PCIe|Removes SATA's 600 MB/s ceiling to achieve multi-GB/s solid-state throughput.
a mechanical key actuation technology or display crystal switching time|Response Time (ms)|Low millisecond response time minimises ghosting on fast-moving visuals.
the non-volatile backup battery on a motherboard preserving RTC clock and CMOS settings|CR2032 CMOS Battery|Powers the real-time clock when wall AC power is disconnected.
    `,
  },
];

// Medium Matching (30 questions)
const COMP_MED_MATCH_RAW = `
Storage & Operating Systems|Match the following CPU Scheduling Concepts with their Definitions|Turnaround Time:Total time from job submission to final completion|Waiting Time:Time spent idling inside the ready queue|Context Switch:Saving old PCB state and loading next process PCB|Throughput:Number of processes completed per unit time|Minimising turnaround and waiting times while keeping context-switch overhead low is core to OS design.
Internet & Search Engines|Match the following TCP/IP Ports with their Default Services|Port 22:SSH (Encrypted remote shell)|Port 25:SMTP (Mail relay transfer)|Port 53:DNS (Domain name resolution)|Port 443:HTTPS (TLS-secured HTTP web traffic)|Well-known ports (0–1023) are standardised by IANA.
MS Word & MS Excel|Match the following MS Word / Excel Features with their Purpose|Mail Merge:Generates personalised batch letters from a data source|Macro (VBA):Automates repetitive multi-step formatting or calculations|PivotTable:Summarises, groups and cross-tabulates large Excel datasets|Freeze Panes:Keeps header rows or columns locked while scrolling|Automation and tabular summary features distinguish power spreadsheet users.
Cyber Safety & Security|Match the following Cyber Laws & Concepts with Accurate Facts|Section 66C (IT Act):Punishment for identity theft / fraudulent password use|Section 66D (IT Act):Cheating by personation using computer resource|Section 43 (IT Act):Civil liability/compensation for unauthorised computer damage|Section 66A (Struck Down):Invalidated by Supreme Court in Shreya Singhal (2015)|Understanding IT Act 2000 provisions is directly relevant to police cyber cells.
Hardware & Software|Match the following Storage/Bus Generations with Peak Theoretical Speeds|USB 2.0 High-Speed:480 Mbps|USB 3.2 Gen 1 (formerly 3.0):5 Gbps|SATA III (6 Gbps):~600 MB/s real payload|PCIe 4.0 x4 NVMe SSD:Up to ~7,000 MB/s|Interface generations dictate whether modern SSDs hit full bandwidth.
Terminology|Match the following Cloud Computing Models with Examples/Scope|IaaS (Infrastructure as a Service):Virtual machines, storage & networks (e.g., AWS EC2)|PaaS (Platform as a Service):Managed runtime & app deployment without OS management|SaaS (Software as a Service):Ready browser-hosted applications (e.g., Google Workspace)|On-Premises:Hardware and software wholly owned inside local server rooms|Cloud service tiers trade operational control for managed convenience.
Input/Output Devices|Match the following Display Panel Types with Key Characteristics|IPS (In-Plane Switching):Superior colour accuracy and wide viewing angles|TN (Twisted Nematic):Fast response and low cost, narrower viewing angles|VA (Vertical Alignment):High native contrast ratio and deep blacks|OLED (Organic LED):Self-emissive per-pixel lighting with infinite contrast|Panel technologies balance contrast, response speed and colour fidelity.
E-mail|Match the following Email Protocols with Exact Roles|SMTP (Submission 587):Authenticated client-to-server mail submission|IMAP (993 IMAPS):Encrypted multi-device folder sync keeping mail on server|POP3 (995 POP3S):Encrypted single-client mail retrieval|HTTP/HTTPS Webmail:Browser interface accessing server-side mailbox|Modern mail setups rely heavily on IMAPS (993) and authenticated SMTP submission (587).
Storage & Operating Systems|Match the following File Systems with Native Platforms|NTFS:Default journaling file system for Windows|ext4:Standard journaling file system for Linux|APFS:Apple File System optimised for flash/SSD storage|FAT32:Legacy cross-platform format limited to 4 GB max single file|FAT32 fails when copying single files larger than 4 GB (like HD ISOs).
MS Word & MS Excel|Match the following MS Excel Reference Types with Copy Behaviour|A1 (Relative):Both column and row adjust automatically when copied|$A$1 (Absolute):Both column and row remain permanently locked|$A1 (Mixed):Column A locked; row number shifts when copied down|A$1 (Mixed):Column letter shifts right; row 1 remains locked|Mixed references ($A1 vs A$1) are essential for single-formula multiplication tables.
Cyber Safety & Security|Match the following Malware Families with Historical Examples|ILOVEYOU (2000):VBScript email worm spreading via Outlook contacts|Stuxnet (2010):Targeted industrial SCADA/PLC centrifuges|WannaCry (2017):Ransomware worm exploiting Windows SMB EternalBlue|Pegasus:Commercial spyware capable of zero-click phone compromise|Historical incidents illustrate the evolution from pranks to nation-state cyber tools.
Internet & Search Engines|Match the following Network Topologies with Structural Traits|Star Topology:All nodes connect to a central switch; single-cable cut affects 1 node|Bus Topology:Shared single backbone coaxial cable terminated at both ends|Mesh Topology:Multiple redundant point-to-point links; highest fault tolerance|Ring Topology:Each node links to two neighbours in a closed token loop|Modern switched Ethernet LANs overwhelmingly implement physical Star topology.
Terminology|Match the following Database Concepts with SQL/RDBMS Terms|Primary Key:Uniquely identifies each tuple; cannot be NULL|Foreign Key:References a Primary Key in another table to enforce integrity|Normalization (3NF):Reduces data redundancy and update anomalies|ACID Properties:Atomicity, Consistency, Isolation, Durability|Relational databases rely on keys and normalisation to prevent data corruption.
Hardware & Software|Match the following Memory Characteristics with Correct Facts|Registers:Fastest CPU-internal storage (~1 cycle latency)|L1 Cache:Split instruction/data SRAM closest to execution core|RAM (DRAM):Volatile main memory losing data upon power loss|NVMe SSD:Non-volatile NAND flash persistent across reboots|Access speed drops by orders of magnitude moving from registers down to SSDs.
MS Word & MS Excel|Match the following MS Word Views & Features with Functions|Track Changes:Highlights insertions and deletions for collaborative review|Footnote:Explanatory note placed at the bottom of the current page|Endnote:Reference note collected at the end of a section or document|Watermarking:Faint background text ('CONFIDENTIAL') behind body text|Footnotes appear page-by-page whereas endnotes accumulate at document end.
Cyber Safety & Security|Match the following Network Security Devices with OSI Layers|Packet-Filtering Firewall:Stateless inspection at Network/Transport (Layers 3–4)|Stateful Inspection Firewall:Tracks active TCP/UDP connection states|WAF (Web Application Firewall):Inspects HTTP payloads at Layer 7 against XSS/SQLi|IDS / IPS:Detects or actively blocks anomalous intrusion signatures|Layer-7 WAFs catch application exploits invisible to basic port firewalls.
Storage & Operating Systems|Match the following Linux Command-Line Utilities with Actions|ls -la:Lists all directory files including hidden dot-files|chmod 755:Modifies file read/write/execute permission bits|grep:Searches text streams for matching regular-expression patterns|ps / top:Displays running processes and real-time resource usage|Basic POSIX commands form the toolkit of Linux administration and forensics.
E-mail|Match the following Mail Threats with Attack Techniques|Email Spoofing:Forging the 'From:' header to imitate trusted senders|Spear Phishing:Targeted phishing crafted using specific victim details|Mail Bombing:Flooding an inbox with thousands of automated messages|Malicious Macro Attachment:Infected .docm/.xlsm triggering VBA payload on open|Disabling Office macros from internet sources neutralises common attachment attacks.
Internet & Search Engines|Match the following Search Engine Architecture Stages with Functions|Web Crawling (Spidering):Automated bots discovering and fetching web pages|Indexing:Parsing extracted terms into inverted lookup structures|Ranking Algorithm:Scoring indexed pages by relevance, authority and UX|SERP Rendering:Displaying ranked snippets, links and knowledge panels|Search engines build inverted indexes long before a user types a query.
Terminology|Match the following Programming Language Paradigms with Examples|C:Procedural compiled systems language with manual pointers|Python:Interpreted dynamically typed multi-paradigm language|SQL:Declarative query language for relational data|HTML5:Declarative markup language structuring web documents|HTML defines document structure rather than Turing-complete procedural logic.
MS Word & MS Excel|Match the following MS Excel Shortcuts with Operations|Ctrl + ; (Semicolon):Inserts static current date into selected cell|Ctrl + Shift + ; (Colon):Inserts static current time into selected cell|Alt + =:AutoSum selected adjacent numeric range|F2:Enters inline Edit Mode inside the active cell|Ctrl + ; inserts a fixed static date, unlike =TODAY() which recalculates.
Hardware & Software|Match the following Motherboard Connectors/Buses with Roles|24-Pin ATX Connector:Primary mainboard DC power supply from PSU|M.2 Key-M Slot:Hosts compact NVMe solid-state drives|PCIe x16 Slot:High-bandwidth lane interface for discrete GPUs|DIMM Slots:Dual In-line Memory Modules holding desktop RAM|M.2 slots eliminate separate SATA data and power cabling for SSDs.
Input/Output Devices|Match the following Biometric Sensors with Recognition Modalities|Capacitive Fingerprint Scanner:Measures ridge-valley capacitance differences on skin|Optical Iris Scanner:Photographs unique coloured iris muscle patterns|Facial 3D Depth Sensor:Projects infrared dot matrix against spoofing photos|Voiceprint Recogniser:Matches acoustic vocal-tract spectral features|Biometric systems match physiological or behavioural traits against enrolled templates.
Storage & Operating Systems|Match the following Boot & Partition Concepts with Definitions|MBR (Master Boot Record):Legacy partition table capped at 2 TB disks & 4 primary partitions|GPT (GUID Partition Table):Modern UEFI standard supporting >2 TB disks & 128 partitions|Bootloader (GRUB / Windows Boot Mgr):Small program loading the OS kernel into RAM|Swap Space / Pagefile:Disk space acting as overflow when physical RAM fills|GPT includes redundant backup partition headers to prevent corruption.
Cyber Safety & Security|Match the following Privacy & Forensics Concepts with Definitions|VPN (Virtual Private Network):Creates an encrypted tunnel hiding traffic from local ISP/Wi-Fi|Incognito / Private Mode:Skips local browser history/cookies (does NOT hide IP from ISP)|Steganography:Concealing secret data payloads inside ordinary images or audio|Chain of Custody:Documented log proving digital evidence remained untampered|Police cyber units enforce strict hash verification and chain-of-custody logs.
Internet & Search Engines|Match the following IPv4 vs IPv6 Technical Specs with Values|IPv4 Address Length:32 bits (four dotted octets)|IPv6 Address Length:128 bits (eight colon-separated hex groups)|Loopback Address (IPv4):127.0.0.1|Private Class C IPv4 Block:192.168.0.0/16|IPv6 expands address capacity to 2^128 unique addresses to solve IPv4 exhaustion.
MS Word & MS Excel|Match the following Excel Chart Types with Best Analytical Uses|Line Chart:Tracking continuous time-series trends across months|Pie Chart:Showing percentage share of parts within one 100% whole|Scatter (XY) Plot:Visualising correlation between two numeric variables|Bar / Column Chart:Comparing discrete categorical magnitudes side by side|Choosing the right chart prevents misrepresenting categorical vs continuous data.
Terminology|Match the following Data Compression & Encoding Formats with Types|ZIP / 7z:Lossless archive compression for files and folders|MP3 / AAC:Lossy perceptual audio compression|FLAC:Lossless archival audio compression|H.265 (HEVC):High-efficiency video codec for 4K streaming|Lossless formats reconstruct the exact original bit-for-bit data upon extraction.
Hardware & Software|Match the following Parallel & Distributed Computing Concepts with Definitions|Multicore Processor:Single physical silicon die containing multiple independent CPU cores|Hyper-Threading (SMT):Allows one physical core to execute two logical hardware threads|GPU Compute:Thousands of lightweight parallel ALUs ideal for graphics & AI matrices|UPS (Uninterruptible Power Supply):Battery backup protecting hardware from sudden outages & surges|GPUs excel at SIMD matrix workloads unlike latency-optimised CPU cores.
E-mail|Match the following Web & Email Security Indicators with Meanings|Padlock + HTTPS:Browser verified TLS certificate & encrypted transport|SPF = PASS:Sender's IP is authorised by domain DNS record|Punycode (xn--...):ASCII encoding exposing lookalike international homograph domains|Unsubscribe Link (Legitimate):Opt-out mechanism mandated in compliant bulk newsletters|Homograph phishing uses lookalike Cyrillic characters that browsers reveal via Punycode.
`;

// Medium Statement-Based S-mode (20 questions)
const COMP_MED_STMT_RAW = `
Storage & Operating Systems|S|Virtual Memory & Paging|T:Virtual memory allows processes to exceed physical RAM size using disk swap.|T:A page fault occurs when a referenced memory page is not currently in RAM.|F:Thrashing increases CPU utilisation because the CPU executes more user programs.|Thrashing drops CPU utilisation sharply as the OS spends most cycles swapping pages.
Internet & Search Engines|S|IPv4 & IPv6 Addressing|T:IPv4 uses 32-bit addresses written in dotted-decimal notation.|F:Class C private addresses begin with 10.0.0.0 and support 16 million hosts.|T:127.0.0.1 is reserved as the local host loopback test address.|10.0.0.0/8 is Class A private; Class C private is 192.168.0.0/16.
MS Word & MS Excel|S|Excel Cell Referencing & Formulas|T:Every formula in MS Excel must begin with an equals (=) or plus (+) sign.|T:Prefixing both column and row with $ ($B$4) locks the reference during AutoFill.|F:=COUNT(A1:A10) counts both text labels and numeric scores.|=COUNT() counts only numeric entries; =COUNTA() counts all non-empty cells.
Cyber Safety & Security|S|Symmetric vs Asymmetric Cryptography|T:Symmetric ciphers use the same shared key to encrypt and decrypt data.|T:Asymmetric cryptography uses a public key and a mathematically paired private key.|F:AES-256 is an asymmetric cipher typically used for digital signatures.|AES-256 is symmetric; RSA and ECDSA are asymmetric ciphers.
Hardware & Software|S|RAM & ROM Characteristics|T:DRAM requires periodic electrical refresh cycles to retain stored bits.|T:SRAM is faster than DRAM and is used inside CPU L1/L2 caches.|F:All data stored inside DRAM persists safely after the system powers down.|DRAM is volatile memory and loses its contents when power is removed.
E-mail|S|Email Protocols (SMTP, IMAP, POP3)|T:SMTP handles outbound mail submission and relay between mail servers.|T:IMAP synchronises read/unread status and folders across phone and laptop.|F:Bcc recipients can see the full list of all other Bcc recipients.|Bcc keeps all hidden recipients concealed from every other recipient.
Terminology|S|Compiler vs Interpreter|T:A compiler translates an entire source program into machine code prior to run time.|T:An interpreter parses and executes code statement by statement at run time.|F:Compiled C executables always run slower than interpreted Python scripts.|Compiled native machine binaries typically execute significantly faster than interpreted bytecode.
Input/Output Devices|S|OCR, OMR and MICR|T:OMR detects darkened pencil or ink bubbles on standardised test sheets.|T:MICR reads bank cheque numbers printed in magnetisable iron-oxide ink.|F:Barcode scanners require magnetic ink to decode retail UPC labels.|Barcode readers use optical lasers/LEDs, not magnetic ink.
Storage & Operating Systems|S|Multitasking & Deadlocks|T:Preemptive multitasking lets the OS reclaim CPU control when a time slice expires.|F:A deadlock can occur even if processes never hold one resource while waiting for another.|T:Starvation occurs when low-priority processes wait indefinitely in the ready queue.|Hold-and-wait is one of the four mandatory Coffman conditions for deadlock.
MS Word & MS Excel|S|MS Word Document Layout Tools|T:Headers and footers repeat automatically across pages unless differentiated per section.|T:Track Changes records insertions, deletions and formatting edits for reviewer approval.|F:Ctrl + J aligns all paragraph text strictly flush against the left margin only.|Ctrl + J justifies text cleanly to both left and right margins.
Internet & Search Engines|S|DNS & DHCP Operation|T:DNS translates memorable hostnames into numeric IP addresses.|T:DHCP dynamically leases IP addresses and subnet masks to newly connected clients.|F:HTTP natively encrypts form passwords using TLS certificates on port 80.|HTTP on port 80 is plaintext; HTTPS on port 443 provides TLS encryption.
Cyber Safety & Security|S|Phishing, Ransomware & Firewalls|T:Ransomware encrypts victim files and demands payment for decryption keys.|F:Incognito browser mode hides all web traffic from your ISP and office network admin.|T:Two-Factor Authentication adds a second verification factor beyond a password.|Incognito only skips local browser history/cookies; network traffic remains visible to ISPs/routers.
Hardware & Software|S|CPU Instruction Cycle|T:The Fetch-Decode-Execute cycle drives processor execution of machine instructions.|T:The Program Counter tracks the memory address of the next instruction.|F:The Arithmetic Logic Unit permanently stores user documents across power cycles.|ALU performs transient register calculations; SSD/HDD stores files persistently.
Terminology|S|Open Source vs Freeware|T:Open-source software permits users to inspect, modify and redistribute source code.|F:Freeware guarantees full public access to the original editable source code.|T:Linux is distributed under the GNU General Public License (GPL).|Freeware is zero-cost binary software whose source code normally remains closed.
MS Word & MS Excel|S|Excel Logic & Lookup Functions|T:=VLOOKUP() searches vertically in the leftmost column of a specified table.|T:=IFERROR() catches formula errors like #DIV/0! and outputs a clean fallback.|F:=NOW() inserts only the static date and never includes the current time.|=NOW() returns both current date and time dynamically; =TODAY() returns date only.
E-mail|S|Attachments & MIME|T:MIME enables emails to carry non-ASCII characters and binary PDF/image attachments.|T:Reply-All sends a response to the original sender plus visible To and Cc addresses.|F:Forwarding an email automatically strips away all file attachments by default.|Forwarding preserves original attachments along with the quoted message body.
Internet & Search Engines|S|Browser Caches & Cookies|T:Cookies store small state tokens such as active login sessions in the browser.|T:Browser caching saves static CSS/images locally to speed up repeat visits.|F:Clearing cookies permanently deletes all files downloaded into the Windows Downloads folder.|Clearing cookies removes site state/logins, not files saved in Downloads.
Storage & Operating Systems|S|File Systems & Disk Partitioning|T:NTFS supports file-level permissions, journaling and large single files beyond 4 GB.|F:FAT32 permits storing single video files up to 64 GB without splitting.|T:GPT partitioning removes MBR's 2 TB disk ceiling under UEFI firmware.|FAT32 has a strict 4 GB minus 1 byte maximum file size limit.
Cyber Safety & Security|S|Password Hygiene & Hashing|T:Storing passwords as salted cryptographic hashes protects credentials if a database leaks.|T:A passphrase of four unrelated words offers high entropy against dictionary attacks.|F:MD5 is currently recommended as the strongest gold-standard password hashing algorithm.|MD5 is cryptographically broken and fast to crack; Argon2 or bcrypt is recommended.
Hardware & Software|S|USB, HDMI & Storage Buses|T:HDMI transmits both uncompressed high-definition video and multi-channel audio.|T:NVMe SSDs communicate over PCIe lanes for much higher bandwidth than SATA III.|F:VGA cables carry encrypted digital 4K video alongside surround-sound audio.|VGA is an unencrypted legacy analogue video-only interface.
`;

// ============================================================
// 3. HARD TIER (20 Matching + 50 M-mode + 30 E-mode = 100)
// ============================================================

const COMP_HARD_MATCH_RAW = `
Storage & Operating Systems|Match the following UNIX/OS Process States & Transitions with Events|Ready → Running:CPU Scheduler dispatches process to core|Running → Waiting (Blocked):Process issues synchronous disk I/O or waits on mutex|Running → Ready:Time quantum expires (Preemption)|Waiting → Ready:Hardware interrupt signals I/O completion|A process never transitions directly from Waiting to Running without entering the Ready queue.
Internet & Search Engines|Match the following TCP/IP Encapsulation Units with Layers|Application Layer:Data / Message|Transport Layer (TCP):Segment|Internet Layer (IP):Packet / Datagram|Network Access Layer:Frame (with MAC header + FCS trailer)|Encapsulation adds headers top-down and strips them bottom-up at destination.
Cyber Safety & Security|Match the following OWASP Web Vulnerabilities with Mitigations|SQL Injection (SQLi):Prepared Statements / Parameterised Queries|Cross-Site Scripting (XSS):Context-aware HTML output encoding + CSP|Cross-Site Request Forgery (CSRF):SameSite cookies + anti-CSRF synchroniser tokens|Broken Access Control:Server-side RBAC authorisation checks on every endpoint|Input sanitisation alone cannot stop CSRF or broken access control.
MS Word & MS Excel|Match the following Advanced Excel Functions with Outputs|=INDEX(A1:C5, 2, 3):Returns value at row 2, column 3 of range|=MATCH("Leh", A1:A10, 0):Returns relative row position of exact match "Leh"|=COUNTIFS(A1:A9,"M",B1:B9,">50"):Counts rows matching multiple simultaneous criteria|=SUMPRODUCT(A1:A4, B1:B4):Multiplies corresponding elements and sums products|INDEX/MATCH overcomes VLOOKUP's inability to look leftward.
Hardware & Software|Match the following CPU Pipeline & Architecture Hazards with Causes|Structural Hazard:Two instructions compete for the same hardware unit simultaneously|Data Hazard (RAW):Instruction needs register output not yet written by prior instruction|Control Hazard:Branch decision stalls instruction fetch pipeline|Cache Miss Penalty:Requested word absent in SRAM; CPU stalls fetching from DRAM|Forwarding and branch prediction mitigate pipeline stalls in modern CPUs.
Terminology|Match the following Boolean Algebra Laws with Identities|De Morgan's First Law:NOT(A AND B) = (NOT A) OR (NOT B)|De Morgan's Second Law:NOT(A OR B) = (NOT A) AND (NOT B)|Idempotent Law:A OR A = A; A AND A = A|Absorption Law:A OR (A AND B) = A|De Morgan's laws convert NAND/NOR forms seamlessly in digital logic simplification.
E-mail|Match the following Email Header Fields with Forensic Significance|Received: Hop Chain:Traces every intermediate mail server IP chronologically|Return-Path:Address receiving non-delivery bounce reports|Authentication-Results:Shows SPF, DKIM and DMARC pass/fail verdicts|Message-ID:Globally unique identifier assigned by originating MTA|Forensic analysts inspect bottom-to-top Received headers rather than easily forged From headers.
Storage & Operating Systems|Match the following Page Replacement Algorithms with Behaviour|FIFO:Evicts the oldest loaded page (vulnerable to Belady's anomaly)|LRU (Least Recently Used):Evicts page unused for longest time; stack algorithm|Optimal (Belady's):Theoretically evicts page unused longest in future (unimplementable)|Clock (Second Chance):Approximates LRU efficiently using circular reference bit|FIFO uniquely exhibits Belady's anomaly where adding RAM frames can increase page faults.
Internet & Search Engines|Match the following Routing & Switching Terms with Behaviours|MAC Address Table (CAM):Switch table mapping 48-bit MACs to physical ports|ARP Cache:Host table mapping local IPv4 to MAC addresses|Default Gateway:Router IP handling traffic destined outside local subnet|Subnet Mask (/24):Divides 32-bit IPv4 into network prefix and host ID bits|Switches forward Layer-2 frames by MAC while routers forward Layer-3 packets across subnets.
Cyber Safety & Security|Match the following PKI & TLS Components with Functions|Certificate Authority (CA):Trusted entity digitally signing X.509 identity certificates|CRL / OCSP:Mechanisms checking whether a TLS certificate was revoked early|Session Key (Ephemeral):Symmetric AES/ChaCha20 key negotiated per TLS handshake|Forward Secrecy (ECDHE):Prevents past traffic decryption even if server private key leaks later|TLS uses asymmetric ECDHE/signatures for handshake, then fast symmetric ciphers for payload.
MS Word & MS Excel|Match the following Excel Pivot & Data Tools with Capabilities|Conditional Formatting:Applies dynamic colours/icons based on cell rules|Data Validation:Restricts cell input to dropdown lists or numeric ranges|Goal Seek:Finds input cell value needed to reach a target formula output|Slicer:Interactive visual filter buttons controlling PivotTables|Goal Seek performs single-variable back-solving without writing macros.
Hardware & Software|Match the following SSD & Flash Engineering Terms with Concepts|Wear Levelling:Distributes NAND write/erase cycles evenly to extend SSD lifespan|TRIM Command:OS notifies SSD which deleted blocks can be pre-erased|SLC vs QLC NAND:1 bit per cell (highest endurance) vs 4 bits per cell (highest density)|TBW (Terabytes Written):Manufacturer endurance rating for total cumulative writes|Unlike spinning HDDs, NAND flash requires erasing entire blocks before rewriting pages.
Terminology|Match the following Data Structures with Access Profiles|Stack:LIFO (Last-In, First-Out) used in function call frames & undo|Queue:FIFO (First-In, First-Out) used in print spoolers & BFS|Hash Table:O(1) average lookup via key-to-bucket hash function|Binary Search Tree:Ordered tree supporting O(log n) balanced search|OS interrupt stacks and undo buffers rely on LIFO Stack semantics.
Input/Output Devices|Match the following Accessibility & Touch Hardware Mechanisms with Principles|Capacitive Touchscreen:Detects finger-induced distortion of electrostatic grid|Resistive Touchscreen:Senses physical pressure closing two conductive layers (works with stylus/gloves)|E-Ink (Electrophoretic) Display:Reflective microcapsules consuming power only during page refreshes|NFC Reader (13.56 MHz):Short-range (<4 cm) contactless inductive coupling for transit/cards|Capacitive screens support multi-touch but fail with non-conductive gloves unless specialised.
Storage & Operating Systems|Match the following Virtualisation & Container Concepts with Distinctions|Type-1 Hypervisor:Runs bare-metal directly on hardware (e.g., KVM, ESXi)|Type-2 Hypervisor:Runs atop a host OS (e.g., VirtualBox on Windows)|Container (Docker):Shares host Linux kernel via namespaces & cgroups (lightweight)|Live Migration:Moves running VM across physical hosts with near-zero downtime|Containers eliminate guest OS kernel overhead while VMs provide full kernel isolation.
Internet & Search Engines|Match the following DNS Record Types with Mappings|A Record:Maps domain name directly to a 32-bit IPv4 address|AAAA Record:Maps domain name directly to a 128-bit IPv6 address|MX Record:Specifies mail exchange servers responsible for domain email|TXT Record:Holds arbitrary verification strings including SPF and DMARC|Without an MX record, SMTP senders cannot route mail properly to a domain.
Cyber Safety & Security|Match the following Security Testing & Compliance Terms with Roles|Penetration Testing:Authorised simulated attack probing exploitable weaknesses|Vulnerability Scanning:Automated inventory matching software versions against CVEs|Least Privilege Principle:Granting users only the bare minimum permissions required|Air-Gapped Network:Physically isolated system with zero connection to external networks|Air-gapping protects classified defence or nuclear systems from remote exploits.
MS Word & MS Excel|Match the following MS Word Long-Document Tools with Actions|Table of Contents:Auto-generates navigable headings from Heading 1–3 styles|Section Break (Next Page):Allows switching portrait to landscape mid-document|Cross-Reference:Dynamic clickable link to numbered figures or headings|Caption:Auto-numbered label attached to tables or illustrations|Using Section Breaks prevents orientation changes from altering the entire file.
Terminology|Match the following Software Engineering & Testing Terms with Meanings|Regression Testing:Re-running tests after edits to ensure existing features stayed intact|Unit Testing:Verifying individual isolated functions or modules|Version Control (Git):Tracks commit history, branches and merges across collaborators|CI/CD Pipeline:Automates build, test and deployment upon code commits|Automated regression suites catch unintended side effects early.
E-mail|Match the following Modern Email Security & Productivity Standards with Roles|MTA-STS:Enforces strict TLS certificate validation between mail servers|S/MIME:End-to-end certificate-based email encryption and signing inside mail body|Catch-All Address:Mailbox receiving messages sent to non-existent addresses at a domain|Greylisting:Temporarily rejects unknown senders with 4xx code to filter dumb spambots|Unlike TLS transport encryption (Hop-by-Hop), S/MIME or PGP encrypts end-to-end.
`;

// Hard M-mode Multi-Statement (50 questions — "How many of the statements given above are correct?")
const COMP_HARD_M_RAW = `
Storage & Operating Systems|M|Virtual Memory & Paging|T:The Memory Management Unit (MMU) translates virtual addresses into physical frame addresses using page tables.|T:Translation Lookaside Buffer (TLB) is a small hardware cache speeding up page-table lookups.|F:Increasing the number of physical RAM frames always reduces page faults under every page replacement algorithm.|FIFO exhibits Belady's anomaly, where adding frames can paradoxically increase faults.
Storage & Operating Systems|M|Deadlock Conditions & Handling|T:Mutual exclusion, hold-and-wait, no preemption and circular wait must all hold simultaneously for deadlock.|T:Banker's Algorithm inspects resource-allocation safety before granting requests to avoid deadlock.|F:Deadlock detection and recovery require zero runtime CPU overhead.|Both Banker's safety checks and periodic cycle detection consume system overhead.
Storage & Operating Systems|M|CPU Scheduling Policies|T:Round Robin prevents starvation by bounding maximum wait with a fixed time quantum.|F:First-Come, First-Served (FCFS) scheduling never suffers from the convoy effect.|T:Ageing gradually elevates the priority of long-waiting jobs in priority queues.|FCFS famously suffers from the convoy effect when a long CPU-bound job blocks short jobs.
Hardware & Software|M|Cache Memory Architecture|T:Cache memory exploits temporal and spatial locality of reference.|T:Write-back caches defer updating main RAM until the modified cache line is evicted.|F:L3 cache typically has lower access latency than L1 cache.|L1 is smallest and fastest (few cycles), whereas shared L3 is larger and slower.
Hardware & Software|M|Solid-State Drives (SSDs)|T:NVMe SSDs connect over PCIe lanes for parallel command queues far deeper than AHCI/SATA.|T:TRIM enables the OS to inform the SSD controller which logical blocks are no longer in use.|F:Defragmenting an SSD daily using HDD-style block moves extends NAND flash endurance.|Repeated HDD defragmentation adds needless write wear to NAND flash cells.
Hardware & Software|M|BIOS, UEFI & Boot Process|T:POST (Power-On Self-Test) verifies essential RAM, GPU and keyboard presence before booting.|T:UEFI natively reads GPT partition tables, lifting MBR's 2 TB boot-disk limit.|F:Secure Boot prevents Linux or Windows updates from running unless internet access stays permanently online.|Secure Boot verifies signed bootloaders offline against local PK/KEK/DB keys in NVRAM.
Terminology|M|Number Systems & Signed Representation|T:Hexadecimal serves as a compact human-friendly shorthand where each digit represents 4 binary bits.|T:Two's complement provides a single unique representation for zero.|F:An 8-bit unsigned integer can store values up to 512.|8-bit unsigned range is 0 to 255 (2^8 - 1).
Terminology|M|Unicode & ASCII Encoding|T:Standard 7-bit ASCII encodes 128 characters including English letters, digits and control codes.|T:UTF-8 is variable-width (1 to 4 bytes) and remains backward-compatible with 7-bit ASCII.|F:UTF-8 requires every English ASCII character to occupy 4 full bytes on disk.|UTF-8 encodes ASCII characters (U+0000 to U+007F) in 1 single byte.
Terminology|M|DBMS & ACID Transactions|T:Atomicity guarantees a transaction either commits completely or rolls back completely on failure.|T:Primary Keys enforce uniqueness and disallow NULL values in relational tables.|F:Denormalisation always decreases storage footprint compared to Third Normal Form (3NF).|Denormalisation intentionally duplicates columns to speed up reads at the cost of extra space.
Internet & Search Engines|M|TCP vs UDP Transport Protocols|T:TCP provides reliable ordered byte-stream delivery via acknowledgements and retransmissions.|T:UDP omits connection handshakes and congestion control, lowering latency for DNS/VoIP.|F:TCP guarantees zero packet delay regardless of underlying network congestion.|TCP slows transmission via congestion window backoff when packet loss occurs.
Internet & Search Engines|M|HTTP, HTTPS & TLS|T:HTTPS wraps HTTP inside TLS to protect confidentiality and message integrity in transit.|T:HTTP status codes in the 4xx family indicate client-side errors such as 404 Not Found.|F:TLS encryption hides even the destination IP address from your ISP.|IP headers remain unencrypted for routing; TLS encrypts payload and HTTP paths.
Internet & Search Engines|M|DNS Resolution Hierarchy|T:DNS queries typically start at a recursive resolver before walking Root, TLD and Authoritative servers.|T:Caching DNS responses locally for a TTL reduces redundant external lookups.|F:An MX record directly assigns IPv4 addresses to web browser HTTP traffic.|MX specifies mail servers; A/AAAA records map hostnames to IPv4/IPv6 addresses.
Cyber Safety & Security|M|Public Key Infrastructure (PKI)|T:In digital signing, the sender signs a hash digest with their own private key.|T:Anyone holding the sender's authentic public key can verify that signature.|F:Sharing one's public key on a company website compromises asymmetric encryption security.|Public keys are intentionally public; only the private key must remain strictly secret.
Cyber Safety & Security|M|Web Security & Injection Flaws|T:Parameterised SQL queries separate SQL command structure from untrusted user input.|T:HttpOnly cookie flags block client-side JavaScript from reading session tokens via XSS.|F:Client-side JavaScript form validation alone renders server-side validation unnecessary.|Attackers can bypass browser JS using curl or proxies, making server validation mandatory.
Cyber Safety & Security|M|Network Defence & Authentication|T:Multi-Factor Authentication combines distinct categories such as knowledge, possession and inherence.|T:Zero-Trust architecture verifies every request continuously instead of trusting internal LANs blindly.|F:Using the same complex 16-character password across all banking and social accounts eliminates breach impact.|Password reuse lets a credential leak on one minor site compromise banking accounts (credential stuffing).
E-mail|M|SPF, DKIM & DMARC Alignment|T:SPF lists authorised mail-sending IP blocks inside a domain's DNS TXT record.|T:DKIM attaches a cryptographic signature covering chosen headers and body hash.|T:DMARC specifies whether failing mail should be monitored, quarantined or rejected.|All three DNS-backed protocols work together to stop forged sender spoofing.
E-mail|M|IMAP, POP3 & SMTP Architecture|T:Port 587 with STARTTLS is the modern standard for authenticated client mail submission.|T:IMAP stores folder hierarchies server-side so changes sync across phones and desktops.|F:SMTP is designed primarily to download and organise archived emails onto local phones.|SMTP sends/relays mail; IMAP/POP3 retrieve mail for clients.
MS Word & MS Excel|M|Excel Formula Semantics|T:Wrapping a formula in =IFERROR(expr, "0") suppresses errors including #DIV/0! and #N/A.|T:In =VLOOKUP(key, range, col, FALSE), setting FALSE forces an exact key match.|F:Leaving the 4th argument blank in VLOOKUP defaults to an exact unsorted match.|Omitting the 4th argument defaults to TRUE (approximate match requiring sorted column 1).
MS Word & MS Excel|M|Excel Aggregation & References|T:$A1 locks column A while letting row numbers adjust when dragged downward.|T:=SUMIFS() allows summing cells that satisfy multiple simultaneous conditions.|F:=AVERAGE(A1:A5) treats empty blank cells inside A1:A5 as numeric zeroes.|=AVERAGE() ignores blank cells and text strings, dividing only by numeric entries.
MS Word & MS Excel|M|MS Word Long Document Structuring|T:Built-in Heading styles (Heading 1–3) drive automatic Tables of Contents and PDF bookmarks.|T:Section breaks isolate distinct page orientations or numbering styles within one document.|F:Ctrl + Enter inserts a soft line break within the same paragraph rather than a new page.|Ctrl + Enter inserts a hard Page Break; Shift + Enter inserts a soft line break.
Input/Output Devices|M|Biometrics & Automatic Data Capture|T:MICR relies on magnetisable ink fonts (E-13B/CMC-7) readable even over stamps or smudges.|T:OMR systems read optical reflectance contrast from filled bubbles rather than full handwriting OCR.|F:Resistive touchscreens cannot register input from a plastic stylus or gloved finger.|Resistive panels respond to physical pressure from any object; capacitive screens need conductive touch.
Input/Output Devices|M|Printer & Scanner Mechanics|T:Laser printers use electrostatic charge, photosensitive drums, dry toner and heated fuser rollers.|T:Inkjet printers eject liquid droplets via thermal bubble or piezoelectric nozzles.|F:Dot-matrix impact printers cannot print multi-part carbon-copy forms.|Dot-matrix physical pin impact uniquely makes them ideal for multi-part carbon stationery.
Storage & Operating Systems|M|File Systems & Journaling|T:Journaling file systems (NTFS, ext4) log metadata changes before committing to prevent crash corruption.|T:Hard links in POSIX filesystems point directly to the same underlying inode number.|F:Deleting an original file leaves a dangling broken hard link even when another hard link exists.|Data and inode persist until the link count drops to zero and no open handles remain.
Internet & Search Engines|M|IPv4 Subnetting & NAT|T:CIDR notation (/24) specifies the number of leading network prefix bits in a subnet mask.|T:NAT translates private RFC 1918 LAN addresses onto a shared public IPv4 gateway address.|F:A /24 IPv4 subnet provides 256 usable host addresses after reserving network and broadcast IPs.|A /24 yields 256 - 2 = 254 usable host addresses.
Cyber Safety & Security|M|Indian Cyber Governance (IT Act & CERT-In)|T:CERT-In under MeitY serves as India's national agency for cyber incident response and advisories.|T:Section 66C of the IT Act, 2000 criminalises dishonest use of another person's digital signature or password.|F:Under Section 66A of the IT Act, police may still arrest citizens for offensive social posts.|The Supreme Court struck down Section 66A in Shreya Singhal v. Union of India (2015).
`;

// Expand Hard M-mode to 50 items cleanly via 25 more distinct deep analytical sets:
const COMP_HARD_M_2 = `
Terminology|M|Cloud Computing & Shared Responsibility|T:In SaaS, the cloud vendor manages physical servers, OS patching and application runtime.|T:Across IaaS, PaaS and SaaS, the customer always retains responsibility for access governance and data classification.|F:Moving workloads to IaaS relieves the customer from configuring firewall rules or OS security patches.|IaaS customers still manage guest OS patches, firewall groups and identity roles.
Hardware & Software|M|Memory Hierarchy & Locality|T:Temporal locality predicts that a recently accessed address will likely be accessed again soon.|T:Spatial locality predicts that addresses adjacent to a recently accessed word will be needed soon.|F:SRAM requires continuous dynamic capacitor refresh pulses every few milliseconds.|DRAM uses capacitors needing refresh; SRAM uses 6-transistor flip-flops needing no refresh.
Hardware & Software|M|Interrupts & DMA|T:Hardware interrupts allow peripherals to signal the CPU asynchronously instead of wasteful busy-polling.|T:DMA controllers transfer disk/network blocks directly to RAM, interrupting the CPU only on completion.|F:Masking non-maskable interrupts (NMI) can be done freely by unprivileged user applications.|Non-maskable interrupts cannot be ignored via standard interrupt-disable flags for critical hardware faults.
Storage & Operating Systems|M|Threads vs Processes|T:Threads within the same process share code, heap memory and open file descriptors.|T:Each thread maintains its own private stack pointer and CPU register set.|F:Switching between two threads of the same process requires flushing the entire process virtual address space.|Sharing the same virtual address space makes thread context switches much lighter than process switches.
Storage & Operating Systems|M|RAID Storage Levels|T:RAID 1 mirrors identical data across two drives, surviving single-drive failure without parity computation.|T:RAID 0 stripes data across disks for higher throughput without providing fault tolerance.|F:RAID 0 allows a two-disk array to survive complete failure of either drive with zero data loss.|RAID 0 has zero redundancy; losing one drive destroys the entire array.
Internet & Search Engines|M|MAC vs IP Addressing|T:A 48-bit MAC address operates at Data Link Layer 2 within a single broadcast domain.|T:IP routers rewrite Layer-2 frame MAC headers at every hop while keeping original source/destination IP intact.|F:Changing your router replaces your laptop's burned-in hardware network adapter MAC permanently.|A NIC's MAC belongs to the adapter itself; routers only modify frame headers in transit.
Internet & Search Engines|M|Search Engines & Robots/SEO|T:robots.txt advises compliant crawlers which URL paths should not be crawled.|T:Sitemaps (XML) help search engines discover deep or newly updated pages systematically.|F:Listing a confidential PDF path inside robots.txt automatically password-protects and encrypts that URL.|robots.txt is a public plain-text file; any user or non-compliant bot can still fetch listed URLs directly.
Cyber Safety & Security|M|Backup Strategy (3-2-1 Rule)|T:The 3-2-1 backup principle keeps 3 copies across 2 distinct media types with at least 1 off-site/immutable copy.|T:Immutable or air-gapped backups stop ransomware from encrypting recovery snapshots.|F:Real-time cloud folder sync (one-way overwrite) automatically protects against ransomware deletion of files.|Sync mirrors encrypted or deleted files immediately unless versioned immutable snapshots exist.
Cyber Safety & Security|M|Social Engineering & Physical Hygiene|T:Tailgating occurs when an unauthorised visitor follows an employee through a badge-locked door.|T:Pretexting relies on an invented scenario or fake authority to extract sensitive records.|F:Disabling screen auto-lock on office terminals improves forensic response time safely.|Unlocked unattended workstations let insiders plant USB payloads or exfiltrate files in seconds.
E-mail|M|Phishing Inspection & Headers|T:Hovering over hyperlinks exposes mismatches between displayed anchor text and actual destination URL.|T:Lookalike IDN homograph attacks substitute non-Latin characters, visible in Punycode (xn--).|F:An email showing a familiar colleague's display name guarantees the underlying Return-Path domain is authentic.|Display names are free-text strings easily spoofed without domain authentication.
MS Word & MS Excel|M|Excel Text & Lookup Functions|T:=MID(text, start, count) extracts a substring from inside a string at a given offset.|T:=LEN(text) counts every character including internal and trailing spaces.|F:=PROPER("jammu AND kashmir") converts the string into ALL UPPERCASE letters.|=PROPER() applies Title Case ("Jammu And Kashmir"); =UPPER() yields all uppercase.
MS Word & MS Excel|M|Excel PivotTables & Filtering|T:PivotTables aggregate thousands of raw rows into summary totals without altering source data.|T:Slicers provide visual multi-select filter buttons linked to PivotTables or Excel Tables.|F:Editing a calculated summary number directly inside a PivotTable value cell updates underlying formulas automatically.|PivotTable value cells are read-only aggregations that refresh from the underlying source range.
Input/Output Devices|M|Printers, Scanners & Resolution|T:300 DPI scanning means 300 horizontal and 300 vertical dots sampled per linear inch.|T:Thermal receipt printers eliminate ink cartridges by heating chemically coated paper.|F:OCR accuracy improves when scanning skewed, blurred 72-DPI JPEG images.|OCR performs best on clean, high-contrast 300-DPI lossless scans.
Terminology|M|Logic Gates & Boolean Circuits|T:A Half Adder produces Sum via an XOR gate and Carry via an AND gate.|T:Both NAND and NOR gates are individually functionally complete (universal gates).|F:An OR gate outputs 0 whenever at least one of its inputs is 1.|An OR gate outputs 1 whenever any input is 1; only all-0 inputs yield 0.
Terminology|M|Data Representation & Precision|T:IEEE 754 floating-point cannot represent certain simple base-10 fractions like 0.1 with zero rounding error.|T:Big-Endian ordering stores the most significant byte at the lowest memory address.|F:A single ASCII byte can encode 1,024 distinct printable characters.|An 8-bit byte holds 2^8 = 256 states (7-bit ASCII holds 128).
Storage & Operating Systems|M|POSIX Permissions & Ownership|T:Unix permissions separate read (4), write (2) and execute (1) bits across Owner, Group and Others.|T:Applying chmod 644 grants read+write to the owner and read-only access to group and others.|F:Setting chmod 777 is recommended best practice for multi-user sensitive configuration files.|chmod 777 gives world-writable and executable access to every user on the system.
Internet & Search Engines|M|Wi-Fi Security Standards|T:WPA3 introduced Simultaneous Authentication of Equals (SAE) to resist offline dictionary cracking.|T:WEP is broken and crackable within minutes using basic packet-capture tools.|F:Disabling SSID broadcast hides a Wi-Fi network completely from passive RF sniffers.|Client probe requests and beacon frames still expose hidden networks to basic wireless scanners.
Cyber Safety & Security|M|Steganography vs Encryption|T:Encryption scrambles message readability while openly signalling the presence of ciphertext.|T:Steganography hides the very existence of a secret payload inside an innocent carrier file.|F:Compressing an image containing LSB steganography via lossy JPEG re-encoding preserves hidden bits intact.|Lossy JPEG DCT recompression alters pixel values and destroys delicate least-significant-bit payloads.
MS Word & MS Excel|M|MS Word Mail Merge Mechanics|T:Mail Merge links a template Main Document with a structured Data Source such as an Excel sheet.|T:Merge Fields act as placeholders filled sequentially per recipient record.|F:Mail Merge restricts output strictly to physical paper printing and cannot output individual digital views.|Merged results can be edited individually or exported as combined/split PDFs or emails.
Hardware & Software|M|GPU vs CPU Design Trade-offs|T:CPUs dedicate larger silicon area to branch prediction, large caches and low-latency control logic.|T:GPUs pack thousands of simpler cores optimised for high-throughput parallel matrix/vector ops.|F:Increasing CPU clock frequency alone doubles performance linearly without raising heat dissipation.|Power scales superlinearly with frequency/voltage, hitting thermal walls that drove multi-core scaling.
E-mail|M|Digital Signatures & End-to-End Mail Security|T:S/MIME certificates verify both the sender's email identity and tamper-free integrity of the message.|T:PGP/GPG relies on asymmetric key pairs where recipients decrypt with their private key.|F:Ordinary TLS (STARTTLS) guarantees mail cannot be read by administrators on intermediate mail servers.|Mail servers decrypt TLS at each hop; only end-to-end S/MIME or PGP keeps payloads opaque to relays.
Storage & Operating Systems|M|Linux Kernel & User Space|T:System calls provide the controlled gate through which user-space apps request kernel I/O or memory.|T:User-space application crashes normally terminate only that process without crashing the OS kernel.|F:Unprivileged user programs execute directly in Ring 0 kernel mode for maximum speed.|User applications run in unprivileged Ring 3; only kernel/drivers run in Ring 0.
Internet & Search Engines|M|URLs, Query Strings & Cookies|T:In a URL, the fragment identifier following '#' is processed locally by the browser and not sent to the server.|T:HTTP cookies marked 'Secure' are transmitted only over encrypted HTTPS connections.|F:HTTP GET requests hide all query parameters inside an encrypted hidden envelope invisible in browser history.|GET query parameters appear openly in the URL bar, browser history and server access logs.
Terminology|M|Artificial Intelligence & Machine Learning Basics|T:Supervised learning trains models using labelled input-output training pairs.|T:Overfitting occurs when a model memorises training noise and performs poorly on unseen test data.|F:Increasing training epochs indefinitely always improves generalisation accuracy on unseen test data.|Excessive epochs without regularisation typically worsen overfitting on unseen validation sets.
Cyber Safety & Security|M|Ransomware & Incident Containment|T:Immediately isolating infected machines from LAN/Wi-Fi halts worm-style lateral encryption.|T:Capturing volatile RAM state before hard power-off preserves transient malware keys and network sockets.|F:Paying ransom guarantees 100% recovery and prevents attackers from leaking exfiltrated double-extortion data.|Double-extortion groups frequently still leak or re-sell stolen data even after payment.
`;

// Hard E-mode Exception (30 questions — "Which one of the following statements is NOT correct?")
const COMP_HARD_E_RAW = `
Storage & Operating Systems|E|Paging & Virtual Memory|T:A page table maps virtual page numbers to physical memory frames.|T:Page fault handling involves loading the missing page from secondary storage into RAM.|T:TLB hits bypass slow multi-level page-table walks in main DRAM.|F:Thrashing improves overall system throughput by keeping the disk arm continuously busy.|
Storage & Operating Systems|E|Process Deadlocks|T:Circular wait is one of the four necessary Coffman conditions for deadlock.|T:Killing one process involved in a cycle can break an active deadlock.|T:Spooling printers removes mutual-exclusion contention on physical print devices.|F:Wait-for graphs detect deadlocks even in systems with non-preemptible hardware without any cycle.|
Hardware & Software|E|Memory Hierarchy|T:CPU registers sit at the fastest apex of the memory hierarchy.|T:DRAM cells store each bit as an electrical charge inside a tiny capacitor.|T:Static RAM (SRAM) does not require periodic capacitor refresh pulses.|F:Magnetic hard disk drives achieve lower read latency than CPU L1 cache.|
Hardware & Software|E|System Buses & Interfaces|T:The Control Bus carries read/write timing and interrupt request signals.|T:An n-bit address bus can directly address up to 2^n distinct memory locations.|T:Direct Memory Access (DMA) offloads bulk peripheral-to-RAM transfers from the CPU.|F:The Data Bus is strictly unidirectional and can carry bytes only from CPU to RAM.|
Input/Output Devices|E|Printing & Scanning Devices|T:Laser printers fuse dry toner powder onto paper using heat and pressure rollers.|T:OMR readers detect presence or absence of marks in predefined bubble coordinates.|T:Barcode scanners interpret alternating bar-and-space width ratios.|F:Thermal POS receipt printers rely on hammering metallic impact pins against inked fabric ribbons.|
Input/Output Devices|E|Display & Sensor Technology|T:OLED screens switch individual pixels off completely to display true blacks.|T:PPI measures pixel density per linear inch on digital displays.|T:Capacitive touchscreens sense disturbances in an electrostatic grid from conductive fingers.|F:LCD panels emit light directly from passive liquid crystals without any backlight or reflector.|
MS Word & MS Excel|E|MS Excel Formulas & Errors|T:Absolute cell reference $C$5 stays locked when copied across rows and columns.|T:#DIV/0! warns that a formula divided a numerator by zero or an empty cell.|T:=COUNTA() counts non-blank cells containing numbers, text or dates.|F:=VLOOKUP() can natively scan the rightmost column and return values located to its left.|
MS Word & MS Excel|E|MS Word Formatting & Tools|T:Ctrl + Shift + V or Paste Special strips unwanted source formatting when pasting.|T:Section breaks permit different page orientations inside a single document.|T:Footnotes appear at the bottom of the page containing the reference marker.|F:Pressing Tab inside an existing Word table cell always inserts a 0.5-inch text indent instead of moving to the next cell.|
MS Word & MS Excel|E|Spreadsheet Charts & Validation|T:Scatter plots reveal statistical correlation between two paired numerical series.|T:Data Validation prevents invalid entries by restricting cells to defined dropdowns or bounds.|T:Conditional Formatting changes cell fills dynamically whenever formula values shift.|F:Pie charts are the ideal standard tool for comparing negative and positive profit values across twelve months.|
Internet & Search Engines|E|TCP/IP & OSI Architecture|T:Ethernet MAC addresses consist of 48 bits typically shown as six hex octets.|T:Routers inspect destination Layer-3 IP headers to forward packets across subnets.|T:TCP performs a three-way handshake (SYN, SYN-ACK, ACK) before transmitting payload.|F:UDP performs automatic packet retransmission and ordered sequence recovery for lost datagrams.|
Internet & Search Engines|E|Domain Name System & Web Protocols|T:DNS converts human-readable FQDNs into numeric IPv4 or IPv6 addresses.|T:HTTPS protects payload confidentiality and integrity between client and web server via TLS.|T:DHCP automatically assigns dynamic IP leases to newly joined hosts.|F:HTTP status code 200 OK signifies that the requested webpage has been permanently deleted.|
Internet & Search Engines|E|Search Engines & Boolean Queries|T:Enclosing words in quotation marks narrows searches to that exact phrase order.|T:The 'site:' operator constrains results to pages hosted under a chosen domain.|T:Crawlers build inverted word-to-document indexes prior to user query execution.|F:Using the minus operator (e.g., police -traffic) boosts the ranking of pages containing 'traffic'.|
Cyber Safety & Security|E|Encryption & Hashing|T:AES is a widely adopted symmetric block cipher standardised by NIST.|T:SHA-256 produces a deterministic 256-bit digest for any size input.|T:Public-key cryptography uses distinct mathematically paired keys for encryption and decryption.|F:Cryptographic hash functions are designed to be easily reversed back into original plaintexts.|
Cyber Safety & Security|E|Cyber Threats & Malware|T:A computer worm self-replicates over networks without needing a host program file.|T:Keyloggers capture user keystrokes covertly to steal credentials.|T:Ransomware denies victim access to files via strong encryption until ransom is paid.|F:A firewall automatically repairs corrupted operating system DLL files and removes physical bad sectors.|
Cyber Safety & Security|E|Authentication & Privacy|T:2FA lowers account takeover risk even if a user's password leaks in a breach.|T:VPN tunnels encrypt traffic between the user device and VPN endpoint over public Wi-Fi.|T:Salting password hashes defeats precomputed rainbow-table lookup attacks.|F:Using browser Incognito Mode masks your IP address from destination websites and hides traffic from your ISP.|
E-mail|E|Email Headers & Protocols|T:Bcc addresses are omitted from headers delivered to To and Cc recipients.|T:IMAP retains mail folders on the server for synchronised multi-device access.|T:MIME enables emails to transmit Unicode subjects and binary file attachments.|F:Pressing Reply-All automatically emails every hidden Bcc address alongside visible To and Cc recipients.|
E-mail|E|Email Authentication (SPF/DKIM/DMARC)|T:SPF records reside in DNS TXT entries listing authorised mail-relay IP ranges.|T:DKIM signs outbound emails cryptographically so tampering invalidates the signature.|T:DMARC aligns envelope and From domains while instructing receivers on failures.|F:DKIM encrypts the entire email body so nobody—including the intended recipient—can read it without a shared password.|
Terminology|E|Boolean Logic & Digital Circuits|T:In Boolean algebra, the dual of an AND gate with inverted output is a NAND gate.|T:XOR outputs 1 when its two binary inputs hold opposite truth values.|T:De Morgan's theorem transforms negated AND expressions into OR expressions of negated terms.|F:A 4-bit binary register can represent at most 8 distinct unsigned integers.|
Terminology|E|Open Source & Software Licensing|T:GNU GPL requires derivative distributed works to remain open-source under compatible copyleft terms.|T:Open-source projects allow developers to audit code for security bugs independently.|T:Shareware permits free evaluation for a limited time or feature set before purchase.|F:Proprietary commercial software grants every buyer unrestricted legal rights to redistribute modified copies for free.|
Terminology|E|Databases & Data Formats|T:A Foreign Key links child table rows to a parent table's Primary Key.|T:CSV files store tabular records in plain text readable by both Excel and Python.|T:ACID atomicity ensures partial transaction updates are rolled back cleanly upon crash.|F:Normalization intentionally duplicates full customer addresses inside every single invoice line item.|
Storage & Operating Systems|E|Linux & File Management|T:The Linux root directory is denoted by a single forward slash (/).|T:File permissions in POSIX systems control Read, Write and Execute capabilities separately.|T:Swap partitions absorb memory pressure when RAM approaches exhaustion.|F:Windows NTFS allows two distinct files inside the exact same folder to share an identical filename differing only in spaces.|
Hardware & Software|E|Power & Hardware Reliability|T:A surge protector clamps transient voltage spikes before they reach delicate PSU circuits.|T:RAID 1 provides instant mirror redundancy across two drives.|T:CMOS batteries retain BIOS/UEFI clock time while the desktop is unplugged.|F:Thermal paste is applied between CPU and heatsink to electrically insulate the heatsink from grounding the motherboard.|
Internet & Search Engines|E|IPv4 vs IPv6 Networking|T:IPv6 uses 128-bit addresses displayed in colon-separated hexadecimal groups.|T:Private IPv4 range 192.168.0.0/16 is non-routable directly across the public Internet.|T:127.0.0.1 loops outgoing packets internally back to the originating host stack.|F:IPv4 addresses contain 64 bits separated into eight decimal octets.|
Cyber Safety & Security|E|Indian Cyber Law & Helplines|T:National Helpline 1930 facilitates rapid reporting of online financial fraud.|T:CERT-In issues vulnerability advisories and coordinates national cyber incident response.|T:The IT Act, 2000 legally recognises digital signatures and electronic records.|F:Reporting a phishing SMS to Chakshu automatically forfeits your SIM ownership permanently.|
MS Word & MS Excel|E|Excel Shortcuts & Formulas|T:Ctrl + ; inserts the current static date into an active Excel cell.|T:F4 cycles a cell reference inside the formula bar between relative, absolute and mixed modes.|T:Freeze Panes keeps header labels visible while scrolling down long mark sheets.|F:Formatting a decimal cell like 3.49 as integer '3' changes its underlying stored value in arithmetic formulas.|
Input/Output Devices|E|Storage & Optical Media|T:Blu-ray uses a 405 nm blue-violet laser allowing denser track pitch than red-laser DVDs.|T:SDXC cards use exFAT by default to support capacities beyond 32 GB.|T:SSD wear levelling spreads writes across flash blocks to prevent premature cell burnout.|F:Optical CD-ROM discs store data using magnetised iron-oxide domains overwritten by a mechanical head.|
Terminology|E|Memory & Processing Units|T:Pipelining overlaps Fetch, Decode and Execute stages of consecutive instructions.|T:A dual-core CPU houses two independent processing cores on one package.|T:1024 Gigabytes equal 1 binary Terabyte.|F:Increasing CPU clock speed from 2.0 GHz to 4.0 GHz reduces 1 Byte from 8 bits to 4 bits.|
E-mail|E|Mail Delivery & Hygiene|T:Greylisting temporarily defers unknown mail relays to deter hit-and-run spam bots.|T:Quota limits cap total mailbox storage assigned to an organisational account.|T:Digital mail archiving preserves compliance records against accidental deletion.|F:Marking an email as 'High Importance' bypasses the recipient's corporate firewall and antivirus scanner automatically.|
Hardware & Software|E|Software Classification|T:Device drivers translate OS hardware requests into controller-specific commands.|T:Firmware resides on non-volatile memory embedded directly inside hardware devices.|T:Utility programs assist with disk cleanup, backup and malware scanning.|F:Application suites like LibreOffice Writer run directly on bare silicon with zero operating system.|
Internet & Search Engines|E|Web Standards & Cookies|T:HTML5 provides native semantic elements such as <article>, <nav> and <section>.|T:SameSite cookie attributes help mitigate Cross-Site Request Forgery attacks.|T:CDN edge nodes cache static assets geographically closer to end users.|F:CSS (Cascading Style Sheets) executes server-side SQL database queries directly inside web browsers.|
`;

export function buildCompBank(): {
  easy: RawQuestionDraft[];
  medium: RawQuestionDraft[];
  hard: RawQuestionDraft[];
} {
  const easyDirect = parseDirectBlocks(COMP_EASY_DIRECT_BLOCKS, 401);
  const easyMatch = parseMatchBlock('comp', COMP_EASY_MATCH_RAW, 450001);

  const medDirect = parseDirectBlocks(COMP_MED_DIRECT_BLOCKS, 501);
  const medMatch = parseMatchBlock('comp', COMP_MED_MATCH_RAW, 550001);
  const medStmt = parseBundleBlock('comp', COMP_MED_STMT_RAW, 580001);

  const hardMatch = parseMatchBlock('comp', COMP_HARD_MATCH_RAW, 600001);
  const hardM = [
    ...parseBundleBlock('comp', COMP_HARD_M_RAW, 620001),
    ...parseBundleBlock('comp', COMP_HARD_M_2, 650001),
  ];
  const hardE = parseBundleBlock('comp', COMP_HARD_E_RAW, 680001);

  return {
    easy: [...easyDirect.slice(0, 80), ...easyMatch.slice(0, 20)],
    medium: [...medDirect.slice(0, 50), ...medMatch.slice(0, 30), ...medStmt.slice(0, 20)],
    hard: [...hardMatch.slice(0, 20), ...hardM.slice(0, 50), ...hardE.slice(0, 30)],
  };
}
