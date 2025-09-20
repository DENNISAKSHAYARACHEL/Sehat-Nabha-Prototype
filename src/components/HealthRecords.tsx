import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, FileText, Upload, Download, Calendar, Camera, Image } from 'lucide-react';

interface HealthRecordsProps {
  onNavigate: (screen: 'home' | 'video' | 'records' | 'medicine' | 'symptoms') => void;
  isOffline: boolean;
}

export function HealthRecords({ onNavigate, isOffline }: HealthRecordsProps) {
  const [records] = useState([
    {
      id: '1',
      title: 'ਖੂਨ ਦੀ ਜਾਂਚ ਰਿਪੋਰਟ',
      titleEn: 'Blood Test Report',
      date: '2024-01-15',
      type: 'Lab Report',
      synced: true,
    },
    {
      id: '2',
      title: 'ਐਕਸ-ਰੇ ਰਿਪੋਰਟ',
      titleEn: 'X-Ray Report',
      date: '2024-01-10',
      type: 'Imaging',
      synced: false,
    },
    {
      id: '3',
      title: 'ਦਵਾਈ ਦੀ ਪਰਚੀ',
      titleEn: 'Prescription',
      date: '2024-01-08',
      type: 'Prescription',
      synced: true,
    },
  ]);

  const handleUpload = () => {
    alert('ਫਾਇਲ ਅਪਲੋਡ ਕਰਨਾ | File upload functionality');
  };

  const handleView = (recordId: string) => {
    alert(`ਰਿਕਾਰਡ ${recordId} ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ | Opening record ${recordId}`);
  };

  const handleCamera = () => {
    alert('ਕੈਮਰਾ ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ | Opening camera');
  };

  return (
    <div className="p-6 min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-teal-50">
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
          <h1 className="text-2xl font-bold text-green-800">ਸਿਹਤ ਰਿਕਾਰਡ</h1>
          <p className="text-sm text-green-600">Health Records</p>
        </div>
      </div>

      {/* Upload Section */}
      <Card className="p-4 mb-6 border-green-100 bg-green-50">
        <h2 className="font-semibold mb-3 text-green-800">
          ਨਵਾਂ ਰਿਕਾਰਡ ਜੋੜੋ | Add New Record
        </h2>
        <div className="flex gap-2">
          <Button
            onClick={handleUpload}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white"
            disabled={isOffline}
          >
            <Upload className="w-4 h-4 mr-2" />
            ਫਾਇਲ ਅਪਲੋਡ
          </Button>
          <Button
            onClick={handleCamera}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Camera className="w-4 h-4 mr-2" />
            ਫੋਟੋ ਲਓ
          </Button>
        </div>
        <p className="text-xs text-green-600 mt-2">
          PDF, JPG, PNG ਫਾਇਲਾਂ ਸਪੋਰਟ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ
        </p>
      </Card>

      {/* Records List */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          ਤੁਹਾਡੇ ਰਿਕਾਰਡ | Your Records
        </h2>

        <div className="space-y-4">
          {records.map((record) => (
            <Card key={record.id} className="p-4 border-green-100 shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{record.title}</h3>
                    <p className="text-sm text-gray-600">{record.titleEn}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{record.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <Badge variant="outline" className="text-xs">
                    {record.type}
                  </Badge>
                  <div className="flex items-center gap-1">
                    {record.synced ? (
                      <Badge variant="default" className="text-xs bg-green-100 text-green-700">
                        ਸਿੰਕ ਹੋਇਆ
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-700">
                        ਲੋਕਲ
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => handleView(record.id)}
                  variant="outline"
                  className="flex-1 border-green-200 text-green-700 hover:bg-green-50"
                >
                  <Image className="w-4 h-4 mr-2" />
                  ਵੇਖੋ
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="border-green-200 text-green-700 hover:bg-green-50"
                  disabled={isOffline && !record.synced}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Offline Message */}
        {isOffline && (
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 text-center">
              ਆਫਲਾਈਨ ਮੋਡ - ਲੋਕਲ ਰਿਕਾਰਡ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ
            </p>
            <p className="text-xs text-yellow-700 text-center mt-1">
              Offline Mode - Showing locally stored records
            </p>
          </div>
        )}

        {/* Sync Status */}
        <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs text-gray-600 text-center">
            ਸਿੰਕ ਸਟੇਟਸ: {isOffline ? 'ਇੰਟਰਨੈਟ ਦੀ ਉਡੀਕ ਵਿੱਚ' : 'ਸਾਰੇ ਰਿਕਾਰਡ ਸਿੰਕ ਹਨ'}
          </p>
          <p className="text-xs text-gray-500 text-center">
            Sync Status: {isOffline ? 'Waiting for internet' : 'All records synced'}
          </p>
        </div>
      </div>
    </div>
  );
}