import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ListaRegistros({ registros, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitulo}>Registros Salvos (CRUD)</Text>

      {registros.length > 0 ? (
        [...registros].reverse().map((reg) => (
          <View key={reg.id} style={styles.itemHistorico}>
            <Text style={styles.itemTexto} numberOfLines={1} ellipsizeMode="tail">
              Km: {reg.km} km, Horas: {reg.horas} h, Calorias: {reg.calorias} cal
            </Text>
            <View style={styles.botoesAcao}>
              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => onEdit(reg)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel={`Editar registro: ${reg.km} km, ${reg.horas} horas, ${reg.calorias} calorias`}
              >
                <Text style={styles.botaoTextoAcao}>✎</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.botaoDelete}
                onPress={() => onDelete(reg.id)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel={`Excluir registro: ${reg.km} km, ${reg.horas} horas, ${reg.calorias} calorias`}
              >
                <Text style={styles.botaoTextoAcao}>X</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.semRegistrosContainer}>
          <Text style={styles.itemTexto}>Nenhum registro encontrado.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fef9e7',
    borderRadius: 8,
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#34495e',
    textAlign: 'center',
  },
  itemHistorico: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  itemTexto: {
    fontSize: 18,
    color: '#333',
    flexShrink: 1,
  },
  botoesAcao: {
    flexDirection: 'row',
  },
  botaoEditar: {
    backgroundColor: '#27ae60',
    borderRadius: 15,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  botaoDelete: {
    backgroundColor: '#e74c3c',
    borderRadius: 15,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoTextoAcao: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  semRegistrosContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
});
