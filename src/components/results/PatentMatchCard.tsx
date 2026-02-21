import { Patent, RiskLevel } from '@/types/idea-analysis.types';

interface Props {
  patent: Patent;
}

const RISK_STYLES: Record<RiskLevel, string> = {
  ALTO: 'bg-red-100 text-red-800',
  MEDIO: 'bg-yellow-100 text-yellow-800',
  BAJO: 'bg-green-100 text-green-800',
};

export function PatentMatchCard({ patent }: Props) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-lg text-gray-900 flex-1">
          {patent.patent_title}
        </h4>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ml-2 ${
            RISK_STYLES[patent.analysis.risk_level]
          }`}
        >
          {patent.analysis.similarity_score}% similar
        </span>
      </div>
      <p className="text-gray-800 text-sm mb-3">{patent.patent_abstract}</p>
      <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-2">
        <span className="font-mono">ID: {patent.patent_id}</span>
        <span>
          •{' '}
          {new Date(patent.patent_date).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </span>
      </div>
      <p className="text-xs text-gray-600 mt-2">{patent.analysis.similarity_note}</p>
    </div>
  );
}
