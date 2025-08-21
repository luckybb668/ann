// src/components/profile/index.ts
export * from "./styles";
export * from "./types";

export * from "./atoms/Row";
export * from "./atoms/Pills";

export * from "./molecules/HeaderCard";
export * from "./molecules/QuickActions";
export * from "./molecules/MetricRow";
export * from "./molecules/OverviewPills";

export * from "./organisms/OverviewCard";
export * from "./organisms/ActivityCard";
export * from "./organisms/VipPromoCard";

export * from "./modals/HistoryModal";
export * from "./modals/VipModal";
export * from "./modals/LangCurrencyModal";
export * from "./modals/NotifModal";
export * from "./modals/PrivacyModal";


// ✅ 关键修复：BackupModal 如果是 default 导出，需要这样起名再导出
export { default as BackupModal } from "./modals/BackupModal";
export { default as SettingsList } from "./organisms/SettingsList"; // ★ 新增