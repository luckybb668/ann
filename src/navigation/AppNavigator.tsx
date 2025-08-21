// src/navigation/AppNavigator.tsx
import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import HomeScreen from '../screens/HomeScreen';
import RecordsScreen from '../screens/RecordsScreen';
import ProfileScreen from '../screens/ProfileScreen';

// 资产相关
import AssetsScreen from '../screens/AssetsScreen';
import AddAssetScreen from '../screens/accounting/AddAssetScreen';
import EditAssetScreen from '../screens/accounting/EditAssetScreen';

// 记账子页面
import AccountingScreen from '../screens/accounting/AccountingScreen';

// 报告页 / 财务守护中心
import ReportsScreen from '../screens/ReportsScreen';
import FinanceGuardScreen from '../screens/FinanceGuardScreen';

// 记账“更多”
import CategoryManagerScreen from '../components/accounting/CategoryManagerScreen';
import TemplateManagerScreen from '../components/accounting/TemplateManagerScreen';
import AccountingHelpScreen from '../components/accounting/AccountingHelpScreen';

// ✅ 新增：个人资料页
import ProfileInfoScreen from '../screens/ProfileInfoScreen';
// ✅ 新增：会员与权益页
import VipPlansScreen from '../screens/VipPlansScreen';

// ✅ 新增：设置的三个独立页面
import PrivacySecurityScreen from '../screens/PrivacySecurityScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import DisplayPrefsScreen from '../screens/DisplayPrefsScreen';

// ✅ 新增：关于与支持
import AboutSupportScreen from '../screens/AboutSupportScreen';

// ✅ 新增：欢迎/登录页（供退出后或首次进入时使用）
import WelcomeAuthScreen from '../screens/WelcomeAuthScreen';

/** ----------------- 类型 ----------------- */
export type RootTabParamList = {
  Home: undefined;
  Assets: undefined;
  Records: undefined;
  Profile: undefined;
};

export type AssetsStackParamList = {
  AssetsHome: undefined;
  AddAsset: undefined;
  EditAsset: { id?: string } | undefined;
};

export type RecordsStackParamList = {
  RecordsHome: undefined;
  Accounting: undefined;
};

// 根栈（Tabs + 一些可全局直达的页面）
export type RootStackParamList = {
  Tabs: undefined;
  Reports: undefined;
  FinanceGuard: undefined;
  CategoryManager: undefined;
  TemplateManager: undefined;
  AccountingHelp: undefined;
  // ✅ 新增：从设置跳转的独立页面
  ProfileInfo: undefined;
  // ✅ 新增：会员与权益/开通 VIP 页面
  VipPlans: undefined;
  // ✅ 新增：设置里的三个子页
  PrivacySecurity: undefined;
  Notifications: undefined;
  DisplayPrefs: undefined;
  // ✅ 新增：关于与支持
  AboutSupport: undefined;
  // ✅ 新增：欢迎/登录页
  WelcomeAuth: undefined;
};

/** ----------------- 导航器 ----------------- */
const Tab = createBottomTabNavigator<RootTabParamList>();
const AssetsStack = createNativeStackNavigator<AssetsStackParamList>();
const RecordsStack = createNativeStackNavigator<RecordsStackParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();

function AssetsStackNavigator() {
  return (
    <AssetsStack.Navigator screenOptions={{ headerShown: false }}>
      <AssetsStack.Screen name="AssetsHome" component={AssetsScreen} />
      <AssetsStack.Screen name="AddAsset" component={AddAssetScreen} />
      <AssetsStack.Screen name="EditAsset" component={EditAssetScreen} />
    </AssetsStack.Navigator>
  );
}

function RecordsStackNavigator() {
  return (
    <RecordsStack.Navigator screenOptions={{ headerShown: false }}>
      <RecordsStack.Screen name="RecordsHome" component={RecordsScreen} />
      <RecordsStack.Screen name="Accounting" component={AccountingScreen} />
    </RecordsStack.Navigator>
  );
}

function Tabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0ea5e9',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          height: 64,
          paddingBottom: Platform.select({ ios: 10, android: 8 }),
          paddingTop: 8,
          borderTopWidth: 0.5,
          borderTopColor: '#e5e7eb',
          backgroundColor: '#ffffff',
        },
        tabBarIcon: ({ color, size }) => {
          const map: Record<keyof RootTabParamList, string> = {
            Home: 'home-outline',
            Assets: 'pie-chart-outline',
            Records: 'create-outline',
            Profile: 'person-outline',
          };
          return <Ionicons name={map[route.name as keyof RootTabParamList]} size={size} color={color} />;
        },
        tabBarLabelStyle: { fontSize: 12 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: t('tab.home') }} />
      <Tab.Screen name="Assets" component={AssetsStackNavigator} options={{ title: t('tab.assets') }} />
      <Tab.Screen name="Records" component={RecordsStackNavigator} options={{ title: t('tab.records') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t('tab.profile') }} />
    </Tab.Navigator>
  );
}

/** ----------------- 根栈导出（Tabs + 全局页面） ----------------- */
export default function AppNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {/* ✅ 欢迎/登录页：需要时可 nav.reset 到这里 */}
      <RootStack.Screen
        name="WelcomeAuth"
        component={WelcomeAuthScreen}
        options={{ animation: 'fade' }}
      />

      {/* 主 Tabs */}
      <RootStack.Screen name="Tabs" component={Tabs} />

      {/* 全局可达页面 */}
      <RootStack.Screen name="Reports" component={ReportsScreen} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="FinanceGuard" component={FinanceGuardScreen} options={{ animation: 'slide_from_right' }} />

      {/* 记账“更多” */}
      <RootStack.Screen name="CategoryManager" component={CategoryManagerScreen} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="TemplateManager" component={TemplateManagerScreen} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="AccountingHelp" component={AccountingHelpScreen} options={{ animation: 'slide_from_right' }} />

      {/* ✅ 设置里的独立页面 */}
      <RootStack.Screen name="ProfileInfo" component={ProfileInfoScreen} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="VipPlans" component={VipPlansScreen} options={{ animation: 'slide_from_right' }} />

      {/* ✅ 设置的三个子页 */}
      <RootStack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="Notifications" component={NotificationsScreen} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="DisplayPrefs" component={DisplayPrefsScreen} options={{ animation: 'slide_from_right' }} />

      {/* ✅ 新增：关于与支持 */}
      <RootStack.Screen name="AboutSupport" component={AboutSupportScreen} options={{ animation: 'slide_from_right' }} />
    </RootStack.Navigator>
  );
}