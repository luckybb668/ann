import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

type Item = {
  icon: string;
  label: string;
  onPress: () => void;
};

export default function InlineMoreMenu({
  visible,
  onClose,
  items,
  top = 6,
  right = 16,
}: {
  visible: boolean;
  onClose: () => void;
  items: Item[];
  top?: number;
  right?: number;
}) {
  if (!visible) return null;
  return (
    <>
      {/* 背景遮罩（点空白关闭） */}
      <TouchableOpacity activeOpacity={1} style={StyleSheet.absoluteFill} onPress={onClose} />
      {/* 菜单卡片（靠右上角） */}
      <View style={[s.card, { top, right }]}>
        {items.map((it, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => { onClose(); it.onPress(); }}
            activeOpacity={0.9}
            style={s.row}
          >
            <Ionicons name={it.icon as any} size={18} color="#334155" />
            <Text style={s.txt}>{it.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  card: {
    position: 'absolute',
    zIndex: 50,
    minWidth: Math.min(240, width - 32),
    borderRadius: 14,
    backgroundColor: '#ffffff',
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  txt: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '700',
  },
});