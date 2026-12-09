import { useState } from 'react';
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
  { id: 1, title: 'Karácsonyfa díszítése 1', source: require('../../assets/images/christmas/20261209_121655.jpg') },
  { id: 2, title: 'Karácsonyfa díszítése 2', source: require('../../assets/images/christmas/20261209_121713.jpg') },
  { id: 3, title: 'Karácsonyfa díszítése 3', source: require('../../assets/images/christmas/20261209_122549.jpg') },
  { id: 4, title: 'Karácsonyfa díszítése 4', source: require('../../assets/images/christmas/20261209_125446.jpg') },
];

export default function ImageGalleryScreen() {
  const { width } = useWindowDimensions();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScrollEnd = (event: { nativeEvent: { contentOffset: { x: number } } }) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setActiveIndex(Math.max(0, Math.min(index, GalleryItems.length - 1)));
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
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
          initialNumToRender={2}
          maxToRenderPerBatch={2}
          windowSize={5}
          removeClippedSubviews={false}
          data={GalleryItems}
          keyExtractor={(item) => item.id.toString()}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          onMomentumScrollEnd={handleScrollEnd}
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
                fadeDuration={0}
              />
            </View>
          )}
        />

        {/* Alsó jelzősáv */}
        <View
          style={[
            styles.bottomBar,
            {
              backgroundColor: isDark ? '#111827' : '#F3F4F6',
              borderTopColor: isDark ? '#1F2937' : '#E5E7EB',
            },
          ]}
        >
          <Text
            style={[
              styles.counterText,
              { color: isDark ? '#F9FAFB' : '#111827' },
            ]}
          >
            {activeIndex + 1} / {GalleryItems.length}
          </Text>

          <View style={styles.dotsRow}>
            {GalleryItems.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.dot,
                    {
                      width: isActive ? 20 : 8,
                      backgroundColor: isActive
                        ? '#2563EB'
                        : isDark
                          ? '#4B5563'
                          : '#CBD5E1',
                    },
                  ]}
                />
              );
            })}
          </View>
        </View>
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
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    gap: 8,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});