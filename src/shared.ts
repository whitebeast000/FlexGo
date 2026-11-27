import { StyleSheet } from 'react-native';

export const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08151C', paddingVertical: 50, paddingHorizontal: 24 },
  glass: { borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.09)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.16)' },
  heading: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  subHeading: { color: 'rgba(255,255,255,0.8)', marginVertical: 12, fontSize: 18, fontWeight: '400' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  card: { padding: 16 },
  title: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  muted: { color: 'rgba(255,255,255,0.5)', fontWeight: '400' },
  btn: { backgroundColor: 'white', borderRadius: 15, paddingVertical: 15 },
  btnText: { fontSize: 16, fontWeight: '500', textAlign: 'center' },
  btnGhost: { borderRadius: 15, paddingVertical: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.16)', backgroundColor: 'rgba(255,255,255,0.09)' },
  btnGhostText: { color: 'white', fontSize: 16, fontWeight: '500', textAlign: 'center' },
  back: { color: '#2DD4BF', fontSize: 16, marginBottom: 8 },
});