import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

export default function SplashScreen({navigation}) {
  const {colors} = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <AppScreen scroll={false} contentStyle={styles.container}>
      <LinearGradient colors={[colors.background, '#22104A', colors.background]} style={StyleSheet.absoluteFill} />
      
      <Image source={require('../assets/images/logo.png')} style={styles.heroIcon} />
      <AppText variant="h2" color={colors.muted} style={styles.subtitle}>AI Resume Analyzer & Builder</AppText>
      <AppText color={colors.muted} style={styles.desc}>Get expert feedback, improve your resume and land your dream job.</AppText>
      <GradientButton
        title="Get Started"
        onPress={() => navigation.replace('Home')}
        style={[styles.btn, {bottom: Math.max(insets.bottom + 20, 36)}]}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {padding: 24, justifyContent: 'center'},
  heroIcon: {width: 200, height: 200, alignSelf: 'center', alignItems: 'center', justifyContent: 'center'},
  title: {textAlign: 'center', marginBottom: 10},
  subtitle: {textAlign: 'center', marginBottom: 20},
  desc: {textAlign: 'center', marginHorizontal: 20},
  btn: {position: 'absolute', left: 24, right: 24},
});
