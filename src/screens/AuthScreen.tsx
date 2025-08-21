// src/screens/AuthScreen.tsx
import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { supabase } from '../lib/supabase'; // 你已有的初始化
import { C } from '../components/profile/styles'; // 仅用于取色，若路径不同可替换为你自己的颜色

// ⚠️ 回跳地址：确保和 iOS/Android 原生配置一致（见本文底部“深链配置”）
// 你也可以把它挪到 src/utils/env.ts 里统一管理
const REDIRECT_URL = Platform.select({
  ios: 'assetradar://auth-callback',
  android: 'assetradar://auth-callback',
});

export default function AuthScreen() {
  const canUseApple = Platform.OS === 'ios';

  const actions = useMemo(
    () => [
      {
        key: 'google',
        label: '使用 Google 继续',
        icon: 'logo-google',
        onPress: async () => {
          try {
            const { data, error } = await supabase.auth.signInWithOAuth({
              provider: 'google',
              options: {
                redirectTo: REDIRECT_URL,
                // 需要从 Google 拿 email：在 Supabase Google provider 中勾选 'Email' scope
                scopes: 'email profile',
              },
            });
            if (error) throw error;
            // 成功会跳浏览器，再通过深链回到 App，不需要手动处理
          } catch (e: any) {
            Alert.alert('登录失败', e?.message ?? 'Google 登录遇到问题');
          }
        },
      },
      ...(canUseApple
        ? [
            {
              key: 'apple',
              label: '使用 Apple 登录',
              icon: 'logo-apple',
              onPress: async () => {
                try {
                  const { data, error } = await supabase.auth.signInWithOAuth({
                    provider: 'apple',
                    options: {
                      redirectTo: REDIRECT_URL,
                      // Apple 最少也要拿到 email/name 权限（第一次授权能拿到）
                      scopes: 'email name',
                    },
                  });
                  if (error) throw error;
                } catch (e: any) {
                  Alert.alert('登录失败', e?.message ?? 'Apple 登录遇到问题');
                }
              },
            },
          ]
        : []),
    ],
    []
  );

  const onGuest = async () => {
    // 如果你需要游客预览，可以临时做一个匿名会话（也可跳过）
    Alert.alert('提示', '当前构建仅支持第三方登录。你也可以继续体验游客模式（本地存储）。');
  };

  return (
    <View style={S.wrap}>
      <Text style={S.title}>欢迎使用 AssetRadar</Text>
      <Text style={S.sub}>请选择一种方式登录</Text>

      <View style={{ height: 12 }} />

      {actions.map((a) => (
        <TouchableOpacity key={a.key} style={S.btn} activeOpacity={0.9} onPress={a.onPress}>
          <Ionicons name={a.icon as any} size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={S.btnText}>{a.label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity onPress={onGuest} style={{ marginTop: 18 }}>
        <Text style={S.guest}>暂不登录，先随便看看</Text>
      </TouchableOpacity>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: C?.bg ?? '#F4F6FA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: { fontSize: 22, fontWeight: '800', color: C?.title ?? '#0F172A' },
  sub: { marginTop: 6, fontSize: 13, color: C?.sub ?? '#64748B' },
  btn: {
    marginTop: 12,
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  btnText: { color: '#fff', fontWeight: '700' },
  guest: { color: '#64748B' },
});