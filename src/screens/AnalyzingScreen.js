import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import ProgressCircle from '../components/ProgressCircle';
import {useAppTheme} from '../theme/useAppTheme';

const steps = ['Extracting resume text', 'Checking ATS score', 'Finding missing skills', 'Improving content', 'Preparing report'];

export default function AnalyzingScreen({navigation}) {
  const {colors} = useAppTheme();
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('ReportSummary'), 1500);
    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <AppScreen>
      <Header title="Analyzing Your Resume" />
      <View style={styles.center}>
        <ProgressCircle score={72} />
        <AppText color={colors.muted} style={{marginTop: 20}}>This may take a few seconds</AppText>
      </View>
      {steps.map((item, index) => (
        <View key={item} style={styles.step}>
          <Icon name={index < 2 ? 'check-circle' : 'checkbox-blank-circle-outline'} size={22} color={colors.primary} />
          <AppText style={{marginLeft: 12}}>{item}</AppText>
        </View>
      ))}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  center: {alignItems: 'center', marginTop: 42, marginBottom: 34},
  step: {flexDirection: 'row', alignItems: 'center', marginVertical: 10, marginLeft: 32},
});
