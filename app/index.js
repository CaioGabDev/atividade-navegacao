import {View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Pagina Inicial</Text>
            <br></br>
            <Text style={styles.titulo}>Produto 🛒</Text>
                        <Link href="/produto" asChild>
                            <Button title="Ir para Produto ➡️"/>
                        </Link>
                        <Text style={styles.titulo}>Sobre 😒</Text>
                                <Link href="/sobre" asChild>
                                    <Button title="Ir para Sobre ➡️"/>
                                </Link>
                        <Text style={styles.titulo}>Contato 📞</Text>
                                <Link href="/contato" asChild>
                                    <Button title="Ir para Contato ➡️"/>
                                </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent: "center",
        alignItems: "center"
    },
    titulo: {
        fontSize: 24,
        FontWeight:"bold",
    }
})