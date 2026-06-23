import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, View, FlatList, Text, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Territorio2() {
  const [modalVisible, setModalVisible] = useState(false);
  const [animalSelecionado, setAnimalSelecionado] = useState(null);
  const nav = useNavigation();

  const animais = [

  {
    animal: 'Araras',
    imagem: require('../../../assets/territorio2/arara.png'),
    
    descricao:
        'As araras são aves coloridas, inteligentes e muito sociáveis.',
    
    habitat:
        'Vivem em florestas tropicais e áreas arborizadas.',

    alimentacao:
        'Alimentam-se de frutas, sementes e castanhas.',

    habitos:
        'Vivem em bandos e costumam voar grandes distâncias.',

    tamanho:
        'Podem medir até 1 metro.',

    peso:
        'Podem pesar cerca de 1,5 kg.',

    conservacao:
        'Algumas espécies estão ameaçadas pelo tráfico ilegal.',

    curiosidade:
          'As araras conseguem imitar sons e vozes.',
  },

  {
    animal: 'Papagaios',
    imagem: require('../../../assets/territorio2/papagaio.png'),

    descricao:
      'Os papagaios são aves inteligentes e conhecidas por imitar sons.',

    habitat:
      'Vivem em florestas e áreas tropicais.',

    alimentacao:
      'Comem frutas, sementes e vegetais.',

    habitos:
      'Vivem em grupos e são muito comunicativos.',

    tamanho:
      'Podem medir até 40 centímetros.',

    peso:
      'Pesam cerca de 400 gramas.',

    conservacao:
      'Sofrem com captura ilegal e destruição do habitat.',

    curiosidade:
      'Alguns conseguem aprender palavras humanas.',
  },

  {
    animal: 'Serpentes',
    imagem: require('../../../assets/territorio2/serpente.png'),

    descricao:
      'As serpentes são répteis ágeis e importantes para a natureza.',

    habitat:
      'Vivem em florestas, desertos, rios e campos.',

    alimentacao:
      'São carnívoras.',

    habitos:
      'Muitas possuem hábitos noturnos.',

    tamanho:
      'Algumas podem ultrapassar 5 metros.',

    peso:
      'O peso varia conforme a espécie.',

    conservacao:
      'Algumas espécies sofrem com destruição do habitat.',

    curiosidade:
      'As serpentes trocam de pele durante o crescimento.',
  },

  {
    animal: 'Micos',
    imagem: require('../../../assets/territorio2/mico.png'),
    
    descricao:
      'Os micos são pequenos primatas muito ativos e brincalhões.',
    
    habitat:
      'Vivem em florestas e matas.',
    
    alimentacao:
      'Comem frutas, insetos e pequenos animais.',
    
    habitos:
      'Vivem em grupos e passam muito tempo nas árvores.',
    
    tamanho:
      'Podem medir cerca de 30 centímetros.',
    
    peso:
      'Pesam menos de 1 kg.',
    
    conservacao:
      'Algumas espécies estão ameaçadas.',
    
    curiosidade:
      'Os micos possuem caudas longas que ajudam no equilíbrio.',  
  },

  {
    animal: 'Anfibios',
    imagem: require('../../../assets/territorio2/anfibios.png'),
    
    descricao:
      'Os anfíbios vivem parte da vida na água e parte em terra.',
    
    habitat:
      'Vivem próximos de rios, lagos e áreas úmidas.',
    
    alimentacao:
      'Alimentam-se de insetos e pequenos animais.',
    
    habitos:
      'Muitos possuem hábitos noturnos.',
    
    tamanho:
      'O tamanho varia conforme a espécie.',
    
    peso:
      'Normalmente são leves.',
    
    conservacao:
      'São muito afetados pela poluição da água.',
    
    curiosidade:
      'Sapos, rãs e salamandras são anfíbios.',   
  },

  {
    animal: 'Formigueiros',
    imagem: require('../../../assets/territorio2/formigueiro.png'),
    
    
    descricao:
      'Os tamanduás-bandeira são animais calmos e possuem focinho longo.',
    
    habitat:
      'Vivem em cerrados, campos e florestas.',
    
    alimentacao:
      'Alimentam-se principalmente de formigas e cupins.',
    
    habitos:
      'Usam garras fortes para abrir formigueiros.',
    
    tamanho:
      'Podem medir até 2 metros com a cauda.',
    
    peso:
      'Podem pesar até 40 kg.',
    
    conservacao:
      'Sofrem com queimadas e atropelamentos.',
    
    curiosidade:
      'Possuem língua comprida e pegajosa.',    
  },

  {
    animal: 'Invertebrados',
    imagem: require('../../../assets/territorio2/invertebrados.png'),
    
    
    descricao:
      'Os invertebrados são animais que não possuem coluna vertebral.',
    
    habitat:
      'Vivem em praticamente todos os ambientes.',
    
    alimentacao:
      'A alimentação varia conforme a espécie.',
    
    habitos:
      'Podem viver sozinhos ou em grupos.',
    
    tamanho:
      'Existem espécies microscópicas e gigantes.',
    
    peso:
      'O peso varia bastante.',
    
    conservacao:
      'Muitos são importantes para o equilíbrio ambiental.',
    
    curiosidade:
      'Insetos, aranhas e polvos são invertebrados.',
  },

  {
    animal: 'Corujas',
    imagem: require('../../../assets/territorio2/corujas.png'),
    
    descricao:
      'As corujas são aves de rapina conhecidas pela visão aguçada.',
    
    habitat:
      'Vivem em florestas, campos e áreas rurais.',
    
    alimentacao:
      'Alimentam-se de pequenos animais e insetos.',
    
    habitos:
      'Possuem hábitos noturnos.',
    
    tamanho:
      'O tamanho varia conforme a espécie.',
    
    peso:
      'Podem pesar de 200 gramas a mais de 2 kg.',
    
    conservacao:
      'Algumas espécies precisam de proteção ambiental.',
    
    curiosidade:
      'As corujas conseguem girar bastante a cabeça.',  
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
        <Text style={styles.tituloTopo}>Território 2</Text>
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