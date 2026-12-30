import React from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const ITEMS = [
  {
    id: '1',
    title: 'Hunza Valley Tour',
    category: 'Northern Pakistan',
    price: 'PKR 45,000',
    summary: '5-day guided trip covering Karimabad, Attabad Lake, and Passu Cones.',
  },
  {
    id: '2',
    title: 'Skardu & Basho Meadows',
    category: 'Northern Pakistan',
    price: 'PKR 52,000',
    summary: 'Scenic alpine meadows, Shangrila resort stop, and valley photography.',
  },
  {
    id: '3',
    title: 'Naran Kaghan Escape',
    category: 'KPK',
    price: 'PKR 24,000',
    summary: '3-day weekend itinerary including Saif-ul-Malook and Babusar view.',
  },
  {
    id: '4',
    title: 'Swat & Malam Jabba',
    category: 'KPK',
    price: 'PKR 22,000',
    summary: 'Riverfront stays, chairlift access, and local bazaar exploration.',
  },
  {
    id: '5',
    title: 'Neelum Valley Retreat',
    category: 'AJK',
    price: 'PKR 26,000',
    summary: 'Keran, Sharda, and Arang Kel trek with transport and meals.',
  },
  {
    id: '6',
    title: 'Fairy Meadows Expedition',
    category: 'Gilgit-Baltistan',
    price: 'PKR 48,000',
    summary: 'Jeep track transfer, base camp views of Nanga Parbat, and camping.',
  },
  {
    id: '7',
    title: 'Murree & Patriata Day Trip',
    category: 'Islamabad Region',
    price: 'PKR 6,500',
    summary: 'Single-day pine forest drive and cable car outing from twin cities.',
  },
];

function CatalogScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const numColumns = isLandscape ? 2 : 1;

  const renderItem = ({ item }) => (
    <Pressable
      style={[styles.tile, numColumns === 2 && styles.tileTwoCol]}
      onPress={() => navigation.navigate('ItemDetails', { item })}
    >
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.modeBanner}>
        Orientation: {isLandscape ? 'Landscape (2 Columns)' : 'Portrait (1 Column)'}
      </Text>

      <FlatList
        key={`grid-${numColumns}`}
        data={ITEMS}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={numColumns === 2 ? styles.rowGap : undefined}
        contentContainerStyle={styles.listContent}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
}

function ItemDetailsScreen({ route }) {
  const { item } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.detailCard}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.detailTitle}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.summary}>{item.summary}</Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Catalog">
        <Stack.Screen name="Catalog" component={CatalogScreen} options={{ title: 'Packages' }} />
        <Stack.Screen
          name="ItemDetails"
          component={ItemDetailsScreen}
          options={{ title: 'Package Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  modeBanner: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  listContent: {
    padding: 12,
    gap: 12,
  },
  rowGap: {
    gap: 12,
  },
  tile: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  tileTwoCol: {
    minWidth: 0,
  },
  category: {
    fontSize: 12,
    textTransform: 'uppercase',
    color: '#2563eb',
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f766e',
    marginBottom: 8,
  },
  detailCard: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    gap: 8,
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  summary: {
    fontSize: 16,
    lineHeight: 24,
    color: '#374151',
  },
});