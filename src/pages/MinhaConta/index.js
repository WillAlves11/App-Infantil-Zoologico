import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Pressable, ScrollView } from 'react-native';
import styles from './styles';

export default function MinhaConta() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Pressable style={styles.botaoCasa} onPress={() => nav.navigate('Menu')}>
          <Text style={styles.textoCasa}>🏠</Text>
        </Pressable>
        <Text style={styles.titulo}>Minha Conta</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTexto}>👤</Text>
          </View>
          <Text style={styles.nomeUsuario}>Visitante Zoo</Text>
          <Text style={styles.emailUsuario}>visitante@email.com</Text>
        </View>

        <View style={styles.menuOpcoes}>
          <Pressable style={styles.opcaoBotao}>
            <Text style={styles.opcaoTexto}>Editar Perfil</Text>
          </Pressable>
          <Pressable style={styles.opcaoBotao}>
            <Text style={styles.opcaoTexto}>Histórico de Visitas</Text>
          </Pressable>
          <Pressable style={styles.opcaoBotao}>
            <Text style={styles.opcaoTexto}>Configurações</Text>
          </Pressable>
        </View>

      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}