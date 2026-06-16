import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import IconCard from '../components/IconCard';
import {useAppTheme} from '../theme/useAppTheme';

export default function HomeScreen({navigation}) {
  const {colors, toggleTheme, isDark} = useAppTheme();
  return (
    <AppScreen>
      <View style={styles.header}>
        <View>
          <AppText variant="h2">Hi there! 👋</AppText>
          <AppText color={colors.muted}>Let's build your perfect resume</AppText>
        </View>
        <Icon name={isDark ? 'weather-sunny' : 'moon-waning-crescent'} size={24} color={colors.text} onPress={toggleTheme} />
      </View>

      <View style={[styles.feature, {backgroundColor: colors.primary}]}>
        <View>
          <AppText variant="h3" style={styles.white}>Resume Analysis</AppText>
          <AppText variant="small" style={styles.whiteMuted}>Upload your resume and get AI-powered feedback</AppText>
        </View>
        <Icon name="file-upload-outline" size={40} color="#FFFFFF" />
      </View>

      <IconCard title="Upload Resume" subtitle="PDF, image or camera capture" icon="file-upload-outline" onPress={() => navigation.navigate('UploadResume')} />
      <IconCard title="Create Resume" subtitle="Choose a template and build your resume" icon="file-plus-outline" onPress={() => navigation.navigate('NoResume')} />
      <IconCard title="My Reports" subtitle="View previous resume analysis" icon="chart-box-outline" onPress={() => navigation.navigate('MyReports')} />

      <View style={[styles.limit, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <Icon name="information-outline" size={18} color={colors.warning} />
        <AppText variant="small" color={colors.muted} style={{marginLeft: 8}}>2 free scans left on this device</AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22},
  feature: {borderRadius: 26, padding: 20, minHeight: 132, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18},
  white: {color: '#FFFFFF'},
  whiteMuted: {color: '#EDE9FE', marginTop: 8, maxWidth: 220},
  limit: {borderWidth: 1, borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', marginTop: 6},
});
