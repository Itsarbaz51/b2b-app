// screens/UserProfileScreen.js

import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AddUser from "../components/forms/AddUser";
import EditCredentialsModal from "../components/forms/EditCredentialsModal";
import ForgotCredentialsModal from "../components/forms/ForgotCredentialsModal";

export default function UserProfileScreen(props) {
  const {
    userData,
    loading,
    userLoading,
    error,
    success,
    activeTab,
    setActiveTab,
    showProfileModal,
    showPasswordModal,
    showPinModal,
    forgotPasswordMode,
    setShowProfileModal,
    setShowPasswordModal,
    setShowPinModal,
    setForgotPasswordMode,
    handleProfileImageUpdate,
    handleCredentialsUpdateSuccess,
    handleForgotPasswordAndPin,
    onClose,
  } = props;

  if (loading || userLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!userData) {
    return (
      <View>
        <Text>No user data</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ padding: 16 }}>
        {/* Header */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>User Profile</Text>

          {onClose && (
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} />
            </TouchableOpacity>
          )}
        </View>

        {/* Success / Error */}
        {success && <Text style={{ color: "green" }}>{success}</Text>}
        {error && <Text style={{ color: "red" }}>{error}</Text>}

        {/* Tabs */}
        <View style={{ flexDirection: "row", marginVertical: 10 }}>
          <TouchableOpacity onPress={() => setActiveTab("profile")}>
            <Text>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab("credentials")}>
            <Text>Security</Text>
          </TouchableOpacity>
        </View>

        {/* Profile */}
        {activeTab === "profile" && (
          <View>
            <Text>
              {userData.firstName} {userData.lastName}
            </Text>

            <TouchableOpacity onPress={() => setShowProfileModal(true)}>
              <Text>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Credentials */}
        {activeTab === "credentials" && (
          <View>
            <TouchableOpacity onPress={() => setShowPasswordModal(true)}>
              <Text>Change Password</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowPinModal(true)}>
              <Text>Change PIN</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setForgotPasswordMode(true)}>
              <Text>Forgot Password</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Modals */}
      {showProfileModal && (
        <AddUser
          onClose={() => setShowProfileModal(false)}
          editData={userData}
          profileEdit
        />
      )}

      {showPasswordModal && (
        <EditCredentialsModal
          userId={userData.id}
          type="password"
          onClose={() => setShowPasswordModal(false)}
          onSuccess={handleCredentialsUpdateSuccess}
        />
      )}

      {showPinModal && (
        <EditCredentialsModal
          userId={userData.id}
          type="pin"
          onClose={() => setShowPinModal(false)}
          onSuccess={handleCredentialsUpdateSuccess}
        />
      )}

      {forgotPasswordMode && (
        <ForgotCredentialsModal
          setForgotMode={setForgotPasswordMode}
          handleForgotCredentials={handleForgotPasswordAndPin}
          userData={userData}
        />
      )}
    </View>
  );
}
