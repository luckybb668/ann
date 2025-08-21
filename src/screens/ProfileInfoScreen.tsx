// src/screens/ProfileInfoScreen.tsx
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { C } from "../components/profile/styles";
import {
  SectionCard,
  LinkRow,
  SettingRow,
  DividerInset,
  GroupTitle,
  FooterNote,
  FooterLink,
} from "../components/profile/settings";

export default function ProfileInfoScreen() {
  const nav = useNavigation<any>();

  // 占位数据（后续对接后端）
  const [nick, setNick] = useState("游客用户");
  const [email, setEmail] = useState("guest@assetradar.app");
  const [phone, setPhone] = useState<string | undefined>(undefined);

  const changeAvatar = () => Alert.alert("更换头像", "占位：接入相册 / 相机");
  const changeNick = () =>
    Alert.prompt
      ? Alert.prompt("修改昵称", "请输入新的昵称", (val) => val && setNick(val))
      : Alert.alert("修改昵称", "当前环境不支持 Prompt，请改为表单弹窗");
  const bindEmail = () => Alert.alert("邮箱", "占位：进入邮箱绑定/修改流程");
  const bindPhone = () => Alert.alert("手机号", "占位：进入手机绑定/修改流程");
  const changePassword = () => Alert.alert("修改密码", "占位：进入密码修改流程");
  const accountSecurity = () => Alert.alert("账号与安全", "占位：更多安全设置");

  const handleBack = () => {
    if (nav.canGoBack()) {
      nav.goBack();
    } else {
      // 兜底：无法后退时回到“我的”Tab
      nav.navigate("Tabs" as any, { screen: "Profile" } as any);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      {/* 顶栏 */}
      <View style={sx.nav}>
        <TouchableOpacity onPress={handleBack} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="chevron-back" size={22} color={C.title} />
        </TouchableOpacity>
        <Text style={sx.navTitle}>个人资料</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* 头像区 */}
        <SectionCard style={{ marginTop: 12, alignItems: "center" }}>
          <View style={sx.avatar}>
            <Ionicons name="person" size={36} color="#fff" />
          </View>
          <TouchableOpacity style={sx.avatarBtn} onPress={changeAvatar} activeOpacity={0.9}>
            <Ionicons name="image-outline" size={16} color={C.brand} />
            <Text style={sx.avatarBtnText}>更换头像</Text>
          </TouchableOpacity>
        </SectionCard>

        {/* 基本信息 */}
        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="基本信息" />
          <LinkRow icon="person-outline" title="昵称" value={nick} onPress={changeNick} />
          <DividerInset />
          <LinkRow icon="mail-outline" title="邮箱" value={email} onPress={bindEmail} />
          <DividerInset />
          <LinkRow icon="call-outline" title="手机号" value={phone ? phone : "未绑定"} onPress={bindPhone} />
        </SectionCard>

        {/* 账号与安全 */}
        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="账号与安全" />
          <LinkRow icon="key-outline" title="修改密码" onPress={changePassword} />
          <DividerInset />
          <LinkRow icon="shield-checkmark-outline" title="账号绑定与安全" onPress={accountSecurity} />
        </SectionCard>

        {/* 只读信息（示例） */}
        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="只读信息" />
          <SettingRow icon="id-card-outline" title="用户 ID" value="guest" />
          <DividerInset />
          <SettingRow icon="time-outline" title="注册时间" value="—" />
        </SectionCard>

        <FooterNote text="提示：除同步/登录外，个人资料仅保存在本地设备。更换设备前建议在“数据与存储”中进行备份。" />
        <FooterLink text="前往 数据与存储" onPress={() => Alert.alert("数据与存储", "占位：跳转到数据与存储页面")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const AVATAR = 72;

const sx = StyleSheet.create({
  nav: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  navTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 17,
    fontWeight: "800",
    color: C.title,
  },
  avatar: {
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
    backgroundColor: C.brand,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  avatarBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 6,
  },
  avatarBtnText: {
    color: C.brand,
    fontWeight: "800",
  },
});