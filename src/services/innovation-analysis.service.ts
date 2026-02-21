import { IdeaAnalysisRequest, IdeaAnalysisResponse } from '@/types/idea-analysis.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5070';

class InnovationAnalysisService {
  async analyzeIdea(request: IdeaAnalysisRequest): Promise<IdeaAnalysisResponse> {
    const response = await fetch(
        `${API_BASE_URL}/api/Analize`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      }
    ).catch((error) => {
      console.error('Error appi:', error);

      throw error;
    });

    console.log('Request Payload:', request);
    console.log('API Response Status:', response.status);

    if (!response.ok) {
      try {
        const error = await response.json();
        throw new Error(error.mensaje || 'Error al analizar la idea');
      } catch {
        throw new Error(`Error al analizar la idea (${response.status})`);
      }
    }

    const data: IdeaAnalysisResponse = await response.json();
    return data;
  }
}

export const innovationAnalysisService = new InnovationAnalysisService();
