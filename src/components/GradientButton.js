import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AppText from './AppText';

export default function GradientButton({title, onPress, style, disabled}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={({pressed}) => [{opacity: pressed || disabled ? 0.75 : 1}, style]}>
      <LinearGradient colors={['#8B5CF6', '#6D5DFB', '#2563EB']} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.btn}>
        <AppText variant="body" style={styles.text}>{title}</AppText>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {height: 54, borderRadius: 18, alignItems: 'center', justifyContent: 'center'},
  text: {color: '#FFFFFF', fontWeight: '800'},
});
