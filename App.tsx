// /Users/ck/Desktop/zhengshi/AssetRadarApp/App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme, StatusBar, Platform, View, LogBox } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import './src/i18n';

// 图标字体
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
Ionicons.loadFont();
Feather.loadFont();

// ✅ 游客 & Supabase
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './src/lib/supabase';
import WelcomeAuthScreen from './src/screens/WelcomeAuthScreen';

const KEY_GUEST = 'AR_GUEST';

// 一个极简的 Stack，只用于欢迎/登录阶段，防止 WelcomeAuthScreen 里用 useNavigation 报错
const AuthStack = createNativeStackNavigator();

const App = () => {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? DarkTheme : DefaultTheme;

  // 开发期隐藏黄条提示
  useEffect(() => {
    if (__DEV__) LogBox.ignoreAllLogs(true);
  }, []);

  // 给 Android 全局顶端预留状态栏高度；iOS 为 0（保持沉浸式效果）
  const androidTopInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0;

  // 启动鉴权（游客/已登录 → 进 App；否则显示欢迎页）
  const [booted, setBooted] = useState(false);
  const [allowEnter, setAllowEnter] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        // 1) 本地游客
        const g = await AsyncStorage.getItem(KEY_GUEST);
        if (g === '1') {
          setAllowEnter(true);
          return;
        }

        // 2) Supabase 会话
        const { data } = await supabase.auth.getSession();
        if (data?.session) {
          setAllowEnter(true);
          return;
        }

        setAllowEnter(false);
      } finally {
        setBooted(true);
      }
    })();
  }, []);

  // 启动中（空白过渡）
  if (!booted) {
    return (
      <SafeAreaProvider>
        <StatusBar
          translucent={Platform.OS === 'ios'}
          backgroundColor="transparent"
          barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        />
        <View style={{ flex: 1, backgroundColor: theme.colors.background }} />
      </SafeAreaProvider>
    );
  }

  // 未允许进入 → 显示欢迎/登录页（用迷你栈包裹，保证 useNavigation 可用）
  if (!allowEnter) {
    return (
      <SafeAreaProvider>
        <StatusBar
          translucent={Platform.OS === 'ios'}
          backgroundColor="transparent"
          barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        />
        <View style={{ flex: 1, paddingTop: androidTopInset }}>
          <NavigationContainer theme={theme}>
            <AuthStack.Navigator screenOptions={{ headerShown: false }}>
              <AuthStack.Screen
                name="WelcomeAuth"
                children={() => (
                  <WelcomeAuthScreen
                    onContinueAsGuest={async () => {
                      await AsyncStorage.setItem(KEY_GUEST, '1');
                      setAllowEnter(true);
                    }}
                  />
                )}
              />
            </AuthStack.Navigator>
          </NavigationContainer>
        </View>
      </SafeAreaProvider>
    );
  }

  // 已允许进入 → 主应用
  return (
    <SafeAreaProvider>
      <StatusBar
        translucent={Platform.OS === 'ios'}
        backgroundColor="transparent"
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
      />
      {/* 为 Android 全局加 paddingTop，避免页面被状态栏覆盖 */}
      <View style={{ flex: 1, paddingTop: androidTopInset }}>
        <NavigationContainer theme={theme}>
          <AppNavigator />
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
};

export default App;