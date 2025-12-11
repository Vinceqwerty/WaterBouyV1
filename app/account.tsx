import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface UserData {
  id?: string;
  first_name?: string;
  last_name?: string;
  name?: string;
  email?: string;
  id_number?: string;
  department?: {
    id: number;
    name: string;
    code: string;
  };
}

export default function Account() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userDataStr = await AsyncStorage.getItem('userData');
      if (userDataStr) {
        const user = JSON.parse(userDataStr);
        setUserData(user);
      }
    } catch (error) {
      console.log('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFullName = () => {
    if (!userData) return 'User';
    const fullName = `${userData.first_name || ''} ${userData.last_name || ''}`.trim();
    return fullName || userData.name || 'User';
  };

  const getEmail = () => {
    return userData?.email || 'user@ecobouy.com';
  };

  const getUsername = () => {
    if (!userData) return 'user';
    return userData.email?.split('@')[0] || 'user';
  };

  const user = {
    profilePicture: "https://via.placeholder.com/100",
    fullName: getFullName(),
    username: getUsername(),
    email: getEmail(),
    phone: "+63 912 345 6789",
    address: "Barra Dike, Cagayan de Oro City, Philippines",
    idNumber: userData?.id_number || "N/A",
    department: userData?.department?.name || "N/A",
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#1D4ED8" />
        <Text style={{ marginTop: 16, fontSize: 16, color: '#666' }}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Profile</Text>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image source={{ uri: user.profilePicture }} style={styles.profileImage} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>{user.fullName}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Username</Text>
          <Text style={styles.value}>{user.username}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{user.phone}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>ID Number</Text>
          <Text style={styles.value}>{user.idNumber}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Department</Text>
          <Text style={styles.value}>{user.department}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>{user.address}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, backgroundColor: "#f2f4f8" },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 30 },
  headerTitle: { fontSize: 24, fontWeight: "bold", marginLeft: 15, color: "#1D4ED8" },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    elevation: 5,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginBottom: 25,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: { fontSize: 16, fontWeight: "600", color: "#333" },
  value: { fontSize: 16, color: "#666", maxWidth: "60%", textAlign: "right" },
});
