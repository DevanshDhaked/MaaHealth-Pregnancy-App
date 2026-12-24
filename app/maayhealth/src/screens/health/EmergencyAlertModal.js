import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { C } from '../../theme/colors';

// Opens the phone's dialler; the user still presses call.
const dial = (number) =>
  Linking.openURL(`tel:${number.replace(/ /g, '')}`)
    .catch(() => Alert.alert('Could not open the phone app', `Please dial ${number}`));

export default function EmergencyAlertModal({ visible, onClose, onCallDoctor }) {
  // Prototype: there is no real ASHA number, so the call is only shown on screen.
  const [callingASHA, setCallingASHA] = useState(false);
  useEffect(() => { setCallingASHA(false); }, [visible]);

  if (!visible) return null;

  return (
    <View style={s.overlay}>
      <ScrollView style={s.safe} contentContainerStyle={s.scroll}>
        <View style={s.alertBanner} accessibilityRole="alert">
          <Text style={s.alertEmoji}>🚨</Text>
          <Text style={s.alertTitle}>Emergency Alert</Text>
          <Text style={s.alertSub}>Critical symptom detected — act now</Text>
        </View>

        <View style={s.body}>
          <View style={s.warningCard}>
            <Text style={s.warningTitle}>⚠️ High severity symptoms</Text>
            <Text style={s.warningTxt}>
              Your symptoms suggest a potentially serious condition that requires immediate medical attention. Do not wait.
            </Text>
          </View>

          <Text style={s.actLabel}>IMMEDIATE ACTIONS</Text>

          <TouchableOpacity accessibilityRole="button" style={s.actionCard} onPress={() => setCallingASHA(true)}>
            <View style={s.actionIcon}><Text style={s.actionIconTxt}>📞</Text></View>
            <View style={s.actionInfo}>
              <Text style={s.actionTitle}>{callingASHA ? 'Calling ASHA Worker…' : 'Call ASHA Worker'}</Text>
              <Text style={s.actionSub} accessibilityLiveRegion="polite">
                {callingASHA ? 'Demo number: no real call is being made' : 'Your local ASHA: Kavitha · Demo number'}
              </Text>
            </View>
            <Text style={s.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity accessibilityRole="button" style={[s.actionCard, s.actionCardGold]} onPress={onCallDoctor}>
            <View style={[s.actionIcon, s.actionIconGold]}><Text style={s.actionIconTxt}>🏥</Text></View>
            <View style={s.actionInfo}>
              <Text style={s.actionTitle}>Call Doctor</Text>
              <Text style={s.actionSub}>Dr. Ananya Sharma · Available now</Text>
            </View>
            <Text style={s.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity accessibilityRole="button" style={s.ambulanceBtn} onPress={() => dial('108')}>
            <Text style={s.ambulanceTxt}>🚑  Call Ambulance (108)</Text>
          </TouchableOpacity>

          <View style={s.instructCard}>
            <Text style={s.instructTitle}>While you wait</Text>
            {[
              'Lie down on your left side.',
              'Do not eat or drink anything.',
              'Keep someone with you at all times.',
              'Gather your ANC card and documents.',
            ].map((inst, i) => (
              <View key={i} style={s.instructRow}>
                <View style={s.instructDot} />
                <Text style={s.instructTxt}>{inst}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity accessibilityRole="button" style={s.dismissBtn} onPress={onClose}>
          <Text style={s.dismissTxt}>I'm safe now — go back</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  overlay:       { position:'absolute', top:0, left:0, right:0, bottom:0 },
  safe:          { flex:1, backgroundColor:'#1A0A0A' },
  scroll:        { flexGrow:1 },
  alertBanner:   { backgroundColor: C.red, padding:24, alignItems:'center', gap:8 },
  alertEmoji:    { fontSize:44 },
  alertTitle:    { fontSize:26, fontWeight:'900', color: C.cardWhite },
  alertSub:      { fontSize:14, color:'#FFB3B3' },
  body:          { flexGrow:1, padding:20, gap:14 },
  warningCard:   { backgroundColor:'#3A1010', borderRadius:16, padding:16,
                   borderWidth:2, borderColor: C.red },
  warningTitle:  { fontSize:15, fontWeight:'800', color:'#FF8080', marginBottom:6 },
  warningTxt:    { fontSize:13, color:'#FFB3B3', lineHeight:19 },
  actLabel:      { fontSize:10, color:'#FF8080', fontWeight:'700', letterSpacing:1 },
  actionCard:    { backgroundColor:'#2A1010', borderRadius:16, padding:16,
                   flexDirection:'row', alignItems:'center', gap:12,
                   borderWidth:1.5, borderColor:'#FF6060' },
  actionCardGold:{ borderColor: C.gold, backgroundColor:'#2A2010' },
  actionIcon:    { width:44, height:44, borderRadius:22, backgroundColor: C.red,
                   alignItems:'center', justifyContent:'center' },
  actionIconGold:{ backgroundColor: C.gold },
  actionIconTxt: { fontSize:22 },
  actionInfo:    { flex:1 },
  actionTitle:   { fontSize:15, fontWeight:'800', color: C.cardWhite },
  actionSub:     { fontSize:11, color:'#FF9999', marginTop:2 },
  actionArrow:   { fontSize:20, color:'#FF6060', fontWeight:'700' },
  ambulanceBtn:  { backgroundColor: C.red, borderRadius:16, paddingVertical:16,
                   alignItems:'center', borderWidth:2, borderColor:'#FF6060' },
  ambulanceTxt:  { fontSize:16, fontWeight:'900', color: C.cardWhite },
  instructCard:  { backgroundColor:'#1E1010', borderRadius:16, padding:16, gap:10 },
  instructTitle: { fontSize:13, fontWeight:'800', color:'#FF8080', marginBottom:4 },
  instructRow:   { flexDirection:'row', alignItems:'flex-start', gap:10 },
  instructDot:   { width:6, height:6, borderRadius:3, backgroundColor: C.gold, marginTop:6 },
  instructTxt:   { fontSize:13, color:'#FFB3B3', lineHeight:20, flex:1 },
  dismissBtn:    { margin:20, borderRadius:16, borderWidth:1.5, borderColor:'#604040',
                   paddingVertical:14, alignItems:'center' },
  dismissTxt:    { fontSize:14, color:'#FF9999', fontWeight:'600' },
});
