import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Pressable, ScrollView } from 'react-native';
import styles from './styles';

export default function ComoChegar() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Pressable style={styles.botaoCasa} onPress={() => nav.navigate('Menu')}>
          <Text style={styles.textoCasa}>🏠</Text>
        </Pressable>
        <Text style={styles.titulo}>Como Chegar</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.cardEndereco}>
          <Text style={styles.tituloSecao}>Nosso Endereço</Text>
          <Text style={styles.textoEndereco}>Avenida Miguel Estéfano, 4241</Text>
          <Text style={styles.textoEndereco}>Água Funda (Zona Sul) - SP</Text>
        </View>

        <Text style={styles.subtituloRota}>Opções de Rota</Text>

        <View style={styles.cardTransporte}>
          <Text style={styles.iconeTransporte}>🚗</Text>
          <View style={styles.infoTransporte}>
            <Text style={styles.tipoTransporte}>De Carro</Text>
            <Text style={styles.descTransporte}>Temos estacionamento no local com capacidade para 500 veículos.</Text>
          </View>
        </View>

        <View style={styles.cardTransporte}>
          <Text style={styles.iconeTransporte}>🚌</Text>
          <View style={styles.infoTransporte}>
            <Text style={styles.tipoTransporte}>Transporte Público</Text>
            <Text style={styles.descTransporte}>Metrô até a estação Jabaquara (Linha 1-Azul). De lá, utilize o Orca Zoo, um ônibus/micro-ônibus oficial da EMTU que parte da Plataforma A do Terminal Metropolitano e deixa você direto na bilheteria</Text>
          </View>
        </View>

      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}