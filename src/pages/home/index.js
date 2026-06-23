import { StatusBar } from 'expo-status-bar';
import { Text, View, Button } from 'react-native';
import styles from './styles'
import { useNavigation } from '@react-navigation/native';

export default function home() {

    const nav = useNavigation();

  return (
    <View style={styles.container}>
      <Text>Página HOME</Text>
      <Button style={styles.botao} title='sobre' onPress = {() => nav.navigate ('sobre')}/>
      <StatusBar style="auto" />
    </View>
  );
}

