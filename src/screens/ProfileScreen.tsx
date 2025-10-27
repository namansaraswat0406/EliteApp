import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !phone || !date || !time) {
      Alert.alert("Missing Details", "Please fill all the fields to book your appointment.");
      return;
    }
    Alert.alert("Appointment Booked ✅", `Your eye test is scheduled for ${date} at ${time}`);
  };

  return (
    <ScreenWrapper>
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Book Your Eye Check-up 👁️</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        placeholder="Enter your name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        placeholder="Enter your email"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        placeholder="Enter your phone"
        style={styles.input}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      <Text style={styles.label}>Preferred Date</Text>
      <TextInput
        placeholder="YYYY-MM-DD"
        style={styles.input}
        value={date}
        onChangeText={setDate}
      />

      <Text style={styles.label}>Preferred Time</Text>
      <TextInput
        placeholder="e.g. 10:30 AM"
        style={styles.input}
        value={time}
        onChangeText={setTime}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Book Appointment</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          📍 Visit our main branch: Elite Vision Care, MG Road, Gurgaon.
        </Text>
        <Text style={styles.infoText}>📞 Contact: +91 98765 43210</Text>
        <Text style={styles.infoText}>🕐 Timings: 9:30 AM – 7:00 PM (Mon–Sat)</Text>
      </View>
    </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#003366",
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: "#003366",
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#B0C4DE",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    backgroundColor: "#F8FAFF",
    color: "#003366",
  },
  button: {
    backgroundColor: "#003366",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  infoBox: {
    backgroundColor: "#E8F1FF",
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
  },
  infoText: {
    color: "#003366",
    fontSize: 14,
    marginBottom: 6,
  },
});
