import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GalleryItems = [
  { id: 1, title: 'Karácsonyfa1', source: require('../../assets/images/christmas/20261209_121655.jpg') },
  { id: 2, title: 'Karácsonyfa2', source: require('../../assets/images/christmas/20261209_121713.jpg') },
  { id: 3, title: 'Karácsonyfa3', source: require('../../assets/images/christmas/20261209_122549.jpg') },
  { id: 4, title: 'Karácsonyfa4', source: require('../../assets/images/christmas/20261209_125446.jpg') },
];

export default function ImageGalleryScreen() {
  const { width } = useWindowDimensions();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: isDark ? '#000000' : '#ffffff' }}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: isDark ? '#000000' : '#ffffff' },
        ]}
      >
        <Text style={[styles.title, { color: isDark ? '#ffffff' : '#000000' }]}>
          Képgaléria
        </Text>

        <FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={GalleryItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{ width, flex: 1 }}>
              <Text
                style={{
                  color: isDark ? '#ffffff' : '#000000',
                  fontSize: 18,
                  fontWeight: '700',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                }}
              >
                {item.title}
              </Text>
              <Image
                source={item.source}
                style={{ width, flex: 1 }}
                resizeMode="cover"
              />
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
});