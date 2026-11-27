import React from 'react';
import { Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// Glass circle with a back arrow.
// Pass `navigation` for a normal back, or `onPress` for custom behaviour.
// `absolute` floats it at the top-left without moving the page content.
export default function BackButton({ navigation, onPress, absolute }: any) {
  const press = onPress ?? (() => navigation?.canGoBack() && navigation.goBack());

  return (
    <Pressable
      onPress={press}
      hitSlop={8}
      style={[
        {
          width: 44,
          height: 44,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(255,255,255,0.09)',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.16)',
          marginBottom: 8,
        },
        absolute && { position: 'absolute', top: 50, left: 24, zIndex: 10, marginBottom: 0 },
      ]}>
      <Svg width={20} height={20} viewBox="0 0 24 24">
        <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#EAF6F3" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Svg>
    </Pressable>
  );
}
