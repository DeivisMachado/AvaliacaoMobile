import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../constants/Colors';
import { defaultStyles } from '../constants/Styles';

const EmpresaScreen = () => {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const styles = StyleSheet.create({
    header: {
      fontSize: 28,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 30,
    },
    infoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    icon: {
      marginRight: 15,
    },
    infoTextContainer: {
      flex: 1,
    },
    label: {
      fontSize: 14,
      color: colors.secondaryText,
    },
    value: {
      fontSize: 18,
      color: colors.text,
      fontWeight: '500',
    },
  });

  const InfoRow = ({ icon, label, value }: { icon: any; label: string; value: string }) => (
    <View style={styles.infoContainer}>
      <Ionicons name={icon} size={24} color={colors.tint} style={styles.icon} />
      <View style={styles.infoTextContainer}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[defaultStyles.container, colorScheme === 'dark' && defaultStyles.darkContainer]}>
      <Text style={styles.header}>Dados da Empresa</Text>
      <InfoRow icon="business-outline" label="Nome Fantasia" value="Tech Solutions & Co." />
      <InfoRow icon="document-text-outline" label="CNPJ" value="12.345.678/0001-99" />
      <InfoRow icon="location-outline" label="Endereço" value="Rua da Inovação, 123, Criciúma - SC" />
      <InfoRow icon="call-outline" label="Telefone" value="(11) 98765-4321" />
    </SafeAreaView>
  );
};

export default EmpresaScreen;