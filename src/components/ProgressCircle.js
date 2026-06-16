import React from 'react';
import {StyleSheet, View} from 'react-native';
import AppText from './AppText';
import {useAppTheme} from '../theme/useAppTheme';

export default function ProgressCircle({score = 72, size = 170}) {
  const {colors} = useAppTheme();
  return (
    <View style={[styles.outer, {width: size, height: size, borderRadius: size / 2, borderColor: colors.border}]}>
      <View style={[styles.arc, {borderTopColor: colors.primary, borderRightColor: colors.primary, width: size, height: size, borderRadius: size / 2}]} />
      <View style={[styles.inner, {backgroundColor: colors.background, width: size - 36, height: size - 36, borderRadius: (size - 36) / 2}]}>
        <AppText variant="title">{score}</AppText>
        <AppText variant="small" color={colors.muted}>/100</AppText>
        <AppText variant="small" color={colors.warning} style={{fontWeight: '800'}}>Good Score 😎</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {alignSelf: 'center', alignItems: 'center', justifyContent: 'center', borderWidth: 18, overflow: 'hidden'},
  arc: {position: 'absolute', borderWidth: 18, borderLeftColor: 'transparent', borderBottomColor: 'transparent', transform: [{rotate: '-35deg'}]},
  inner: {alignItems: 'center', justifyContent: 'center'},
});
