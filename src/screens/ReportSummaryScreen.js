import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import ProgressCircle from '../components/ProgressCircle';
import {scoreItems} from '../data/mockData';
import {useAppTheme} from '../theme/useAppTheme';

export default function ReportSummaryScreen({navigation}) {
  const {colors} = useAppTheme();
  const statusColor = s => (s === 'success' ? colors.secondary : s === 'warning' ? colors.warning : colors.danger);
  return (
    <AppScreen>
      <Header title="Resume Report" />
      <ProgressCircle score={72} />
      <View style={{marginTop: 24}}>
        {scoreItems.map(item => (
          <View key={item.title} style={[styles.item, {backgroundColor: colors.card, borderColor: colors.border}]}>
            <View style={[styles.icon, {backgroundColor: statusColor(item.status) + '22'}]}>
              <Icon name={item.icon} size={21} color={statusColor(item.status)} />
            </View>
            <View style={{flex: 1}}>
              <AppText variant="h3">{item.title}</AppText>
              <AppText variant="small" color={statusColor(item.status)}>{item.sub}</AppText>
            </View>
            <Icon name="chevron-right" size={24} color={colors.muted} />
          </View>
        ))}
      </View>
      <GradientButton title="View Suggestions" onPress={() => navigation.navigate('Suggestions')} style={{marginTop: 16}} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  item: {borderWidth: 1, borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 12},
  icon: {width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: 12},
});
