import React from 'react';
import {
  Pressable,
  View,
  Text,
  StyleSheet,
  Platform,
  Image,
} from 'react-native';

function CategoryGridTile({ title, color, onPress, imageUrl }) {
  return (
    <View style={styles.gridItem}>
      <Pressable
        android_ripple={{ color: '#ccc' }}
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : null,
        ]}
        onPress={onPress}
      >
        <View style={[styles.innerContainer, { backgroundColor: color }]}>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default CategoryGridTile;

const styles = StyleSheet.create({
  gridItem: {
    width: '100%',
    marginVertical: 8,
    borderRadius: 12,
    backgroundColor: 'white',
    elevation: 4,
    shadowColor: 'black',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
});

