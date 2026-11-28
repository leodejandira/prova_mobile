import { useState } from "react";
import { Text, View, StyleSheet, TextInput, Button, Image } from "react-native";
import axios from "axios";

export default function Index() {
  const [id, setId] = useState("");
  const [personagem, setPersonagem] = useState<any>(null);
  const [erro, setErro] = useState("");

  async function buscar() {
    try {
      const res = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
      setPersonagem(res.data);
      setErro("");
    } catch {
      setPersonagem(null);
      setErro("personagem nao encontrado");
    }
  }


  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="digite o id"
        keyboardType="numeric"
        value={id}
        onChangeText={setId}
      />
      <Button title="buscar personagem" onPress={buscar} />

      {erro !== "" && <Text style={styles.erro}>{erro}</Text>}

      {personagem && (
        <View style={styles.card}>
          <Image source={{ uri: personagem.image }} style={styles.imagem} />
          <Text>Nome: {personagem.name}</Text>
          <Text>Status: {personagem.status}</Text>
          <Text>Espécie: {personagem.species}</Text>
        </View>
      )}
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    width: "100%",
    padding: 10,
    marginBottom: 10,
  },
  erro: {
    color: "red",
    marginTop: 10,
  },
  card: {
    alignItems: "center",
    marginTop: 20,
  },
  imagem: {
    width: 200,
    height: 200,
    marginBottom: 10,
  },
});

