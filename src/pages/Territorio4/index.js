import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, View, FlatList, Text, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Territorio4() {
  const [modalVisible, setModalVisible] = useState(false);
  const [animalSelecionado, setAnimalSelecionado] = useState(null);
  const nav = useNavigation();

const animais = [
  {
    animal: 'Rinoceronte',
    imagem: require('../../../assets/territorio4/rinoceronte.png'),
    descricao: 'Grande mamífero com pele espessa e chifres no focinho.',
    habitat: 'Savanas, planícies e pântanos.',
    alimentacao: 'Herbívoro (capim e folhas).',
    habitos: 'Banha-se na lama para proteger a pele do sol.',
    tamanho: 'Até 4 metros de comprimento.',
    peso: 'De 1 a 2,5 toneladas.',
    conservacao: 'Ameaçado devido à caça ilegal.',
    curiosidade: 'Seu chifre é feito de queratina, como nossas unhas.',
  },
  {
    animal: 'Zebra',
    imagem: require('../../../assets/territorio4/zebra.png'),
    descricao: 'Equino famoso pelo padrão de listras pretas e brancas.',
    habitat: 'Savanas e planícies abertas.',
    alimentacao: 'Herbívoro (principalmente capim).',
    habitos: 'Vive em grandes bandos e migra por água.',
    tamanho: 'Até 1,5 metro de altura.',
    peso: 'De 200 a 400 kg.',
    conservacao: 'Algumas espécies estão quase ameaçadas.',
    curiosidade: 'As listras servem como camuflagem contra insetos.',
  },
  {
    animal: 'Girafa',
    imagem: require('../../../assets/territorio4/girafa.png'),
    descricao: 'O animal terrestre mais alto do mundo.',
    habitat: 'Savanas e bosques secos.',
    alimentacao: 'Herbívoro (folhas de árvores altas).',
    habitos: 'Passa a maior parte do dia em pé, inclusive dormindo.',
    tamanho: 'Até 5,5 metros de altura.',
    peso: 'De 800 a 1.200 kg.',
    conservacao: 'Vulnerável pela perda de habitat.',
    curiosidade: 'Sua língua é azul-escura e mede cerca de 45 cm.',
  },
  {
    animal: 'Suricata',
    imagem: require('../../../assets/territorio4/suricata.png'),
    descricao: 'Pequeno mamífero ágil e muito social.',
    habitat: 'Desertos e planícies áridas.',
    alimentacao: 'Onívoro (insetos, aranhas e escorpiões).',
    habitos: 'Vive em colônias e mantém vigias em pé.',
    tamanho: 'De 25 a 30 centímetros.',
    peso: 'Menos de 1 kg.',
    conservacao: 'Pouco preocupante.',
    curiosidade: 'São imunes ao veneno de vários escorpiões.',
  },
  {
    animal: 'Dromedário',
    imagem: require('../../../assets/territorio4/dromedario.png'),
    descricao: 'Mamífero adaptado ao deserto com uma única corcova.',
    habitat: 'Zonas áridas e desertos.',
    alimentacao: 'Herbívoro (plantas secas e espinhosas).',
    habitos: 'Suporta longas caminhadas sob calor extremo.',
    tamanho: 'Até 2 metros de altura.',
    peso: 'De 400 a 600 kg.',
    conservacao: 'Domesticado (população estável).',
    curiosidade: 'A corcova armazena gordura para energia, não água.',
  },
  {
    animal: 'Leão (Realeza da Savana)',
    imagem: require('../../../assets/territorio4/leoes.png'),
    descricao: 'Grande felino social conhecido como o rei dos animais.',
    habitat: 'Savanas e florestas abertas.',
    alimentacao: 'Carnívoro (caça grandes herbívoros).',
    habitos: 'Vive em bandos onde as fêmeas caçam.',
    tamanho: 'Até 2,5 metros de comprimento.',
    peso: 'De 150 a 250 kg.',
    conservacao: 'Vulnerável devido à perda de território.',
    curiosidade: 'Seu rugido pode ser ouvido a até 8 km de distância.',
  },
  {
    animal: 'Tigre',
    imagem: require('../../../assets/territorio4/tigre.png'),
    descricao: 'O maior e mais pesado felino do planeta.',
    habitat: 'Florestas tropicais e manguezais asiáticos.',
    alimentacao: 'Carnívoro (cervos e javalis).',
    habitos: 'Caçador solitário, territorial e ótimo nadador.',
    tamanho: 'Até 3 metros de comprimento.',
    peso: 'De 100 a 300 kg.',
    conservacao: 'Em perigo crítico de extinção.',
    curiosidade: 'As listras da pele também estão presentes na pele.',
  },
  {
    animal: 'Hipopótamo',
    imagem: require('../../../assets/territorio4/hipopotamo.png'),
    descricao: 'Grande mamífero semiaquático altamente territorial.',
    habitat: 'Rios, lagos e pântanos.',
    alimentacao: 'Herbívoro (consome capim durante a noite).',
    habitos: 'Fica na água de dia para resfriar o corpo.',
    tamanho: 'Até 4 metros de comprimento.',
    peso: 'De 1,3 a 1,8 toneladas.',
    conservacao: 'Vulnerável.',
    curiosidade: 'Seu suor é vermelho e age como protetor solar.',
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
        <Text style={styles.tituloTopo}>Território 4</Text>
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