import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

export default function LimitReachedScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen scroll={false} contentStyle={styles.wrap}>
      <View style={[styles.lock, {backgroundColor: colors.softPurple}]}><Icon name="lock-outline" size={92} color={colors.primary} /></View>
      <AppText variant="h1" style={{textAlign: 'center'}}>Limit Reached 😔</AppText>
      <AppText color={colors.muted} style={styles.desc}>You have used your 2 free resume checks on this device. You can still create a resume manually using templates.</AppText>
      <GradientButton title="Create Manually" onPress={() => navigation.navigate('TemplateGallery')} style={styles.btn} />
      <AppText color={colors.primary} style={{textAlign: 'center'}}>Try Again Tomorrow</AppText>
    </AppScreen>
  );
}

const styles = StyleSheet.create({wrap: {padding: 24, justifyContent: 'center'}, lock: {width: 160, height: 160, borderRadius: 52, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 34}, desc: {textAlign: 'center', marginVertical: 18}, btn: {marginTop: 12, marginBottom: 18}});
