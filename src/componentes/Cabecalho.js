import React from "react";
import { View, Text, Image } from 'react-native';
import { estilos } from "../styleSheet/Estilos";

function Cabecalho() {

    let img_logo = require('../imagens/logoCodeJourney.jpg');

    return (
        <View style={estilos.cabecalho}>
            <Image
                source={img_logo}
                style={{
                    width: 150,
                    height: 150
                }}
            />
            <Text style={estilos.subtitulo}>CodeJourney{'\n'}Seu jogo para aprender !</Text>
        </View>
    );
}

export default Cabecalho;