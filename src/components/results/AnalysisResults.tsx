import { IdeaAnalysisResponse, RiskLevel } from '@/types/idea-analysis.types';

interface Props {
  result: IdeaAnalysisResponse;
}

const RISK_STYLES: Record<RiskLevel, string> = {
  ALTO: 'bg-red-100 text-red-800',
  MEDIO: 'bg-yellow-100 text-yellow-800',
  BAJO: 'bg-green-100 text-green-800',
};

function getRiskLabel(level: RiskLevel): string {
  const labels: Record<RiskLevel, string> = {
    ALTO: 'Riesgo Alto',
    MEDIO: 'Riesgo Medio',
    BAJO: 'Riesgo Bajo',
  };
  return labels[level];
}

function getSimilarityColor(score: number): string {
  if (score >= 70) return 'text-red-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-green-600';
}

function getSimilarityTrackColor(score: number): string {
  if (score >= 70) return 'stroke-red-500';
  if (score >= 40) return 'stroke-yellow-500';
  return 'stroke-green-500';
}

export function AnalysisResults({ result }: Props) {
  return (
    <div className="space-y-6">
      {/* Resumen de búsqueda */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Resultados de Búsqueda de Patentes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-600 font-medium">Total de patentes</p>
            <p className="text-3xl font-bold text-blue-800">{result.total_patents}</p>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4">
            <p className="text-sm text-indigo-600 font-medium">Aplicación</p>
            <p className="text-lg font-semibold text-indigo-800 capitalize">
              {result.application}
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-purple-600 font-medium">Palabras clave</p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {result.search_keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="bg-purple-200 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Listado de Patentes */}
      {result.patents.length > 0 ? (
        <div className="space-y-4">
          {result.patents.map((patent) => (
            <div
              key={patent.patent_id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              {/* Encabezado */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 pr-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {patent.patent_title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-gray-500 font-mono">
                      {patent.patent_id}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(patent.patent_date).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                    RISK_STYLES[patent.analysis.risk_level]
                  }`}
                >
                  {getRiskLabel(patent.analysis.risk_level)}
                </span>
              </div>

              {/* Resumen */}
              <p className="text-gray-700 leading-relaxed mb-4">
                {patent.patent_abstract}
              </p>

              {/* Análisis de similitud */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-4 mb-2">
                  {/* Mini gauge circular */}
                  <div className="relative w-14 h-14 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 44 44">
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        stroke="#e5e7eb"
                        strokeWidth="4"
                        fill="none"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 18}`}
                        strokeDashoffset={`${2 * Math.PI * 18 * (1 - patent.analysis.similarity_score / 100)}`}
                        strokeLinecap="round"
                        className={`transition-all duration-700 ${getSimilarityTrackColor(patent.analysis.similarity_score)}`}
                      />
                    </svg>
                    <span
                      className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${getSimilarityColor(patent.analysis.similarity_score)}`}
                    >
                      {patent.analysis.similarity_score}%
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Similitud: {patent.analysis.similarity_score}%
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5">
                      {patent.analysis.similarity_note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <p className="text-gray-600">
            No se encontraron patentes relacionadas con su búsqueda.
          </p>
        </div>
      )}
    </div>
  );
}
