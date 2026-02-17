import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Colors } from './src/styles/theme';
import { OBD2Provider } from './src/context/OBD2Context';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  useEffect(() => {
    // Request permissions for Bluetooth and location (Android 12+)
    // This would require additional setup with react-native-permissions
  }, []);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.darkBg}
        translucent={false}
      />
      <OBD2Provider>
        <RootNavigator />
      </OBD2Provider>
    </>
  );
}
