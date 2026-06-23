import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, View, FlatList, Text, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Territorio6() {
  const [modalVisible, setModalVisible] = useState(false);
  const [animalSelecionado, setAnimalSelecionado] = useState(null);
  const nav = useNavigation();

const animais = [
  {
    animal: 'Chimpanzé',
    imagem: require('../../../assets/territorio6/chimpanze.png'),
    descricao: 'O primata mais inteligente e geneticamente próximo dos humanos.',
    habitat: 'Florestas tropicais e savanas da África.',
    alimentacao: 'Onívoro (frutas, folhas, insetos e pequenos mamíferos).',
    habitos: 'Vive em comunidades complexas e sabe fabricar e usar ferramentas.',
    tamanho: 'Até 1,5 metro de altura.',
    peso: 'De 30 a 60 kg.',
    conservacao: 'Em perigo de extinção pela caça e perda de habitat.',
    curiosidade: 'Compartilham cerca de 98% do seu DNA com os seres humanos.',
  },
  {
    animal: 'Orangotango',
    imagem: require('../../../assets/territorio6/orangotango.png'),
    descricao: 'Grande primata asiático conhecido por sua pelagem ruiva e longos braços.',
    habitat: 'Florestas tropicais das ilhas de Bornéu e Sumatra.',
    alimentacao: 'Frugívoro (baseia-se em frutas, mas também come folhas e cascas).',
    habitos: 'É mais solitário e passa quase a vida toda nas copas das árvores.',
    tamanho: 'Até 1,4 metro de altura.',
    peso: 'De 30 a 90 kg.',
    conservacao: 'Criticamente em perigo, afetado por plantações de óleo de palma.',
    curiosidade: 'Seu nome vem do malaio e significa "pessoa da floresta".',
  },
  {
    animal: 'Primatas Brasileiros (Geral)',
    imagem: require('../../../assets/territorio6/primatasbrasil.png'),
    descricao: 'Amplo grupo que inclui saguis, micos, macacos-prego e guaribas.',
    habitat: 'Florestas da Amazônia, Mata Atlântica, Cerrado e Pantanal.',
    alimentacao: 'Muito variada: frutas, seiva, insetos e folhas.',
    habitos: 'Muito sociais e comunicativos, vivem em bandos ágeis nas árvores.',
    tamanho: 'De 15 cm (sagui-leãozinho) a 70 cm (macaco-aranha).',
    peso: 'De 100 gramas a até 10 kg.',
    conservacao: 'Muitas espécies estão ameaçadas pelo desmatamento.',
    curiosidade: 'O Brasil é o país com a maior diversidade de primatas do mundo.',
  },
  {
    animal: 'Muriqui do Sul',
    imagem: require('../../../assets/territorio6/muriquidosul.png'),
    descricao: 'O maior primata das Américas e símbolo da conservação no Brasil.',
    habitat: 'Endêmico da Mata Atlântica (vive apenas nessa região).',
    alimentacao: 'Herbívoro (alimenta-se muito de folhas, frutos e flores).',
    habitos: 'Muito pacíficos e usam a cauda preênsil como um "quinto braço".',
    tamanho: 'Até 1,5 metro de comprimento (contando a cauda).',
    peso: 'De 12 a 15 kg.',
    conservacao: 'Criticamente em perigo de extinção.',
    curiosidade: 'São apelidados de "povo manso da floresta" por não apresentarem comportamento agressivo entre si.',
  }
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
        <Text style={styles.tituloTopo}>Território 6</Text>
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

              <View style={styles.linhaAtributos}>
                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/habitat.jpg')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.habitat}</Text>
                </View>

                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/alimentacao.jpg')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.alimentacao}</Text>
                </View>
              </View>

              <View style={styles.linhaAtributos}>
                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/habitos.png')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.habitos}</Text>
                </View>

                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/tamanho.jpg')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.tamanho}</Text>
                </View>
              </View>

              <View style={styles.linhaAtributos}>
                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/peso.jpg')} style={styles.iconeAtributo} />
                  <Text style={styles.textoAtributo}>{animalSelecionado.peso}</Text>
                </View>

                <View style={styles.itemAtributo}>
                  <Image source={require('../../../assets/modal/conservacao.jpg')} style={styles.iconeAtributo} />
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

            <Pressable style={styles.botaoFechar} onPress={() => setModalVisible(false)}>
              <Text style={styles.textoBotao}>✕</Text>
            </Pressable>

          </ScrollView>
        )}
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}