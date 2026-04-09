import React, { useState } from 'react';
import { 
  Text, 
  View, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Image,
  Dimensions,
  StatusBar
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function App() {
  // --- STATE ---
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [bgColor, setBgColor] = useState('#000000');
  const [showJumpscare, setShowJumpscare] = useState(false);

  // --- LOGIC: COUNTER ---
  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => {
    if (count > 0) setCount(count - 1); // Validasi: Angka tidak boleh < 0
  };

  // --- LOGIC: TOGGLE BACKGROUND (Banyak Pilihan) ---
  const toggleBgColor = () => {
    const horrorPalette = [
      '#000000', '#1a1a1a', '#2d0a0a', '#0a140a', 
      '#0a0a1a', '#1c0f00', '#210029'
    ];
    const randomIndex = Math.floor(Math.random() * horrorPalette.length);
    setBgColor(horrorPalette[randomIndex]);
  };

  // --- LOGIC: JUMPSCARE ---
  const triggerJumpscare = () => {
    if (name.trim().length > 0) {
      setShowJumpscare(true);
      // Hantu muncul selama 2.5 detik
      setTimeout(() => {
        setShowJumpscare(false);
      }, 2500);
    } else {
      alert("Sebutkan namamu dulu...");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <StatusBar barStyle="light-content" />
      
      <Text style={styles.title}>DASHBOARD MISTIS</Text>

      {/* 1. COUNTER SYSTEM */}
      <View style={styles.card}>
        <Text style={styles.label}>🔢 SOUL COUNTER</Text>
        <Text style={styles.counterText}>{count}</Text>
        <View style={styles.row}>
          <TouchableOpacity style={styles.btnMinus} onPress={handleDecrement}>
            <Text style={styles.btnText}>-</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnPlus} onPress={handleIncrement}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>
        {count === 0 && <Text style={styles.warningText}>Jiwa kosong...</Text>}
      </View>

      {/* 2. GREETING FORM */}
      <View style={styles.card}>
        <Text style={styles.label}>👋 GHOSTLY GREETING</Text>
        <TextInput
          style={styles.input}
          placeholder="Siapa namamu?"
          placeholderTextColor="#444"
          value={name}
          onChangeText={(text) => setName(text)}
        />
        <Text style={styles.greetingText}>
          {name ? `Aku mengawasimu, ${name}...` : 'Ketik namamu jika berani'}
        </Text>
        
        <TouchableOpacity style={styles.btnScary} onPress={triggerJumpscare}>
          <Text style={styles.btnTextWhite}>PANGGIL DIA 👻</Text>
        </TouchableOpacity>
      </View>

      {/* 3. TOGGLE COLOR */}
      <TouchableOpacity style={styles.btnToggle} onPress={toggleBgColor}>
        <Text style={styles.btnTextWhite}>GANTI NUANSA KEGELAPAN</Text>
      </TouchableOpacity>

      {/* --- OVERLAY JUMPSCARE (PERBAIKAN LAYER HP) --- */}
      {showJumpscare && (
        <View style={styles.jumpscareOverlay}>
          <Image 
            source={{ uri: 'https://i.pinimg.com/736x/d2/96/62/d29662e0fd47128da5e5c494d5c6220d.jpg' }} 
            style={styles.ghostImage}
            resizeMode="cover" 
          />
        </View>
      )}

    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#8e0000',
    fontFamily: 'serif',
  },
  card: {
    width: '100%',
    backgroundColor: '#0d0d0d',
    borderRadius: 15,
    padding: 25,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#222',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  counterText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff',
  },
  row: {
    flexDirection: 'row',
    gap: 30,
    marginTop: 10,
  },
  btnPlus: {
    backgroundColor: '#1a1a1a',
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#333',
  },
  btnMinus: {
    backgroundColor: '#1a1a1a',
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#333',
  },
  btnText: {
    fontSize: 28,
    color: '#8e0000',
    fontWeight: 'bold',
  },
  warningText: {
    color: '#444',
    fontSize: 10,
    marginTop: 10,
  },
  input: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    color: '#fff',
    padding: 10,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  greetingText: {
    fontSize: 16,
    color: '#8e0000',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  btnScary: {
    backgroundColor: '#600',
    paddingVertical: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  btnToggle: {
    marginTop: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 30,
  },
  btnTextWhite: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  // PERBAIKAN UTAMA: Agar muncul di depan HP
  jumpscareOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
    zIndex: 9999,      // Menarik ke depan di semua sistem
    elevation: 9999,   // Menarik ke depan khusus di Android
    justifyContent: 'center',
    alignItems: 'center',
  },
  ghostImage: {
    width: width,
    height: height,
  },
});