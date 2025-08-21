import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Props {
  title: string;
  subtitle?: string;
  showBalances: boolean;
  onToggleShow: () => void;
  onRefresh: () => void;
}

const HomeHeader: React.FC<Props> = ({
  title,
  subtitle,
  showBalances,
  onToggleShow,
  onRefresh,
}) => {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>AR</Text>
        </View>
        <View>
          <Text style={styles.title}>{title}</Text>
          {!!subtitle && <Text style={styles.sub}>{subtitle}</Text>}
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onToggleShow} style={styles.iconBtn} activeOpacity={0.8}>
          <Ionicons
            name={showBalances ? 'eye-outline' : 'eye-off-outline'}
            size={18}
            color="#334155"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={onRefresh} style={styles.iconBtn} activeOpacity={0.8}>
          <Ionicons name="refresh-outline" size={18} color="#334155" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderColor: 'rgba(226,232,240,0.8)',
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  logoBox: {
    width: 44, height: 44, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 10,
    // 渐变近似：蓝紫之间的中间色做底色，后续可用 linear-gradient 替换
    backgroundColor: '#5B7BF7',
    shadowColor: '#5B7BF7', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  logoText: { color: '#fff', fontWeight: '900', fontSize: 16, letterSpacing: 1 },
  title: {
    fontSize: 18, fontWeight: '900',
    color: '#1f2937',
  },
  sub: {
    marginTop: 2, fontSize: 12, color: '#64748b', fontWeight: '600',
  },
  actions: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderWidth: 0.5, borderColor: 'rgba(203,213,225,0.8)',
    marginLeft: 8,
  },
});