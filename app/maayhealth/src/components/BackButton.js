import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme/colors';

// 44x44 tap area; negative margins keep the arrow where the header layout expects it.
export default function BackButton({ onPress, style, color = C.green }) {
  return (
    <TouchableOpacity style={[s.btn, style]} onPress={onPress}
      accessibilityRole="button" accessibilityLabel="Go back">
      <Text style={[s.txt, { color }]}>←</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn: { width:44, height:44, marginVertical:-7, marginHorizontal:-10,
         alignItems:'center', justifyContent:'center' },
  txt: { fontSize:24, fontWeight:'700' },
});
