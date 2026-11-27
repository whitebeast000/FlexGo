import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Floating glass tab bar. It sits on top of the page, so page sizes do not change.
export default function GlassTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', left: 24, right: 24, bottom: Math.max(insets.bottom, 12) + 12 }}>
      <View
        style={{
          flexDirection: 'row',
          padding: 8,
          borderRadius: 24,
          backgroundColor: 'rgba(255,255,255,0.09)',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.16)',
        }}>
        {state.routes.map((route: any, index: number) => {
          const focused = state.index === index;
          const label = descriptors[route.key].options.title ?? route.name;

          const onPress = () => {
            const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !e.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={{
                flex: 1,
                alignItems: 'center',
                paddingVertical: 12,
                borderRadius: 18,
                backgroundColor: focused ? '#2DD4BF' : 'transparent',
              }}>
              <Text style={{ color: focused ? '#06201D' : '#9DB2B8', fontWeight: focused ? '700' : '500', fontSize: 14 }}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
