import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Video, Clock, Calendar, User, Phone } from 'lucide-react';

interface VideoConsultationProps {
  onNavigate: (screen: 'home' | 'video' | 'records' | 'medicine' | 'symptoms') => void;
  isOffline: boolean;
}

export function VideoConsultation({ onNavigate, isOffline }: VideoConsultationProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);

  const doctors = [
    {
      id: '1',
      name: 'ਡਾ. ਅਮਰਜੀਤ ਸਿੰਘ',
      nameEn: 'Dr. Amarjeet Singh',
      specialty: 'ਜਨਰਲ ਫਿਜੀਸ਼ਿਯਨ',
      specialtyEn: 'General Physician',
      available: true,
      nextSlot: '2:00 PM',
      experience: '15 ਸਾਲ',
    },
    {
      id: '2',
      name: 'ਡਾ. ਸੁਨੀਤਾ ਕੌਰ',
      nameEn: 'Dr. Sunita Kaur',
      specialty: 'ਬਾਲ ਰੋਗ ਵਿਸ਼ੇਸ਼ਗਿਆ',
      specialtyEn: 'Pediatrician',
      available: true,
      nextSlot: '3:30 PM',
      experience: '10 ਸਾਲ',
    },
    {
      id: '3',
      name: 'ਡਾ. ਰਾਜੇਸ਼ ਸ਼ਰਮਾ',
      nameEn: 'Dr. Rajesh Sharma',
      specialty: 'ਦਿਲ ਦੇ ਡਾਕਟਰ',
      specialtyEn: 'Cardiologist',
      available: false,
      nextSlot: 'Tomorrow 10:00 AM',
      experience: '20 ਸਾਲ',
    },
  ];

  const handleVideoCall = (doctorId: string) => {
    setSelectedDoctor(doctorId);
    // Simulate video call initiation
    setTimeout(() => {
      alert('ਵੀਡੀਓ ਕਾਲ ਸ਼ੁਰੂ ਹੋ ਰਹੀ ਹੈ... | Video call starting...');
    }, 1000);
  };

  const handleSchedule = (doctorId: string) => {
    alert('ਅਪਾਇੰਟਮੈਂਟ ਸ਼ੇਡਿਊਲ ਕੀਤੀ ਗਈ | Appointment scheduled');
  };

  return (
    <div className="p-6 min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Button
          onClick={() => onNavigate('home')}
          variant="ghost"
          size="sm"
          className="p-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-blue-800">ਵੀਡੀਓ ਸਲਾਹ</h1>
          <p className="text-sm text-blue-600">Video Consultation</p>
        </div>
      </div>

      {/* Available Doctors */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          ਉਪਲਬਧ ਡਾਕਟਰ | Available Doctors
        </h2>

        <div className="space-y-4">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="p-4 border-blue-100 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                  <p className="text-sm text-gray-600">{doctor.nameEn}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={doctor.available ? "default" : "secondary"} className="text-xs">
                      {doctor.available ? 'ਉਪਲਬਧ | Available' : 'ਵਿਅਸਤ | Busy'}
                    </Badge>
                    <span className="text-xs text-gray-500">{doctor.experience} ਤਜਰਬਾ</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-sm">
                  <span className="font-medium">ਵਿਸ਼ੇਸ਼ਗਿਆ:</span> {doctor.specialty}
                </p>
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Specialty:</span> {doctor.specialtyEn}
                </p>
                <p className="text-sm flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">ਅਗਲਾ ਸਲਾਟ:</span> {doctor.nextSlot}
                </p>
              </div>

              <div className="flex gap-2">
                {doctor.available && !isOffline ? (
                  <Button
                    onClick={() => handleVideoCall(doctor.id)}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                    disabled={selectedDoctor === doctor.id}
                  >
                    <Video className="w-4 h-4 mr-2" />
                    {selectedDoctor === doctor.id ? 'ਕਨੈਕਟ ਹੋ ਰਿਹਾ...' : 'ਹੁਣੇ ਕਾਲ ਕਰੋ'}
                  </Button>
                ) : (
                  <Button
                    onClick={() => handleSchedule(doctor.id)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  size="sm"
                  className="border-blue-200 text-blue-700 hover:bg-blue-50"
                >
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Offline Message */}
        {isOffline && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800 text-center">
              ਆਫਲਾਈਨ ਮੋਡ - ਕੇਵਲ ਅਪਾਇੰਟਮੈਂਟ ਸ਼ੇਡਿਊਲਿੰਗ ਉਪਲਬਧ
            </p>
            <p className="text-xs text-amber-700 text-center mt-1">
              Offline Mode - Only appointment scheduling available
            </p>
          </div>
        )}
      </div>
    </div>
  );
}