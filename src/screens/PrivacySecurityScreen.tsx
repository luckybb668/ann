import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, Switch } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function PrivacySecurityScreen() {
  const nav = useNavigation<any>();
  const [privacyOn, setPrivacyOn] = useState(false);
  const [biometricOn, setBiometricOn] = useState(false);

  return (
    <SafeAreaView style={sx.page}>
      <View style={sx.nav}>
        <TouchableOpacity onPress={() => nav.goBack()} hitSlop={{top:8,bottom:8,left:8,right:8}}>
          <Ionicons name="chevron-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={sx.navTitle}>隐私与安全</Text>
        <View style={{width:24}} />
      </View>

      <View style={sx.card}>
        <Row icon="eye-off-outline" title="隐私模式" right={<Switch value={privacyOn} onValueChange={setPrivacyOn} />} />
        <Divider />
        <Row icon="finger-print-outline" title="生物识别解锁" sub="Face ID / 指纹"
             right={<Switch value={biometricOn} onValueChange={setBiometricOn} />} />
        <Divider />
        <Row icon="trash-outline" title="清除本地缓存" sub="不影响云端"
             onPress={()=>alert("占位：清理本地缓存")} />
      </View>
    </SafeAreaView>
  );
}

function Row({icon,title,sub,right,onPress}:{icon:string;title:string;sub?:string;right?:React.ReactNode;onPress?:()=>void}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
      <View style={sx.row}>
        <Ionicons name={icon as any} size={20} color="#2563eb" style={{marginRight:10}} />
        <View style={{flex:1}}>
          <Text style={sx.title}>{title}</Text>
          {!!sub && <Text style={sx.sub}>{sub}</Text>}
        </View>
        {right ?? <Ionicons name="chevron-forward" size={18} color="#94a3b8" />}
      </View>
    </TouchableOpacity>
  );
}
const Divider = () => <View style={sx.divider} />;

const sx = StyleSheet.create({
  page:{flex:1,backgroundColor:"#F6F7FB"},
  nav:{height:48,paddingHorizontal:12,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  navTitle:{fontSize:16,fontWeight:"800",color:"#111827"},
  card:{margin:12,backgroundColor:"#fff",borderRadius:16,borderWidth:1,borderColor:"#E5E7EB",overflow:"hidden"},
  row:{paddingHorizontal:16,paddingVertical:14,minHeight:56,flexDirection:"row",alignItems:"center"},
  title:{fontSize:15,fontWeight:"800",color:"#0f172a"},
  sub:{marginTop:4,fontSize:13,color:"#64748b",fontWeight:"600"},
  divider:{height:1,backgroundColor:"#E5E7EB",marginLeft:16+20+10,opacity:0.9},
});