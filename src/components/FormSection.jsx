import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2, Gift, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { validationSchema, useFieldFormatters, useFormState } from '../hooks/useFormValidation';

const FormSection = () => {
  const { formatWhatsApp, formatName, formatAge } = useFieldFormatters();
  const { submissionStatus, participantNumber, errorMessage, setLoading, setSuccess, setError, isLoading, isSuccess, isError } = useFormState();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors, isValid, touchedFields },
    trigger,
    reset
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      atividadesExtras: [],
      aceitaTermos: false
    }
  });

  const watchedValues = watch();
  const possuiIrmaos = watch('possuiIrmaos');

  // Função para envio do formulário
  const onSubmit = async (data) => {
    setLoading();
    
    try {
      // Preparar dados para envio
      const webhookData = {
        ...data,
        timestamp: new Date().toISOString(),
        source: 'landing_page_sorteio',
        campaign_id: 'amadeus_sorteio_2025',
        user_agent: navigator.userAgent,
        referrer: document.referrer || 'direct',
        utm_source: new URLSearchParams(window.location.search).get('utm_source') || 'organic',
        utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || 'website',
        utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || 'sorteio_2025'
      };

      // URL do webhook N8N (será configurada via variável de ambiente)
      const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL || 'https://webhook-placeholder.com/amadeus-sorteio';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(webhookData)
      });

      if (response.ok) {
        const result = await response.json();
        const participantId = result.participant_number || Math.floor(Math.random() * 10000) + 1000;
        
        setSuccess(participantId);
        
        // Tracking de conversão
        if (typeof gtag !== 'undefined') {
          gtag('event', 'form_submit', {
            event_category: 'sorteio_amadeus',
            event_label: 'participacao_confirmada',
            value: 1
          });
        }

        if (typeof fbq !== 'undefined') {
          fbq('track', 'Lead', {
            content_name: 'Sorteio Amadeus 2025',
            content_category: 'Education',
            value: 1,
            currency: 'BRL'
          });
        }

        // Scroll suave para o topo do formulário
        document.getElementById('form')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
        
      } else {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      setError(error.message || 'Erro de conexão. Verifique sua internet e tente novamente.');
    }
  };

  // Componente de campo com erro
  const FormField = ({ label, error, required = false, children, description }) => (
    <div className="space-y-2">
      <Label className={`text-sm font-medium ${error ? 'text-red-600' : 'text-gray-700'}`}>
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-500 text-xs flex items-center"
          >
            <AlertCircle className="w-3 h-3 mr-1" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
      {description && !error && (
        <p className="text-gray-500 text-xs">{description}</p>
      )}
    </div>
  );

  // Tela de sucesso
  if (isSuccess) {
    return (
      <section id="form" className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Card className="border-green-200 bg-white shadow-2xl overflow-hidden">
              <CardContent className="p-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl font-bold text-gray-900 mb-4"
                >
                  🎉 PARABÉNS! Você está participando!
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-lg text-gray-600 mb-6"
                >
                  Enviamos uma confirmação no seu WhatsApp e e-mail.
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6"
                >
                  <div className="text-green-800 font-bold text-2xl mb-2">
                    Número da participação: #{participantNumber}
                  </div>
                  <div className="text-green-700 text-sm">
                    📅 Resultado em: <strong>15 de dezembro de 2024</strong>
                  </div>
                  <div className="text-green-700 text-sm mt-1">
                    📱 Acompanhe pelo WhatsApp e redes sociais
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="space-y-4"
                >
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => window.open('https://amadeus.edu.br', '_blank')}
                  >
                    🏫 Conheça mais sobre a Amadeus
                  </Button>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 border-green-600 text-green-600 hover:bg-green-50"
                      onClick={() => window.open('https://wa.me/5511999998888?text=Olá! Participei do sorteio da Amadeus', '_blank')}
                    >
                      📱 WhatsApp
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
                      onClick={() => window.open('https://instagram.com/amadeus', '_blank')}
                    >
                      📸 Instagram
                    </Button>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="form" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            📝 PREENCHA SEUS DADOS E CONCORRA
          </h2>
          <p className="text-lg text-gray-600">
            Todas as informações são seguras e protegidas pela LGPD
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Card className="shadow-2xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardTitle className="text-2xl text-center flex items-center justify-center">
                <Gift className="w-6 h-6 mr-2" />
                Formulário de Participação
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Dados do Responsável */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">
                    👤 Dados do Responsável
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Nome Completo"
                      error={errors.nomeResponsavel?.message}
                      required
                    >
                      <Input
                        {...register('nomeResponsavel')}
                        placeholder="Digite seu nome completo"
                        className={`${errors.nomeResponsavel ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'} transition-colors`}
                        onChange={(e) => {
                          const formatted = formatName(e.target.value);
                          setValue('nomeResponsavel', formatted);
                          trigger('nomeResponsavel');
                        }}
                      />
                    </FormField>

                    <FormField
                      label="WhatsApp"
                      error={errors.whatsapp?.message}
                      required
                      description="Formato: (11) 99999-9999"
                    >
                      <Input
                        {...register('whatsapp')}
                        placeholder="(11) 99999-9999"
                        maxLength={15}
                        className={`${errors.whatsapp ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'} transition-colors`}
                        onChange={(e) => {
                          const formatted = formatWhatsApp(e.target.value);
                          setValue('whatsapp', formatted);
                          trigger('whatsapp');
                        }}
                      />
                    </FormField>
                  </div>

                  <FormField
                    label="E-mail"
                    error={errors.email?.message}
                    required
                  >
                    <Input
                      {...register('email')}
                      type="email"
                      placeholder="seu@email.com"
                      className={`${errors.email ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'} transition-colors`}
                    />
                  </FormField>
                </div>

                {/* Dados do Aluno */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">
                    🎓 Dados do Aluno
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Nome do Aluno"
                      error={errors.nomeAluno?.message}
                      required
                    >
                      <Input
                        {...register('nomeAluno')}
                        placeholder="Nome completo do aluno"
                        className={`${errors.nomeAluno ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'} transition-colors`}
                        onChange={(e) => {
                          const formatted = formatName(e.target.value);
                          setValue('nomeAluno', formatted);
                          trigger('nomeAluno');
                        }}
                      />
                    </FormField>

                    <FormField
                      label="Idade do Aluno"
                      error={errors.idade?.message}
                      required
                      description="Entre 3 e 18 anos"
                    >
                      <Input
                        {...register('idade')}
                        type="number"
                        min="3"
                        max="18"
                        placeholder="Idade"
                        className={`${errors.idade ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'} transition-colors`}
                      />
                    </FormField>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Série Desejada"
                      error={errors.serieDesejada?.message}
                      required
                    >
                      <Controller
                        name="serieDesejada"
                        control={control}
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger className={`${errors.serieDesejada ? 'border-red-500' : 'focus:border-blue-500'} transition-colors`}>
                              <SelectValue placeholder="Selecione a série" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="maternal">Maternal</SelectItem>
                              <SelectItem value="pre-1">Pré I</SelectItem>
                              <SelectItem value="pre-2">Pré II</SelectItem>
                              <SelectItem value="1-ano">1º Ano</SelectItem>
                              <SelectItem value="2-ano">2º Ano</SelectItem>
                              <SelectItem value="3-ano">3º Ano</SelectItem>
                              <SelectItem value="4-ano">4º Ano</SelectItem>
                              <SelectItem value="5-ano">5º Ano</SelectItem>
                              <SelectItem value="6-ano">6º Ano</SelectItem>
                              <SelectItem value="7-ano">7º Ano</SelectItem>
                              <SelectItem value="8-ano">8º Ano</SelectItem>
                              <SelectItem value="9-ano">9º Ano</SelectItem>
                              <SelectItem value="1-medio">1º Médio</SelectItem>
                              <SelectItem value="2-medio">2º Médio</SelectItem>
                              <SelectItem value="3-medio">3º Médio</SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </FormField>

                    <FormField
                      label="Turno Preferido"
                      error={errors.turnoPreferido?.message}
                      required
                    >
                      <Controller
                        name="turnoPreferido"
                        control={control}
                        render={({ field }) => (
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="flex flex-wrap gap-6 mt-2"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="manha" id="manha" />
                              <Label htmlFor="manha">Manhã</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="tarde" id="tarde" />
                              <Label htmlFor="tarde">Tarde</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="integral" id="integral" />
                              <Label htmlFor="integral">Integral</Label>
                            </div>
                          </RadioGroup>
                        )}
                      />
                    </FormField>
                  </div>
                </div>

                {/* Informações Adicionais */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">
                    ℹ️ Informações Adicionais
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Possui irmãos na escola?"
                      error={errors.possuiIrmaos?.message}
                      required
                    >
                      <Controller
                        name="possuiIrmaos"
                        control={control}
                        render={({ field }) => (
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="flex gap-6 mt-2"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="sim" id="irmaos-sim" />
                              <Label htmlFor="irmaos-sim">Sim</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="nao" id="irmaos-nao" />
                              <Label htmlFor="irmaos-nao">Não</Label>
                            </div>
                          </RadioGroup>
                        )}
                      />
                    </FormField>

                    <FormField
                      label="Precisa de transporte escolar?"
                      error={errors.precisaTransporte?.message}
                      required
                    >
                      <Controller
                        name="precisaTransporte"
                        control={control}
                        render={({ field }) => (
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="flex gap-6 mt-2"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="sim" id="transporte-sim" />
                              <Label htmlFor="transporte-sim">Sim</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="nao" id="transporte-nao" />
                              <Label htmlFor="transporte-nao">Não</Label>
                            </div>
                          </RadioGroup>
                        )}
                      />
                    </FormField>
                  </div>

                  {/* Campo condicional para série do irmão */}
                  <AnimatePresence>
                    {possuiIrmaos === 'sim' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FormField
                          label="Qual série estuda o irmão?"
                          error={errors.serieIrmao?.message}
                          required
                        >
                          <Input
                            {...register('serieIrmao')}
                            placeholder="Ex: 5º ano"
                            className={`${errors.serieIrmao ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'} transition-colors`}
                          />
                        </FormField>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Escola Atual"
                      error={errors.escolaAtual?.message}
                    >
                      <Input
                        {...register('escolaAtual')}
                        placeholder="Nome da escola atual (opcional)"
                        className="focus:border-blue-500 transition-colors"
                      />
                    </FormField>

                    <FormField
                      label="Data ideal para matrícula"
                      error={errors.dataIdealMatricula?.message}
                      required
                    >
                      <Controller
                        name="dataIdealMatricula"
                        control={control}
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger className={`${errors.dataIdealMatricula ? 'border-red-500' : 'focus:border-blue-500'} transition-colors`}>
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="imediata">Imediata</SelectItem>
                              <SelectItem value="2025-1">2025.1</SelectItem>
                              <SelectItem value="2025-2">2025.2</SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </FormField>
                  </div>

                  <FormField
                    label="Motivo do interesse"
                    error={errors.motivoInteresse?.message}
                    description="Máximo 200 caracteres"
                  >
                    <Textarea
                      {...register('motivoInteresse')}
                      placeholder="Conte-nos por que escolheu a Amadeus..."
                      maxLength={200}
                      rows={3}
                      className="focus:border-blue-500 transition-colors resize-none"
                    />
                    <div className="text-right text-xs text-gray-500 mt-1">
                      {watchedValues.motivoInteresse?.length || 0}/200
                    </div>
                  </FormField>

                  <FormField
                    label="Atividades extras de interesse"
                    description="Selecione quantas quiser"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                      {['Inglês', 'Futebol', 'Ballet', 'Judô', 'Música', 'Arte'].map((atividade) => (
                        <Controller
                          key={atividade}
                          name="atividadesExtras"
                          control={control}
                          render={({ field }) => (
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id={atividade}
                                checked={field.value?.includes(atividade)}
                                onCheckedChange={(checked) => {
                                  const current = field.value || [];
                                  if (checked) {
                                    field.onChange([...current, atividade]);
                                  } else {
                                    field.onChange(current.filter(item => item !== atividade));
                                  }
                                }}
                              />
                              <Label htmlFor={atividade} className="text-sm">{atividade}</Label>
                            </div>
                          )}
                        />
                      ))}
                    </div>
                  </FormField>

                  <FormField
                    label="Observações"
                    error={errors.observacoes?.message}
                    description="Máximo 300 caracteres"
                  >
                    <Textarea
                      {...register('observacoes')}
                      placeholder="Alguma informação adicional que gostaria de compartilhar..."
                      maxLength={300}
                      rows={3}
                      className="focus:border-blue-500 transition-colors resize-none"
                    />
                    <div className="text-right text-xs text-gray-500 mt-1">
                      {watchedValues.observacoes?.length || 0}/300
                    </div>
                  </FormField>
                </div>

                {/* Aceite de Termos */}
                <div className="border-t pt-6">
                  <FormField
                    error={errors.aceitaTermos?.message}
                  >
                    <Controller
                      name="aceitaTermos"
                      control={control}
                      render={({ field }) => (
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            id="aceitaTermos"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1"
                          />
                          <Label htmlFor="aceitaTermos" className="text-sm leading-relaxed">
                            Ao participar, você concorda com nossos{' '}
                            <a href="/termos" target="_blank" className="text-blue-600 hover:underline">
                              termos de uso
                            </a>{' '}
                            e{' '}
                            <a href="/privacidade" target="_blank" className="text-blue-600 hover:underline">
                              política de privacidade
                            </a>
                            . Seus dados estão seguros e protegidos pela LGPD.
                          </Label>
                        </div>
                      )}
                    />
                  </FormField>

                  {/* Mensagem de erro geral */}
                  <AnimatePresence>
                    {isError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center"
                      >
                        <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0" />
                        <p className="text-red-700 text-sm">{errorMessage}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Botão de envio */}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isLoading || !isValid}
                    className="w-full cta-button text-xl py-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        🎁 PARTICIPAR DO SORTEIO
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-gray-500 mt-4 leading-relaxed">
                    🔒 Seus dados são criptografados e protegidos. Não compartilhamos informações com terceiros.
                    <br />
                    📱 Você receberá confirmação por WhatsApp e e-mail.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default FormSection;

