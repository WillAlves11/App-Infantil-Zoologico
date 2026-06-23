import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3d5690',

  },

  Pressable: {
    width: '100%',
    marginVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imagem: {
    width: '97%',
    height: 280,
    borderRadius: 30,
    resizeMode: 'cover',
  },

containerInfo: {
    flex: 1,
    backgroundColor: '#dfe9d5',
    justifyContent: 'space-between',
},

imagemInfo: {
  width: '100%',
  height: 250,
  resizeMode: 'cover',
},

titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    color: '#355E3B',
},

sinopse: {
    fontSize: 15,
    textAlign: 'justify',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 5,
    color: '#333',
    lineHeight: 21,
},

card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    paddingVertical: 25,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 6,
    marginTop: 10,
    marginBottom: 20,
    minHeight: 460,
    justifyContent: 'space-evenly',
},

info: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 24,
    flexWrap: 'wrap',
},

botaoFechar: {
  position: 'absolute',
  top: 15,          
  right: 15,        
  zIndex: 10,       
  backgroundColor: 'rgb(252, 0, 0)',
  width: 40,
  height: 40,
  borderRadius: 20,
  justifyContent: 'center',
  alignItems: 'center',
},
textoBotao: {
  color: '#FFF',
  fontSize: 20,
  fontWeight: 'bold',
},

  topo: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#3d5690',
    borderBottomWidth: 1,
    borderBottomColor: '#f7d42c',
  },

tituloTopo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#f7d42c',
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

containerAtributos: {
  width: '100%',
  paddingHorizontal: 10,
  marginTop: 15,
},


secaoDupla: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  marginBottom: 15, 
},
colunaEsquerda: {
  width: '48%',
},
colunaDireita: {
  width: '48%',
},
itemColuna: {
  width: '100%', 
  alignItems: 'center', 
  backgroundColor: '#fff',
  padding: 10,
  borderRadius: 15,
  elevation: 3, 
  shadowColor: '#000', 
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  marginBottom: 15, 
},
itemColunaUltimo: {
  width: '100%', 
  alignItems: 'center', 
  backgroundColor: '#fff',
  padding: 10,
  borderRadius: 15,
  elevation: 3, 
  shadowColor: '#000', 
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  marginBottom: 0,
},
itemLongo: {
  flex: 1,
  width: '100%', 
  alignItems: 'center', 
  justifyContent: 'center', 
  backgroundColor: '#fff',
  padding: 10,
  borderRadius: 15,
  elevation: 3, 
  shadowColor: '#000', 
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
},

linhaAtributos: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 15,
  width: '100%',
},
linhaAtributosCentralizada: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginBottom: 20,
  width: '100%',
},
itemAtributo: {
  width: '48%', 
  alignItems: 'center', 
  backgroundColor: '#fff',
  padding: 10,
  borderRadius: 15,
  elevation: 3, 
  shadowColor: '#000', 
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
},

iconeAtributo: {
  width: 180, 
  height: 100,
  resizeMode: 'contain',
  marginBottom: 8, 
},
iconeAtributoLongo: {
  width: '90%',
  height: '90%',
  resizeMode: 'contain',
  marginBottom: 10, 
},
textoAtributo: {
  fontSize: 14,
  textAlign: 'center',
  color: '#444',
  fontWeight: '500',
},



});