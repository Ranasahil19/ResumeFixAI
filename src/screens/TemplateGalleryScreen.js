import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import TemplateCard from '../components/TemplateCard';
import {templates} from '../data/mockData';
import {useAppTheme} from '../theme/useAppTheme';

export default function TemplateGalleryScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Choose a Template" />
      <AppText color={colors.muted} style={{textAlign: 'center', marginBottom: 18}}>Pick a template and make it yours</AppText>
      <View style={styles.tabs}>{['All', 'Modern', 'Minimal', 'Creative'].map((t, i) => <AppText key={t} variant="small" style={[styles.tab, {backgroundColor: i === 0 ? colors.primary : colors.input, color: i === 0 ? '#fff' : colors.text}]}>{t}</AppText>)}</View>
      <View style={styles.grid}>{templates.map(item => <TemplateCard key={item.id} item={item} onPress={() => navigation.navigate('BuilderPersonal')} />)}</View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  tabs: {flexDirection: 'row', marginBottom: 16},
  tab: {paddingHorizontal: 15, paddingVertical: 9, borderRadius: 100, marginRight: 8},
  grid: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between'},
});
