
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BackHeader, EventRow } from '../src/components/UI';
import { EVENTS } from '../src/data/events';
import { COLORS } from '../src/theme';

export default function EventsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING');

  const visible = tab === 'UPCOMING' ? EVENTS : [];

  return (
    <View style={styles.page}>
      <BackHeader
        title="Events"
        onBack={() => router.back()}
        right={
          <View style={styles.headerActions}>
            <Pressable onPress={() => router.push('/search')}>
              <Ionicons name="search" size={23} color={COLORS.ink} />
            </Pressable>
            <Pressable
              onPress={() =>
                setTab(tab === 'UPCOMING' ? 'PAST' : 'UPCOMING')
              }
            >
              <Ionicons
                name="ellipsis-vertical"
                size={22}
                color={COLORS.ink}
              />
            </Pressable>
          </View>
        }
      />

      {/* Tabs */}
      <View style={styles.tabs}>
        <Pressable
          onPress={() => setTab('UPCOMING')}
          style={[
            styles.tab,
            tab === 'UPCOMING' && styles.tabActive,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              tab === 'UPCOMING' && styles.tabTextActive,
            ]}
          >
            UPCOMING
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setTab('PAST')}
          style={[
            styles.tab,
            tab === 'PAST' && styles.tabActive,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              tab === 'PAST' && styles.tabTextActive,
            ]}
          >
            PAST EVENTS
          </Text>
        </Pressable>
      </View>

      {/* Upcoming Events */}
      {tab === 'UPCOMING' ? (
        <ScrollView
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {visible.map((event) => (
            <EventRow
              key={event.id}
              item={event}
              onPress={() =>
                router.push({
                  pathname: '/event-details',
                  params: { id: event.id },
                })
              }
            />
          ))}
        </ScrollView>
      ) : (
        /* Past Events Empty State */
        <View style={styles.emptyContainer}>
          <View style={styles.emptyContent}>
            {/* Calendar illustration */}
            <View style={styles.illustration}>
              <View style={styles.calendar}>
                <View style={styles.calendarTop}>
                  <View style={styles.calendarRingLeft} />
                  <View style={styles.calendarRingRight} />
                </View>

                <View style={styles.calendarGrid}>
                  {Array.from({ length: 12 }).map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.calendarDot,
                        index === 8 && styles.calendarDotActive,
                      ]}
                    />
                  ))}
                </View>
              </View>

              {/* Clock */}
              <View style={styles.clock}>
                <View style={styles.clockHandVertical} />
                <View style={styles.clockHandHorizontal} />
                <View style={styles.clockCenter} />
              </View>
            </View>

            <Text style={styles.emptyTitle}>No Past Event</Text>

            <Text style={styles.emptyText}>
              Your past events will appear here.
            </Text>
          </View>

          {/* Button fixed at bottom */}
          <Pressable
            onPress={() => setTab('UPCOMING')}
            style={styles.explore}
          >
            <Text style={styles.exploreText}>EXPLORE EVENTS</Text>
            <View style={styles.arrowCircle}>
              <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
            </View>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  tabs: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginTop: 15,
    marginBottom: 10,
    backgroundColor: '#F5F5F7',
    borderRadius: 25,
    padding: 4,
    height: 42,
  },

  tab: {
    flex: 1,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabActive: {
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.09,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  tabText: {
    color: '#A3A3AD',
    fontSize: 10,
    fontWeight: '600',
  },

  tabTextActive: {
    color: COLORS.primary,
  },

  list: {
    paddingHorizontal: 22,
    paddingBottom: 30,
  },

  emptyContainer: {
    flex: 1,
    paddingHorizontal: 30,
    paddingBottom: 12,
    justifyContent: 'space-between',
  },

  emptyContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 35,
  },

  illustration: {
    width: 175,
    height: 165,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2FBFD',
    borderRadius: 90,
    marginBottom: 15,
  },

  calendar: {
    width: 98,
    height: 88,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'visible',
    elevation: 3,
    shadowColor: '#5368DB',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  calendarTop: {
    height: 27,
    backgroundColor: '#F64F78',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  calendarRingLeft: {
    width: 9,
    height: 19,
    backgroundColor: '#D9D9FF',
    borderRadius: 5,
    marginTop: -7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  calendarRingRight: {
    width: 9,
    height: 19,
    backgroundColor: '#D9D9FF',
    borderRadius: 5,
    marginTop: -7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 9,
    paddingTop: 9,
    gap: 7,
  },

  calendarDot: {
    width: 10,
    height: 10,
    borderRadius: 3,
    backgroundColor: '#354D91',
  },

  calendarDotActive: {
    backgroundColor: '#9DB6F9',
  },

  clock: {
    position: 'absolute',
    width: 57,
    height: 57,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    borderWidth: 6,
    borderColor: '#55B5F0',
    right: 10,
    bottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  clockHandVertical: {
    position: 'absolute',
    width: 3,
    height: 14,
    backgroundColor: '#42558B',
    top: 8,
    borderRadius: 3,
  },

  clockHandHorizontal: {
    position: 'absolute',
    width: 12,
    height: 3,
    backgroundColor: '#42558B',
    right: 10,
    top: 22,
    borderRadius: 3,
  },

  clockCenter: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#F8C94B',
  },

  emptyTitle: {
    color: '#17172C',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },

  emptyText: {
    color: '#92929E',
    fontSize: 13,
    marginTop: 9,
    textAlign: 'center',
  },

  explore: {
    height: 48,
    backgroundColor: '#5865F2',
    borderRadius: 12,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#5865F2',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  exploreText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  arrowCircle: {
    position: 'absolute',
    right: 12,
    width: 25,
    height: 25,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
