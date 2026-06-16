import React from 'react';
import {StyleSheet, View} from 'react-native';
import Header from '../components/Header';
import AppScreen from '../components/AppScreen';
import AppText from '../components/AppText';
import IconCard from '../components/IconCard';
import GradientButton from '../components/GradientButton';
import {useAppTheme} from '../theme/useAppTheme';

export default function DownloadOptionsScreen() {
  const {colors} = useAppTheme();
  return (
    <AppScreen>
      <Header title="Download Resume" />
      <View style={[styles.preview, {backgroundColor: colors.card, borderColor: colors.border}]}><View style={styles.paper}><AppText variant="h3" color="#111827">Sahil Rana</AppText><View style={styles.line}/><View style={styles.fake}/><View style={styles.fake}/></View></View>
      <IconCard title="Download as PDF" subtitle="Best for printing and sharing" icon="file-pdf-box" />
      <IconCard title="Download as Image" subtitle="High quality image file" icon="image-outline" />
      <IconCard title="Share Resume" subtitle="Share with others" icon="share-variant-outline" />
      <GradientButton title="Download PDF" style={{marginTop: 18}} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({preview: {borderWidth: 1, borderRadius: 22, padding: 20, alignItems: 'center', marginBottom: 18}, paper: {width: 190, height: 250, backgroundColor: '#FFFFFF', borderRadius: 10, padding: 16}, line: {height: 3, backgroundColor: '#2563EB', marginVertical: 12}, fake: {height: 8, backgroundColor: '#CBD5E1', borderRadius: 10, marginBottom: 8}});
