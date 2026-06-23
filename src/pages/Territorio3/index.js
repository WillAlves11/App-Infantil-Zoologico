import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, View, FlatList, Text, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Territorio3() {
  const [modalVisible, setModalVisible] = useState(false);
  const [animalSelecionado, setAnimalSelecionado] = useState(null);
  const nav = useNavigation();

const animais = [
  {
    animal: 'Axolote',
    imagem: require('../../../assets/territorio3/lardosaxolotes.png'),
    descricao: 'Espécie de salamandra que não passa pela metamorfose padrão, mantendo características larvais na fase adulta.',
    habitat: 'Lagos e canais de Xochimilco, no México.',
    alimentacao: 'Se alimenta de pequenos peixes, vermes e insetos.',
    habitos: 'É totalmente aquático e de comportamento geralmente tranquilo.',
    tamanho: 'Mede em média entre 15 e 30 centímetros.',
    peso: 'Pesa entre 60 e 200 gramas.',
    conservacao: 'Criticamente em perigo de extinção devido à poluição e perda de habitat.',
    curiosidade: 'Eles possuem uma incrível capacidade de regenerar membros inteiros, órgãos e até partes do cérebro e coração.',
  },
  {
    animal: 'Raposinha do Campo',
    imagem: require('../../../assets/territorio3/raposinhdocampo.png'),
    descricao: 'É um dos menores canídeos silvestres do Brasil, possuindo uma pelagem grisalha característica.',
    habitat: 'Nativa do Cerrado brasileiro, prefere campos abertos e pastagens.',
    alimentacao: 'É onívora, alimentando-se principalmente de insetos (como cupins), pequenos roedores e frutas.',
    habitos: 'Possui hábitos noturnos e crepusculares, e costuma viver sozinha ou em pares.',
    tamanho: 'Mede cerca de 60 centímetros de comprimento.',
    peso: 'Pesa entre 2,5 e 4 kg.',
    conservacao: 'Ameaçada principalmente pela perda de habitat devido à expansão agrícola.',
    curiosidade: 'Seus dentes são pequenos, adaptados perfeitamente para mastigar insetos em vez de ossos grandes.',
  },
  {
    animal: 'Cachorro do Mato',
    imagem: require('../../../assets/territorio3/cachorrodomato.png'),
    descricao: 'Um canídeo sul-americano com pelagem variando entre cinza e marrom, muito adaptável a diferentes ambientes.',
    habitat: 'Matas, cerrados e áreas de transição em várias partes da América do Sul.',
    alimentacao: 'Onívoro muito oportunista; come frutos, insetos, pequenos mamíferos e até caranguejos.',
    habitos: 'Essencialmente noturno e costuma ser visto forrageando em casais.',
    tamanho: 'Pode medir até 65 centímetros de corpo, além da cauda.',
    peso: 'Pesa em média entre 5 e 8 kg.',
    conservacao: 'Sua população é estável, mas sofre com atropelamentos em rodovias.',
    curiosidade: 'Apesar do nome "cachorro", ele é mais próximo evolutivamente das raposas.',
  },
  {
    animal: 'Tamanduá Bandeira',
    imagem: require('../../../assets/territorio3/tamanduabandeira.png'),
    descricao: 'O maior dos tamanduás, inconfundível por sua pelagem longa e focinho extremamente comprido.',
    habitat: 'Cerrados, florestas tropicais e savanas da América Central e do Sul.',
    alimentacao: 'Insetívoro, alimentando-se quase exclusivamente de formigas e cupins.',
    habitos: 'Pode ser diurno ou noturno, dependendo da temperatura e presença humana. Caminha com os nós dos dedos.',
    tamanho: 'Pode chegar a 2,20 metros (incluindo a longa cauda).',
    peso: 'Pesa entre 30 e 40 kg.',
    conservacao: 'Vulnerável à extinção devido a queimadas, atropelamentos e perda de habitat.',
    curiosidade: 'Não possui dentes e sua língua pegajosa pode chegar a 60 centímetros de comprimento.',
  },
  {
    animal: 'Urso de Óculos',
    imagem: require('../../../assets/territorio3/ursodeoculos.png'),
    descricao: 'O único urso nativo da América do Sul, caracterizado por marcas brancas ou amareladas ao redor dos olhos.',
    habitat: 'Florestas nubladas e montanhas da Cordilheira dos Andes.',
    alimentacao: 'Principalmente herbívoro (frutas, bromélias e cactos), mas pode comer pequenos animais.',
    habitos: 'É um excelente escalador de árvores, onde costuma dormir e se alimentar.',
    tamanho: 'Mede entre 1,5 e 2 metros de altura quando em pé.',
    peso: 'Pode pesar de 90 a 150 kg (os machos são maiores).',
    conservacao: 'Vulnerável, sofrendo com a fragmentação de seu habitat e caça.',
    curiosidade: 'Ele constrói "plataformas" ou ninhos nas copas das árvores para descansar.',
  },
  {
    animal: 'Dinossauros (Geral)',
    imagem: require('../../../assets/territorio3/mundodino.png'),
    descricao: 'Um grupo diversificado de répteis que dominaram a Terra durante a Era Mesozoica.',
    habitat: 'Habitaram todos os continentes do planeta em praticamente todos os tipos de ecossistemas.',
    alimentacao: 'Existiam espécies estritamente carnívoras, herbívoras gigantes e onívoras.',
    habitos: 'Variados; havia caçadores solitários ágeis, até grandes manadas migratórias de herbívoros.',
    tamanho: 'Variavam drasticamente: desde 50 cm (Microraptor) a mais de 35 metros (Argentinossauro).',
    peso: 'Do tamanho de uma galinha (1 kg) a até 70 toneladas, dependendo da espécie.',
    conservacao: 'Extintos há cerca de 66 milhões de anos devido ao impacto de um asteroide.',
    curiosidade: 'Nem todos foram extintos: as aves modernas são dinossauros terópodes que sobreviveram até hoje.',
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
      <Text style={styles.tituloTopo}>Território 3</Text>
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