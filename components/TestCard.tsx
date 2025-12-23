
import React from 'react';
import { LabTest } from '../types.ts';

interface TestCardProps {
  test: LabTest;
  lang: 'en' | 'ru';
}

const TestCard: React.FC<TestCardProps> = ({ test, lang }) => {
  const isCritical = test.status === 'Critically Abnormal';
  const isSlight = test.status === 'Slightly Abnormal';
  const isNormal = test.status === 'Normal';
  
  const content = {
    title: test.fullName || test.name,
    whatItIs: lang === 'en' ? test.whatItIsEn : test.whatItIsRu,
    reasons: lang === 'en' ? test.reasonsEn : test.reasonsRu,
    action: lang === 'en' ? test.actionEn : test.actionRu,
    food: lang === 'en' ? test.foodEn : test.foodRu,
    labels: {
      range: lang === 'en' ? 'Reference Range' : 'Normal Range',
      meaning: lang === 'en' ? 'What this means' : 'Iska matlab kya hai',
      reasons: lang === 'en' ? 'Common Reasons' : 'Aam wajahen',
      action: lang === 'en' ? 'What to do' : 'Kya karna chahiye',
      food: lang === 'en' ? 'Diet & Habits' : 'Khuraak aur Adat',
    }
  };

  return (
    <div className={`rounded-2xl border p-6 transition-all bg-white shadow-sm hover:shadow-md ${
      isCritical ? 'border-red-200' : isSlight ? 'border-orange-200' : 'border-gray-100'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-gray-800">{content.title}</h3>
            {test.name !== test.fullName && (
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase font-bold">{test.name}</span>
            )}
          </div>
          <div className="flex items-center space-x-2 mt-1">
            <span className={`text-2xl font-bold ${
              isCritical ? 'text-red-600' : isSlight ? 'text-orange-600' : 'text-teal-600'
            }`}>
              {test.value}
            </span>
            <span className="text-gray-500 font-medium text-sm">{test.unit}</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          isCritical ? 'bg-red-100 text-red-700' : 
          isSlight ? 'bg-orange-100 text-orange-700' : 
          isNormal ? 'bg-teal-100 text-teal-700' : 
          'bg-gray-100 text-gray-600'
        }`}>
          {test.status}
        </div>
      </div>

      <div className="bg-gray-50 p-3 rounded-xl mb-4 text-xs">
        <span className="text-gray-400 font-bold uppercase mr-2">{content.labels.range}:</span>
        <span className="text-gray-700 font-bold">{test.referenceRange || 'N/A'}</span>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{content.labels.meaning}</p>
          <p className="text-sm text-gray-700 leading-relaxed">{content.whatItIs}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100/50">
            <p className="text-[10px] font-bold text-blue-500 uppercase mb-1">{content.labels.reasons}</p>
            <p className="text-xs text-blue-900 leading-relaxed">{content.reasons}</p>
          </div>
          <div className="bg-green-50/50 p-3 rounded-xl border border-green-100/50">
            <p className="text-[10px] font-bold text-green-500 uppercase mb-1">{content.labels.food}</p>
            <p className="text-xs text-green-900 leading-relaxed">{content.food}</p>
          </div>
        </div>

        <div className={`p-3 rounded-xl border ${
          isCritical ? 'bg-red-50 border-red-100' : 'bg-teal-50 border-teal-100'
        }`}>
          <p className={`text-[10px] font-bold uppercase mb-1 ${
            isCritical ? 'text-red-500' : 'text-teal-500'
          }`}>{content.labels.action}</p>
          <p className={`text-sm font-medium ${
            isCritical ? 'text-red-900' : 'text-teal-900'
          }`}>{content.action}</p>
        </div>
      </div>
    </div>
  );
};

export default TestCard;
