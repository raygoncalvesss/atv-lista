import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  // Carrega tarefas salvas ao iniciar
  useEffect(() => {
    async function carregarTarefas() {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      if (tarefasSalvas) {
        setTarefas(JSON.parse(tarefasSalvas));
      }
    }
    carregarTarefas();
  }, []);

  // Salva tarefas sempre que a lista muda
  useEffect(() => {
    AsyncStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  // Adiciona nova tarefa
  const adicionarTarefa = () => {
    if (tarefa.trim() === '') {
      alert('Digite uma tarefa!');
      return;
    }
    setTarefas([...tarefas, tarefa]);
    setTarefa('');
  };

  // Remove tarefa pelo índice
  const removerTarefa = (index) => {
    const novasTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novasTarefas);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas 📝</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />
      <Button title="Adicionar" onPress={adicionarTarefa} />
      <FlatList
        data={tarefas}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.tarefaItem}>
            <Text style={styles.tarefaTexto}>{item}</Text>
            <TouchableOpacity onPress={() => removerTarefa(index)}>
              <Text style={styles.remover}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
        <Text style={styles.vazio}>
          Nenhuma tarefa adicionada. Aproveite para descansar! 💤
          </Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  tarefaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 10,
    marginBottom: 8,
    borderRadius: 5,
  },
  tarefaTexto: {
    fontSize: 16,
  },
  remover: {
    color: 'red',
    fontWeight: 'bold',
  },
  vazio: {
    textAlign: 'center',
    marginTop: 20,
    color: '#888',
  },
});