import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import styles from './styles';

export default function Sobre() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
 
      <View style={styles.topo}>
        <Pressable style={styles.botaoCasa} onPress={() => nav.navigate('Menu')}>
          <Text style={styles.textoCasa}>🏠</Text>
        </Pressable>
        <Text style={styles.titulo}>Sobre</Text>
      </View>


      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
 
        <Image 
          source={require('../../../assets/menu/bemvindo3.png')} 
          style={styles.imagemDestaque}
          resizeMode="contain"
        />

    
        <View style={styles.cardConteudo}>
          <Text style={styles.subtitulo}>Bem-vindo ao Zoo Alegria!</Text>
          
          <Text style={styles.textoParagrafo}>
            O nosso aplicativo foi desenvolvido com muito carinho para transformar a sua visita ao zoológico em uma verdadeira aventura interativa e inesquecível!
          </Text>

          <Text style={styles.textoParagrafo}>
            Aqui, na palma da sua mão, você pode explorar os diferentes <Text style={styles.negrito}>Territórios</Text> do mundo animal, conhecer curiosidades fascinantes sobre as espécies e aprender sobre a importância da preservação ambiental de forma divertida.
          </Text>

          <Text style={styles.textoParagrafo}>
            Além de guiar você pela nossa fauna, o app facilita a sua experiência permitindo que você planeje como chegar e garanta seus ingressos sem complicações.
          </Text>

          <View style={styles.divisor} />

          <Text style={styles.subtituloMenor}>Nossa Missão</Text>
          <Text style={styles.textoParagrafo}>
            Conectar pessoas de todas as idades à natureza, promovendo a conscientização, a educação ambiental e, acima de tudo, espalhando a alegria e o respeito à vida selvagem.
          </Text>

          <Text style={styles.rodape}>Versão 1.0.0 • Desenvolvido Por William Alves e Danillo Pavan</Text>
        </View>

      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}
