import { useState, useCallback } from 'react';
import * as yup from 'yup';

// Schema de validação aprimorado
export const validationSchema = yup.object({
  nomeResponsavel: yup.string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo')
    .matches(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras')
    .required('Nome é obrigatório'),
  
  whatsapp: yup.string()
    .matches(/^\(\d{2}\) \d{5}-\d{4}$/, 'WhatsApp deve estar no formato (11) 99999-9999')
    .required('WhatsApp é obrigatório'),
  
  email: yup.string()
    .email('E-mail inválido')
    .max(100, 'E-mail muito longo')
    .required('E-mail é obrigatório'),
  
  nomeAluno: yup.string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo')
    .matches(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras')
    .required('Nome do aluno é obrigatório'),
  
  idade: yup.number()
    .min(3, 'Idade mínima é 3 anos')
    .max(18, 'Idade máxima é 18 anos')
    .integer('Idade deve ser um número inteiro')
    .required('Idade é obrigatória'),
  
  serieDesejada: yup.string()
    .required('Série é obrigatória'),
  
  turnoPreferido: yup.string()
    .oneOf(['manha', 'tarde', 'integral'], 'Turno inválido')
    .required('Turno é obrigatório'),
  
  possuiIrmaos: yup.string()
    .oneOf(['sim', 'nao'], 'Opção inválida')
    .required('Campo obrigatório'),
  
  serieIrmao: yup.string()
    .when('possuiIrmaos', {
      is: 'sim',
      then: (schema) => schema.required('Série do irmão é obrigatória'),
      otherwise: (schema) => schema.notRequired()
    }),
  
  precisaTransporte: yup.string()
    .oneOf(['sim', 'nao'], 'Opção inválida')
    .required('Campo obrigatório'),
  
  escolaAtual: yup.string()
    .max(100, 'Nome da escola muito longo'),
  
  motivoInteresse: yup.string()
    .max(200, 'Máximo 200 caracteres'),
  
  dataIdealMatricula: yup.string()
    .oneOf(['imediata', '2025-1', '2025-2'], 'Data inválida')
    .required('Data ideal é obrigatória'),
  
  atividadesExtras: yup.array()
    .of(yup.string()),
  
  observacoes: yup.string()
    .max(300, 'Máximo 300 caracteres'),
  
  aceitaTermos: yup.boolean()
    .oneOf([true], 'Você deve aceitar os termos')
    .required('Aceite dos termos é obrigatório')
});

// Hook para formatação de campos
export const useFieldFormatters = () => {
  const formatWhatsApp = useCallback((value) => {
    if (!value) return '';
    
    // Remove tudo que não é dígito
    const digits = value.replace(/\D/g, '');
    
    // Aplica a máscara (11) 99999-9999
    if (digits.length <= 2) {
      return `(${digits}`;
    } else if (digits.length <= 7) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
  }, []);

  const formatName = useCallback((value) => {
    if (!value) return '';
    
    // Capitaliza primeira letra de cada palavra
    return value
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }, []);

  const formatAge = useCallback((value) => {
    if (!value) return '';
    
    // Remove caracteres não numéricos e limita a 2 dígitos
    const digits = value.replace(/\D/g, '').slice(0, 2);
    return digits;
  }, []);

  return {
    formatWhatsApp,
    formatName,
    formatAge
  };
};

// Hook para validação em tempo real
export const useRealTimeValidation = () => {
  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});

  const validateField = useCallback(async (fieldName, value, allValues = {}) => {
    try {
      // Cria um schema apenas para o campo específico
      const fieldSchema = yup.reach(validationSchema, fieldName);
      await fieldSchema.validate(value, { context: allValues });
      
      // Remove erro se validação passou
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
      
      return true;
    } catch (error) {
      // Adiciona erro se validação falhou
      setFieldErrors(prev => ({
        ...prev,
        [fieldName]: error.message
      }));
      
      return false;
    }
  }, []);

  const markFieldAsTouched = useCallback((fieldName) => {
    setTouchedFields(prev => ({
      ...prev,
      [fieldName]: true
    }));
  }, []);

  const isFieldTouched = useCallback((fieldName) => {
    return touchedFields[fieldName] || false;
  }, [touchedFields]);

  const getFieldError = useCallback((fieldName) => {
    return isFieldTouched(fieldName) ? fieldErrors[fieldName] : null;
  }, [fieldErrors, isFieldTouched]);

  const clearErrors = useCallback(() => {
    setFieldErrors({});
    setTouchedFields({});
  }, []);

  return {
    validateField,
    markFieldAsTouched,
    isFieldTouched,
    getFieldError,
    clearErrors,
    hasErrors: Object.keys(fieldErrors).length > 0
  };
};

// Hook para gerenciar estado do formulário
export const useFormState = () => {
  const [submissionStatus, setSubmissionStatus] = useState('idle'); // idle, loading, success, error
  const [participantNumber, setParticipantNumber] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const setLoading = useCallback(() => {
    setSubmissionStatus('loading');
    setErrorMessage('');
  }, []);

  const setSuccess = useCallback((number) => {
    setSubmissionStatus('success');
    setParticipantNumber(number);
    setErrorMessage('');
  }, []);

  const setError = useCallback((message) => {
    setSubmissionStatus('error');
    setErrorMessage(message || 'Erro ao enviar formulário. Tente novamente.');
  }, []);

  const reset = useCallback(() => {
    setSubmissionStatus('idle');
    setParticipantNumber(null);
    setErrorMessage('');
  }, []);

  return {
    submissionStatus,
    participantNumber,
    errorMessage,
    setLoading,
    setSuccess,
    setError,
    reset,
    isLoading: submissionStatus === 'loading',
    isSuccess: submissionStatus === 'success',
    isError: submissionStatus === 'error',
    isIdle: submissionStatus === 'idle'
  };
};

