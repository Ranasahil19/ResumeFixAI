import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useAppTheme} from '../theme/useAppTheme';

export default function AppScreen({children, scroll = true, style, contentStyle}) {
  const {colors} = useAppTheme();
  const Container = scroll ? ScrollView : View;
  return (
    <SafeAreaView style={[styles.safe, {backgroundColor: colors.background}, style]}>
      <Container
        showsVerticalScrollIndicator={false}
        contentContainerStyle={scroll ? [styles.content, contentStyle] : undefined}
        style={!scroll ? [styles.flex, contentStyle] : undefined}>
        {children}
      </Container>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1},
  flex: {flex: 1},
  content: {padding: 18, paddingBottom: 32},
});
