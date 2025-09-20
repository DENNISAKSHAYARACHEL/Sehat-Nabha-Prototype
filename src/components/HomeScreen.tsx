import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Video, FileText, Pill, Stethoscope, Heart } from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (screen: 'home' | 'video' | 'records' | 'medicine' | 'symptoms') => void;
  isOffline: boolean;
}

export function HomeScreen({ onNavigate, isOffline }: HomeScreenProps) {
  const features = [
    {
      id: 'video',
      title: 'ਵੀਡੀਓ ਸਲਾਹ',
      subtitle: 'Video Consultation',
      icon: Video,
      color: 'bg-orange-500 hover:bg-orange-600',
    },
    {
      id: 'records',
      title: 'ਸਿਹਤ ਰਿਕਾਰਡ',
      subtitle: 'Health Records',
      icon: FileText,
      color: 'bg-amber-500 hover:bg-amber-600',
    },
    {
      id: 'medicine',
      title: 'ਦਵਾਈ ਉਪਲਬਧਤਾ',
      subtitle: 'Medicine Availability',
      icon: Pill,
      color: 'bg-yellow-500 hover:bg-yellow-600',
    },
    {
      id: 'symptoms',
      title: 'ਲੱਛਣ ਜਾਂਚ',
      subtitle: 'Symptom Checker',
      icon: Stethoscope,
      color: 'bg-orange-600 hover:bg-orange-700',
    },
  ];

  return (
    <div className="p-6 min-h-screen flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <div>
          <h1 className="text-3xl font-bold text-orange-800 mb-2">
            ਸਿਹਤ ਨਭਾ
          </h1>
          <p className="text-lg text-amber-700">Sehat Nabha</p>
          <p className="text-sm text-gray-600 mt-1">
            ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਤੁਹਾਡੀ ਸਿਹਤ ਦੀ ਦੇਖਭਾਲ
          </p>
          <p className="text-sm text-gray-600">
            Sat Sri Akal! Your Health Companion
          </p>
        </div>
      </div>

      {/* App Logo/Icon */}
      <div className="flex justify-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
          <Heart className="w-10 h-10 text-white" />
        </div>
      </div>

      {/* Feature Buttons */}
      <div className="grid grid-cols-1 gap-4 flex-1">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <Card key={feature.id} className="p-0 overflow-hidden shadow-md border-orange-100">
              <Button
                onClick={() => onNavigate(feature.id as any)}
                className={`w-full h-20 ${feature.color} text-white rounded-lg text-left flex items-center gap-4 p-6 transition-all duration-200 transform hover:scale-105`}
                variant="ghost"
              >
                <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="text-lg font-semibold">{feature.title}</div>
                  <div className="text-sm opacity-90">{feature.subtitle}</div>
                </div>
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Offline Message */}
      {isOffline && (
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800 text-center">
            ਆਫਲਾਈਨ ਮੋਡ - ਕੁਝ ਫੀਚਰ ਸੀਮਿਤ ਹੋ ਸਕਦੇ ਹਨ
          </p>
          <p className="text-xs text-yellow-700 text-center mt-1">
            Offline Mode - Some features may be limited
          </p>
        </div>
      )}
    </div>
  );
}