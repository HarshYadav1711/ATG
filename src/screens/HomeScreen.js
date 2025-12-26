/**
 * HomeScreen
 * Main screen displaying Flickr images in a grid layout
 * 
 * Features:
 * - 2-column grid using FlatList
 * - Instagram-style pull-to-refresh
 * - Shows cached images immediately
 * - Handles offline gracefully
 */

import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, RefreshControl, ActivityIndicator, Platform } from 'react-native';
import { ImageCard } from '../components/ImageCard';
import { useImages } from '../hooks/useImages';

export const HomeScreen = () => {
  const { images, isLoading, isRefreshing, handleRefresh } = useImages();

  const renderImage = useCallback(({ item }) => {
    if (!item || !item.url_s) {
      return null;
    }
    return <ImageCard imageUrl={item.url_s} />;
  }, []);

  const keyExtractor = useCallback((item, index) => {
    return item?.id ? String(item.id) : `image-${index}`;
  }, []);

  // Show loading indicator only on initial load (not when refreshing)
  if (isLoading && images.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={images || []}
        renderItem={renderImage}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#000"
          />
        }
        // Performance optimizations (disable removeClippedSubviews on web)
        removeClippedSubviews={Platform.OS !== 'web'}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContent: {
    padding: 2,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

