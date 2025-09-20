import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { ArrowLeft, AlertCircle, CheckCircle, Heart, Thermometer, Activity } from 'lucide-react';

interface SymptomCheckerProps {
  onNavigate: (screen: 'home' | 'video' | 'records' | 'medicine' | 'symptoms') => void;
  isOffline: boolean;
}

export function SymptomChecker({ onNavigate, isOffline }: SymptomCheckerProps) {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const symptoms = [
    {
      id: 'fever',
      name: 'ਬੁਖਾਰ',
      nameEn: 'Fever',
      icon: Thermometer,
      category: 'general',
    },
    {
      id: 'headache',
      name: 'ਸਿਰ ਦਰਦ',
      nameEn: 'Headache',
      icon: AlertCircle,
      category: 'general',
    },
    {
      id: 'cough',
      name: 'ਖੰਘ',
      nameEn: 'Cough',
      icon: Activity,
      category: 'respiratory',
    },
    {
      id: 'fatigue',
      name: 'ਥਕਾਵਟ',
      nameEn: 'Fatigue',
      icon: Heart,
      category: 'general',
    },
    {
      id: 'bodyache',
      name: 'ਸਰੀਰ ਦਰਦ',
      nameEn: 'Body Pain',
      icon: AlertCircle,
      category: 'general',
    },
    {
      id: 'nausea',
      name: 'ਮਤਲੀ',
      nameEn: 'Nausea',
      icon: AlertCircle,
      category: 'digestive',
    },
    {
      id: 'chestpain',
      name: 'ਛਾਤੀ ਦਾ ਦਰਦ',
      nameEn: 'Chest Pain',
      icon: Heart,
      category: 'cardiovascular',
    },
    {
      id: 'breathless',
      name: 'ਸਾਹ ਲੈਣ ਵਿੱਚ ਮੁਸ਼ਕਿਲ',
      nameEn: 'Breathing Difficulty',
      icon: Activity,
      category: 'respiratory',
    },
  ];

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleAnalyze = () => {
    if (selectedSymptoms.length === 0) {
      alert('ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਲੱਛਣ ਚੁਣੋ | Please select some symptoms');
      return;
    }
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedSymptoms([]);
    setShowResults(false);
  };

  const getAnalysisResults = () => {
    // Simple AI-like logic for demo
    const symptomCount = selectedSymptoms.length;
    const hasRespiratory = selectedSymptoms.some(s => ['cough', 'breathless'].includes(s));
    const hasCardiac = selectedSymptoms.includes('chestpain');
    const hasFever = selectedSymptoms.includes('fever');

    if (hasCardiac || selectedSymptoms.includes('breathless')) {
      return {
        severity: 'high',
        condition: 'ਤੁਰੰਤ ਡਾਕਟਰੀ ਸਲਾਹ ਦੀ ਲੋੜ',
        conditionEn: 'Urgent Medical Attention Required',
        advice: 'ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ ਜਾਂ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨੂੰ ਕਾਲ ਕਰੋ',
        adviceEn: 'Go to hospital immediately or call emergency services',
        color: 'red',
      };
    } else if (hasFever && hasRespiratory) {
      return {
        severity: 'medium',
        condition: 'ਸਰਦੀ-ਜ਼ੁਕਾਮ ਜਾਂ ਫਲੂ ਦੇ ਲੱਛਣ',
        conditionEn: 'Common Cold or Flu Symptoms',
        advice: 'ਆਰਾਮ ਕਰੋ, ਪਾਣੀ ਪੀਓ, ਅਤੇ ਜੇ ਲੱਛਣ ਬਦਤਰ ਹੋਣ ਤਾਂ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ',
        adviceEn: 'Rest, drink fluids, and see a doctor if symptoms worsen',
        color: 'yellow',
      };
    } else if (symptomCount >= 3) {
      return {
        severity: 'medium',
        condition: 'ਕਈ ਲੱਛਣ ਦਿਖਾਈ ਦੇ ਰਹੇ ਹਨ',
        conditionEn: 'Multiple Symptoms Present',
        advice: 'ਡਾਕਟਰੀ ਸਲਾਹ ਲੈਣੀ ਚਾਹੀਦੀ ਹੈ',
        adviceEn: 'Medical consultation recommended',
        color: 'yellow',
      };
    } else {
      return {
        severity: 'low',
        condition: 'ਹਲਕੇ ਲੱਛਣ',
        conditionEn: 'Mild Symptoms',
        advice: 'ਘਰੇਲੂ ਇਲਾਜ ਅਤੇ ਆਰਾਮ, ਜੇ ਲੱਛਣ ਬਣੇ ਰਹਿਣ ਤਾਂ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ',
        adviceEn: 'Home care and rest, see doctor if symptoms persist',
        color: 'green',
      };
    }
  };

  const results = showResults ? getAnalysisResults() : null;

  return (
    <div className="p-6 min-h-screen flex flex-col bg-gradient-to-br from-red-50 to-orange-50">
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
          <h1 className="text-2xl font-bold text-red-800">ਲੱਛਣ ਜਾਂਚ</h1>
          <p className="text-sm text-red-600">AI Symptom Checker</p>
        </div>
      </div>

      {!showResults ? (
        <div className="flex-1">
          {/* Instructions */}
          <Card className="p-4 mb-6 border-red-100 bg-red-50">
            <h2 className="font-semibold mb-2 text-red-800">
              ਆਪਣੇ ਲੱਛਣ ਚੁਣੋ | Select Your Symptoms
            </h2>
            <p className="text-sm text-red-600">
              ਜੋ ਲੱਛਣ ਤੁਸੀਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ ਉਨ੍ਹਾਂ ਨੂੰ ਚੁਣੋ। ਇਹ ਸਿਰਫ਼ ਮਾਰਗਦਰਸ਼ਨ ਹੈ, ਡਾਕਟਰੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ।
            </p>
            <p className="text-xs text-red-500 mt-1">
              This is guidance only, not a substitute for medical advice.
            </p>
          </Card>

          {/* Symptoms Grid */}
          <div className="grid grid-cols-1 gap-3 mb-6">
            {symptoms.map((symptom) => {
              const IconComponent = symptom.icon;
              const isSelected = selectedSymptoms.includes(symptom.id);
              
              return (
                <Card
                  key={symptom.id}
                  className={`p-4 cursor-pointer transition-all duration-200 ${
                    isSelected 
                      ? 'border-red-300 bg-red-50 shadow-md' 
                      : 'border-gray-200 hover:border-red-200 hover:bg-red-25'
                  }`}
                  onClick={() => handleSymptomToggle(symptom.id)}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={isSelected}
                      onChange={() => handleSymptomToggle(symptom.id)}
                      className="data-[state=checked]:bg-red-500"
                    />
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800">{symptom.name}</h3>
                      <p className="text-sm text-gray-600">{symptom.nameEn}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleAnalyze}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white h-12"
              disabled={selectedSymptoms.length === 0}
            >
              <Activity className="w-5 h-5 mr-2" />
              ਜਾਂਚ ਕਰੋ | Analyze
            </Button>
            
            <Button
              onClick={handleReset}
              variant="outline"
              className="border-red-200 text-red-700 hover:bg-red-50"
            >
              ਸਾਫ਼ ਕਰੋ
            </Button>
          </div>

          {/* Selected Count */}
          {selectedSymptoms.length > 0 && (
            <div className="mt-4 text-center">
              <Badge variant="outline" className="border-red-200 text-red-700">
                {selectedSymptoms.length} ਲੱਛਣ ਚੁਣੇ ਗਏ
              </Badge>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1">
          {/* Results */}
          <Card className={`p-6 mb-6 border-${results?.color}-200 bg-${results?.color}-50`}>
            <div className="flex items-center gap-3 mb-4">
              {results?.severity === 'high' ? (
                <AlertCircle className="w-8 h-8 text-red-600" />
              ) : (
                <CheckCircle className="w-8 h-8 text-green-600" />
              )}
              <div>
                <h2 className="text-xl font-bold text-gray-800">ਨਤੀਜਾ | Result</h2>
                <Badge 
                  variant={results?.severity === 'high' ? 'destructive' : 'default'}
                  className="mt-1"
                >
                  {results?.severity === 'high' ? 'ਹਾਈ ਪ੍ਰਾਇਓਰਿਟੀ' : 
                   results?.severity === 'medium' ? 'ਮਿਡਿਅਮ ਪ੍ਰਾਇਓਰਿਟੀ' : 'ਲੋ ਪ੍ਰਾਇਓਰਿਟੀ'}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-gray-800">{results?.condition}</h3>
                <p className="text-sm text-gray-600">{results?.conditionEn}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-1">ਸਲਾਹ | Advice:</h4>
                <p className="text-sm text-gray-600">{results?.advice}</p>
                <p className="text-xs text-gray-500 mt-1">{results?.adviceEn}</p>
              </div>
            </div>
          </Card>

          {/* Emergency Contact */}
          {results?.severity === 'high' && (
            <Card className="p-4 mb-6 border-red-300 bg-red-100">
              <h3 className="font-semibold text-red-800 mb-2">ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ</h3>
              <div className="space-y-2">
                <Button
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => alert('ਐਮਰਜੈਂਸੀ ਕਾਲ: 108')}
                >
                  🚨 ਐਮਰਜੈਂਸੀ - 108
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-red-300 text-red-700"
                  onClick={() => onNavigate('video')}
                >
                  ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਕਾਲ ਕਰੋ
                </Button>
              </div>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleReset}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
            >
              ਨਵੀਂ ਜਾਂਚ | New Check
            </Button>
            
            <Button
              onClick={() => onNavigate('video')}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
            >
              ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ
            </Button>
          </div>

          {/* Disclaimer */}
          <div className="mt-6 p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              ⚠️ ਇਹ ਸਿਰਫ਼ ਮਾਰਗਦਰਸ਼ਨ ਹੈ। ਗੰਭੀਰ ਸਮੱਸਿਆ ਲਈ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।
            </p>
            <p className="text-xs text-gray-500 text-center mt-1">
              This is guidance only. Consult a doctor for serious problems.
            </p>
          </div>
        </div>
      )}

      {/* Offline Functionality Note */}
      {isOffline && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800 text-center">
            ✅ ਆਫਲਾਈਨ AI ਜਾਂਚ ਉਪਲਬਧ
          </p>
          <p className="text-xs text-green-700 text-center mt-1">
            Offline AI checker available
          </p>
        </div>
      )}
    </div>
  );
}