import React from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

export default function Grafico({ registros }) {
  if (!registros || registros.length < 2) {
    return (
      <Text style={styles.mensagem}>
        Adicione mais registros para ver o gráfico.
      </Text>
    );
  }

  // Pega últimos 5 registros para não poluir o gráfico
  const ultimosRegistros = registros.slice(-5);

  const data = {
    labels: ultimosRegistros.map((r) => {
      const date = new Date(r.id);
      return !isNaN(date) ? date.toLocaleDateString('pt-BR') : 'Data inválida';
    }),
    datasets: [
      {
        data: ultimosRegistros.map((r) => r.km),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Evolução de KM Corridos</Text>
      <LineChart
        data={data}
        width={Dimensions.get('window').width - 40}
        height={220}
        yAxisSuffix=" km"
        chartConfig={{
          backgroundColor: '#2980b9',
          backgroundGradientFrom: '#3498db',
          backgroundGradientTo: '#6dd5fa',
          decimalPlaces: 1,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: () => '#fff',
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#2980b9',
          },
        }}
        style={{
          marginVertical: 10,
          borderRadius: 16,
        }}
        bezier
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  titulo: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
    color: '#34495e',
  },
  mensagem: {
    textAlign: 'center',
    margin: 10,
    fontSize: 16,
    color: '#888',
  },
});
