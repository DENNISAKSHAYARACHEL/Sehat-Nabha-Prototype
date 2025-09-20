import React, { useState, useEffect } from "react";
import { HomeScreen } from "./components/HomeScreen";
import { VideoConsultation } from "./components/VideoConsultation";
import { HealthRecords } from "./components/HealthRecords";
import { MedicineAvailability } from "./components/MedicineAvailability";
import { SymptomChecker } from "./components/SymptomChecker";

type Screen =
  | "home"
  | "video"
  | "records"
  | "medicine"
  | "symptoms";

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("home");
  const [isOffline, setIsOffline] = useState(false);

  // Simulate offline detection
  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOffline(!navigator.onLine);
    };

    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    updateOnlineStatus();

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            isOffline={isOffline}
          />
        );
      case "video":
        return (
          <VideoConsultation
            onNavigate={setCurrentScreen}
            isOffline={isOffline}
          />
        );
      case "records":
        return (
          <HealthRecords
            onNavigate={setCurrentScreen}
            isOffline={isOffline}
          />
        );
      case "medicine":
        return (
          <MedicineAvailability
            onNavigate={setCurrentScreen}
            isOffline={isOffline}
          />
        );
      case "symptoms":
        return (
          <SymptomChecker
            onNavigate={setCurrentScreen}
            isOffline={isOffline}
          />
        );
      default:
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            isOffline={isOffline}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative">
        {renderScreen()}
      </div>
    </div>
  );
}