export const expenseCategories = [
  { id: "food", name: "餐饮", icon: "utensils", bg: "#FDEAD7", fg: "#F59E0B" },
  { id: "transport", name: "交通", icon: "truck", bg: "#DBEAFE", fg: "#2563EB" },
  { id: "shopping", name: "购物", icon: "shopping-bag", bg: "#EDE9FE", fg: "#7C3AED" },
  { id: "housing", name: "住房", icon: "home", bg: "#DCFCE7", fg: "#16A34A" },
  { id: "coffee", name: "咖啡", icon: "coffee", bg: "#FEF3C7", fg: "#D97706" },
  { id: "entertainment", name: "娱乐", icon: "film", bg: "#FFE4E6", fg: "#E11D48" },
  { id: "medical", name: "医疗", icon: "heart", bg: "#FFE4E6", fg: "#DC2626" },
  { id: "education", name: "教育", icon: "book", bg: "#E0E7FF", fg: "#4F46E5" },
  { id: "utilities", name: "水电费", icon: "zap", bg: "#E0F2FE", fg: "#0284C7" },
  { id: "clothes", name: "服装", icon: "shopping-cart", bg: "#F3E8FF", fg: "#8B5CF6" },
  { id: "travel", name: "旅行", icon: "send", bg: "#E0E7FF", fg: "#4338CA" },
  { id: "fitness", name: "健身", icon: "activity", bg: "#DCFCE7", fg: "#16A34A" },
  { id: "beauty", name: "美容", icon: "smile", bg: "#FFE4E6", fg: "#F43F5E" },
  { id: "devices", name: "数码产品", icon: "cpu", bg: "#E2E8F0", fg: "#1F2937" },
  { id: "insurance", name: "保险", icon: "shield", bg: "#E0E7FF", fg: "#1D4ED8" },
  { id: "pets", name: "宠物", icon: "heart", bg: "#FFEDD5", fg: "#F97316" },
  { id: "gifts", name: "礼品", icon: "gift", bg: "#FEF9C3", fg: "#CA8A04" },
  { id: "charity", name: "慈善", icon: "handshake", bg: "#D1FAE5", fg: "#059669" },
  { id: "other", name: "其他", icon: "more-horizontal", bg: "#F1F5F9", fg: "#475569" },
];

export const incomeCategories = [
  { id: "salary", name: "工资", icon: "dollar-sign", bg: "#DCFCE7", fg: "#16A34A" },
  { id: "parttime", name: "兼职", icon: "briefcase", bg: "#DBEAFE", fg: "#2563EB" },
  { id: "investment", name: "投资", icon: "trending-up", bg: "#F3E8FF", fg: "#7C3AED" },
  { id: "bonus", name: "奖金", icon: "gift", bg: "#FEF3C7", fg: "#D97706" },
  { id: "sidebusiness", name: "生意收入", icon: "building", bg: "#E0E7FF", fg: "#4F46E5" },
  { id: "other_income", name: "其他收入", icon: "plus-circle", bg: "#F1F5F9", fg: "#475569" },
];

export const CAT_NAME: Record<string, string> = Object.fromEntries(
  [...expenseCategories, ...incomeCategories].map((c) => [c.id, c.name]),
);