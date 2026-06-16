import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import IconCard from '../components/IconCard';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

export default function UploadResumeScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Upload Resume" />
      <AppText color={colors.muted} style={styles.info}>Upload your resume in any format. Logic will be added later with Firebase and AI.</AppText>
      <IconCard title="Upload PDF" subtitle=".pdf files only" icon="file-pdf-box" />
      <IconCard title="Upload Image" subtitle=".jpg, .png" icon="image-outline" />
      <IconCard title="Take Photo" subtitle="Use camera to capture" icon="camera-outline" />
      <View style={{flex: 1, minHeight: 160}} />
      <AppText variant="small" color={colors.warning} style={styles.scan}>2 free scans left on this device</AppText>
      <GradientButton title="Analyze Resume" onPress={() => navigation.navigate('Analyzing')} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  info: {textAlign: 'center', marginHorizontal: 24, marginBottom: 28},
  scan: {textAlign: 'center', marginBottom: 12},
});
