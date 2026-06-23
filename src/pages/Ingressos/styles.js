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
  subtitulo: { fontSize: 20, fontWeight: 'bold', color: '#355E3B', marginBottom: 20 },
  cardIngresso: {
    width: '90%', backgroundColor: '#ffffff', borderRadius: 20, padding: 20,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 15, elevation: 4,
  },
  infoIngresso: { flex: 1 },
  tipoIngresso: { fontSize: 22, fontWeight: 'bold', color: '#355E3B' },
  detalheIngresso: { fontSize: 14, color: '#777', marginTop: 2 },
  preco: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50', marginTop: 8 },
  botaoComprar: {
    backgroundColor: '#355E3B', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 25,
  },
  textoComprar: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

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