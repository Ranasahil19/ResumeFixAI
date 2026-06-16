import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

const chips = ['Firebase', 'REST API', 'GitHub', 'AI Integration', 'Node.js', 'MongoDB'];

export default function SuggestionsScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="AI Suggestions" />
      <View style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <AppText variant="h3">Improve Your Summary</AppText>
        <AppText variant="small" color={colors.muted} style={styles.label}>Original</AppText>
        <AppText color={colors.muted}>A passionate developer with experience in building web and mobile applications.</AppText>
        <View style={[styles.aiBox, {borderColor: colors.secondary, backgroundColor: colors.secondary + '12'}]}>
          <AppText variant="small" color={colors.secondary}>AI Improved</AppText>
          <AppText>Results-driven Full Stack Developer skilled in React Native, Node.js, Firebase and AI-powered features.</AppText>
        </View>
      </View>

      <View style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <AppText variant="h3">Skills Suggestions</AppText>
        <View style={styles.chips}>{chips.map(c => <AppText key={c} variant="small" style={[styles.chip, {backgroundColor: colors.input, color: colors.text}]}>{c}</AppText>)}</View>
      </View>

      <View style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <AppText variant="h3">Experience Improvement</AppText>
        <AppText color={colors.muted}>Rewrite bullets with strong action verbs, measurable results and role-based keywords.</AppText>
      </View>
      <GradientButton title="Apply Improvements" onPress={() => navigation.navigate('GeneratedPreview')} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {borderWidth: 1, borderRadius: 22, padding: 16, marginBottom: 14},
  label: {marginTop: 14, marginBottom: 6},
  aiBox: {borderWidth: 1, borderRadius: 16, padding: 14, marginTop: 14},
  chips: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 12},
  chip: {paddingHorizontal: 12, paddingVertical: 8, borderRadius: 100, marginRight: 8, marginBottom: 8},
});
