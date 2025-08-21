// src/screens/settings/VipPlansScreen.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const C = {
  bg: "#F4F6FB",
  card: "#FFFFFF",
  title: "#0F172A",
  sub: "#64748B",
  brand: "#2563EB",
  border: "#E5E7EB",
  success: "#16a34a",
};

type PlanKey = "free" | "basic" | "pro";

const PLAN_FEATURES: Record<PlanKey, string[]> = {
  free: [
    "每日 1 次数据更新",
    "基础资产追踪",
    "简单图表分析",
    "社区支持",
  ],
  basic: [
    "每月 100 次更新",
    "实时价格提醒",
    "高级图表分析",
    "投资组合追踪",
    "邮件支持",
  ],
  pro: [
    "无限数据更新",
    "实时价格推送",
    "高级技术指标",
    "智能策略建议",
    "优先客户支持",
  ],
};

export default function VipPlansScreen({ navigation }: any) {
  // 这里的当前方案&使用进度可与本地/服务器数据对接；现用占位
  const currentPlan: PlanKey = "free";
  const todayUsed = 0;
  const todayLimit = 1;
  const progress = Math.min(1, todayUsed / todayLimit);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* 顶部导航 */}
      <View style={sx.nav}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="chevron-back" size={22} color={C.title} />
        </TouchableOpacity>
        <Text style={sx.navTitle}>会员与权益</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        {/* 当前方案 */}
        <View style={sx.sectionHeaderWrap}>
          <Text style={sx.sectionHeader}>当前方案</Text>
          <Text style={sx.sectionSub}>选择适合你的方案</Text>
        </View>

        <View style={sx.card}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="crown-outline" size={20} color={C.brand} />
            <Text style={[sx.cardTitle, { marginLeft: 8 }]}>
              {currentPlan === "free" ? "免费版" : currentPlan === "basic" ? "基础版" : "高级版"}
            </Text>
            {currentPlan !== "free" && (
              <View style={sx.badge}>
                <Text style={sx.badgeText}>已订阅</Text>
              </View>
            )}
          </View>

          <View style={{ marginTop: 14 }}>
            <View style={sx.progressTrack}>
              <View style={[sx.progressBar, { width: `${progress * 100}%` }]} />
            </View>
            <Text style={sx.progressText}>今日 API 调用：{todayUsed}/{todayLimit}</Text>
          </View>
        </View>

        {/* 选择套餐 */}
        <Text style={[sx.sectionHeader, { marginTop: 16 }]}>选择套餐</Text>

        <PlanCard
          title="免费版"
          price="¥0 / 月"
          features={PLAN_FEATURES.free}
          active={currentPlan === "free"}
          actionText="当前方案"
          onPress={() => {}}
        />
        <PlanCard
          title="基础版"
          price="¥19.9 / 月"
          features={PLAN_FEATURES.basic}
          recommended
          actionText="升级到基础版"
          onPress={() => {}}
        />
        <PlanCard
          title="高级版"
          price="¥39.9 / 月"
          features={PLAN_FEATURES.pro}
          actionText="升级到高级版"
          onPress={() => {}}
        />

        {/* FAQ */}
        <Text style={[sx.sectionHeader, { marginTop: 16 }]}>常见问题</Text>
        <FaqItem
          q="可以随时取消订阅吗？"
          a="可以，您可在账户设置中取消订阅。取消后仍可使用至当期计费周期结束。"
        />
        <FaqItem
          q="支持哪些支付方式？"
          a="支持微信/支付宝/银行卡等多种支付方式，安全便捷。"
        />
        <FaqItem
          q="有免费试用吗？"
          a="新用户可享 7 天免费试用基础版功能，随时可取消。"
        />
      </ScrollView>
    </View>
  );
}

/* ---------------- 子组件 ---------------- */

function PlanCard({
  title,
  price,
  features,
  actionText,
  onPress,
  active,
  recommended,
}: {
  title: string;
  price: string;
  features: string[];
  actionText: string;
  onPress: () => void;
  active?: boolean;
  recommended?: boolean;
}) {
  return (
    <View style={[sx.card, active && sx.cardActive, recommended && sx.cardRecommend]}>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
        {recommended ? (
          <View style={sx.recBadge}><Text style={sx.recText}>推荐</Text></View>
        ) : (
          <View style={{ width: 40 }} />
        )}
        <Text style={[sx.planTitle, { flex: 1 }]}>{title}</Text>
        <Ionicons name={title === "高级版" ? "diamond-outline" : "star-outline"} size={18} color={C.brand} />
      </View>

      <Text style={sx.price}>{price}</Text>

      {features.map((f, idx) => (
        <View key={idx} style={sx.featureRow}>
          <Ionicons name="checkmark-circle" size={16} color={C.success} />
          <Text style={sx.featureText}>{f}</Text>
        </View>
      ))}

      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={sx.cta}>
        <Text style={sx.ctaText}>{actionText}</Text>
      </TouchableOpacity>
    </View>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <View style={sx.faq}>
      <Text style={sx.faqQ}>{q}</Text>
      <Text style={sx.faqA}>{a}</Text>
    </View>
  );
}

/* ---------------- 样式 ---------------- */

const sx = StyleSheet.create({
  nav: {
    height: 52,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: C.border,
  },
  navTitle: { fontSize: 16, fontWeight: "800", color: C.title },

  sectionHeaderWrap: { marginBottom: 8 },
  sectionHeader: { fontSize: 16, fontWeight: "800", color: C.title },
  sectionSub: { fontSize: 12, color: C.sub, marginTop: 2 },

  card: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
    borderWidth: 1,
    borderColor: C.border,
  },
  cardActive: { borderColor: C.brand },
  cardRecommend: { borderColor: C.brand, backgroundColor: "#F5F8FF" },

  cardTitle: { fontSize: 14, fontWeight: "800", color: C.title },

  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#E9EEF6",
    overflow: "hidden",
  },
  progressBar: { height: 8, backgroundColor: C.brand },
  progressText: { color: C.sub, fontSize: 12, marginTop: 6 },

  planTitle: { fontSize: 15, fontWeight: "800", color: C.title },
  price: { fontSize: 18, fontWeight: "900", marginBottom: 8, color: C.title },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  featureText: { color: C.sub, fontSize: 13 },

  cta: {
    marginTop: 12,
    height: 44,
    borderRadius: 10,
    backgroundColor: C.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { color: "#fff", fontWeight: "800" },

  recBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: "#DBEAFE",
    marginRight: 8,
  },
  recText: { color: C.brand, fontSize: 12, fontWeight: "800" },

  faq: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: C.border,
  },
  faqQ: { color: C.title, fontWeight: "800", marginBottom: 6 },
  faqA: { color: C.sub, lineHeight: 20 },
});