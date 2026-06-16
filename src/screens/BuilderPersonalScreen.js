import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

const fields = ['Full Name', 'Email', 'Phone', 'Location', 'LinkedIn', 'GitHub'];

export default function BuilderPersonalScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Personal Information" />
      <AppText variant="small" color={colors.primary} style={styles.step}>1/6</AppText>
      <View style={[styles.avatar, {backgroundColor: colors.card}]}><Icon name="account" size={60} color={colors.muted} /></View>
      {fields.map((f, i) => <TextInput key={f} placeholder={f} placeholderTextColor={colors.muted} style={[styles.input, {backgroundColor: colors.input, color: colors.text, borderColor: colors.border}]} defaultValue={i === 0 ? 'Sahil Rana' : ''} />)}
      <GradientButton title="Next →" onPress={() => navigation.navigate('BuilderExperience')} style={{marginTop: 10}} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  step: {textAlign: 'right', marginBottom: 10},
  avatar: {width: 104, height: 104, borderRadius: 52, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 24},
  input: {height: 54, borderWidth: 1, borderRadius: 16, paddingHorizontal: 16, marginBottom: 12, fontSize: 14},
});
