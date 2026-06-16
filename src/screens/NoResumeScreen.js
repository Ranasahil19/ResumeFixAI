import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';
import Header from '../components/Header';

export default function NoResumeScreen({navigation}) {
  const {colors} = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <Header title="" />
      <View style={styles.container}>
        <View style={styles.illustration}>
          <View style={[styles.blob, styles.blobLeft, {backgroundColor: colors.softPurple}]} />
          <View style={[styles.blob, styles.blobRight, {backgroundColor: colors.softBlue}]} />
          <View style={[styles.icon, {backgroundColor: colors.primary}]}>
            <Icon name="file-plus-outline" size={64} color="#FFFFFF" />
          </View>
        </View>
        <AppText variant="h1" style={styles.center}>Don't have a resume?</AppText>
        <AppText color={colors.muted} style={styles.desc}>
          No worries! Choose a template and create a professional resume in minutes.
        </AppText>
        <View style={styles.features}>
          {['ATS friendly templates', 'Easy to customize', 'AI content suggestions'].map(t => (
            <View key={t} style={styles.row}>
              <Icon name="check-circle-outline" size={22} color={colors.primary} />
              <AppText style={styles.rowText}>{t}</AppText>
            </View>
          ))}
        </View>
      </View>
      <GradientButton
        title="Choose Template"
        onPress={() => navigation.navigate('TemplateGallery')}
        style={[styles.btn, {bottom: Math.max(insets.bottom + 20, 34)}]}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {padding: 18},
  container: {flex: 1, justifyContent: 'center', paddingBottom: 88},
  illustration: {height: 188, alignItems: 'center', justifyContent: 'center', marginBottom: 28},
  blob: {position: 'absolute', width: 92, height: 70, borderRadius: 28, opacity: 0.95},
  blobLeft: {left: 70, bottom: 28, transform: [{rotate: '-18deg'}]},
  blobRight: {right: 68, bottom: 34, transform: [{rotate: '16deg'}]},
  icon: {width: 128, height: 128, borderRadius: 38, alignSelf: 'center', justifyContent: 'center', alignItems: 'center'},
  center: {textAlign: 'center'},
  desc: {textAlign: 'center', marginTop: 14, marginBottom: 26, marginHorizontal: 12},
  features: {alignSelf: 'center'},
  row: {flexDirection: 'row', alignItems: 'center', marginVertical: 8},
  rowText: {marginLeft: 12},
  btn: {position: 'absolute', left: 24, right: 24},
});
