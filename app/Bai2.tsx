import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

export default function Bai2() {
  return (
    <>
      <View style={styles.container1}>
        <Text style={styles.text1}>Lần 1: Sắp xếp dọc (column)</Text>
        <Pressable style={styles.box1}></Pressable>
        <Pressable style={styles.box2}></Pressable>
        <Pressable style={styles.box3}></Pressable>
        <Pressable style={styles.box4}></Pressable>
        <Pressable style={styles.box5}></Pressable>
      </View>

      <View style={styles.container2}>
        <Text style={styles.text1}>Lần 2: Sắp xếp ngang (row)</Text>
        <View style={styles.row}>
          <Pressable style={styles.box1}></Pressable>
          <Pressable style={styles.box2}></Pressable>
          <Pressable style={styles.box3}></Pressable>
          <Pressable style={styles.box4}></Pressable>
          <Pressable style={styles.box5}></Pressable>
        </View>
      </View>

      <View style={styles.container3}>
        <Text style={styles.text1}>Lần 3: Sắp xếp dạng lưới (wrap)</Text>
        <View style={styles.wrap}>
          <Pressable style={styles.box1}></Pressable>
          <Pressable style={styles.box2}></Pressable>
          <Pressable style={styles.box3}></Pressable>
          <Pressable style={styles.box4}></Pressable>
          <Pressable style={styles.box5}></Pressable>
        </View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  text1: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center',
  },

  container1: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    height: 400,
  },

  container2: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'space-evenly',
  },

  container3: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 20,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap', 
    justifyContent: 'space-around',
  },

  box1: {
    height: 40,
    width: 100,
    borderRadius: 8,
    backgroundColor: '#EF4444',
    margin: 8,
  },
  box2: {
    height: 50,
    width: 80,
    borderRadius: 8,
    backgroundColor: '#F97316',
    margin: 8,
  },
  box3: {
    height: 60,
    width: 120,
    borderRadius: 8,
    backgroundColor: '#22C55E',
    margin: 8,
  },
  box4: {
    height: 30,
    width: 90,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    margin: 8,
  },
  box5: {
    height: 55,
    width: 110,
    borderRadius: 8,
    backgroundColor: '#8B5CF6',
    margin: 8,
  },
})
