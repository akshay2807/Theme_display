/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useEffect, useState } from 'react';
import { TouchableOpacity, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

function App() {
  const systemColourScheme = useColorScheme();
  const [darkMode, setDarkMode] = useState(systemColourScheme === 'dark');

  // to sync the system state when app opens depending on the theme the system is in
  useEffect(() => {
    setDarkMode(systemColourScheme === 'dark')
  },[systemColourScheme])

  // toggle betweeen dark & light theme
  const toggleForTheme = () => {
    setDarkMode(!darkMode)
  }

  // styles for dark and light theme
  const containerStyleForTheme = darkMode ? styles.darkModeContainer : styles.lightModeContainer
  const containerStyleForText = darkMode ? styles.darkText : styles.lightText

  return (
    <SafeAreaProvider>
      <View style={[styles.container, containerStyleForTheme]}>
        <Text style={[styles.textStyle, containerStyleForText]}>Hello OKLUR Techminds</Text>

        <TouchableOpacity
        style={[styles.button,{backgroundColor: darkMode ? '#FFF': '#000'}]}
        onPress={toggleForTheme}>
          <Text style={[styles.buttonText,{color: darkMode ? '#000' : '#FFF'}]}>
            Switch to {darkMode ? 'Light' : 'Dark'} theme</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
  darkModeContainer:{
    backgroundColor:'#121212'
  },
  lightModeContainer:{
    backgroundColor:'#fad5f7'
  },
  darkText:{
    color:'#FFFFFF'
  },
  lightText:{
    color:'#6503ef'
  },
  textStyle:{
    marginVertical:50,
    fontSize:20,
    fontWeight:'500',
  },
  button:{
    borderRadius:8,
    paddingHorizontal:15,
    paddingVertical:5,
  },
  buttonText:{
    fontSize:16,
    fontWeight:'400'
  }
});

export default App;
