export interface IdeaAnalysisRequest {
  palabrasClaves: string[];
  aplicacion: string;
}

export type RiskLevel = 'ALTO' | 'MEDIO' | 'BAJO';

export interface PatentAnalysis {
  similarity_score: number;
  similarity_note: string;
  risk_level: RiskLevel;
}

export interface Patent {
  patent_id: string;
  patent_title: string;
  patent_abstract: string;
  patent_date: string;
  analysis: PatentAnalysis;
}

export interface IdeaAnalysisResponse {
  total_patents: number;
  search_keywords: string[];
  application: string;
  patents: Patent[];
}

export interface PatentMatch {
  patentId: string;
  titulo: string;
  descripcionResumida: string;
  porcentajeSimilitud: number;
  clasificacionUspc: string;
  fechaRegistro?: string;
  aspectosSimilares: string[];
}

export interface IdeaSummary {
  campoAplicacion: string;
}

export interface ApiError {
  codigoEstado: number;
  mensaje: string;
  detallesTecnicos?: string;
  timestamp: string;
  ruta?: string;
}

export type AnalysisStatus = 'idle' | 'loading' | 'success' | 'error';
