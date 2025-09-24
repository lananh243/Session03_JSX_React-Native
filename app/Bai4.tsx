import { COLORS, CONTAINER_STYLES, FONT_SIZES, SPACING } from '@/styles/GlobalStyles'
import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native'

export default function Bai4() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  return (
    <View style={CONTAINER_STYLES.container}>
      <Image
        source={{
          uri: 'https://rikkei.edu.vn/wp-content/uploads/2024/12/logo-rikkei2.png',
        }}
        style={styles.logo}
        resizeMode="contain"
      />

      <TextInput
        style={styles.input}
        placeholder="Tên đăng nhập"
        value={username}
        onChangeText={setUsername}
        placeholderTextColor={COLORS.secondary}
      />

      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor={COLORS.secondary}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Đăng nhập</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({

  logo: {
    width: 300,
    height: 110,
    marginBottom: SPACING.lg,
  },
  input: {
    width: '90%',
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.white,
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
  },
  button: {
    width: '90%',
    height: 50,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
  },
})
