'use client';

interface Props {
  score: number;
  level: string;
}

export function InnovationScoreGauge({ score, level }: Props) {
  const colorClass = score >= 70 
    ? 'text-green-600 bg-green-100'
    : score >= 40 
    ? 'text-yellow-600 bg-yellow-100'
    : 'text-red-600 bg-red-100';

  const strokeColorClass = score >= 70 
    ? 'text-green-500'
    : score >= 40 
    ? 'text-yellow-500'
    : 'text-red-500';

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Porcentaje de Innovación</h3>
      <div className="relative w-48 h-48">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="96" cy="96" r="80" stroke="#e5e7eb" strokeWidth="16" fill="none" />
          <circle
            cx="96" cy="96" r="80"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 80}`}
            strokeDashoffset={`${2 * Math.PI * 80 * (1 - score / 100)}`}
            strokeLinecap="round"
            className={`transition-all duration-1000 ${strokeColorClass}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-gray-900">{Math.round(score)}%</span>
        </div>
      </div>
      <div className={`mt-6 px-6 py-3 rounded-full font-semibold ${colorClass}`}>
        {level}
      </div>
    </div>
  );
}
