import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, View, FlatList, Text, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Territorio5() {
  const [modalVisible, setModalVisible] = useState(false);
  const [animalSelecionado, setAnimalSelecionado] = useState(null);
  const nav = useNavigation();


const animais = [
  {
    animal: 'Águia',
    imagem: require('../../../assets/territorio5/aguia.png'),
    descricao: 'Ave de rapina poderosa com visão extremamente aguçada.',
    habitat: 'Montanhas, florestas e planícies.',
    alimentacao: 'Carnívora (peixes, roedores e outras aves).',
    habitos: 'Caçadora diurna de voos altos e solitários.',
    tamanho: 'Até 1 metro de comprimento.',
    peso: 'De 3 a 7 kg.',
    conservacao: 'Varia de estável a ameaçada (depende da espécie).',
    curiosidade: 'Pode enxergar uma presa a quilômetros de distância.',
  },
  {
    animal: 'Gavião',
    imagem: require('../../../assets/territorio5/gaviao.png'),
    descricao: 'Ave de rapina muito ágil e de porte médio.',
    habitat: 'Florestas, campos abertos e áreas urbanas.',
    alimentacao: 'Carnívoro (roedores, pequenos lagartos e insetos).',
    habitos: 'Faz emboscadas rápidas e ágeis durante o dia.',
    tamanho: 'De 30 a 60 centímetros.',
    peso: 'De 500 gramas a 2 kg.',
    conservacao: 'A maioria das espécies possui população estável.',
    curiosidade: 'Algumas espécies são famosas pela habilidade de caçar cobras.',
  },
  {
    animal: 'Harpia',
    imagem: require('../../../assets/territorio5/harpia.png'),
    descricao: 'A maior e mais forte ave de rapina do Brasil.',
    habitat: 'Florestas tropicais densas, principalmente na Amazônia.',
    alimentacao: 'Carnívora (caça mamíferos como preguiças e macacos).',
    habitos: 'Caça de forma silenciosa voando por entre as árvores.',
    tamanho: 'Até 1,05 metro de comprimento.',
    peso: 'De 4 a 9 kg.',
    conservacao: 'Vulnerável devido ao desmatamento severo.',
    curiosidade: 'Suas garras são maiores que as de um urso-pardo adulto.',
  },
  {
    animal: 'Condor',
    imagem: require('../../../assets/territorio5/condor.png'),
    descricao: 'Uma das maiores aves voadoras do planeta.',
    habitat: 'Regiões montanhosas, como a Cordilheira dos Andes.',
    alimentacao: 'Necrófago (alimenta-se de carcaças de animais).',
    habitos: 'Plana por horas no ar usando as correntes térmicas.',
    tamanho: 'Até 1,3 metro de comprimento e 3m de envergadura.',
    peso: 'De 8 a 15 kg.',
    conservacao: 'Vulnerável (população em declínio).',
    curiosidade: 'Pode voar mais de 200 km por dia sem sequer bater as asas.',
  },
  {
    animal: 'Urubu-Rei',
    imagem: require('../../../assets/territorio5/uruburei.png'),
    descricao: 'O maior e mais colorido urubu do continente americano.',
    habitat: 'Florestas tropicais, matas ciliares e savanas.',
    alimentacao: 'Necrófago (alimenta-se estritamente de carniça).',
    habitos: 'Voa muito alto e usa a visão apurada para encontrar alimento.',
    tamanho: 'Até 80 centímetros de comprimento.',
    peso: 'De 3 a 4 kg.',
    conservacao: 'Pouco preocupante, mas afetado pela perda de matas.',
    curiosidade: 'Seu nome vem do fato de seu tamanho afastar outros urubus menores da comida.',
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
        <Text style={styles.tituloTopo}>Território 5</Text>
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