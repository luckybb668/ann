import React from "react";
import { Switch } from "react-native";
import { C } from "../styles";
import SettingRow from "./SettingRow";

type Props = {
  icon: string;
  title: string;
  summary?: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
};

const SwitchRow: React.FC<Props> = ({ icon, title, summary, value, onValueChange }) => {
  return (
    <SettingRow
      icon={icon}
      title={title}
      summary={summary}
      right={
        <Switch
          value={!!value}
          onValueChange={onValueChange}
          trackColor={{ false: "#CBD5E1", true: C.brand }}
          thumbColor="#fff"
        />
      }
    />
  );
};

export default SwitchRow;