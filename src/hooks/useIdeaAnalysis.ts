'use client';

import { useState } from 'react';
import { IdeaAnalysisRequest, IdeaAnalysisResponse, AnalysisStatus } from '@/types/idea-analysis.types';
import { innovationAnalysisService } from '@/services/innovation-analysis.service';

export function useIdeaAnalysis() {
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [result, setResult] = useState<IdeaAnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeIdea = async (request: IdeaAnalysisRequest) => {
    setStatus('loading');
    setError(null);
    setResult(null);

    try {
      const response = await innovationAnalysisService.analyzeIdea(request);
      setResult(response);
      setStatus('success');
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      setStatus('error');
      throw err;
    }
  };

  const reset = () => {
    setStatus('idle');
    setResult(null);
    setError(null);
  };

  return {
    status,
    result,
    error,
    analyzeIdea,
    reset,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    isError: status === 'error',
  };
}
