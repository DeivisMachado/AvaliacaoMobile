import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Keyboard,
  LayoutAnimation,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '../constants/Colors';

interface Bem {
  id: string;
  nome: string;
  descricao: string;
  valor: string;
}

export default function GerenciamentoScreen() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [bens, setBens] = useState<Bem[]>([
    { id: '1', nome: 'Notebook Dell', descricao: 'Processador i7, 16GB RAM', valor: '4500.00' },
    { id: '2', nome: 'Cadeira de Escritório', descricao: 'Ergonômica, cor preta', valor: '800.00' },
  ]);

  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');

  const styles = useMemo(() => createStyles(colors), [colors]);

  const configureAnimation = () => LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

  const handleSave = () => {
    if (!nome.trim() || !valor.trim()) {
      Alert.alert('Erro', 'Os campos "Nome" e "Valor" são obrigatórios.');
      return;
    }

    const novoBem: Bem = {
      id: Date.now().toString(),
      nome,
      descricao,
      valor,
    };

    configureAnimation();
    setBens([novoBem, ...bens]);

    setNome('');
    setDescricao('');
    setValor('');
    Keyboard.dismiss();
  };

  const handleDelete = (id: string) => {
    Alert.alert('Excluir Bem', 'Você tem certeza que deseja excluir este item?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          configureAnimation();
          setBens(bens.filter((bem) => bem.id !== id));
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Bem }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemNome}>{item.nome}</Text>
        <Text style={styles.itemDescricao}>{item.descricao}</Text>
        <Text style={styles.itemValor}>R$ {parseFloat(item.valor).toFixed(2)}</Text>
      </View>
      <TouchableOpacity onPress={() => handleDelete(item.id)}>
        <Ionicons name="trash-outline" size={22} color={Colors.common.delete} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Gerenciamento de Bens</Text>
        <View style={styles.form}>
          <TextInput
            placeholder="Nome do bem"
            value={nome}
            onChangeText={setNome}
            style={styles.input}
            placeholderTextColor={Colors.common.gray}
          />
          <TextInput
            placeholder="Descrição"
            value={descricao}
            onChangeText={setDescricao}
            style={styles.input}
            placeholderTextColor={Colors.common.gray}
          />
          <TextInput
            placeholder="Valor (ex: 1250.50)"
            value={valor}
            onChangeText={setValor}
            style={styles.input}
            keyboardType="numeric"
            placeholderTextColor={Colors.common.gray}
          />
          <Button title="Salvar" onPress={handleSave} color={Colors.light.tint} />
        </View>

        <FlatList
          data={bens}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<View style={{ height: 1, backgroundColor: colors.tabIconDefault, marginVertical: 20 }} />}
        />
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: typeof Colors.light | typeof Colors.dark) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      flex: 1,
      padding: 16,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 20,
    },
    form: {
      marginBottom: 20,
    },
    input: {
      backgroundColor: colors.card,
      color: colors.text,
      paddingHorizontal: 15,
      paddingVertical: 12,
      borderRadius: 8,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: colors.tabIconDefault,
      fontSize: 16,
    },
    list: {
      flex: 1,
    },
    itemContainer: {
      backgroundColor: colors.card,
      padding: 15,
      borderRadius: 10,
      marginBottom: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    itemInfo: {
      flex: 1,
    },
    itemNome: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text,
    },
    itemDescricao: {
      fontSize: 14,
      color: colors.secondaryText,
      marginTop: 2,
    },
    itemValor: {
      fontSize: 16,
      color: colors.tint,
      fontWeight: '600',
      marginTop: 5,
    },
  });