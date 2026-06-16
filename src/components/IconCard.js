import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppTheme} from '../theme/useAppTheme';
import AppText from './AppText';

export default function IconCard({title, subtitle, icon, onPress, right, tint}) {
  const {colors} = useAppTheme();
  return (
    <Pressable onPress={onPress} style={({pressed}) => [styles.card, {backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.8 : 1}]}>
      <View style={[styles.iconBox, {backgroundColor: tint || colors.softPurple}]}>
        <Icon name={icon} size={25} color={colors.primary} />
      </View>
      <View style={styles.mid}>
        <AppText variant="h3">{title}</AppText>
        {!!subtitle && <AppText variant="small" color={colors.muted} style={styles.sub}>{subtitle}</AppText>}
      </View>
      {right || <Icon name="chevron-right" size={24} color={colors.muted} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {borderWidth: 1, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 14},
  iconBox: {width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center'},
  mid: {flex: 1, marginLeft: 14},
  sub: {marginTop: 3},
});
