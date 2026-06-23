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
  avatarContainer: { alignItems: 'center', marginBottom: 30 },
  avatar: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: '#ffffff',
    justifyContent: 'center', alignItems: 'center', elevation: 4, marginBottom: 10,
  },
  avatarTexto: { fontSize: 40 },
  nomeUsuario: { fontSize: 24, fontWeight: 'bold', color: '#355E3B' },
  emailUsuario: { fontSize: 16, color: '#4A4A4A' },
  menuOpcoes: { width: '90%' },
  opcaoBotao: {
    backgroundColor: '#ffffff', padding: 20, borderRadius: 15,
    marginBottom: 15, elevation: 2,
  },
  opcaoTexto: { fontSize: 18, color: '#355E3B', fontWeight: '600' },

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