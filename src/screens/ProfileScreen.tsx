// src/screens/ProfileScreen.tsx
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Alert, SafeAreaView, ScrollView, LogBox } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import {
  C,
  HeaderCard, QuickActions, SettingsList,
  OverviewCard, ActivityCard, VipPromoCard,
  HistoryModal, VipModal, LangCurrencyModal, NotifModal, PrivacyModal, BackupModal,
  Prefs, defaultPrefs, Tx, Web2Holding, Web3Holding,
} from "../components/profile";
import { supabase } from "../lib/supabase"; // ✅ 补上：用于真正登出

if (__DEV__) LogBox.ignoreLogs(["Text strings must be rendered within a <Text> component"]);

/* ---------- Storage Keys ---------- */
const KEY_TX   = "AR_TX";
const KEY_WEB3 = "AR_WEB3";
const KEY_WEB2 = "AR_WEB2";
const KEY_AD   = "AR_AD";
const KEY_PREF = "AR_PREFS";
const KEY_GUEST = "AR_GUEST"; // ✅ 游客标记

/* ---------- Helpers ---------- */
const safeParse = <T,>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try { return JSON.parse(raw) as T; } catch { return fallback; }
};

const fmtCNY = (n: number) =>
  `¥${Number(n || 0).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;

const moneyBy = (currency: Prefs["currency"]) => (n: number) => {
  if (currency === "USD") return `$${Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  if (currency === "EUR") return `€${Number(n || 0).toLocaleString("de-DE", { maximumFractionDigits: 2 })}`;
  return fmtCNY(n);
};

export default function ProfileScreen() {
  const nav = useNavigation<any>();

  /* ---------- UI state ---------- */
  const [showAmount, setShowAmount] = useState(true);
  const [tab, setTab] = useState<"overview" | "settings">("overview");
  const [devMode, setDevMode] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  /* ---------- Data state ---------- */
  const [adCount, setAdCount] = useState(0);
  const [web3, setWeb3] = useState<Web3Holding[]>([]);
  const [web2, setWeb2] = useState<Web2Holding[]>([]);
  const [tx, setTx] = useState<Tx[]>([]);
  const [prefs, setPrefs] = useState<Prefs>(defaultPrefs);

  /* ---------- Modals ---------- */
  const [historyVisible, setHistoryVisible] = useState(false);
  const [vipVisible, setVipVisible] = useState(false); // 保留：需要时仍可弹窗
  const [langVisible, setLangVisible] = useState(false);
  const [notifVisible, setNotifVisible] = useState(false);
  const [privacyVisible, setPrivacyVisible] = useState(false);
  const [backupVisible, setBackupVisible] = useState(false);

  /* ---------- Bootstrap ---------- */
  useEffect(() => {
    (async () => {
      try {
        const entries = await AsyncStorage.multiGet([KEY_WEB3, KEY_WEB2, KEY_TX, KEY_AD, KEY_PREF]);
        const map = Object.fromEntries(entries);

        const w3 = safeParse<Web3Holding[]>(map[KEY_WEB3], []);
        const w2 = safeParse<Web2Holding[]>(map[KEY_WEB2], []);
        const t  = safeParse<Tx[]>(map[KEY_TX], []);
        const ad = Number.parseInt(map[KEY_AD] ?? "0", 10) || 0;
        const pf = safeParse<Prefs | null>(map[KEY_PREF], null) || defaultPrefs;

        setWeb3(w3); setWeb2(w2); setTx(t); setAdCount(ad); setPrefs(pf);
      } catch {
        // 出错时给一个演示交易，避免空白
        setTx([{
          id: "demo2",
          type: "income",
          amount: 2000,
          categoryId: "salary",
          note: "",
          date: "2025/08/08",
          time: "10:00",
          createdAt: new Date().toISOString(),
        }]);
      }
    })();
  }, []);

  /* ---------- Aggregates ---------- */
  const sumWeb3 = useMemo(() => web3.reduce((s, i) => s + (i.totalValue || 0), 0), [web3]);
  const sumWeb2 = useMemo(() => web2.reduce((s, i) => s + (i.totalValue || 0), 0), [web2]);
  const total   = sumWeb3 + sumWeb2;
  const count   = web3.length + web2.length;

  const digitalPct = useMemo(() => {
    if (total > 0) return Math.round((sumWeb3 / total) * 100);
    return web3.length && !web2.length ? 100 : 0;
  }, [sumWeb3, total, web3.length, web2.length]);

  const last30 = useMemo(
    () => tx.filter((i) => Date.now() - new Date(i.createdAt).getTime() <= 30 * 864e5),
    [tx]
  );
  const prev30 = useMemo(
    () => tx.filter((i) => {
      const t0 = new Date(i.createdAt).getTime();
      const d  = Date.now() - t0;
      return d > 30 * 864e5 && d <= 60 * 864e5;
    }),
    [tx]
  );

  const net = useCallback((arr: Tx[]) =>
    arr.reduce((s, i) => s + (i.type === "income" ? i.amount : -i.amount), 0), []
  );

  const monthChange = useMemo(() => {
    const n = net(last30), p = net(prev30);
    if (p === 0) return 0;
    return ((n - p) / Math.abs(p)) * 100;
  }, [last30, prev30, net]);

  const totalPnL = useMemo(
    () => tx.reduce((s, i) => s + (i.type === "income" ? i.amount : -i.amount), 0),
    [tx]
  );

  const score = useMemo(
    () => Math.max(40, Math.min(100, 40 + count)),
    [count]
  );

  const money = useMemo(() => moneyBy(prefs.currency), [prefs.currency]);
  const mask  = useCallback((s: string) => (prefs.privacyMode || !showAmount ? "••••••" : s), [prefs.privacyMode, showAmount]);

  /* ---------- Prefs helpers ---------- */
  const savePrefs = useCallback(async (next: Partial<Prefs>) => {
    const merged = { ...prefs, ...next };
    setPrefs(merged);
    try { await AsyncStorage.setItem(KEY_PREF, JSON.stringify(merged)); } catch {}
  }, [prefs]);

  const onWatchAd = useCallback(async () => {
    const n = adCount + 1;
    setAdCount(n);
    try { await AsyncStorage.setItem(KEY_AD, String(n)); } catch {}
  }, [adCount]);

  const onVersionPress = useCallback(() => {
    const n = tapCount + 1;
    setTapCount(n);
    if (n >= 8) {
      setDevMode((v) => !v);
      setTapCount(0);
      Alert.alert("开发者模式", devMode ? "已关闭" : "已开启");
    }
  }, [tapCount, devMode]);

  const buildBackupJSON = useCallback(
    () => JSON.stringify({ prefs, adCount, web3, web2, tx, time: new Date().toISOString() }, null, 2),
    [prefs, adCount, web3, web2, tx]
  );

  /* ---------- VIP 兼容推断 ---------- */
  const { isVip, vipExpireAt } = useMemo(() => {
    const pAny = prefs as any;
    const vipExpireRaw: string | undefined = pAny?.vip?.expireAt || pAny?.vipExpireAt || undefined;
    const enabled: boolean = !!pAny?.vip?.enabled || (!!vipExpireRaw && new Date(vipExpireRaw).getTime() > Date.now());
    const expire =
      vipExpireRaw && !Number.isNaN(new Date(vipExpireRaw).getTime())
        ? new Date(vipExpireRaw).toISOString().slice(0, 10)
        : undefined;
    return { isVip: enabled, vipExpireAt: expire };
  }, [prefs]);

  /* ---------- 统一稳定登出 ---------- */
  const logout = useCallback(async () => {
    try {
      await supabase.auth.signOut().catch(() => void 0); // 即使未登录也不抛
      await AsyncStorage.removeItem(KEY_GUEST);
    } finally {
      // 无论 signOut 成功与否，直接回欢迎页，避免“退出失败”卡住
      nav.reset({
        index: 0,
        routes: [{ name: "WelcomeAuth" as never }],
      });
    }
  }, [nav]);

  /* ---------- Render ---------- */
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        <HeaderCard
          showAmount={showAmount}
          onToggleAmount={() => setShowAmount((v) => !v)}
          tab={tab}
          onChangeTab={setTab}
          kpis={[
            { label: "总资产",     value: mask(money(total)) },
            { label: "数字资产",   value: `${digitalPct}%` },
            { label: "资产数量",   value: `${count}` },
          ]}
        />

        {tab === "overview" ? (
          <>
            {/* 三按钮：VIP / 守护中心 / 备份 */}
            <QuickActions
              isVip={isVip}
              vipExpireAt={vipExpireAt}
              onOpenVip={() => nav.navigate("VipPlans")}
              onOpenGuard={() => nav.navigate("FinanceGuard")}
              onOpenBackup={() => setBackupVisible(true)}
            />

            <OverviewCard
              digitalPct={digitalPct}
              monthChange={monthChange}
              pnl={totalPnL}
              score={score}
              maskedMoney={(n) => mask(money(n))}
            />

            <ActivityCard
              tx={tx}
              onPressAll={() => setHistoryVisible(true)}
              maskMoney={mask}
              currencyFmt={money}
            />

            {/* 非 VIP 的广告激励区块（仍保留“去看广告/去开通”引导） */}
            <VipPromoCard
              adCount={adCount}
              onWatch={onWatchAd}
              onOpenVip={() => nav.navigate("VipPlans")}
            />
          </>
        ) : (
          <SettingsList
            prefs={prefs}
            isVip={isVip}
            vipExpireAt={vipExpireAt}
            onOpenProfile={() => nav.navigate("ProfileInfo")}
            onOpenVip={() => nav.navigate("VipPlans")}
            onOpenGuard={() => nav.navigate("FinanceGuard")}
            // ✅ 三个入口跳转独立页面
            onOpenPrivacy={() => nav.navigate("PrivacySecurity")}
            onOpenNotif={() => nav.navigate("Notifications")}
            onOpenDisplay={() => nav.navigate("DisplayPrefs")}
            // 其它保持不变
            onOpenStorage={() => setBackupVisible(true)}
            onOpenAbout={() => nav.navigate("AboutSupport")}
            onLogout={() => {
              Alert.alert("退出登录", "确定要退出当前账号吗？", [
                { text: "取消", style: "cancel" },
                { text: "确定", style: "destructive", onPress: logout },
              ]);
            }}
          />
        )}
      </ScrollView>

      {/* ---------- Modals（保留，不影响路由跳转） ---------- */}
      <HistoryModal
        visible={historyVisible}
        onClose={() => setHistoryVisible(false)}
        allTx={tx}
        onUpdate={async (next) => {
          setTx(next);
          try { await AsyncStorage.setItem(KEY_TX, JSON.stringify(next)); } catch {}
        }}
        money={money}
        mask={mask}
      />
      <VipModal visible={vipVisible} onClose={() => setVipVisible(false)} />
      <LangCurrencyModal
        visible={langVisible}
        onClose={() => setLangVisible(false)}
        value={prefs}
        onChange={async (next) => { await savePrefs(next); }}
      />
      <NotifModal
        visible={notifVisible}
        onClose={() => setNotifVisible(false)}
        value={prefs.notifications}
        onChange={async (next) => { await savePrefs({ notifications: next }); }}
      />
      <PrivacyModal
        visible={privacyVisible}
        onClose={() => setPrivacyVisible(false)}
        value={!!prefs.privacyMode}
        onChange={async (v) => { await savePrefs({ privacyMode: v }); }}
      />
      <BackupModal
        visible={backupVisible}
        onClose={() => setBackupVisible(false)}
        getPayload={buildBackupJSON}
      />
    </SafeAreaView>
  );
}