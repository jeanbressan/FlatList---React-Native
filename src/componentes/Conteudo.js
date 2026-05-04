import React from "react"
import {View, Text, FlatList} from 'react-native';
import { estilos } from "../styleSheet/Estilos";
import inventario from '../dados/dados.json';

function Conteudo(){
      function recuperaId(item){
        return item.id;
    }
    function mostrarItem({ item }) {
      return (
        <View style={estilos.card}>
            <Text style={estilos.item}>{item.item}</Text>
            <Text style={estilos.status}>Status: {item.status}</Text>
        </View>
      );
    }
    function mostrarSeparador(){
        return(
                <View style={estilos.separador} />
        );
    }
    function mostrarCabecalho(){
      return(
        <Text style={estilos.cabecalhoLista}>Inventário</Text>
      );
    }
    function mostrarRodape(){
      return(
        <Text style={estilos.rodapeLista}>
            Total: {inventario.length}
        </Text>
      );
    }
    return(
        <FlatList style={{flex:0.8}}
            data={inventario}
            keyExtractor={recuperaId}
            renderItem={mostrarItem}
            ItemSeparatorComponent={mostrarSeparador}
            ListHeaderComponent={mostrarCabecalho}
            ListFooterComponent={mostrarRodape}
        />
    );
};
export default Conteudo;