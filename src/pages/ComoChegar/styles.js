import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#B8E0A5' },
  topo: {
    width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingTop: 10, paddingBottom: 10, backgroundColor: '#B8E0A5',
    borderBottomWidth: 1, borderBottomColor: '#355E3B',
  },
  titulo: { fontSize: 34, fontWeight: 'bold', color: '#355E3B' },
  botaoVoltar: {
    position: 'absolute', left: 20, top: 5, backgroundColor: '#355E3B',
    width: 55, height: 55, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 8,
  },
  textoVoltar: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  scrollContainer: { alignItems: 'center', paddingBottom: 40, paddingTop: 20 },
  cardEndereco: {
    width: '90%', backgroundColor: '#355E3B', borderRadius: 15, padding: 20,
    alignItems: 'center', marginBottom: 25, elevation: 5,
  },
  tituloSecao: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  textoEndereco: { fontSize: 16, color: '#fff', textAlign: 'center', marginBottom: 5 },
  subtituloRota: { fontSize: 22, fontWeight: 'bold', color: '#355E3B', marginBottom: 15, alignSelf: 'flex-start', marginLeft: '5%' },
  cardTransporte: {
    width: '90%', backgroundColor: '#ffffff', borderRadius: 15, padding: 15,
    flexDirection: 'row', alignItems: 'center', marginBottom: 15, elevation: 3,
  },
  iconeTransporte: { fontSize: 35, marginRight: 15 },
  infoTransporte: { flex: 1 },
  tipoTransporte: { fontSize: 18, fontWeight: 'bold', color: '#355E3B', marginBottom: 5 },
  descTransporte: { fontSize: 14, color: '#4A4A4A', lineHeight: 20 },

  botaoCasa: {
    position: 'absolute',
    left: 20,
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
},

textoCasa: {
    fontSize: 28,
},
});