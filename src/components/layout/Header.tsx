import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../utils/colors';
import { Ionicons } from '@expo/vector-icons';



export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ArbolitoApp</Text>
      <View style={styles.iconContainer}>
        <Ionicons name="notifications-outline" size={30} color="black" />
        <Ionicons name="mail-outline" size={30} color="black" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 35,
    paddingBottom:10,
    paddingHorizontal:20,
    flexDirection: 'row', 
    alignItems:'center',
    justifyContent:'space-between',
    backgroundColor:Colors.backgroundSecondary
  },
  title: {
    fontSize: 24,
    fontWeight: '500',
  },
  iconContainer: {
    flexDirection: 'row',   // Para que los íconos estén en fila
    gap: 20,                // Espaciado entre ellos (solo RN 0.71+)
    marginTop: 10,
  },
});
