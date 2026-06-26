import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  SafeAreaView,
} from "react-native";

/* ---------------- FIREBASE ---------------- */
const FIREBASE_URL =
  "https://food-245aa-default-rtdb.firebaseio.com";

export default function App() {
  const [screen, setScreen] = useState("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [cart, setCart] = useState([]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const foodItems = [
    { id: 1, name: "Pepperoni Pizza", price: 12.99, emoji: "🍕" },
    { id: 2, name: "Double Cheese Burger", price: 8.99, emoji: "🍔" },
    { id: 3, name: "Chicken Noodles", price: 10.99, emoji: "🍜" },
    { id: 4, name: "Caesar Salad", price: 7.99, emoji: "🥗" },
  ];

  /* ---------------- SAVE USER ---------------- */
  const saveUser = async () => {
    try {
      await fetch(`${FIREBASE_URL}/users.json`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
          time: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.log("User save error:", error);
    }
  };

  /* ---------------- LOGIN ---------------- */
  const loginUser = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Enter email & password");
      return;
    }

    await saveUser();

    Alert.alert("Success", "Login Successful");
    setScreen("home");
  };

  const signupUser = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Enter email & password");
      return;
    }

    await saveUser();

    Alert.alert("Success", "Account Created");
    setScreen("home");
  };

  /* ---------------- CART ---------------- */
  const addToCart = (item) => {
    setCart([...cart, item]);
    Alert.alert("Cart", `${item.name} added`);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  /* ---------------- SAVE ORDER ---------------- */
  const saveOrderToFirebase = async () => {
    try {
      const orderData = {
        email: email,
        name: fullName,
        phone: phone,
        address: address,
        cart: cart,
        total: total,
        time: new Date().toISOString(),
      };

      const res = await fetch(
        `${FIREBASE_URL}/orders.json`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await res.json();
      console.log("Firebase response:", data);

      if (!res.ok) {
        Alert.alert("Error", "Failed to save order");
        return;
      }

      Alert.alert("Success", "Order saved to Firebase!");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Network error");
    }
  };

  /* ---------------- LOGIN SCREEN ---------------- */
  if (screen === "login") {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <View style={styles.loginCard}>
          <Text style={styles.logo}>🍔 Foodie Deliveries</Text>

          <TextInput
            placeholder="Email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.loginButton} onPress={loginUser}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={signupUser}>
            <Text style={styles.signupText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  /* ---------------- CART SCREEN ---------------- */
  if (screen === "cart") {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Text style={styles.title}>🛒 Cart</Text>

          {cart.map((item, i) => (
            <View key={i} style={styles.cartCard}>
              <Text>{item.name}</Text>
              <Text>${item.price}</Text>
            </View>
          ))}

          <Text style={styles.totalText}>Total: ${total}</Text>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => setScreen("checkout")}
          >
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  /* ---------------- CHECKOUT ---------------- */
  if (screen === "checkout") {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Checkout</Text>

        <TextInput
          placeholder="Full Name"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />

        <TextInput
          placeholder="Phone"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
        />

        <TextInput
          placeholder="Address"
          style={styles.input}
          value={address}
          onChangeText={setAddress}
        />

        <Text style={styles.totalText}>Total: ${total}</Text>

        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={async () => {
            await saveOrderToFirebase();

            setCart([]);
            setFullName("");
            setPhone("");
            setAddress("");
            setScreen("success");
          }}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  /* ---------------- SUCCESS ---------------- */
  if (screen === "success") {
    return (
      <SafeAreaView style={styles.successContainer}>
        <Text style={styles.successIcon}>✅</Text>
        <Text style={styles.successTitle}>Order Placed!</Text>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => setScreen("home")}
        >
          <Text style={styles.loginButtonText}>Back Home</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  /* ---------------- HOME ---------------- */
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>🍔 Food Menu</Text>

        {foodItems.map((item) => (
          <View key={item.id} style={styles.foodCard}>
            <Text>
              {item.emoji} {item.name}
            </Text>

            <Text>${item.price}</Text>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => setScreen("cart")}
        >
          <Text style={styles.cartButtonText}>
            Go to Cart ({cart.length})
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  loginContainer: { flex: 1, justifyContent: "center", padding: 20 },
  loginCard: { backgroundColor: "#fff", padding: 20, borderRadius: 10 },

  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  logo: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    marginBottom: 10,
  },

  loginButton: { backgroundColor: "orange", padding: 12, marginTop: 10 },
  loginButtonText: { color: "#fff", textAlign: "center" },

  signupText: { textAlign: "center", marginTop: 10 },

  foodCard: { padding: 10, marginBottom: 10, backgroundColor: "#eee" },

  addButton: { backgroundColor: "green", padding: 5, marginTop: 5 },
  addButtonText: { color: "#fff", textAlign: "center" },

  cartButton: { backgroundColor: "blue", padding: 12, marginTop: 20 },
  cartButtonText: { color: "#fff", textAlign: "center" },

  cartCard: { flexDirection: "row", justifyContent: "space-between" },

  checkoutButton: { backgroundColor: "orange", padding: 12, marginTop: 20 },
  checkoutText: { color: "#fff", textAlign: "center" },

  placeOrderButton: { backgroundColor: "green", padding: 12, marginTop: 20 },
  placeOrderText: { color: "#fff", textAlign: "center" },

  totalText: { fontSize: 18, marginTop: 10 },

  successContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  successIcon: { fontSize: 60 },
  successTitle: { fontSize: 22, marginTop: 10 },
});