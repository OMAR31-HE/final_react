import { Text, type TextProps } from 'react-native';

import { useApp } from '@/context/app-context';

type Props = TextProps & {
  size?: number;
  color?: string;
  bold?: boolean;
};


export function AppText({ size = 16, color, bold, style, ...rest }: Props) {
  const { colors, textSize } = useApp();
  const fontSize = size * (textSize / 16);

  return (
    <Text
      style={[{ color: color ?? colors.text, fontSize, fontWeight: bold ? '600' : '400' }, style]}
      {...rest}
    />
  );
}
