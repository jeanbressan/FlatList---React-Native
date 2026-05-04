import React from 'react';
import { View } from 'react-native';
import { estilos } from './src/styleSheet/Estilos';
import Cabecalho from './src/componentes/Cabecalho';
import Rodape from './src/componentes/Rodape';
import Conteudo from './src/componentes/Conteudo';

function App() {
  return (
    <View style={estilos.fundo}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}

export default App;