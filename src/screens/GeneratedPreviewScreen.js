import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

export default function GeneratedPreviewScreen({navigation}) {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Your Resume Preview" />
      <View style={[styles.paper, {backgroundColor: '#FFFFFF'}]}>
        <View style={styles.resumeHead}>
          <View><AppText variant="h2" color="#111827">Sahil Rana</AppText><AppText color="#2563EB">Full Stack Developer</AppText></View>
          <View style={styles.miniLine} />
        </View>
        <View style={styles.resumeBody}>
          <View style={styles.left}>{['CONTACT', 'SKILLS', 'EDUCATION', 'PROJECTS'].map(t => <View key={t} style={styles.section}><AppText variant="small" color="#111827" style={styles.bold}>{t}</AppText><View style={styles.line} /><View style={styles.fakeText} /><View style={[styles.fakeText, {width: '70%'}]} /></View>)}</View>
          <View style={styles.right}>{['SUMMARY', 'EXPERIENCE', 'PROJECTS'].map(t => <View key={t} style={styles.section}><AppText variant="small" color="#111827" style={styles.bold}>{t}</AppText><View style={styles.line} /><View style={styles.fakeText} /><View style={styles.fakeText} /><View style={[styles.fakeText, {width: '75%'}]} /></View>)}</View>
        </View>
      </View>
      <View style={styles.actions}>
        <GradientButton title="Edit Resume" onPress={() => navigation.navigate('BuilderPersonal')} style={styles.half} />
        <GradientButton title="Download PDF" onPress={() => navigation.navigate('DownloadOptions')} style={styles.half} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  paper: {borderRadius: 16, padding: 18, minHeight: 560, elevation: 4},
  resumeHead: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20},
  miniLine: {width: 60, height: 8, backgroundColor: '#DBEAFE', borderRadius: 20, marginTop: 8},
  resumeBody: {flexDirection: 'row'},
  left: {width: '34%', marginRight: 14},
  right: {flex: 1},
  section: {marginBottom: 18},
  bold: {fontWeight: '900'},
  line: {height: 2, backgroundColor: '#2563EB', marginVertical: 8},
  fakeText: {height: 7, width: '95%', backgroundColor: '#CBD5E1', borderRadius: 10, marginBottom: 7},
  actions: {flexDirection: 'row', gap: 12, marginTop: 18},
  half: {flex: 1},
});
