import React from 'react';
import { Text, TextStyle } from 'react-native';

interface Props {
  amount: number;
  currency?: string; // 'CNY' | 'USD' ...
  style?: TextStyle | TextStyle[];
  hidden?: boolean;   // 为 false 时显示金额；为 true 时显示 ••••
  maximumFractionDigits?: number;
}

const CurrencyText: React.FC<Props> = ({
  amount,
  currency = 'CNY',
  style,
  hidden = false,
  maximumFractionDigits = 0,
}) => {
  if (hidden) return <Text style={style}>••••••</Text>;

  try {
    const formatted = new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits,
    }).format(amount);
    return <Text style={style}>{formatted}</Text>;
  } catch {
    return <Text style={style}>{amount}</Text>;
  }
};

export default CurrencyText;