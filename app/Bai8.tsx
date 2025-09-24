import React from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'

export default function Bai8() {
  return (
    <>
        <ScrollView>
            <Image
                source={{ uri: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&q=80"}}
                style={styles.image}
                resizeMode="cover"
            />
            <Text style={styles.title}>React Native: Xây dựng ứng dụng di động đa nền tảng</Text>

            <View style={styles.authorRow}>
                <Image 
                    source={{uri: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'}}
                    style={styles.avatar}   
                    resizeMode='cover'
                />
                <View>
                    <Text style={styles.authorName}>Sơn Nguyễn</Text>
                    <Text style={styles.date}>Đăng ngày: 07/09/2025</Text>
                </View>
            </View>
            <View style={styles.straightLine}></View>
            <Text style={styles.content}>
                React Native đã cách mạng hóa lĩnh vực phát triển ứng dụng di động bằng cách cho phép
                các nhà phát triển xây dựng các ứng dụng gốc cho cả iOS và Android từ một cơ sở mã duy
                nhất. Được phát triển bởi Facebook, framework này sử dụng thư viện React, một trong những
                thư viện JavaScript phổ biến nhất để xây dựng giao diện người dùng.
            </Text>
        </ScrollView>

    </>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    image: {
        width: '100%',
        height: 270,
    },
    title: {
        fontSize: 23,
        fontWeight: 'medium',
        padding: 25
    },
    authorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 12,
        marginBottom: 16,
        marginLeft: 25,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
    },
        authorName: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    date: {
        color: '#666',
        fontSize: 12,
    },
    straightLine: {
        height: 1, 
        backgroundColor: '#eee', 
        marginHorizontal: 12, 
        marginBottom: 30
    },
    content: {
        fontSize: 16,
        lineHeight: 22,
        marginHorizontal: 12,
        textAlign: 'justify',
    },
});
