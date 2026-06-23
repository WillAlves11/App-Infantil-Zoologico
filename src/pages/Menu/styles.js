import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B8E0A5',
    // REMOVIDO: flexDirection: 'row' (deixa o padrão que é coluna)
    // REMOVIDO: flexWrap: 'wrap'
    // REMOVIDO: alignItems: 'flex-start'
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

  botaoMenu: {
    position: 'absolute',
    right: 20,
    top: 5,
    backgroundColor: '#355E3B',
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },

  textoMenu: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },

  menuModal: {
    position: 'absolute',
    top: 115,
    right: 20,
    width: 220,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 10,
    elevation: 10,
  },

  itemMenu: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoItem: {
    fontSize: 18,
    color: '#355E3B',
    fontWeight: '600',
    textAlign: 'center',
  },

  lista: {
    paddingBottom: 20,
  },

  boasVindasContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -100,
  },

  imagemBoasVindas: {
    width: 700,  
    height: 500, 
  },

  Pressable: {
    width: '50%',
    marginVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    margin: 10,
  },

  imagem: {
    width: 200,
    height: 240,
    borderRadius: 20,
    resizeMode: 'cover',
  },

});