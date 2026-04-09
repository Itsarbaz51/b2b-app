// hooks/useUserProfile.js

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfileImage } from "../redux/slices/userSlice";
import { logout, passwordReset } from "../redux/slices/authSlice";

export default function useUserProfile(onClose) {
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);

  const { currentUser, isLoading: userLoading } = useSelector(
    (state) => state.users
  );
  const { currentUser: authUser } = useSelector((state) => state.auth);

  const userData = currentUser || authUser;

  const handleProfileImageUpdate = async (file) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("profileImage", file);

      await dispatch(updateUserProfileImage(userData.id, formData));
      setSuccess("Profile image updated successfully!");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCredentialsUpdateSuccess = () => {
    setSuccess("Credentials updated successfully!");
    setShowPasswordModal(false);
    setShowPinModal(false);

    setTimeout(() => dispatch(logout()), 1000);
  };

  const handleForgotPasswordAndPin = async (email) => {
    try {
      setLoading(true);

      if (!email) {
        setError("Email is required");
        return;
      }

      await dispatch(passwordReset(email));
      setSuccess("Reset link sent!");

      setForgotPasswordMode(false);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError(null);
        setSuccess(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  return {
    // state
    userData,
    loading,
    userLoading,
    error,
    success,
    activeTab,

    // modal
    showProfileModal,
    showPasswordModal,
    showPinModal,
    forgotPasswordMode,

    // actions
    setActiveTab,
    setShowProfileModal,
    setShowPasswordModal,
    setShowPinModal,
    setForgotPasswordMode,

    handleProfileImageUpdate,
    handleCredentialsUpdateSuccess,
    handleForgotPasswordAndPin,

    onClose,
  };
}