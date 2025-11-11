import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { MEALS } from '../data/dummy-data';

function MealsOverviewScreen({ route }) {
  const catId = route.params.categoryId;

  const displayedMeals = MEALS.filter((meal) =>
    meal.categoryIds.includes(catId)
  );

  function renderMealItem(itemData) {
    return (
      <View style={styles.mealItem}>
        <Text>{itemData.item.title}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  );
}

export default MealsOverviewScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  mealItem: { padding: 12, marginVertical: 8, backgroundColor: '#eee' },
});
