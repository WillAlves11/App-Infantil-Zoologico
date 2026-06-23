import { StyleSheet } from 'react-native';

export default StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#B8E0A5',
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 30,
  },

  topo: {
    alignItems: 'center',
    marginBottom: 20,
  },

  imagemLogo: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  },

  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#2D6A4F',
    marginTop: 10,
  },

  subtitulo: {
    fontSize: 17,
    color: '#355E3B',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 25,

    elevation: 8,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  label: {
    fontSize: 18,
    color: '#355E3B',
    marginBottom: 8,
    marginTop: 10,
    fontWeight: 'bold',
  },

  input: {
    backgroundColor: '#F2F2F2',
    borderRadius: 18,
    paddingHorizontal: 18,
    height: 58,
    fontSize: 16,
    color: '#333',
  },

  botaoCadastro: {
    backgroundColor: '#F4A261',
    height: 60,
    borderRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 30,

    elevation: 4,
  },

  textoBotao: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  botaoVoltar: {
    marginTop: 20,
    alignItems: 'center',
  },

  textoVoltar: {
    color: '#2D6A4F',
    fontSize: 17,
    fontWeight: 'bold',
  },

});