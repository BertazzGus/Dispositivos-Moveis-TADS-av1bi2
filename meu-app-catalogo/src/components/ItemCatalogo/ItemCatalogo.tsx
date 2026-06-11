import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export type ItemData = {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
};

interface ItemCatalogoProps {
  item: ItemData;
}

export const ItemCatalogo: React.FC<ItemCatalogoProps> = ({ item }) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.cardTitle}>{item.nome}</Text>
        <Text style={styles.badge}>{item.categoria}</Text>
      </View>
      <Text style={styles.cardDescription}>{item.descricao}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#451A03',
  },
  badge: {
    backgroundColor: '#FEE2E2',
    color: '#991B1B',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: '#78350F',
    lineHeight: 20,
  },
});