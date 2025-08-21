// src/components/home/QuickActionsGrid.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native'; // ✅ 导入 useNavigation

const { width } = Dimensions.get('window');
const H_PADDING = 0;         // 外层容器已经由 HomeScreen 传了 16px
const GUTTER = 14;
const CARD_W = (width - 16 * 2 - H_PADDING * 2 - GUTTER) / 2; // 两列栅格

const QuickActionsGrid: React.FC = () => {
  const navigation = useNavigation(); // ✅ 获取 navigation

  const actions = [
    {
      key: 'add-asset',
      label: '添加资产',
      color: '#3B82F6',
      icon: <Feather name="credit-card" size={22} color="#fff" />,
      onPress: () => {},
    },
    {
      key: 'add-tx',
      label: '添加交易',
      color: '#22C55E',
      icon: <Feather name="plus-circle" size={22} color="#fff" />,
      onPress: () => {},
    },
    {
      key: 'reports',
      label: '查看报告',
      color: '#8B5CF6',
      icon: <Ionicons name="stats-chart" size={22} color="#fff" />,
      onPress: () => navigation.navigate('Reports'), // ✅ 跳转到 Reports 页面
    },
    {
      key: 'vip',
      label: '会员中心',
      color: '#F59E0B',
      icon: <Feather name="star" size={22} color="#fff" />,
      onPress: () => {},
    },
  ];

  return (
    <View style={styles.wrap}>
      {actions.map(a => (
        <Pressable
          key={a.key}
          onPress={a.onPress}
          android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
          style={({ pressed }) => [
            styles.card,
            { backgroundColor: a.color, opacity: pressed ? 0.92 : 1 },
          ]}
        >
          <View style={styles.inner}>
            <View style={styles.iconBadge}>{a.icon}</View>
            <Text style={styles.label}>{a.label}</Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
};

export default QuickActionsGrid;

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: GUTTER,
    rowGap: GUTTER,
  },
  card: {
    width: CARD_W,
    aspectRatio: 1,                // 正方形 -> 所有机型一致
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',      // 垂直 & 水平居中
    padding: 12,
    gap: 12,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
});