import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {useAppTheme} from '../theme/useAppTheme';
import AppText from './AppText';

export default function TemplateCard({item, onPress}) {
  const {colors} = useAppTheme();
  return (
    <Pressable onPress={onPress} style={[styles.wrap, {backgroundColor: colors.card, borderColor: colors.border}]}>
      <View style={[styles.paper, {backgroundColor: item.colors[0]}]}>
        <View style={[styles.side, {backgroundColor: item.colors[1]}]} />
        <View style={styles.lines}>
          <View style={[styles.line, {width: '65%'}]} />
          <View style={[styles.line, {width: '90%'}]} />
          <View style={[styles.line, {width: '80%'}]} />
          <View style={[styles.block]} />
        </View>
      </View>
      <AppText variant="h3" style={{marginTop: 10}}>{item.title}</AppText>
      <AppText variant="small" color={colors.muted}>{item.tag}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {width: '48%', padding: 12, borderRadius: 18, borderWidth: 1, marginBottom: 14},
  paper: {height: 150, borderRadius: 12, overflow: 'hidden', flexDirection: 'row', borderWidth: 1, borderColor: '#E5E7EB'},
  side: {width: 28},
  lines: {flex: 1, padding: 12},
  line: {height: 6, borderRadius: 10, backgroundColor: '#CBD5E1', marginBottom: 8},
  block: {height: 52, borderRadius: 8, backgroundColor: '#E5E7EB', marginTop: 8},
});
