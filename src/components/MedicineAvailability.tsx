import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ArrowLeft, Search, MapPin, Phone, Clock, Pill } from 'lucide-react';

interface MedicineAvailabilityProps {
  onNavigate: (screen: 'home' | 'video' | 'records' | 'medicine' | 'symptoms') => void;
  isOffline: boolean;
}

export function MedicineAvailability({ onNavigate, isOffline }: MedicineAvailabilityProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const pharmacies = [
    {
      id: '1',
      name: 'ਸਿਹਤ ਮੈਡੀਕਲ ਸਟੋਰ',
      nameEn: 'Sehat Medical Store',
      address: 'ਮੁੱਖ ਬਾਜ਼ਾਰ, ਨਭਾ',
      addressEn: 'Main Bazaar, Nabha',
      phone: '+91 98765 43210',
      distance: '0.5 km',
      medicines: [
        { name: 'ਪੈਰਾਸੀਟਾਮੋਲ', nameEn: 'Paracetamol', available: true, price: '₹15' },
        { name: 'ਸਰਦੀ ਦੀ ਦਵਾਈ', nameEn: 'Cough Syrup', available: true, price: '₹85' },
        { name: 'ਬੈਂਡੇਜ', nameEn: 'Bandage', available: false, price: '₹25' },
      ],
      lastUpdated: '10 min ago',
      open: true,
    },
    {
      id: '2',
      name: 'ਕਿਸਾਨ ਮੈਡੀਕਲ',
      nameEn: 'Kisan Medical',
      address: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਮਾਰਗ',
      addressEn: 'Guru Gobind Singh Marg',
      phone: '+91 98765 43211',
      distance: '1.2 km',
      medicines: [
        { name: 'ਐਸਪਰਿਨ', nameEn: 'Aspirin', available: true, price: '₹12' },
        { name: 'ਅੱਖਾਂ ਦੀ ਦਵਾਈ', nameEn: 'Eye Drops', available: true, price: '₹65' },
        { name: 'ਵਿਟਾਮਿਨ ਡੀ', nameEn: 'Vitamin D', available: true, price: '₹120' },
      ],
      lastUpdated: '25 min ago',
      open: true,
    },
    {
      id: '3',
      name: 'ਜੀਵਨ ਫਾਰਮੇਸੀ',
      nameEn: 'Jeevan Pharmacy',
      address: 'ਸਿਵਿਲ ਹਸਪਤਾਲ ਰੋਡ',
      addressEn: 'Civil Hospital Road',
      phone: '+91 98765 43212',
      distance: '2.1 km',
      medicines: [
        { name: 'ਇਨਸੁਲਿਨ', nameEn: 'Insulin', available: true, price: '₹450' },
        { name: 'ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਦੀ ਦਵਾਈ', nameEn: 'BP Medicine', available: false, price: '₹75' },
      ],
      lastUpdated: '1 hour ago',
      open: false,
    },
  ];

  const filteredPharmacies = pharmacies.filter(pharmacy =>
    pharmacy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pharmacy.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pharmacy.medicines.some(med => 
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleCall = (phone: string) => {
    alert(`ਕਾਲ ਕਰ ਰਹੇ ਹਾਂ ${phone} | Calling ${phone}`);
  };

  return (
    <div className="p-6 min-h-screen flex flex-col bg-gradient-to-br from-purple-50 to-pink-50">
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
          <h1 className="text-2xl font-bold text-purple-800">ਦਵਾਈ ਉਪਲਬਧਤਾ</h1>
          <p className="text-sm text-purple-600">Medicine Availability</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          placeholder="ਦਵਾਈ ਜਾਂ ਮੈਡੀਕਲ ਸਟੋਰ ਖੋਜੋ | Search medicine or store"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-12 text-base border-purple-200 focus:border-purple-400"
        />
      </div>

      {/* Pharmacies List */}
      <div className="flex-1">
        <div className="space-y-4">
          {filteredPharmacies.map((pharmacy) => (
            <Card key={pharmacy.id} className="p-4 border-purple-100 shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                    <Pill className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{pharmacy.name}</h3>
                    <p className="text-sm text-gray-600">{pharmacy.nameEn}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{pharmacy.address}</span>
                    </div>
                    <span className="text-xs text-gray-500">{pharmacy.distance} ਦੂਰ</span>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <Badge variant={pharmacy.open ? "default" : "secondary"} className="text-xs">
                    {pharmacy.open ? 'ਖੁੱਲ੍ਹਾ | Open' : 'ਬੰਦ | Closed'}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{pharmacy.lastUpdated}</span>
                  </div>
                </div>
              </div>

              {/* Available Medicines */}
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2 text-gray-700">
                  ਉਪਲਬਧ ਦਵਾਈਆਂ | Available Medicines:
                </h4>
                <div className="space-y-1">
                  {pharmacy.medicines.slice(0, 3).map((medicine, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${medicine.available ? 'bg-green-400' : 'bg-red-400'}`} />
                        <span className={medicine.available ? 'text-gray-700' : 'text-gray-400'}>
                          {medicine.name} ({medicine.nameEn})
                        </span>
                      </div>
                      <span className={`text-xs ${medicine.available ? 'text-green-600' : 'text-red-500'}`}>
                        {medicine.available ? medicine.price : 'ਖਤਮ'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => handleCall(pharmacy.phone)}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 text-white"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  ਕਾਲ ਕਰੋ
                </Button>
                
                <Button
                  variant="outline"
                  className="border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  ਦਿਸ਼ਾ
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Offline Message */}
        {isOffline && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800 text-center">
              ਆਫਲਾਈਨ ਮੋਡ - ਆਖਰੀ ਸਿੰਕ ਕੀਤਾ ਡੇਟਾ ਦਿਖਾਇਆ ਜਾ ਰਿਹਾ
            </p>
            <p className="text-xs text-amber-700 text-center mt-1">
              Offline Mode - Showing last synced data
            </p>
          </div>
        )}

        {/* Empty State */}
        {filteredPharmacies.length === 0 && (
          <div className="text-center py-8">
            <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ</p>
            <p className="text-sm text-gray-400">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
}