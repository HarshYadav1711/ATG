/**
 * DrawerNavigator
 * Left drawer navigation with Home as the only option
 * Works on iOS, Android, and Web
 */

import React from 'react';
import { Platform } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { HomeScreen } from '../screens/HomeScreen';

const Drawer = createDrawerNavigator();

export const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        headerTitle: 'Flickr Feed',
        drawerPosition: 'left',
        // Use slide drawer on web for better UX
        drawerType: Platform.OS === 'web' ? 'front' : 'slide',
        // Use modern drawer implementation (not legacy)
        drawerStyle: Platform.OS === 'web' ? { width: 250 } : undefined,
        // Disable swipe gesture on web (use button only)
        swipeEnabled: Platform.OS !== 'web',
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
        }}
      />
    </Drawer.Navigator>
  );
};

