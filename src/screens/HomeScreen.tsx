import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../utils/colors';
import Header from '../components/layout/Header';
import SearchInput from '../components/ui/SearchInput';
import { useState } from 'react';

export default function HomeScreen() {
    const [searchImput, setSearchInput] = useState('')
    return (
        <View style={styles.container}>
            <Header />
            <View style={styles.contentWrapper}>
                <SearchInput
                    placeholder='Buscar árbol...'
                    value={searchImput}
                    onChangeText={setSearchInput}
                />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    title: {
        color: Colors.text,
        fontSize: 20,
        marginBottom: 16,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    }, 
    contentWrapper: {
        padding: 16, 
    },
});
