import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  StatusBar, 
  Dimensions, 
  SafeAreaView 
} from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* BACKGROUND DECORATION */}
      <View style={[styles.glowBall, { top: -60, left: -60, backgroundColor: '#6366F1' }]} />
      <View style={[styles.glowBall, { bottom: -60, right: -60, backgroundColor: '#F43F5E' }]} />

      <View style={styles.mainWrapper}>
        
        {/* HEADER SECTION: USER INFO */}
        <View style={styles.userCard}>
          <View style={styles.photoContainer}>
            <View style={styles.imageRing}>
              <Image 
                source={{ uri: "https://github.com/riskensitorus/test1/blob/main/WhatsApp%20Image%202024-12-09%20at%2008.59.30%20(1).jpg?raw=true" }} 
                style={styles.profilePic} 
              />
            </View>
            <View style={styles.activeIndicator} />
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.badgeText}>OFFICIAL STUDENT</Text>
            <Text style={styles.userName}>Risken Sitorus</Text>
            <Text style={styles.userSub}>Sistem Informasi • 2024</Text>
          </View>
        </View>

        {/* STATS SECTION */}
        <View style={styles.gridRow}>
          <View style={styles.statTile}>
            <Text style={styles.tileLabel}>STUDENT ID</Text>
            <Text style={styles.tileValue}>243303621292</Text>
          </View>
          
          <View style={[styles.statTile, { borderColor: '#6366F1' }]}>
            <Text style={[styles.tileLabel, { color: '#818CF8' }]}>UNIVERSITAS</Text>
            <Text style={styles.tileValue}>UNPRI</Text>
          </View>
        </View>

        {/* MESSAGE SECTION */}
        <View style={styles.messageBox}>
          <View style={styles.messageHeader}>
            <View style={styles.accentLine} />
            <Text style={styles.messageTitle}>MOTIVASI UNTUK MAHASISWA</Text>
          </View>
          
          <Text style={styles.messageText}>
            "Kuliah memang melelahkan, tapi lebih lelah lagi orang tua yang mencari biaya agar kamu bisa duduk di sana. Jangan menyerah hanya karena satu tugas yang sulit."
          </Text>
          
          <View style={styles.messageFooter}>
            <View style={styles.divider} />
            <Text style={styles.emojiGroup}>❤️ ✨ 🙏</Text>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  glowBall: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    opacity: 0.12,
  },
  mainWrapper: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    padding: 24,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 16,
  },
  photoContainer: {
    position: 'relative',
  },
  imageRing: {
    padding: 4,
    borderRadius: 28,
    backgroundColor: '#6366F1',
  },
  profilePic: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: '#1E293B',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: '#0F172A',
  },
  textContainer: {
    marginLeft: 20,
    flex: 1,
  },
  badgeText: {
    color: '#22C55E',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  userName: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  userSub: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 2,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statTile: {
    width: '48%',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  tileLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  tileValue: {
    color: '#F1F5F9',
    fontSize: 14,
    fontWeight: '700',
  },
  messageBox: {
    backgroundColor: 'rgba(244, 63, 94, 0.06)',
    padding: 28,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.15)',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  accentLine: {
    width: 4,
    height: 16,
    backgroundColor: '#F43F5E',
    borderRadius: 2,
    marginRight: 10,
  },
  messageTitle: {
    color: '#F43F5E',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  messageText: {
    color: '#CBD5E1',
    fontSize: 16,
    lineHeight: 26,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  messageFooter: {
    marginTop: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
    width: '100%',
    marginBottom: 12,
  },
  emojiGroup: {
    textAlign: 'right',
    fontSize: 16,
    opacity: 0.8,
  },
});