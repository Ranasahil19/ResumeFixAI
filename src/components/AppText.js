import React from 'react';
import {Text} from 'react-native';
import {useAppTheme} from '../theme/useAppTheme';

export default function AppText({children, style, variant = 'body', color}) {
  const {colors} = useAppTheme();
  const map = {
    title: {fontSize: 30, lineHeight: 36, fontWeight: '800'},
    h1: {fontSize: 24, lineHeight: 30, fontWeight: '800'},
    h2: {fontSize: 20, lineHeight: 26, fontWeight: '800'},
    h3: {fontSize: 17, lineHeight: 22, fontWeight: '700'},
    body: {fontSize: 14, lineHeight: 21, fontWeight: '400'},
    small: {fontSize: 12, lineHeight: 18, fontWeight: '500'},
    tiny: {fontSize: 10, lineHeight: 14, fontWeight: '500'},
  };
  return <Text style={[{color: color || colors.text}, map[variant], style]}>{children}</Text>;
}
