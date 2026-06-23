import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Image, KeyboardAvoidingView, Platform, ScrollView, useNavigation } from 'react-native';
import styles from './styles';

export default function Cadastro({ navigation: nav }) {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  return (

    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.topo}>

          <Image
            source={require('../../../assets/cadastro/logo.png')}
            style={styles.imagemLogo}
          />

          <Text style={styles.subtitulo}>
            Entre na aventura animal!
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            Nome
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            placeholderTextColor="#777"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu email"
            placeholderTextColor="#777"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>
            Senha
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#777"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <Text style={styles.label}>
            Confirmar Senha
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Confirme sua senha"
            placeholderTextColor="#777"
            secureTextEntry
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
          />

          <Pressable style={styles.botaoCadastro}>

            <Text style={styles.textoBotao}>
              Criar Conta
            </Text>

          </Pressable>

          <Pressable
            style={styles.botaoVoltar}
            onPress={() => nav.navigate('Login')}
          >

            <Text style={styles.textoVoltar}>
              Já tenho uma conta
            </Text>

          </Pressable>

        </View>

      </ScrollView>

    </KeyboardAvoidingView>

  );

}