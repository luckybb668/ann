import React, { useMemo, useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
  Share,
  Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";

type Props = {
  visible: boolean;
  onClose: () => void;
  /** 由外部构建备份 JSON 字符串 */
  getPayload: () => string;
  /** 可选：点击云端备份的“开通 VIP” */
  onOpenVip?: () => void;
  /** 可选：已登录且有云端能力时，实际执行上传的方法 */
  onCloudUpload?: (json: string) => Promise<void>;
  /** 可选：从云端恢复的方法 */
  onCloudRestore?: () => Promise<string | null>;
};

export default function BackupModal({
  visible,
  onClose,
  getPayload,
  onOpenVip,
  onCloudUpload,
  onCloudRestore,
}: Props) {
  const [tab, setTab] = useState<"local" | "cloud">("local");
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");

  const payload = useMemo(() => getPayload(), [getPayload]);

  const onExportLocal = async () => {
    try {
      await Share.share({
        title: "AssetRadar 备份",
        message: payload, // 直接分享文本（绝大多数 IM/备忘录/文件 app 都支持保存）
      });
    } catch (e: any) {
      Alert.alert("导出失败", e?.message || "未知错误");
    }
  };

  const onImportLocal = () => {
    try {
      const obj = JSON.parse(importText);
      // 仅做基本校验（结构是否像 JSON、是否包含时间等）
      if (!obj || typeof obj !== "object" || !obj.time) {
        Alert.alert("格式错误", "请粘贴由本应用导出的完整 JSON 内容。");
        return;
      }
      Alert.alert("预校验通过", "恢复逻辑留在 ProfileScreen 中实现（按你当前架构保存到 AsyncStorage）。\n\n现在先确认这份 JSON 有效即可。");
      setImportOpen(false);
      setImportText("");
    } catch {
      Alert.alert("格式错误", "不是有效的 JSON 字符串。");
    }
  };

  const onExportCloud = async () => {
    if (!onCloudUpload) {
      // 这里没有接入云端，展示 VIP 引导
      onOpenVip?.();
      return;
    }
    try {
      await onCloudUpload(payload);
      Alert.alert("已上传云端", "你的数据已安全存储到云端。");
    } catch (e: any) {
      Alert.alert("上传失败", e?.message || "请稍后再试");
    }
  };

  const onRestoreCloud = async () => {
    if (!onCloudRestore) {
      onOpenVip?.();
      return;
    }
    try {
      const json = await onCloudRestore();
      if (!json) return;
      setTab("local");
      setImportOpen(true);
      setImportText(json);
      Alert.alert("已从云端拉取", "请确认内容后点击『导入恢复』完成本地恢复。");
    } catch (e: any) {
      Alert.alert("拉取失败", e?.message || "请稍后再试");
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={s.mask}>
        <View style={s.panel}>
          {/* 头部 */}
          <View style={s.header}>
            <Text style={s.title}>备份</Text>
            <Pressable onPress={onClose} style={s.closeBtn}>
              <Ionicons name="close" size={18} color={C.title} />
            </Pressable>
          </View>

          {/* 分段 */}
          <View style={s.segment}>
            <Pressable
              onPress={() => setTab("local")}
              style={[s.segBtn, tab === "local" && s.segActive]}
            >
              <Ionicons name="phone-portrait-outline" size={16} color={tab === "local" ? "#2563eb" : C.text} />
              <Text style={[s.segTxt, tab === "local" && { color: "#2563eb", fontWeight: "700" }]}>
                本地备份
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTab("cloud")}
              style={[s.segBtn, tab === "cloud" && s.segActive]}
            >
              <Ionicons name="cloud-outline" size={16} color={tab === "cloud" ? "#2563eb" : C.text} />
              <Text style={[s.segTxt, tab === "cloud" && { color: "#2563eb", fontWeight: "700" }]}>
                云端备份（VIP）
              </Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={{ padding: 14 }}>
            {tab === "local" ? (
              <View style={s.card}>
                <Text style={s.cardTitle}>导出</Text>
                <Text style={s.tip}>以 JSON 文本形式分享，可保存到备忘录/网盘/邮件等。</Text>
                <Pressable onPress={onExportLocal} style={s.primary}>
                  <Ionicons name="share-social-outline" size={16} color="#fff" />
                  <Text style={s.primaryTxt}>分享导出</Text>
                </Pressable>

                <View style={{ height: 12 }} />

                <Text style={s.cardTitle}>恢复</Text>
                {!importOpen ? (
                  <Pressable onPress={() => setImportOpen(true)} style={s.secondary}>
                    <Ionicons name="document-text-outline" size={16} color="#334155" />
                    <Text style={s.secondaryTxt}>粘贴 JSON 并恢复</Text>
                  </Pressable>
                ) : (
                  <View style={{ gap: 8 }}>
                    <TextInput
                      placeholder="在此粘贴备份 JSON…"
                      placeholderTextColor="#94a3b8"
                      multiline
                      value={importText}
                      onChangeText={setImportText}
                      style={s.input}
                    />
                    <Pressable onPress={onImportLocal} style={s.primary}>
                      <Ionicons name="cloud-download-outline" size={16} color="#fff" />
                      <Text style={s.primaryTxt}>导入恢复</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            ) : (
              <View style={s.card}>
                <Text style={s.cardTitle}>云端备份（VIP）</Text>
                <Text style={s.tip}>
                  加密上传到云端，支持多设备同步与一键恢复。非 VIP
                  体验将引导开通。
                </Text>

                <Pressable onPress={onExportCloud} style={s.primary}>
                  <Ionicons name="cloud-upload-outline" size={16} color="#fff" />
                  <Text style={s.primaryTxt}>上传到云端</Text>
                </Pressable>

                <View style={{ height: 8 }} />

                <Pressable onPress={onRestoreCloud} style={s.secondary}>
                  <Ionicons name="cloud-download-outline" size={16} color="#334155" />
                  <Text style={s.secondaryTxt}>从云端恢复</Text>
                </Pressable>

                {!onCloudUpload && (
                  <View style={s.vipBox}>
                    <Ionicons name="sparkles-outline" size={16} color="#7c3aed" />
                    <Text style={s.vipTxt}>开通 VIP 解锁云端备份/同步</Text>
                    <Pressable onPress={onOpenVip} style={s.vipBtn}>
                      <Text style={s.vipBtnTxt}>开通 VIP</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            )}

            {/* 展示当前备份摘要（只读） */}
            <View style={[s.card, { marginTop: 12 }]}>
              <Text style={s.cardTitle}>数据摘要</Text>
              <Text style={s.tip}>以下为本次导出的关键字段预览：</Text>
              <View style={s.kvRow}>
                <Text style={s.kvKey}>生成时间</Text>
                <Text style={s.kvVal}>{safeTimeFromJSON(payload)}</Text>
              </View>
              <View style={s.kvRow}>
                <Text style={s.kvKey}>大小（字符）</Text>
                <Text style={s.kvVal}>{payload.length}</Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function safeTimeFromJSON(json: string) {
  try {
    const obj = JSON.parse(json);
    return obj?.time || "—";
  } catch {
    return "—";
  }
}

const s = StyleSheet.create({
  mask: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.45)",
    justifyContent: "flex-end",
  },
  panel: {
    maxHeight: "88%",
    backgroundColor: "#F8FAFF",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(2,6,23,0.06)",
    flexDirection: "row",
    alignItems: "center",
  },
  title: { fontSize: 16, fontWeight: "800", color: C.title, flex: 1 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },
  segment: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  segBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "rgba(2,6,23,0.06)",
  },
  segActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#BFDBFE",
  },
  segTxt: { fontSize: 13, color: C.text, fontWeight: "700" },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(2,6,23,0.06)",
    padding: 14,
  },
  cardTitle: { fontSize: 14, fontWeight: "800", color: C.title, marginBottom: 6 },
  tip: { fontSize: 12, color: C.sub, marginBottom: 10 },

  primary: {
    height: 44,
    borderRadius: 10,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  primaryTxt: { color: "#fff", fontSize: 15, fontWeight: "800" },

  secondary: {
    height: 44,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  secondaryTxt: { color: "#334155", fontSize: 14, fontWeight: "700" },

  input: {
    minHeight: 96,
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    color: C.title,
    textAlignVertical: "top",
  },

  kvRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  kvKey: { color: C.sub, fontSize: 12 },
  kvVal: { color: C.title, fontSize: 12, fontWeight: "700" },

  vipBox: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#F5F3FF",
    borderWidth: 1,
    borderColor: "#E9D5FF",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  vipTxt: { color: "#4c1d95", fontSize: 12, flex: 1, fontWeight: "700" },
  vipBtn: {
    paddingHorizontal: 10,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#7c3aed",
    alignItems: "center",
    justifyContent: "center",
  },
  vipBtnTxt: { color: "#fff", fontSize: 12, fontWeight: "800" },
});