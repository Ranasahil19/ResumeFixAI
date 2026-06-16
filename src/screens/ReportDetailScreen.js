import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import ProgressCircle from '../components/ProgressCircle';
import {breakdown} from '../data/mockData';
import {useAppTheme} from '../theme/useAppTheme';

export default function ReportDetailScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Report Details" />
      <ProgressCircle score={72} />
      <AppText variant="h3" style={{marginTop: 28, marginBottom: 12}}>Breakdown</AppText>
      {breakdown.map(b => (
        <View key={b.label} style={styles.row}>
          <View style={styles.top}><AppText>{b.label}</AppText><AppText>{b.value}/100</AppText></View>
          <View style={[styles.track, {backgroundColor: colors.input}]}><View style={[styles.fill, {width: `${b.value}%`, backgroundColor: colors.primary}]} /></View>
        </View>
      ))}
      <GradientButton title="View Suggestions" onPress={() => navigation.navigate('Suggestions')} style={{marginTop: 22}} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({row: {marginBottom: 16}, top: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8}, track: {height: 9, borderRadius: 20, overflow: 'hidden'}, fill: {height: '100%', borderRadius: 20}});
