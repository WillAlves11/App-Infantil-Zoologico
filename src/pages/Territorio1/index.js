import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, View, FlatList, Text, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Territorio1() {
  const [modalVisible, setModalVisible] = useState(false);
  const [animalSelecionado, setAnimalSelecionado] = useState(null);
  const nav = useNavigation();

  const animais = [
    // ... (seu array de animais permanece exatamente igual)
    {
      animal: 'Onça Pintada',
      imagem: require('../../../assets/territorio1/oncaPintada.png'),
      descricao: 'A onça-pintada é um felino forte, ágil e muito inteligente.',
      imagemHabitat: require('../../../assets/modal/floresta.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'Costuma caçar à noite e gosta muito de nadar.',
      tamanho: 'até 1,80 metro.',
      peso: '100 kg.',
      conservacao: 'Está ameaçada pelo desmatamento e caça ilegal.',
      curiosidade: 'Cada onça possui manchas únicas.',
    },
    {
      animal: 'Onça Parda',
      imagem: require('../../../assets/territorio1/oncaParda.png'),
      descricao: 'A onça-parda é silenciosa, rápida e excelente caçadora.',
      imagemHabitat: require('../../../assets/modal/floresta.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'Possui hábitos solitários e costuma caçar ao amanhecer.',
      tamanho: 'Pode medir até 2 metros com a cauda.',
      peso: 'Pode chegar a 70 kg.',
      conservacao: 'Perde habitat por causa do desmatamento.',
      curiosidade: 'Também é conhecida como suçuarana.',
    },
    {
      animal: 'Jacaré',
      imagem: require('../../../assets/territorio1/jacare.png'),
      descricao: 'O jacaré é um réptil forte que vive próximo da água.',
      imagemHabitat: require('../../../assets/modal/pantano.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'Fica muito tempo dentro da água e caça à noite.',
      tamanho: 'Pode ultrapassar 4 metros.',
      peso: 'Pode pesar mais de 300 kg.',
      conservacao: 'Algumas espécies estão ameaçadas.',
      curiosidade: 'Consegue ficar bastante tempo sem comer.',
    },
    {
      animal: 'Elefante',
      imagem: require('../../../assets/territorio1/elefante.png'),
      descricao: 'O elefante é o maior animal terrestre do mundo.',
      imagemHabitat: require('../../../assets/modal/savana.png'),
      imagemAlimentacao: require('../../../assets/modal/planta.png'),
      habitos: 'Vive em grupos liderados por fêmeas.',
      tamanho: '4 metros de altura.',
      peso: '6 toneladas.',
      conservacao: 'Sofre com caça ilegal e destruição do habitat.',
      curiosidade: 'Sua tromba serve para pegar objetos, beber água e respirar.',
    },
    {
      animal: 'Flamingo',
      imagem: require('../../../assets/territorio1/flamingo.png'),
      descricao: 'O flamingo é uma ave conhecida por sua cor rosa.',
      imagemHabitat: require('../../../assets/modal/pantano.png'),
      imagemAlimentacao: require('../../../assets/modal/algas.png'),
      habitos: 'Costuma viver em grandes grupos.',
      tamanho: 'Pode chegar a 1,5 metro.',
      peso: 'Pode pesar até 4 kg.',
      conservacao: 'Algumas espécies precisam de proteção ambiental.',
      curiosidade: 'Sua cor rosa vem da alimentação.',
    },
    {
      animal: 'Pequenos Felinos',
      imagem: require('../../../assets/territorio1/pequenoFelinos.png'),
      descricao: 'Os pequenos felinos são ágeis, rápidos e ótimos caçadores.',
      imagemHabitat: require('../../../assets/modal/floresta.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'Muitos possuem hábitos noturnos.',
      tamanho: 'Variam conforme a espécie.',
      peso: 'Normalmente pesam poucos quilos.',
      conservacao: 'Algumas espécies estão ameaçadas.',
      curiosidade: 'Mesmo pequenos, possuem sentidos muito aguçados.',
    },
    {
      animal: 'Quati',
      imagem: require('../../../assets/territorio1/quati.png'),
      descricao: 'O quati é um animal curioso e muito ativo.',
      imagemHabitat: require('../../../assets/modal/floresta.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'Costuma viver em grupos.',
      tamanho: 'Pode medir cerca de 1 metro com a cauda.',
      peso: 'Pode pesar até 8 kg.',
      conservacao: 'Sofre com perda de habitat.',
      curiosidade: 'Usa o focinho comprido para procurar alimento.',
    },
    {
      animal: 'Lobo Guara',
      imagem: require('../../../assets/territorio1/loboGuara.png'),
      descricao: 'O lobo-guará é o maior canídeo da América do Sul.',
      imagemHabitat: require('../../../assets/modal/cerrado.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'Possui hábitos solitários.',
      tamanho: 'Pode medir até 1,3 metro.',
      peso: 'Pode pesar cerca de 30 kg.',
      conservacao: 'Está ameaçado pelo desmatamento.',
      curiosidade: 'Suas pernas longas ajudam a enxergar no capim alto.',
    },
    {
      animal: 'Irara',
      imagem: require('../../../assets/territorio1/irara.png'),
      descricao: 'A irara é um mamífero ágil e muito inteligente.',
      imagemHabitat: require('../../../assets/modal/floresta.png'),
      imagemAlimentacao: require('../../../assets/modal/carne.png'),
      habitos: 'É ativa durante o dia e sobe bem em árvores.',
      tamanho: 'Pode medir cerca de 70 cm.',
      peso: 'Pode pesar até 7 kg.',
      conservacao: 'Precisa de preservação das florestas.',
      curiosidade: 'Também é conhecida como papa-mel.',
    },
  ];

  function abrirModal(item) {
    setAnimalSelecionado(item);
    setModalVisible(true);
  }

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Pressable style={styles.botaoCasa} onPress={() => nav.navigate('Menu')}>
          <Text style={styles.textoCasa}>🏠</Text>
        </Pressable>
        <Text style={styles.tituloTopo}>Território 1</Text>
      </View>

      <FlatList
        data={animais}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingTop: 10 }}
        renderItem={({ item }) => (
          <Pressable style={styles.Pressable} onPress={() => abrirModal(item)}>
            <Image source={item.imagem} style={styles.imagem} />
          </Pressable>
        )}
      />

      <Modal visible={modalVisible} animationType="slide">
        {animalSelecionado && (
          <ScrollView contentContainerStyle={styles.containerInfo}>
            

            <View style={{ width: '100%', position: 'relative' }}>
              <Image source={animalSelecionado.imagem} style={styles.imagemInfo}/>
              

              <Pressable style={styles.botaoFechar} onPress={() => setModalVisible(false)}>
                <Text style={styles.textoBotao}>✕</Text>
              </Pressable>
            </View>

            <Text style={styles.titulo}>{animalSelecionado.animal}</Text>
            <Text style={styles.sinopse}>{animalSelecionado.descricao}</Text>

            <View style={styles.containerAtributos}>
              <View style={styles.secaoDupla}>
                <View style={styles.colunaEsquerda}>
                  <View style={styles.itemColuna}>
                    <Image source={animalSelecionado.imagemHabitat} style={styles.iconeAtributo} />
                  </View>
                  <View style={styles.itemColuna}>
                    <Image source={animalSelecionado.imagemAlimentacao} style={styles.iconeAtributo} />
                  </View>
                  <View style={styles.itemColunaUltimo}>
                    <Image source={require('../../../assets/modal/peso.jpg')} style={styles.iconeAtributo} />
                    <Text style={styles.textoAtributo}>{animalSelecionado.peso}</Text>
                  </View>
                </View>

                <View style={styles.colunaDireita}>
                  <View style={styles.itemLongo}>
                    <Image source={require('../../../assets/modal/tamanho.png')} style={styles.iconeAtributoLongo} />
                    <Text style={styles.textoAtributo}>{animalSelecionado.tamanho}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.linhaAtributos}>
                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/habitos.png')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.habitos}</Text>
                </View>
                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/conservacao.png')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.conservacao}</Text>
                </View>
              </View>

              <View style={styles.linhaAtributosCentralizada}>
                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/curiosidades.jpg')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.curiosidade}</Text>
                </View>
              </View>
            </View>

          </ScrollView>
        )}
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}