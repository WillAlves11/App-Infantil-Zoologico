import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Menu from './src/pages/Menu';
import Territorio1 from './src/pages/Territorio1';
import Territorio2 from './src/pages/Territorio2';
import Territorio3 from './src/pages/Territorio3';
import Territorio4 from './src/pages/Territorio4';
import Territorio5 from './src/pages/Territorio5';
import Territorio6 from './src/pages/Territorio6';
import ComoChegar from './src/pages/ComoChegar';
import Ingressos from './src/pages/Ingressos';
import MinhaConta from './src/pages/MinhaConta';
import Login from './src/pages/Login';
import Cadastro from './src/pages/Cadastro';
import Sobre from './src/pages/Sobre';

const navegar = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <navegar.Navigator
        screenOptions={{
          headerTitleAlign: 'center',
          
          headerStyle: {
            backgroundColor: '#2D6A4F',
          },

          headerTintColor: '#fff',
        }}>

<navegar.Screen name="Menu" component={Menu} options={{ headerShown: false }}/>
<navegar.Screen name="Login" component={Login} options={{ headerShown: false }}/>
<navegar.Screen name="Cadastro" component={Cadastro} options={{ headerShown: false }}/>
<navegar.Screen name="ComoChegar" component={ComoChegar} options={{ headerShown: false }}/>
<navegar.Screen name="Ingressos" component={Ingressos} options={{ headerShown: false }}/>
<navegar.Screen name="MinhaConta" component={MinhaConta} options={{ headerShown: false }}/>
<navegar.Screen name="Territorio1" component={Territorio1} options={{ headerShown: false }}/>
<navegar.Screen name="Territorio2" component={Territorio2} options={{ headerShown: false }}/>
<navegar.Screen name="Territorio3" component={Territorio3} options={{ headerShown: false}}/>
<navegar.Screen name="Territorio4" component={Territorio4} options={{ headerShown: false}}/>
<navegar.Screen name="Territorio5" component={Territorio5} options={{ headerShown: false}}/>
<navegar.Screen name="Territorio6" component={Territorio6} options={{ headerShown: false}}/>
<navegar.Screen name="Sobre" component={Sobre} options={{ headerShown: false }}/>

        

      </navegar.Navigator>
    </NavigationContainer>
  );
}