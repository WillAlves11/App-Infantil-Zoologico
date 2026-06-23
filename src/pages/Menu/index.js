import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Image, Pressable, View, Modal, Text, FlatList } from 'react-native';
import styles from './styles';

export default function Menu() {

  const nav = useNavigation();
  const [menuVisible, setMenuVisible] = useState(false);


  function navegar (pagina)  {
    nav.navigate(pagina);
    setMenuVisible(false);
  }

  const territorios = [

  {
    tela: 'Territorio1',
    imagem: require('../../../assets/menu/territorio1.png'),
  },

  {
    tela: 'Territorio2',
    imagem: require('../../../assets/menu/territorio2.png'),
  },

  {
    tela: 'Territorio3',
    imagem: require('../../../assets/menu/territorio3.png'),
  },

  {
    tela: 'Territorio4',
    imagem: require('../../../assets/menu/territorio4.png'),
  },

  {
    tela: 'Territorio5',
    imagem: require('../../../assets/menu/territorio5.png'),
  },

  {
    tela: 'Territorio6',
    imagem: require('../../../assets/menu/territorio6.png'),
  },

];

return (

  <View style={styles.container}>

    <View style={styles.topo}>

      <Text style={styles.titulo}>
        Menu
      </Text>

      <Pressable
        style={styles.botaoMenu}
        onPress={() => setMenuVisible(true)}
      >

        <Text style={styles.textoMenu}>
          ☰
        </Text>

      </Pressable>

    </View>

    <Modal
      visible={menuVisible}
      transparent={true}
      animationType="fade"
    >

      <Pressable
        style={styles.overlay}
        onPress={() => setMenuVisible(false)}
      >

        <View style={styles.menuModal}>

          <Pressable
            style={styles.itemMenu}
            onPress={() => navegar('MinhaConta')}
          >

            <Text style={styles.textoItem}>
              Minha Conta
            </Text>

          </Pressable>

          <Pressable
            style={styles.itemMenu}
            onPress={() => navegar('ComoChegar')}
          >

            <Text style={styles.textoItem}>
              Como Chegar
            </Text>

          </Pressable>

          <Pressable
            style={styles.itemMenu}
            onPress={() => navegar('Ingressos')}
          >

            <Text style={styles.textoItem}>
              Ingressos
            </Text>

          </Pressable>

          <Pressable
            style={styles.itemMenu}
            onPress={() => navegar('Sobre')}
          >

            <Text style={styles.textoItem}>
              Sobre
            </Text>

          </Pressable>

          <Pressable
            style={styles.itemMenu}
            onPress={() => navegar('Login')}
          >

            <Text style={styles.textoItem}>
              Sair
            </Text>

          </Pressable>

        </View>

      </Pressable>

    </Modal>

    <FlatList
      data={territorios}
      numColumns={2}
      keyExtractor={(item, index) => index.toString()}
      contentContainerStyle={styles.lista}
      ListHeaderComponent={
        <View style={styles.boasVindasContainer}>
          <Image
            source={require('../../../assets/menu/bemvindo3.png')} 
            style={styles.imagemBoasVindas}
            resizeMode="contain"
          />
        </View>
      }

      renderItem={({ item }) => (

        <Pressable
          style={styles.Pressable}
          onPress={() => nav.navigate(item.tela)}
        >

          <Image
            source={item.imagem}
            style={styles.imagem}
          />

        </Pressable>

      )}
    />

    <StatusBar style="auto" />

  </View>

);
}
