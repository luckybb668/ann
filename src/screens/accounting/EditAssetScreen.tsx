import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AssetsStackParamList } from '../../navigation/AppNavigator'; // 路径根据你文件位置调整

type Props = NativeStackScreenProps<AssetsStackParamList, 'EditAsset'>;

export default function EditAssetScreen({ route, navigation }: Props) {
  const { id } = route.params ?? { id: undefined };
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>编辑资产 {id ?? ''}</Text>

      <TextInput
        placeholder="名称"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="数量"
        value={amount}
        onChangeText={setAmount}
        keyboardType="decimal-pad"
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.btnText}>保存</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  input: {
    height: 44, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10,
    paddingHorizontal: 12, marginBottom: 12,
  },
  btn: { height: 48, borderRadius: 10, backgroundColor: '#0ea5e9', alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
});