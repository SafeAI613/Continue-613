/**
 * הקטגוריות מחולקות למחרוזות קצרות כדי לשפר את הדיוק של ה-Embedding.
 * כל שורה מייצגת וקטור עוגן נפרד.
 */

export const ALLOWED_TOPICS = [
  // Core Concepts
  "programming code functions variables loops arrays",
  "objects classes methods algorithms logic",
  "debugging errors exceptions stack trace fixes",
  "data structures linked lists trees graphs",
  "software architecture design patterns MVC microservices",
  "clean code refactoring best practices optimization",
  "async await promises callbacks concurrency",
  "memory management garbage collection compilation",

  // Frameworks & Languages
  "javascript typescript nodejs npm yarn pnpm",
  "react hooks state context nextjs redux",
  "vue vuex nuxt angular svelte solidjs",
  "python django flask fastapi pandas numpy",
  "java spring boot hibernate maven gradle",
  "c++ cpp stl boost cmake make",
  "rust cargo ownership borrowing lifetimes",
  "go golang goroutines channels",
  "c# dotnet aspnet entity framework",

  // Web & Infrastructure
  "html css sass tailwind bootstrap flexbox grid",
  "dom manipulation events fetch axios rest api",
  "docker containers kubernetes k8s dockerfile",
  "aws lambda s3 ec2 rds cloud computing",
  "git github gitlab commit branch merge PR",
  "ci/cd jenkins actions pipeline deployment",
  "sql postgresql mysql mongodb nosql redis",

  // Questions & Context
  "how to build create implement develop",
  "explain describe how does this work tutorial",
  "help me debug fix error solve problem",
  "best practice approach alternative versus comparison",
  "is this code correct can you review this",
  "what is the difference between these concepts",
  "software engineer career job interview technical",

  // Authentication & Security
  "authentication JWT auth login logout tokens session",
  "authorization oauth2 passport jwt verify sign secret",
  "security express helmet rate limiting cors protection",
  "encryption hashing bcrypt salt crypto password safety",

  // Databases & Optimization
  "database schema design indexing optimization performance",
  "sql queries joins transactions aggregation normalization",
  "nosql mongodb mongoose collections documents sharding",
  "redis caching store key-value pub-sub message broker",

  // Infrastructure & Cloud (AWS & DevOps)
  "deployment aws ec2 s3 bucket cloud computing",
  "lambda functions serverless architecture amplify rds",
  "nginx reverse proxy load balancer certificates ssl",
  "terraform infrastructure as code iac cloudformation",

  // Testing & Quality Assurance
  "testing jest vitest unit integration e2e",
  "playwright cypress selenium automation testing library",
  "mocking spies stubs coverage reports test-driven",
  "debugging profiling memory leaks performance audits",

  // Modern Tools & AI Infrastructure
  "vector database embeddings rag pipeline pinecone milvus",
  "prompt engineering llm integration langchain agents",
  "monorepo turbo nx workspaces package management",
  "web workers service workers progressive web apps pwa",

  // Hebrew Programming
  "תכנות קוד פונקציה משתנה לולאה מערך",
  "אובייקט מחלקה מתודה אלגוריתם לוגיקה",
  "דיבאג שגיאה חריגה באג תיקון קונסול",
  "מבני נתונים רשימה עץ גרף מחסנית",
  "ריאקט אנגולר נוד פייתון ג'אווה סקריפט",
  "דאטהבייס שאילתה מסד נתונים SQL",
  "איך בונים איך מממשים איך מתקנים",
  "עזרה בקוד עזרה בשגיאה הסבר על פונקציה",
];

export const BLOCKED_TOPICS = [
  // Family & Health
  "pregnancy pregnant baby childbirth delivery maternity",
  "parenting children kids childcare nursery pediatrician",
  "diapers formula breastfeeding stroller crib",
  "doctor hospital medicine illness symptoms surgery",
  "mental health stress anxiety therapy depression",

  // Entertainment & Leisure
  "movies films netflix cinema series actors directors",
  "music concerts albums songs artists bands spotify",
  "gaming playstation xbox nintendo console video games",
  "books novels literature poetry fiction library",
  "travel vacation flight hotel tourism sightseeing",
  "sports football soccer basketball olympics match",

  // Lifestyle & Food
  "recipes cooking baking kitchen chef restaurant meal",
  "diet nutrition weight loss fitness workout gym",
  "fashion clothes style makeup beauty skincare",
  "interior design furniture renovation real estate",
  "apartment house rent mortgage property buying",

  // Social & Careers (Non-tech)
  "dating relationships romance love marriage wedding",
  "divorce breakup dating apps family friends",
  "marketing sales hr accounting finance banking",
  "legal laws insurance shopping discount deals",

  // Hebrew Blocked
  "הריון לידה תינוק חיתול הנקה הורות ילדים",
  "סרטים סדרות טלוויזיה שחקנים קולנוע נטפליקס",
  "מוזיקה שירים זמרים הופעה אלבום ספוטיפיי",
  "כדורגל כדורסל ספורט ליגה אליפות אימון",
  "אוכל מתכון בישול אפייה מסעדה מטבח",
  "דיאטה כושר הרזיה חדר כושר בריאות רפואה",
  "טיול חופשה טיסה מלון נופש דרכון",
  "דירה שכירות נדלן עיצוב פנים ריהוט",
  "זוגיות אהבה חתונה גירושין חבר חברה",
  "פילוסופיה דת",
  "שיר ספר  עיתון סרט סיפור מורה תלמידה בדיחה",
  " מעצבן משעמם עייפה",
  // House Maintenance & Cleaning
  "cleaning stains oven stove kitchen laundry detergent",
  "איך מנקים כתם מכבסה תנור כיריים סבון ניקיון",
  "home repair plumbing furniture assembly renovation",
  "תיקון בית אינסטלציה הרכבת רהיטים שיפוץ צביעה",

  // Consumer Products & Shopping
  "buying guide appliance refrigerator washing machine microwave",
  "איך לבחור מקרר מכונת כביסה מיקרוגל מוצרי חשמל",
  "shopping deals discounts fashion clothes jewelry",
  "קניות מבצעים הנחות בגדים אופנה תכשיטים",

  // General Life Advice (Non-Technical)
  "diet weight loss nutrition health vitamins exercise",
  "דיאטה תזונה ויטמינים כושר הרזיה אימון",
  "personal finance saving money investment insurance tax",
  "חיסכון כסף השקעות ביטוח מס הכנסה פנסיה",
  "gardening plants flowers pots watering soil",
  "גינון עציצים פרחים השקיה אדמה שתילה",
];
