import { Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // Best practice for Expo/RN
import React from "react";

const ChatsTab = () => {
  return (
    // We use bg-surface-dark here to make the status bar area look seamless
    <SafeAreaView className="flex-1 bg-surface">
      <ScrollView
        className="bg-surface"
        contentInsetAdjustmentBehavior="automatic"
      >
        <Text className="text-foreground p-4 text-2xl font-bold">Messages</Text>

        <Text className="text-muted-foreground px-4">No recent chats yet.</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChatsTab;
