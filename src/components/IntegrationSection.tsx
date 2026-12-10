import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Layers,
  SearchCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';

interface IntegrationSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function IntegrationSection({ onNavigate }: IntegrationSectionProps) {
  const { progress, awardActivity } = useProgress();
  const [step1, setStep1] = useState<string | null>(null);
  const [step2, setStep2] = useState<string | null>(null);
  const [step3, setStep3] = useState<string | null>(null);
  const [step4, setStep4] = useState<string | null>(null);
  const [validated, setValidated] = useState(false);

  const allCorrect =
    step1 === 'necesidad' &&
    step2 === 'campo' &&
    step3 === 'transcripcion' &&
    step4 === 'integral';

  const handleValidate = () => {
    setValidated(true);
    if (allCorrect) {
      awardActivity('section4_integration', 80, 'estratega_sena');
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Sección 4 <span aria-hidden="true">·</span> Síntesis de los tres laboratorios
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          Integremos los Tres Laboratorios
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          La ciencia, la investigación y la tecnología no actúan aisladas: conforman un ciclo continuo que permite comprender la realidad, verificar información objetiva y diseñar soluciones prácticas para las personas y las organizaciones.
        </p>
      </section>

      {/* Visual Triad Flow */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-blue-200 bg-white p-6 dark:border-blue-900/70 dark:bg-slate-900">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <FlaskConical className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
            1. La Ciencia
          </h2>
          <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            Permite generar conocimientos
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Observa patrones regulares, formula leyes y principios generales verificables sobre cómo funcionan los fenómenos naturales, sociales y exactos.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white p-6 dark:border-emerald-900/70 dark:bg-slate-900">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
            <SearchCheck className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
            2. La Investigación
          </h2>
          <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Busca información, comprueba hipótesis y soluciona problemas
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Aplica el método científico de manera planificada, organizada y objetiva en ambientes de campo o laboratorio para hallar causas reales.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-white p-6 dark:border-amber-900/70 dark:bg-slate-900">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
            <Cpu className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
            3. La Tecnología
          </h2>
          <p className="mt-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
            Aplica conocimientos para crear herramientas, productos y soluciones
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Transforma el saber científico e investigativo en tecnologías blandas y duras responsables que responden a las necesidades humanas y organizacionales.
          </p>
        </div>
      </section>

      {/* Caso práctico empresarial */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                Caso práctico organizacional
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Procesamiento de información en Comercializadora Andina
              </h2>
            </div>
          </div>

          {progress.integrationCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Caso integrado completado
            </span>
          )}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
          <strong>Escenario de la organización:</strong> En la empresa <em>Comercializadora Andina</em>, los clientes reportan entregas equivocadas y demoras en facturación. Actualmente, los auxiliares anotan los pedidos en planillas de papel y luego otra persona los digita al final del día sin un formato unificado. Resuelve el caso recorriendo los cuatro momentos clave:
        </div>

        <div className="mt-6 space-y-6">
          {/* Paso 1 */}
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Paso 1. Identificar la necesidad organizacional
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'color', label: 'Cambiar el color del logotipo de la empresa.' },
                {
                  id: 'necesidad',
                  label: 'Mejorar la confiabilidad y rapidez en el registro y procesamiento de pedidos de clientes.',
                },
                { id: 'horario', label: 'Cerrar la bodega dos horas antes todos los días.' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setStep1(opt.id);
                    setValidated(false);
                  }}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step1 === opt.id
                      ? 'border-sky-600 bg-sky-50 font-medium text-sky-950 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Paso 2 */}
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Paso 2. Investigar sus causas con rigor metodológico
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                {
                  id: 'rumores',
                  label: 'Preguntar por pasillos quién cree que tiene la culpa (investigación vulgar).',
                },
                {
                  id: 'campo',
                  label: 'Realizar una observación planificada en campo midiendo errores y tiempos durante una semana.',
                },
                {
                  id: 'ignorar',
                  label: 'Esperar tres meses a ver si el problema desaparece solo.',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setStep2(opt.id);
                    setValidated(false);
                  }}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step2 === opt.id
                      ? 'border-sky-600 bg-sky-50 font-medium text-sky-950 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Datos recolectados */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/60">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Paso 3. Analizar la información recolectada (100 incidencias registradas):
            </p>
            <div className="mt-3 space-y-3">
              {[
                { label: 'Errores de transcripción manual (papel → sistema)', pct: '64%' },
                { label: 'Falta de criterios unificados entre turnos', pct: '24%' },
                { label: 'Demoras externas de transporte', pct: '12%' },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <span>{row.label}</span>
                    <span className="font-mono tabular-nums">{row.pct}</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full bg-sky-600 dark:bg-sky-500" style={{ width: row.pct }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Según los datos cuantitativos, ¿cuál es la causa principal?
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  { id: 'transporte', label: 'El transporte externo (12 %).' },
                  {
                    id: 'transcripcion',
                    label: 'La doble transcripción manual del papel al sistema (64 %).',
                  },
                  { id: 'ninguna', label: 'No existe ninguna causa medible.' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setStep3(opt.id);
                      setValidated(false);
                    }}
                    className={`rounded-xl border p-3 text-left text-xs font-medium transition-colors ${
                      step3 === opt.id
                        ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Paso 4 */}
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Paso 4. Proponer una solución apoyada en tecnología (blanda y dura)
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                {
                  id: 'papel',
                  label: 'Comprar más talonarios de papel para anotar dos veces cada pedido.',
                },
                {
                  id: 'integral',
                  label:
                    'Implementar un protocolo unificado (tecnología blanda) y captura digital con lector de códigos en tiempo real (tecnología dura), reduciendo papel.',
                },
                {
                  id: 'redes',
                  label: 'Pedirle a los clientes que envíen sus datos privados por comentarios públicos en redes.',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setStep4(opt.id);
                    setValidated(false);
                  }}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step4 === opt.id
                      ? 'border-sky-600 bg-sky-50 font-medium text-sky-950 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button
            type="button"
            disabled={!step1 || !step2 || !step3 || !step4}
            onClick={handleValidate}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Comprobar solución integrada
          </button>
        </div>

        {validated && (
          <div
            className={`mt-5 rounded-xl border p-4 text-sm ${
              allCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            {allCorrect
              ? '¡Excelente integración! Uniste la observación y análisis estadístico (Ciencia), la recolección objetiva en campo (Investigación) y una propuesta ética y sostenible (Tecnología blanda y dura) (+80 pts).'
              : 'Revisa tus elecciones: identifica la necesidad real de procesamiento de pedidos, investiga en campo con datos, ubica el 64 % de errores por transcripción manual y propón una solución digital + protocolo que evite desperdicio y cuide los datos.'}
          </div>
        )}
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onNavigate('juegos');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          Continuar a Sección 5: Juegos y Retos Interactivos
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
