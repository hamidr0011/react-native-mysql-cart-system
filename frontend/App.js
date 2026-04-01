import React, { useEffect, useState } from 'react';
import Constants from 'expo-constants';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View, NativeModules, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SERVER_PORT = '5006';
const scriptURL = NativeModules.SourceCode?.scriptURL || '';
const hostMatch = scriptURL.match(/(?:exp|http|https):\/\/([^:\/]+)(?::\d+)?/);
const hostUri = Constants.expoConfig?.hostUri || '';
const hostFromExpo = hostUri ? hostUri.split(':')[0] : '';
const rawHost = hostFromExpo || hostMatch?.[1] || 'localhost';
const isLoopback = rawHost === 'localhost' || rawHost === '127.0.0.1';
const host = isLoopback ? (Platform.OS === 'android' ? '10.0.2.2' : 'localhost') : rawHost;
const BASE_URL = `http://${host}:${SERVER_PORT}`;

export default function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${BASE_URL}/product/1`).then((r) => r.json()).then(setProduct).finally(() => setLoading(false));
  }, []);

  const addToCart = async () => {
    const oldCart = JSON.parse((await AsyncStorage.getItem('cart')) || '[]');
    oldCart.push(product);
    await AsyncStorage.setItem('cart', JSON.stringify(oldCart));
    setMessage('Added to cart');
  };

  if (loading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.stateContainer}>
          <ActivityIndicator size="large" color="#0B57D0" />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Product Details</Text>
          <Image source={{ uri: product.image }} style={styles.image} />
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Pressable style={styles.button} onPress={addToCart}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </Pressable>
          {message ? <Text style={styles.msg}>{message}</Text> : null}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF3FA', justifyContent: 'center', padding: 16 },
  stateContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF3FA' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    shadowColor: '#10203C',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  sectionLabel: { color: '#5F7597', fontSize: 12, fontWeight: '700', marginBottom: 10, letterSpacing: 0.3 },
  image: { width: '100%', height: 230, borderRadius: 18, backgroundColor: '#DDE7F6' },
  title: { marginTop: 12, fontSize: 24, fontWeight: '800', color: '#10213E' },
  price: { marginTop: 6, color: '#0B57D0', fontSize: 22, fontWeight: '800' },
  description: { marginTop: 10, color: '#4D617F', lineHeight: 21 },
  button: { marginTop: 16, backgroundColor: '#0B57D0', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '800', letterSpacing: 0.2 },
  msg: { marginTop: 10, color: '#1E8E3E', fontWeight: '700' },
});


