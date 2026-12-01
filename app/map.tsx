
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';

import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  Region,
} from 'react-native-maps';

import * as Location from 'expo-location';
import { Ionicons, Feather } from '@expo/vector-icons';

type Category = 'All' | 'Sports' | 'Music' | 'Food';

type EventItem = {
  id: number;
  title: string;
  category: Exclude<Category, 'All'>;
  latitude: number;
  longitude: number;
  date: string;
  location: string;
  image: string;
};

const DEFAULT_REGION: Region = {
  latitude: 16.0544,
  longitude: 108.2022,
  latitudeDelta: 0.025,
  longitudeDelta: 0.025,
};

// Dữ liệu sự kiện mẫu.
// Sau này thay bằng dữ liệu lấy từ API.
const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Music Festival Da Nang',
    category: 'Music',
    latitude: 16.061,
    longitude: 108.214,
    date: 'Wed, Apr 28 · 5:30 PM',
    location: 'Dragon Bridge · Da Nang',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400',
  },
  {
    id: 2,
    title: 'Food Festival',
    category: 'Food',
    latitude: 16.049,
    longitude: 108.209,
    date: 'Thu, Apr 29 · 6:00 PM',
    location: 'Han Market · Da Nang',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
  },
  {
    id: 3,
    title: 'Football Tournament',
    category: 'Sports',
    latitude: 16.070,
    longitude: 108.194,
    date: 'Fri, Apr 30 · 4:00 PM',
    location: 'Da Nang Stadium',
    image:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400',
  },
  {
    id: 4,
    title: 'Live Music Night',
    category: 'Music',
    latitude: 16.045,
    longitude: 108.196,
    date: 'Sat, May 01 · 7:00 PM',
    location: 'My Khe Beach · Da Nang',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400',
  },
];

const CATEGORIES: {
  name: Category;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}[] = [
  { name: 'All', icon: 'compass', color: '#64748B' },
  { name: 'Sports', icon: 'football', color: '#EF5350' },
  { name: 'Music', icon: 'musical-notes', color: '#6475ED' },
  { name: 'Food', icon: 'restaurant', color: '#27C99A' },
];

const CATEGORY_COLORS: Record<string, string> = {
  Sports: '#EF5350',
  Music: '#6475ED',
  Food: '#27C99A',
};

export default function MapScreen() {
  const mapRef = useRef<MapView>(null);

  const [region, setRegion] = useState<Region>(DEFAULT_REGION);
  const [currentLocation, setCurrentLocation] =
    useState<Location.LocationObjectCoords | null>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<Category>('All');

  const [selectedEvent, setSelectedEvent] =
    useState<EventItem>(EVENTS[0]);

  const [search, setSearch] = useState('');
  const [locationLoading, setLocationLoading] = useState(true);
  const [locationError, setLocationError] = useState('');

  // Theo dõi GPS theo thời gian thực
  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let mounted = true;

    const startTracking = async () => {
      try {
        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
          if (mounted) {
            setLocationError('Bạn chưa cấp quyền truy cập vị trí');
            setLocationLoading(false);
          }
          return;
        }

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        if (!mounted) return;

        setCurrentLocation(location.coords);

        const newRegion: Region = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        };

        setRegion(newRegion);
        mapRef.current?.animateToRegion(newRegion, 1000);

        setLocationLoading(false);

        // Cập nhật vị trí mỗi khi GPS nhận được thay đổi
        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 3000,
            distanceInterval: 5,
          },
          (newLocation) => {
            if (!mounted) return;
            setCurrentLocation(newLocation.coords);
          }
        );
      } catch (error) {
        console.log('GPS error:', error);
        if (mounted) {
          setLocationError('Không thể lấy vị trí hiện tại');
          setLocationLoading(false);
        }
      }
    };

    startTracking();

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  // Lọc sự kiện
  const filteredEvents = EVENTS.filter((event) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      event.category === selectedCategory;

    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Chọn sự kiện trên bản đồ
  const handleSelectEvent = (event: EventItem) => {
    setSelectedEvent(event);

    mapRef.current?.animateToRegion(
      {
        latitude: event.latitude,
        longitude: event.longitude,
        latitudeDelta: 0.012,
        longitudeDelta: 0.012,
      },
      600
    );
  };

  // Quay lại vị trí hiện tại
  const goToMyLocation = () => {
    if (!currentLocation) return;

    mapRef.current?.animateToRegion(
      {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.012,
        longitudeDelta: 0.012,
      },
      800
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* MAP */}
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={
          Platform.OS === 'android'
            ? PROVIDER_GOOGLE
            : undefined
        }
        initialRegion={region}
        customMapStyle={mapStyle}
        showsUserLocation={true}
        showsMyLocationButton={false}
        showsCompass={false}
        toolbarEnabled={false}
        onRegionChangeComplete={setRegion}
      >
        {filteredEvents.map((event) => (
          <Marker
            key={event.id}
            coordinate={{
              latitude: event.latitude,
              longitude: event.longitude,
            }}
            onPress={() => handleSelectEvent(event)}
            tracksViewChanges={false}
          >
            <View
              style={[
                styles.marker,
                {
                  backgroundColor:
                    CATEGORY_COLORS[event.category],
                },
                selectedEvent.id === event.id &&
                  styles.selectedMarker,
              ]}
            >
              <Ionicons
                name={
                  event.category === 'Music'
                    ? 'musical-notes'
                    : event.category === 'Food'
                    ? 'restaurant'
                    : 'football'
                }
                size={19}
                color="#FFFFFF"
              />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* TOP SEARCH */}
      <View style={styles.topContainer}>
        <View style={styles.searchBar}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="chevron-back" size={22} color="#333" />
          </TouchableOpacity>

          <TextInput
            style={styles.searchInput}
            placeholder="Find for food or restaurant..."
            placeholderTextColor="#A0A0A0"
            value={search}
            onChangeText={setSearch}
          />

          <TouchableOpacity style={styles.searchButton}>
            <Feather name="crosshair" size={21} color="#6575E9" />
          </TouchableOpacity>
        </View>

        {/* CATEGORY FILTER */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {CATEGORIES.map((category) => {
            const active =
              selectedCategory === category.name;

            return (
              <TouchableOpacity
                key={category.name}
                style={[
                  styles.categoryChip,
                  active && styles.activeCategory,
                ]}
                onPress={() => {
                  setSelectedCategory(category.name);

                  const first = EVENTS.find(
                    (e) =>
                      category.name === 'All' ||
                      e.category === category.name
                  );

                  if (first) setSelectedEvent(first);
                }}
              >
                <Ionicons
                  name={category.icon}
                  size={17}
                  color={category.color}
                />

                <Text
                  style={[
                    styles.categoryText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* GPS STATUS */}
      {locationLoading && (
        <View style={styles.gpsStatus}>
          <ActivityIndicator color="#6575E9" size="small" />
          <Text style={styles.gpsText}>
            Getting your location...
          </Text>
        </View>
      )}

      {!!locationError && (
        <View style={styles.gpsError}>
          <Text style={styles.gpsText}>{locationError}</Text>
        </View>
      )}

      {/* MY LOCATION BUTTON */}
      <TouchableOpacity
        style={styles.myLocationButton}
        onPress={goToMyLocation}
      >
        <Ionicons name="navigate" size={22} color="#6575E9" />
      </TouchableOpacity>

      {/* EVENT CARD */}
      {filteredEvents.length > 0 ? (
        <View style={styles.eventCard}>
          <TouchableOpacity
            style={styles.eventContent}
            onPress={() => handleSelectEvent(selectedEvent)}
          >
            <Image
              source={{ uri: selectedEvent.image }}
              style={styles.eventImage}
            />

            <View style={styles.eventInfo}>
              <Text style={styles.eventDate}>
                {selectedEvent.date}
              </Text>

              <Text
                style={styles.eventTitle}
                numberOfLines={2}
              >
                {selectedEvent.title}
              </Text>

              <View style={styles.locationRow}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color="#999"
                />
                <Text
                  style={styles.locationText}
                  numberOfLines={1}
                >
                  {selectedEvent.location}
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bookmarkButton}>
            <Ionicons
              name="bookmark"
              size={19}
              color="#E45E69"
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            No events found
          </Text>
        </View>
      )}
    </View>
  );
}

// Bản đồ sáng, gần giống thiết kế mẫu
const mapStyle = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#F4F5F5' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#999999' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#FFFFFF' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#FFFFFF' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#E9EFF0' }],
  },
  {
    featureType: 'poi',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'transit',
    stylers: [{ visibility: 'off' }],
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5F5',
  },
  map: {
    ...StyleSheet.absoluteFill,
  },
  topContainer: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 42 : 55,
    left: 15,
    right: 15,
  },
  searchBar: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  backButton: {
    padding: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#333',
    paddingHorizontal: 10,
  },
  searchButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#EEEEEE',
  },
  categoryContainer: {
    paddingVertical: 12,
    gap: 8,
  },
  categoryChip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 13,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    elevation: 3,
  },
  activeCategory: {
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  categoryText: {
    color: '#555',
    fontSize: 12,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#333',
  },
  marker: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    elevation: 5,
  },
  selectedMarker: {
    transform: [{ scale: 1.15 }],
    borderColor: '#FFFFFF',
  },
  gpsStatus: {
    position: 'absolute',
    top: 145,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 9,
    elevation: 3,
  },
  gpsText: {
    fontSize: 12,
    color: '#555',
  },
  gpsError: {
    position: 'absolute',
    top: 145,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 10,
  },
  myLocationButton: {
    position: 'absolute',
    right: 22,
    bottom: 190,
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  eventCard: {
    position: 'absolute',
    bottom: 20,
    left: 15,
    right: 15,
    height: 112,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    flexDirection: 'row',
    padding: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  eventContent: {
    flex: 1,
    flexDirection: 'row',
  },
  eventImage: {
    width: 82,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#F5E7E5',
  },
  eventInfo: {
    flex: 1,
    paddingLeft: 11,
    paddingTop: 3,
    justifyContent: 'center',
  },
  eventDate: {
    color: '#6575E9',
    fontSize: 10,
    marginBottom: 4,
  },
  eventTitle: {
    color: '#252525',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  locationText: {
    color: '#999',
    fontSize: 10,
    flex: 1,
  },
  bookmarkButton: {
    paddingHorizontal: 5,
    paddingTop: 2,
  },
  emptyCard: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 15,
    alignItems: 'center',
  },
  emptyText: {
    color: '#888',
    fontSize: 14,
  },
});
