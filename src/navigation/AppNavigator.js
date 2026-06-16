import React from 'react';
import {NavigationContainer, DefaultTheme, DarkTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAppTheme} from '../theme/useAppTheme';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import UploadResumeScreen from '../screens/UploadResumeScreen';
import AnalyzingScreen from '../screens/AnalyzingScreen';
import ReportSummaryScreen from '../screens/ReportSummaryScreen';
import SuggestionsScreen from '../screens/SuggestionsScreen';
import NoResumeScreen from '../screens/NoResumeScreen';
import TemplateGalleryScreen from '../screens/TemplateGalleryScreen';
import BuilderPersonalScreen from '../screens/BuilderPersonalScreen';
import BuilderExperienceScreen from '../screens/BuilderExperienceScreen';
import GeneratedPreviewScreen from '../screens/GeneratedPreviewScreen';
import LimitReachedScreen from '../screens/LimitReachedScreen';
import MyReportsScreen from '../screens/MyReportsScreen';
import ReportDetailScreen from '../screens/ReportDetailScreen';
import DownloadOptionsScreen from '../screens/DownloadOptionsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const {isDark, colors} = useAppTheme();
  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {...(isDark ? DarkTheme.colors : DefaultTheme.colors), background: colors.background},
  };
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{headerShown: false, animation: 'slide_from_right'}} initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="UploadResume" component={UploadResumeScreen} />
        <Stack.Screen name="Analyzing" component={AnalyzingScreen} />
        <Stack.Screen name="ReportSummary" component={ReportSummaryScreen} />
        <Stack.Screen name="Suggestions" component={SuggestionsScreen} />
        <Stack.Screen name="NoResume" component={NoResumeScreen} />
        <Stack.Screen name="TemplateGallery" component={TemplateGalleryScreen} />
        <Stack.Screen name="BuilderPersonal" component={BuilderPersonalScreen} />
        <Stack.Screen name="BuilderExperience" component={BuilderExperienceScreen} />
        <Stack.Screen name="GeneratedPreview" component={GeneratedPreviewScreen} />
        <Stack.Screen name="LimitReached" component={LimitReachedScreen} />
        <Stack.Screen name="MyReports" component={MyReportsScreen} />
        <Stack.Screen name="ReportDetail" component={ReportDetailScreen} />
        <Stack.Screen name="DownloadOptions" component={DownloadOptionsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
