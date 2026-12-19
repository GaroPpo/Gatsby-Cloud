export const projectCategories = [
  {
    id: 'healthcare',
    title: 'Healthcare Technology',
    description:
      'Selected hospital IT initiatives and systems work. Internal architecture, infrastructure details, and institutional records are kept private.',
  },
  {
    id: 'software',
    title: 'Software Engineering',
    description:
      'Public utilities, custom themes, web builds, and business software developed for real day-to-day workflows.',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Networking',
    description:
      'Enterprise reliability, security, virtualization, and backup foundations. Specific topology and configuration details are omitted for security.',
  },
]

export const projectsList = [
  // Software Engineering (Public)
  {
    name: 'MySQL Backup & Restore (VB.NET)',
    category: 'software',
    date: '2017',
    type: 'Desktop Utility',
    slug: 'Backup-Restore-MySQL-Using-VB.Net',
    tagline:
      'Wraps mysqldump in a simple VB.NET interface so WAMP and XAMPP point-of-sale users can back up and restore MySQL databases without touching phpMyAdmin.',
    tags: ['VB.NET', 'MySQL', 'mysqldump'],
    url: 'https://github.com/GaroPpo/Backup-Restore-MySQL-Using-VB.Net',
    writeup: '/mysql-backup-restore-using-vbnet-and-mysqldump/',
    public: true,
    highlight: true,
  },
  {
    name: '2020 WordPress Theme',
    category: 'software',
    date: '2020',
    type: 'Theme',
    slug: '2020-Wordpress-Theme',
    tagline:
      'A custom, lightweight WordPress theme crafted for personal writing with clean hierarchy and minimal clutter.',
    tags: ['WordPress', 'PHP', 'CSS'],
    url: 'https://github.com/GaroPpo/2020-Wordpress-Theme',
    public: true,
    highlight: true,
  },
  {
    name: 'Cahaya Oleh Oleh Company Profile',
    category: 'software',
    date: '2021',
    type: 'Client Web',
    slug: 'cahaya-oleh-oleh-company-profile',
    tagline:
      'Responsive one-page company profile website built with Bootstrap 5 for a local souvenir business.',
    tags: ['HTML', 'CSS', 'Bootstrap 5'],
    writeup: '/cahaya-oleh-oleh-company-profile/',
    public: true,
    highlight: false,
  },
  {
    name: 'TEAMnxl> Job Portal Theme',
    category: 'software',
    date: '2017',
    type: 'Theme',
    slug: 'teamnxl-wordpress-theme',
    tagline:
      'Custom WordPress theme built from scratch using the Theme Hierarchy to manage job vacancies for TEAMnxl>.',
    tags: ['WordPress', 'HTML & CSS'],
    writeup: '/my-very-first-wordpress-theme-for-teamnxl/',
    public: true,
    highlight: false,
  },
  {
    name: 'Desktop Point-of-Sale & Business Apps',
    category: 'software',
    date: '2016 — Present',
    type: 'Client Work',
    slug: 'desktop-pos-applications',
    tagline:
      'Custom desktop software covering sales, stock management, reporting, and database backup workflows for small businesses. Case study details pending.',
    tags: ['VB.NET', 'MySQL', 'SQL Server'],
    public: false,
    statusLabel: 'Private · Placeholder',
    highlight: false,
  },

  // Healthcare Technology (Overview / Private)
  {
    name: 'SIMRS & Electronic Medical Records (RME)',
    category: 'healthcare',
    date: '2023 — Present',
    type: 'Internal Initiative',
    slug: 'simrs-rme-operations',
    tagline:
      'Operational support, coordination, and workflow refinement for Hospital Information Systems (SIMRS) and Electronic Medical Records (RME). Public write-up placeholder — no confidential details shared.',
    tags: ['SIMRS', 'RME', 'IT Operations'],
    public: false,
    statusLabel: 'Internal · No public link',
    highlight: false,
  },
  {
    name: 'SATUSEHAT & Healthcare Interoperability',
    category: 'healthcare',
    date: '2023 — Present',
    type: 'Integration',
    slug: 'satusehat-interoperability',
    tagline:
      'System integration and interoperability efforts supporting healthcare digital transformation standards. Technical overview placeholder pending confirmation.',
    tags: ['SATUSEHAT', 'Interoperability', 'Databases'],
    public: false,
    statusLabel: 'Internal · No public link',
    highlight: false,
  },
  {
    name: 'Hospital IT Infrastructure & Operations',
    category: 'healthcare',
    date: '2023 — Present',
    type: 'Leadership',
    slug: 'hospital-it-infrastructure',
    tagline:
      'Day-to-day leadership of IT operations, user support, systems reliability, and technology coordination across hospital departments.',
    tags: ['IT Leadership', 'Systems', 'Healthcare IT'],
    public: false,
    statusLabel: 'Internal · No public link',
    highlight: false,
  },

  // Infrastructure & Networking (Overview / Private)
  {
    name: 'Enterprise Networking, Firewall & VPN',
    category: 'infrastructure',
    date: '2023 — Present',
    type: 'Infrastructure',
    slug: 'enterprise-networking-security',
    tagline:
      'Managing LAN/WAN connectivity, FortiGate firewall policies, and VPN access to keep operations connected and segmented. Public overview placeholder.',
    tags: ['Networking', 'FortiGate', 'VPN'],
    public: false,
    statusLabel: 'Private · No public link',
    highlight: false,
  },
  {
    name: 'Virtualization, Storage & Backup Systems',
    category: 'infrastructure',
    date: '2023 — Present',
    type: 'Systems',
    slug: 'virtualization-storage-backup',
    tagline:
      'Maintaining virtualized server workloads, NAS storage, backup routines, and infrastructure monitoring across Windows Server and Linux environments.',
    tags: ['VMware', 'NAS', 'Backup & Storage'],
    public: false,
    statusLabel: 'Private · No public link',
    highlight: false,
  },
]
