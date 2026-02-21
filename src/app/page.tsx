'use client';

import { IdeaAnalysisForm } from '@/components/forms/IdeaAnalysisForm';
import { AnalysisResults } from '@/components/results/AnalysisResults';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorAlert } from '@/components/ui/ErrorAlert';
import { useIdeaAnalysis } from '@/hooks/useIdeaAnalysis';

export default function Home() {
  const { status, result, error, analyzeIdea, reset } = useIdeaAnalysis();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Patanto</h1>
          <p className="text-xl text-gray-800 max-w-2xl mx-auto">
            Análisis de Innovación mediante Comparación con Patentes
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          {status === 'idle' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Ingresa tu Idea</h2>
              <IdeaAnalysisForm onSubmit={analyzeIdea} isLoading={false} />
            </div>
          )}

          {status === 'loading' && (
            <div className="bg-white rounded-2xl shadow-xl p-12">
              <LoadingSpinner />
              <p className="text-center text-gray-800 mt-6">
                Analizando tu idea... Esto puede tomar unos minutos.
              </p>
              <p className="text-center text-gray-700 text-sm mt-2">
                Estamos buscando patentes similares
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <ErrorAlert message={error || 'Error desconocido'} />
              <button
                onClick={reset}
                className="mt-6 w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Intentar Nuevamente
              </button>
            </div>
          )}

          {status === 'success' && result && (
            <div className="space-y-6">
              <AnalysisResults result={result} />
              <button
                onClick={reset}
                className="w-full px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Analizar Otra Idea
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
