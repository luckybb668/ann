import React from "react";
import SettingRow from "./SettingRow";

type Props = {
  icon: string;
  title: string;
  summary?: string;
  onPress?: () => void;
};

const LinkRow: React.FC<Props> = ({ icon, title, summary, onPress }) => {
  return <SettingRow icon={icon} title={title} summary={summary} onPress={onPress} />;
};

export default LinkRow;