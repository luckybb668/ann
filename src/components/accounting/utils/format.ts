import { Currency } from "../types";

export const fmtCNY = (n: number) =>
  `¥${Number(n || 0).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;

export const fmtCurrency = (n: number, cur?: Currency) => {
  const sign = (cur || "¥ 人民币").startsWith("¥")
    ? "¥"
    : (cur || "").startsWith("$")
    ? "$"
    : "€";
  return `${sign}${Number(n || 0).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;
};

export const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(
    d.getDate(),
  ).padStart(2, "0")}`;
};

export const nowTime = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};