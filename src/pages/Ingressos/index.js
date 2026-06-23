import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Pressable, ScrollView } from 'react-native';
import styles from './styles';

export default function Ingressos() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Pressable style={styles.botaoCasa} onPress={() => nav.navigate('Menu')}>
          <Text style={styles.textoCasa}>🏠</Text>
        </Pressable>
        <Text style={styles.titulo}>Ingressos</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.subtitulo}>Escolha seu plano de aventura!</Text>

        <View style={styles.cardIngresso}>
          <View style={styles.infoIngresso}>
            <Text style={styles.tipoIngresso}>Combão 4 Parques</Text>
            <Text style={styles.preco}>R$ 129,90</Text>
          </View>
          <Pressable style={styles.botaoComprar}>
            <Text style={styles.textoComprar}>Comprar</Text>
          </Pressable>
        </View>

        <View style={styles.cardIngresso}>
          <View style={styles.infoIngresso}>
            <Text style={styles.tipoIngresso}>Meia-Entrada</Text>
            <Text style={styles.detalheIngresso}>Estudantes e Idosos</Text>
            <Text style={styles.preco}>R$ 59,90</Text>
          </View>
          <Pressable style={styles.botaoComprar}>
            <Text style={styles.textoComprar}>Comprar</Text>
          </Pressable>
        </View>

        <View style={styles.cardIngresso}>
          <View style={styles.infoIngresso}>
            <Text style={styles.tipoIngresso}>Pacote Família</Text>
            <Text style={styles.detalheIngresso}>Até 4 pessoas</Text>
            <Text style={styles.preco}>R$ 429,90</Text>
          </View>
          <Pressable style={styles.botaoComprar}>
            <Text style={styles.textoComprar}>Comprar</Text>
          </Pressable>
        </View>

      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}