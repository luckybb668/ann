// src/screens/WelcomeAuthScreen.tsx
import React, { useCallback } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

// 和 ProfileScreen 里保持同一风格色值
const C = {
  bg: '#f5f7fb',
  title: '#0f172a',
  sub: '#6b7280',
  brand: '#3b82f6',
  white: '#fff',
};

const KEY_GUEST = 'AR_GUEST';

export default function WelcomeAuthScreen() {
  const nav = useNavigation<any>();

  const goGuest = useCallback(async () => {
    try {
      // 记住“游客模式”标记
      await AsyncStorage.setItem(KEY_GUEST, '1');
      // 直接重置到 Tabs（和 AppNavigator 里的 name 完全一致）
      nav.reset({ index: 0, routes: [{ name: 'Tabs' }] });
    } catch (e) {
      Alert.alert('错误', '进入游客模式失败，请重试');
    }
  }, [nav]);

  const onApplePress = useCallback(() => {
    Alert.alert(
      '提示',
      '当前构建仅支持第三方登录。你也可以继续体验游客模式（本地存储）。'
    );
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={S.container}>
        {/* 顶部渐变条做点品牌氛围 */}
        <LinearGradient
          colors={['#6aa3ff', '#6f7dff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={S.hero}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={S.logoCircle}>
              <Ionicons name="wallet-outline" size={20} color="#fff" />
            </View>
            <Text style={S.heroTitle}>欢迎使用 AssetRadar</Text>
          </View>
          <Text style={S.heroSub}>请选择一种方式登录</Text>
        </LinearGradient>

        {/* Apple 登录（占位） */}
        <TouchableOpacity activeOpacity={0.9} style={S.btnPrimary} onPress={onApplePress}>
          <Ionicons name="logo-apple" size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={S.btnPrimaryText}>使用 Apple 登录（暂不可用）</Text>
        </TouchableOpacity>

        {/* 游客模式 */}
        <TouchableOpacity activeOpacity={0.9} style={S.btnGhost} onPress={goGuest}>
          <Ionicons name="person-circle-outline" size={18} color={C.brand} style={{ marginRight: 8 }} />
          <Text style={S.btnGhostText}>继续以游客模式</Text>
        </TouchableOpacity>

        <Text style={S.tip}>
          游客模式下数据仅保存在本地，可随时在“我的 → 会员与权益 / 数据与存储”里备份 / 迁移。
        </Text>
      </View>
    </SafeAreaView>
  );
}

const S = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 24,
  },
  hero: {
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  logoCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  heroTitle: { color: '#fff', fontSize: 20, fontWeight: '800' },
  heroSub: { color: 'rgba(255,255,255,0.9)', marginTop: 6 },
  btnPrimary: {
    height: 52,
    borderRadius: 12,
    backgroundColor: C.brand,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  btnGhost: {
    height: 52,
    borderRadius: 12,
    backgroundColor: '#eaf2ff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 12,
  },
  btnGhostText: { color: C.brand, fontSize: 16, fontWeight: '700' },
  tip: { color: C.sub, marginTop: 16, lineHeight: 20 },
});