import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

export default function Bai1() {
  return (
    <View style={styles.container}>
        <View style={styles.box}>
            <Image source={require('../assets/images/150.jpg')} resizeMode='cover' style={styles.image}></Image>
            <Text style={styles.username}>Lê Minh Anh</Text>
            <Text style={styles.title}>Software Engineer | Mobile Developer</Text>
        </View>

    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#eff0f2ff', 
        height: 250,
        borderRadius: 8,
        padding: 5,
    },
    box: {
        width: '95%',
        height: '95%',
        backgroundColor: '#fff',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 0,
    },
    image: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#4F46E5',
    },
    username: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 15,
    },
    title: {
        fontSize: 15,
        color: '#949292ff',
        fontStyle: 'italic',
        marginTop: 5,
    }
}); 
