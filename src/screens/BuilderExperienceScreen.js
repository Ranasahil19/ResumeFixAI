import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

export default function BuilderExperienceScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Experience" />
      <AppText variant="small" color={colors.primary} style={styles.step}>4/6</AppText>
      {['Company Name', 'Job Title', 'Duration'].map(f => <TextInput key={f} placeholder={f} placeholderTextColor={colors.muted} style={[styles.input, {backgroundColor: colors.input, color: colors.text, borderColor: colors.border}]} />)}
      <View style={[styles.check, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <Icon name="checkbox-marked" size={23} color={colors.primary} />
        <AppText style={{marginLeft: 10}}>Currently working here</AppText>
      </View>
      <TextInput multiline placeholder="Work Description" placeholderTextColor={colors.muted} style={[styles.area, {backgroundColor: colors.input, color: colors.text, borderColor: colors.border}]} defaultValue={'• Developed responsive web applications using React.js\n• Improved website performance by 30%\n• Collaborated with cross-functional teams'} />
      <AppText color={colors.primary} style={{marginVertical: 14}}>＋ Add Another Experience</AppText>
      <GradientButton title="Next →" onPress={() => navigation.navigate('GeneratedPreview')} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  step: {textAlign: 'right', marginBottom: 10},
  input: {height: 56, borderWidth: 1, borderRadius: 16, paddingHorizontal: 16, marginBottom: 12, fontSize: 14},
  check: {height: 54, borderWidth: 1, borderRadius: 16, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12},
  area: {height: 160, borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 8, textAlignVertical: 'top'},
});
