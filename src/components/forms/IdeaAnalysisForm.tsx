'use client';

import { useState } from 'react';
import { IdeaAnalysisRequest, IdeaAnalysisResponse } from '@/types/idea-analysis.types';
import { CAMPOS_APLICACION } from '@/types/enums';

interface IdeaAnalysisFormProps {
  onSubmit: (data: IdeaAnalysisRequest) => Promise<IdeaAnalysisResponse>;
  isLoading: boolean;
}

export function IdeaAnalysisForm({ onSubmit, isLoading }: IdeaAnalysisFormProps) {
  const [formData, setFormData] = useState<IdeaAnalysisRequest>({
    palabrasClaves: [],
    aplicacion: '',
  });

  const [keywordInput, setKeywordInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (formData.palabrasClaves.length < 2) newErrors.palabrasClaves = 'Mínimo 2 palabras';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      await onSubmit(formData);
    }
  };

  const addKeyword = () => {
    const trimmedKeyword = keywordInput.trim();
    if (trimmedKeyword && formData.palabrasClaves.length < 10) {
      setFormData(prev => ({
        ...prev,
        palabrasClaves: [...prev.palabrasClaves, trimmedKeyword]
      }));
      setKeywordInput('');
    }
  };

  const removeKeyword = (index: number) => {
    setFormData(prev => ({
      ...prev,
      palabrasClaves: prev.palabrasClaves.filter((_, i) => i !== index)
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Palabras Clave */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Palabras Clave * (2-10)</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-900 placeholder:text-gray-500"
            disabled={isLoading || formData.palabrasClaves.length >= 10}
            placeholder="Escribe una palabra clave"
          />
          <button
            type="button"
            onClick={addKeyword}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
            disabled={isLoading || formData.palabrasClaves.length >= 10}
          >
            Agregar
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.palabrasClaves.map((kw, i) => (
            <span key={`keyword-${i}-${kw}`} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              {kw}
              <button
                type="button"
                onClick={() => removeKeyword(i)}
                disabled={isLoading}
                className="ml-1 text-blue-600 hover:text-blue-800 font-bold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        {errors.palabrasClaves && <p className="mt-1 text-sm text-red-600">{errors.palabrasClaves}</p>}
      </div>

      {/* Campo de Aplicación */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Campo de Aplicación *</label>
        <select
          value={formData.aplicacion}
          onChange={(e) => setFormData(prev => ({ ...prev, aplicacion: e.target.value }))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-900 bg-white"
          disabled={isLoading}
        >
          <option value="">Seleccione...</option>
          {CAMPOS_APLICACION.map(campo => <option key={campo} value={campo}>{campo}</option>)}
        </select>
        {errors.aplicacion && <p className="mt-1 text-sm text-red-600">{errors.aplicacion}</p>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Analizando...' : 'Analizar Innovación'}
      </button>
    </form>
  );
}
