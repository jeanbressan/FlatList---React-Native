import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        marginTop: 5,
        alignItems: 'center',
        justifyContent: 'space-around'
    },

    cabecalho: {
        backgroundColor: '#1a237e',
        flex: 0.4,
        width: '100%',
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        marginHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center'
    },

    subtitulo: {
        marginVertical: 30,
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center'
    },

    conteudo: {
        flex: 0.5,
        justifyContent: 'space-around',
        alignItems: 'center'
    },

    tituloConteudo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1a237e',
        textAlign: 'center',
        marginBottom: 10
    },

    textoConteudo: {
        fontSize: 16,
        color: '#333',
        marginBottom: 4
    },

    textoResultado: {
        fontSize: 15,
        color: '#1a237e',
        textAlign: 'center',
        marginTop: 6,
        fontWeight: '500'
    },

    card: {
    backgroundColor: '#b0c4de',
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
    width: '100%',
    },

    item: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a237e',
    },

    status: {
    fontSize: 14,
    color: '#333',
    },

    separador: {
    height: 1,
    backgroundColor: '#90caf9',
    marginVertical: 2,
    },

    cabecalhoLista: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'center',
    marginBottom: 10,
    },

    rodapeLista: {
    fontSize: 16,
    color: '#1a237e',
    textAlign: 'center',
    marginTop: 10,
    },

    rodape: {
        flex: 0.15,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },

    
});

export { estilos };