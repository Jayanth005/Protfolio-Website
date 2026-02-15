export interface ProjectSection {
    title: string;
    content?: string;
    items?: string[];
    type: 'text' | 'list' | 'features';
}

export interface Screenshot {
    src: string;
    title: string;
    caption: string;
}

export interface ProjectData {
    slug: string;
    title: string;
    subtitle: string;
    tags: string[];
    sections: ProjectSection[];
    screenshots?: Screenshot[];
}

export const projects: ProjectData[] = [
    {
        slug: "just-my-finance",
        title: "📊 Just My Finance",
        subtitle: "Privacy-First Personal Finance Management App (Local-First Architecture)",
        tags: [
            "Flutter",
            "Riverpod",
            "GoRouter",
            "Drift / SQFlite",
            "Local-first",
            "SMS Parsing",
            "Gmail Import",
            "Analytics",
            "Privacy-first"
        ],
        screenshots: [
            {
                src: '/projects/just-my-finance/screenshots/01-dashboard.jpeg',
                title: 'Dashboard overview',
                caption: 'Total balance, month summary, and expense charts'
            },
            {
                src: '/projects/just-my-finance/screenshots/02-top-categories.jpeg',
                title: 'Top categories & accounts',
                caption: 'At-a-glance view of top spending categories'
            },
            {
                src: '/projects/just-my-finance/screenshots/03-budgets.jpeg',
                title: 'Budgets',
                caption: 'Category budgets with pacing and safe spend limits'
            },
            {
                src: '/projects/just-my-finance/screenshots/04-reports.jpeg',
                title: 'Report & trends',
                caption: 'Spending trends and category breakdowns'
            },
            {
                src: '/projects/just-my-finance/screenshots/05-category-breakdown.jpeg',
                title: 'Category breakdown',
                caption: 'Detailed donut chart of expenses by category'
            },
            {
                src: '/projects/just-my-finance/screenshots/06-settings.jpeg',
                title: 'Settings & security',
                caption: 'App lock, biometrics, and data management'
            },
            {
                src: '/projects/just-my-finance/screenshots/08-accounts.jpeg',
                title: 'Savings goals',
                caption: 'Goal tracking and fund management'
            },
            {
                src: '/projects/just-my-finance/screenshots/07-savings.jpeg',
                title: 'Accounts list',
                caption: 'Overview of all bank accounts and credit cards'
            },
            {
                src: '/projects/just-my-finance/screenshots/09-categories-manager.jpeg',
                title: 'Categories manager',
                caption: 'Customizable expense categories and subcategories'
            }
        ],
        sections: [
            {
                title: "🚀 Overview",
                type: "text",
                content: "Just My Finance is a feature-rich, privacy-first personal finance management application built using Flutter. The app is designed with a local-first architecture, ensuring all user financial data is stored securely on the device. It automatically detects financial transactions from SMS and Gmail, allows users to manage multiple accounts, track recurring payments, monitor loans, and view detailed analytics — all while maintaining complete user privacy."
            },
            {
                title: "🎯 Problem Statement",
                type: "list",
                items: [
                    "Most finance apps store data on cloud servers, compromising privacy.",
                    "Require constant internet connectivity.",
                    "Lack deep customization and control.",
                    "Just My Finance solves this by storing all data locally and requiring user confirmation for imports."
                ]
            },
            {
                title: "🏗 Architecture / Tech Stack",
                type: "list",
                items: [
                    "**Frontend**: Flutter",
                    "**State Management**: Riverpod",
                    "**Routing**: GoRouter",
                    "**Database**: Drift / SQFlite (Local Storage)",
                    "**Background Services**: SMS parsing engine"
                ]
            },
            {
                title: "💳 Core Features",
                type: "features",
                items: [
                    "**Multi-Account Management**: Savings, Credit Cards, Wallets. Tracks balance, billing cycle, and credit limits.",
                    "**Smart Transaction System**: Categorize expenses, incomes, transfers, and loans with tags and notes.",
                    "**SMS & Gmail Auto Import**: Locally parses financial SMS to suggest transactions. User confirmation required for every entry.",
                    "**Recurring Payments**: Track rent, subscriptions, and EMIs with auto-entry or reminders.",
                    "**Lending & Borrowing Tracker**: Keep tabs on money lent to friends/family with outstanding balance tracking.",
                    "**Analytics & Reports**: Visual charts for category-wise breakdown, monthly trends, and overspending analysis."
                ]
            },
            {
                title: "🔐 Privacy & Security",
                type: "text",
                content: "100% Local data storage. No forced cloud sync. No financial data is ever sent to external servers. AI insights are optional and user-controlled."
            },
            {
                title: "🧠 Key Challenges Solved",
                type: "list",
                items: [
                    "Reliable SMS parsing across multiple bank formats.",
                    "**Account Matching**: Logic using last 4 digits to auto-link transactions.",
                    "**Battery Efficiency**: Background services optimized to run only when needed.",
                    "**Local Analytics**: Complex SQL queries optimized for on-device performance."
                ]
            }
        ]
    }
];

export const getProjectBySlug = (slug: string): ProjectData | undefined => {
    return projects.find(p => p.slug === slug);
};
