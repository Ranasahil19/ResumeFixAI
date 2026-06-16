import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useAppTheme} from '../theme/useAppTheme';
import AppText from './AppText';

export default function Header({title, rightIcon = 'sparkles-outline', onRight}) {
  const navigation = useNavigation();
  const {colors} = useAppTheme();
  return (
    <View style={styles.row}>
      <Pressable onPress={() => navigation.canGoBack() && navigation.goBack()} style={[styles.circle, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <Icon name="chevron-back" size={22} color={colors.text} />
      </Pressable>
      <AppText variant="h3" style={styles.title}>{title}</AppText>
      <Pressable onPress={onRight} style={[styles.circle, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <Icon name={rightIcon} size={19} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {height: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18},
  circle: {width: 42, height: 42, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center'},
  title: {flex: 1, textAlign: 'center'},
});
