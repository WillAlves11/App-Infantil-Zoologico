import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Image, KeyboardAvoidingView, Platform, ScrollView, useNavigation } from 'react-native';
import styles from './styles';

export default function Login({ navigation: nav }) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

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
            source={require('../../../assets/login/logo.png')}
            style={styles.imagemLogo}
          />

          <Text style={styles.subtitulo}>
            Explore nosso ZooLógico e o mundo animal em cada clique!
          </Text>

        </View>

        <View style={styles.card}>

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

          <Pressable style={styles.botaoLogin} onPress={() => nav.navigate('Menu')}>

            <Text style={styles.textoBotao}>
              Entrar
            </Text>

          </Pressable>

          <Pressable>

            <Text style={styles.esqueceuSenha}>
              Esqueceu a senha?
            </Text>

          </Pressable>

          <View style={styles.divisor} />

          <Pressable style={styles.botaoCadastro} onPress={() => nav.navigate('Cadastro')}>

            <Text style={styles.textoCadastro}>
              Criar Conta
            </Text>

          </Pressable>

        </View>

        <View style={styles.rodape}>

          <Text style={styles.textoRodape}>
            Aprenda sobre os animais brincando!
          </Text>

        </View>

      </ScrollView>

    </KeyboardAvoidingView>

  );

}
