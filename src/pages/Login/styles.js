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
    marginBottom: 25,
  },

  imagemLogo: {
    width: 280,
    height: 280,
    resizeMode: 'contain',
  },


  subtitulo: {
    fontSize: 18,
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

  botaoLogin: {
    backgroundColor: '#2D6A4F',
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

  esqueceuSenha: {
    textAlign: 'center',
    marginTop: 18,
    fontSize: 16,
    color: '#2D6A4F',
    fontWeight: '600',
  },

  divisor: {
    height: 1,
    backgroundColor: '#DDD',
    marginVertical: 25,
  },

  botaoCadastro: {
    backgroundColor: '#F4A261',
    height: 58,
    borderRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',
  },

  textoCadastro: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  rodape: {
    marginTop: 25,
    alignItems: 'center',
  },

  textoRodape: {
    fontSize: 16,
    color: '#355E3B',
    fontWeight: '600',
  },

});