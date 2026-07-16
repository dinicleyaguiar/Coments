import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

const names = ['Alice', 'Bruno', 'Carla', 'Diego'];

export default function App() {
  const [showNames, setShowNames] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        title={showNames ? 'Ocultar nomes' : 'Listar nomes'}
        onPress={() => setShowNames(prev => !prev)}
      />

      {showNames && (
        <FlatList
          data={names}
          keyExtractor={item => item}
          renderItem={({ item }) => <Text style={styles.nameItem}>{item}</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  nameItem: {
    fontSize: 18,
    marginTop: 8,
  },
});