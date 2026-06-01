import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

export default function FoodDashboard() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🍔 Food Delivery</Text>

      <TextInput
        style={styles.search}
        placeholder="Search food or restaurant..."
      />

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>30% OFF</Text>
        <Text style={styles.bannerText}>On your first order</Text>
      </View>

      <Text style={styles.heading}>Categories</Text>

      <View style={styles.categories}>
        <TouchableOpacity style={styles.category}>
          <Text>🍕 Pizza</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.category}>
          <Text>🍔 Burger</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.category}>
          <Text>🍜 Noodles</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>Popular Restaurants</Text>

      <View style={styles.card}>
        <Text style={styles.restaurant}>Pizza Palace ⭐ 4.8</Text>
        <Text>20 min delivery</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.restaurant}>Burger Hub ⭐ 4.6</Text>
        <Text>15 min delivery</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.restaurant}>Asian Kitchen ⭐ 4.9</Text>
        <Text>25 min delivery</Text>
      </View>

      <Text style={styles.heading}>Featured Item</Text>

      <View style={styles.featured}>
        <Text style={styles.featuredTitle}>🍕 Pepperoni Pizza</Text>
        <Text style={styles.price}>$12.99</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
    marginTop: 40,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  search: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  banner: {
    backgroundColor: '#ff6b35',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  bannerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  bannerText: {
    color: '#fff',
    marginTop: 5,
  },

  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20,
  },

  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  category: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    width: '30%',
    alignItems: 'center',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  restaurant: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  featured: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
  },

  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  price: {
    color: '#ff6b35',
    marginTop: 5,
    fontSize: 16,
  },
});