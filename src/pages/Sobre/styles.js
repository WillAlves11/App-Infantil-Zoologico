import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B8E0A5',
  },

  topo: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#B8E0A5',
    borderBottomWidth: 1,
    borderBottomColor: '#355E3B',
  },

  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#355E3B',
  },

  botaoVoltar: {
    position: 'absolute',
    left: 20,
    top: 5,
    backgroundColor: '#355E3B',
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },

  textoVoltar: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },

  imagemDestaque: {
    width: '90%',
    height: 240,
    marginTop: -50,
    marginBottom: 15,
  },

  cardConteudo: {
    width: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 25,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginTop: -10,
  },

  subtitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#355E3B',
    marginBottom: 15,
    textAlign: 'center',
  },

  subtituloMenor: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#355E3B',
    marginBottom: 10,
  },

  textoParagrafo: {
    fontSize: 16,
    color: '#4A4A4A',
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'justify',
  },

  negrito: {
    fontWeight: 'bold',
    color: '#355E3B',
  },

  divisor: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 15,
    width: '100%',
  },

  rodape: {
    fontSize: 12,
    color: '#A0A0A0',
    textAlign: 'center',
    marginTop: 20,
  },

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