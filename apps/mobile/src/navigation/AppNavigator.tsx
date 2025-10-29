import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAppSelector } from '@store/hooks';
import OtpLoginScreen from '@screens/Auth/OtpLoginScreen';
import LanguageSelectScreen from '@screens/LanguageSelectScreen';
import FarmerHomeScreen from '@screens/Farmer/FarmerHomeScreen';
import SupplierHomeScreen from '@screens/Supplier/SupplierHomeScreen';
import DriverHomeScreen from '@screens/Driver/DriverHomeScreen';
import { Role } from '@types';

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator();

function FarmerTabs() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="FarmerHome" component={FarmerHomeScreen} options={{ title: 'Farmer' }} />
    </Tabs.Navigator>
  );
}

function SupplierTabs() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="SupplierHome" component={SupplierHomeScreen} options={{ title: 'Supplier' }} />
    </Tabs.Navigator>
  );
}

function DriverTabs() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="DriverHome" component={DriverHomeScreen} options={{ title: 'Driver' }} />
    </Tabs.Navigator>
  );
}

export default function AppNavigator() {
  const isFirstRunCompleted = useAppSelector((s) => s.settings.isOnboardingDone);
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const role = useAppSelector((s) => s.auth.role);

  const MainByRole = role === 'Farmer' ? FarmerTabs : role === 'Supplier' ? SupplierTabs : DriverTabs;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isFirstRunCompleted ? (
        <Stack.Screen name="Onboarding" component={LanguageSelectScreen} />
      ) : !isAuthenticated ? (
        <Stack.Screen name="Auth" component={OtpLoginScreen} />
      ) : (
        <Stack.Screen name="Main" component={MainByRole} />
      )}
    </Stack.Navigator>
  );
}
