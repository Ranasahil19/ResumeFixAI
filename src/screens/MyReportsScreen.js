import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import {reports} from '../data/mockData';
import {useAppTheme} from '../theme/useAppTheme';

export default function MyReportsScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="My Reports" />
      {reports.map(r => (
        <View key={r.id} style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]} onTouchEnd={() => navigation.navigate('ReportDetail')}>
          <View style={{flex: 1}}><AppText variant="h3">{r.title}</AppText><AppText color={colors.muted}>{r.role}</AppText><AppText variant="small" color={colors.muted}>{r.date}</AppText></View>
          <View style={[styles.score, {borderColor: r.score > 80 ? colors.secondary : colors.warning}]}><AppText variant="h3">{r.score}</AppText></View>
        </View>
      ))}
    </AppScreen>
  );
}

const styles = StyleSheet.create({card: {borderWidth: 1, borderRadius: 22, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 14}, score: {width: 58, height: 58, borderRadius: 29, borderWidth: 5, alignItems: 'center', justifyContent: 'center'}});
