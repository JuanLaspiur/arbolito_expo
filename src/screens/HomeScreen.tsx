import { View, StyleSheet } from 'react-native';
import { Colors } from '../utils/colors';
import Header from '../components/layout/Header';
import SearchInput from '../components/ui/SearchInput';
import { useState } from 'react';
import TreeList from '../components/cards/trees/TreeList';
import treesData from '../api/tree-harcode.data.json';
import { Tree } from '../types/tree';

export default function HomeScreen() {
    const [searchInput, setSearchInput] = useState('');

    const filteredTrees: Tree[] = treesData.filter((tree) =>
        tree.name.toLowerCase().includes(searchInput.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <Header />
            <View style={styles.contentWrapper}>
                <SearchInput
                    placeholder="Buscar árbol..."
                    value={searchInput}
                    onChangeText={setSearchInput}
                />
                <TreeList trees={filteredTrees} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    contentWrapper: {
        flex: 1,
        padding: 16,
    },
});
