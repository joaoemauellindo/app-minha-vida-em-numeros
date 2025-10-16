import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';

export default function Formulario({ onSave, onCancel, registroEmEdicao }) {
  const [kmCorrendo, setKmCorrendo] = useState('');
  const [horasCorrendo, setHorasCorrendo] = useState('');
  const [calorias, setCalorias] = useState('');

  useEffect(() => {
    if (registroEmEdicao) {
      setKmCorrendo(String(registroEmEdicao.km || ''));
      setHorasCorrendo(String(registroEmEdicao.horas || ''));
      setCalorias(String(registroEmEdicao.calorias || ''));
    } else {
      setKmCorrendo('');
      setHorasCorrendo('');
      setCalorias('');
    }
  }, [registroEmEdicao]);

  const validarEGuardar = () => {
    if (!kmCorrendo || !horasCorrendo || !calorias) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    const kmNum = parseFloat(kmCorrendo.replace(',', '.'));
    const horasNum = parseFloat(horasCorrendo.replace(',', '.'));
    const caloriasNum = parseFloat(calorias.replace(',', '.'));

    if (isNaN(kmNum) || isNaN(horasNum) || isNaN(caloriasNum)) {
      Alert.alert('Erro', 'Por favor, insira números válidos.');
      return;
    }

    onSave(kmNum, horasNum, caloriasNum);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.card}>
        <Text style={styles.subtitulo}>
          {registroEmEdicao ? 'Editando Registro' : 'Novo Registro'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Km Corridos"
          keyboardType="numeric"
          value={kmCorrendo}
          onChangeText={setKmCorrendo}
          returnKeyType="done"
        />
        <TextInput
          style={styles.input}
          placeholder="Horas Correndo"
          keyboardType="numeric"
          value={horasCorrendo}
          onChangeText={setHorasCorrendo}
          returnKeyType="done"
        />
        <TextInput
          style={styles.input}
          placeholder="Calorias Gastas"
          keyboardType="numeric"
          value={calorias}
          onChangeText={setCalorias}
          returnKeyType="done"
        />

        <TouchableOpacity style={styles.botao} onPress={validarEGuardar} activeOpacity={0.7}>
          <Text style={styles.botaoTexto}>
            {registroEmEdicao ? 'Atualizar Registro' : 'Salvar Registro'}
          </Text>
        </TouchableOpacity>

        {registroEmEdicao && (
          <TouchableOpacity style={styles.botaoCancelar} onPress={onCancel} activeOpacity={0.7}>
            <Text style={styles.botaoTexto}>Cancelar Edição</Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 5,
  },
  botaoTexto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    backgroundColor: '#7f8c8d',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
});
