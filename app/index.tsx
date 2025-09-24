import React from 'react'
import { ScrollView, StyleSheet, Text } from 'react-native'
import Bai2 from './Bai2';
import Bai1 from './Bai1';
import Bai3 from './Bai3';
import Bai4 from './Bai4';
import Bai5 from './Bai5';
import Bai6 from './Bai6';
import Bai8 from './Bai8';


export default function HomePage() {
  return (
    <>
        <ScrollView style={styles.container}>
          <Text style={styles.title}>Bài 1</Text>
            <Bai1/>
            <Text style={styles.title}>Bài 2</Text>
            <Bai2/>
            <Text style={styles.title}>Bài 3</Text>
            <Bai3/>
            <Text style={styles.title}>Bài 4</Text>
            <Bai4/>
            <Text style={styles.title}>Bài 5</Text>
            <Bai5/>
            <Text style={styles.title}>Bài 6</Text>
            <Bai6/>
            <Text style={styles.title}>Bài 8</Text>
            <Bai8/>
        </ScrollView>
    </>
  )
}


const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: "#fff",
      marginTop: 20,
  },
  title: {
      fontSize: 18,
      fontWeight: "bold",
      textAlign: "center",
      marginVertical: 12,
  },
});
