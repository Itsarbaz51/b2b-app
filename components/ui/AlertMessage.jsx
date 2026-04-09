import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";

const AlertMessage = ({
  type = "error",
  title,
  message,
  onRetry,
  onClose,
  autoClose = true,
  autoCloseDelay = 3000,
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        handleClose();
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose && onClose();
    }, 200);
  };

  if (!visible) return null;

  const config = {
    success: {
      bg: "#DCFCE7",
      color: "#166534",
      icon: "checkmark-circle",
      button: "#16A34A",
    },
    error: {
      bg: "#FEE2E2",
      color: "#991B1B",
      icon: "close-circle",
      button: "#DC2626",
    },
    warning: {
      bg: "#FEF3C7",
      color: "#92400E",
      icon: "warning",
      button: "#D97706",
    },
    info: {
      bg: "#DBEAFE",
      color: "#1E3A8A",
      icon: "information-circle",
      button: "#2563EB",
    },
  };

  const current = config[type];

  return (
    <View style={[styles.alertBox, { backgroundColor: current.bg }]}>
      <Ionicons name={current.icon} size={22} color={current.color} />

      <View style={{ flex: 1 }}>
        {title && (
          <Text style={[styles.title, { color: current.color }]}>{title}</Text>
        )}

        <Text style={[styles.message, { color: current.color }]}>
          {message}
        </Text>

        {onRetry && (
          <TouchableOpacity
            style={[styles.retryBtn, { backgroundColor: current.button }]}
            onPress={onRetry}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity onPress={handleClose}>
        <Ionicons name="close" size={18} color={current.color} />
      </TouchableOpacity>
    </View>
  );
};

export default AlertMessage;

const styles = StyleSheet.create({
  alertBox: {
    width: "100%",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
  },

  message: {
    fontSize: 13,
    marginTop: 2,
  },

  retryBtn: {
    marginTop: 8,
    padding: 8,
    borderRadius: 6,
    alignSelf: "flex-start",
  },

  retryText: {
    color: "#fff",
    fontSize: 12,
  },
});
