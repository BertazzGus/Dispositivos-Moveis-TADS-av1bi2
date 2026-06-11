import React, { useState } from 'react';
import { View, Text, FlatList, ScrollView, Pressable } from 'react-native';
import { globalStyles } from './src/styles/styles';
import { ItemCatalogo, ItemData } from './src/components/ItemCatalogo/ItemCatalogo';

// Array de objetos focado em Panificação de Pizzas
const dadosPizza: ItemData[] = [
  { id: '1', nome: 'Farinha Tipo 00', descricao: 'Farinha de trigo italiana puríssima e de moagem fina, ideal para suportar longos períodos de fermentação.', categoria: 'Ingrediente' },
  { id: '2', nome: 'Longa Fermentação', descricao: 'Processo onde a massa descansa no frio (geladeira) de 24h a 48h para desenvolver sabor complexo e melhor digestibilidade.', categoria: 'Técnica' },
  { id: '3', nome: 'Autólise', descricao: 'Mistura prévia apenas de farinha e água que descansa antes da sova, ajudando a desenvolver o glúten naturalmente.', categoria: 'Técnica' },
  { id: '4', nome: 'Passata de Tomate', descricao: 'Tomate pelado italiano de sabor equilibrado e baixa acidez, considerado a base perfeita para a pizza napolitana.', categoria: 'Molhos' },
  { id: '5', nome: 'Forno de Alta Temperatura', descricao: 'Equipamento que atinge mais de 400°C, essencial para assar a pizza em menos de 2 minutos criando os "leopard spots" na borda.', categoria: 'Equipamento' },
  { id: '6', nome: 'Porcentagem de Hidratação', descricao: 'A quantidade de água em relação ao peso total da farinha. Uma hidratação de 65% significa 650ml de água para 1kg de farinha.', categoria: 'Cálculo' },
];

const categorias = ['Todos', 'Massas', 'Ingredientes', 'Técnicas', 'Equipamentos', 'Molhos', 'Processos'];

export default function App() {
  // Estado para contar quantas fornadas ou testes de massa você realizou
  const [fornadasConcluidas, setFornadasConcluidas] = useState<number>(0);

  const assarPizza = () => {
    setFornadasConcluidas(prev => prev + 1);
  };

  return (
    <View style={globalStyles.container}>
      
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>Guia do Pizzaiolo Pica🍕</Text>
        <Text style={globalStyles.subtitle}>Dominando a arte da pizza napolitana</Text>
      </View>

      <View style={{ height: 50 }}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={globalStyles.scrollCategories}
        >
          {categorias.map((cat, index) => (
            <View key={index} style={globalStyles.categoryBadge}>
              <Text style={globalStyles.categoryText}>{cat}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={globalStyles.interactionBox}>
        <Text style={globalStyles.interactionText}>
          Fornadas de Teste Realizadas: {fornadasConcluidas}
        </Text>
        <Pressable 
          style={globalStyles.interactionButton} 
          onPress={assarPizza}
        >
          <Text style={globalStyles.interactionButtonText}>Assar Nova Pizza 🧑‍🍳</Text>
        </Pressable>
      </View>

      <FlatList
        data={dadosPizza}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemCatalogo item={item} />}
        contentContainerStyle={globalStyles.listContainer}
      />
      
    </View>
  );
}