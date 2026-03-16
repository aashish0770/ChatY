import { Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { useAuth } from "@clerk/clerk-expo";

const Profile = () => {
  const { signOut } = useAuth();
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <ScrollView
        className="bg-surface"
        contentInsetAdjustmentBehavior="automatic"
      >
        <Text className="text-foreground p-4 text-2xl font-bold">Profile</Text>

        <Pressable
          className="bg-red-500 px-4 py-2 rounded-lg"
          onPress={() => signOut()}
        >
          <Text>Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
