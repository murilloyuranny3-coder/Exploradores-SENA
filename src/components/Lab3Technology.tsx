import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  Globe2,
  Home,
  Leaf,
  Printer,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  MCLUHAN_IMPACTS,
  RETHINK_TECH_STEPS,
  TECH_AGES,
  TECH_CLASSIFICATIONS,
  TECH_GLOSSARY,
} from '../data/curriculumData';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';

interface Lab3TechnologyProps {
  onNavigate: (section: SectionId) => void;
}

export function Lab3Technology({ onNavigate }: Lab3TechnologyProps) {
  const { progress, saveLab3Invention } = useProgress();
  const [selectedAgeIdx, setSelectedAgeIdx] = useState(0);
  const [contextTab, setContextTab] = useState<'cotidiana' | 'trabajo' | 'familia'>('cotidiana');
  const [selectedImpactIdx, setSelectedImpactIdx] = useState(0);

  const [name, setName] = useState(progress.lab3Invention?.name ?? '');
  const [problem, setProblem] = useState(progress.lab3Invention?.problem ?? '');
  const [materials, setMaterials] = useState(progress.lab3Invention?.materials ?? '');
  const [howItWorks, setHowItWorks] = useState(progress.lab3Invention?.howItWorks ?? '');
  const [environmentalBenefit, setEnvironmentalBenefit] = useState(
    progress.lab3Invention?.environmentalBenefit ?? ''
  );
  const [showCardPreview, setShowCardPreview] = useState(Boolean(progress.lab3Invention));

  const handleSaveInvention = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !problem.trim() || !materials.trim() || !howItWorks.trim() || !environmentalBenefit.trim()) {
      return;
    }
    saveLab3Invention({
      name: name.trim(),
      problem: problem.trim(),
      materials: materials.trim(),
      howItWorks: howItWorks.trim(),
      environmentalBenefit: environmentalBenefit.trim(),
      createdAt: new Date().toLocaleDateString('es-CO'),
    });
    setShowCardPreview(true);
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
          Laboratorio N.º 3 <span aria-hidden="true">·</span> Competencia: Procesar la información
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          La Tecnología: Conocimiento Aplicado al Entorno
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Proviene de los vocablos griegos <em className="font-medium text-slate-800 dark:text-slate-100">tekne</em> (arte, técnica u oficio) y <em className="font-medium text-slate-800 dark:text-slate-100">logos</em> (conjunto de saberes o ciencia). Abarca conocimientos técnicos ordenados científicamente, métodos de organización, sistemas y objetos que satisfacen necesidades humanas y facilitan la adaptación al medio.
        </p>
      </section>

      {/* Conceptos, Relación con Ciencia/Ingeniería, Clasificación y Técnica vs Tecnología */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Ciencia, investigación, ingeniería, técnica y arte
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            En la sociedad, la tecnología es consecuencia de la ciencia, la investigación y la ingeniería. Podemos distinguirlas por su finalidad y método:
          </p>

          <div className="mt-5 space-y-3">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="text-sm font-bold text-slate-900 dark:text-white">Finalidad distinta</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                La <strong>ciencia</strong> busca la verdad mediante el método científico; el <strong>arte</strong> busca despertar sentimientos y belleza; la <strong>tecnología</strong> resuelve problemas prácticos satisfaciendo necesidades humanas usando parte de la ciencia.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Diferencia entre técnica y tecnología
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                La <strong>tecnología</strong> se basa en aportes científicos, suele emplear máquinas y se explica mediante textos o gráficos. La <strong>técnica</strong> es preferentemente manual, más empírica y surge de la experiencia social (prueba y error).
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                ¿Cómo se mide el progreso tecnológico?
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                Diversas teorías coinciden en que la <strong>información disponible</strong> (cantidad de saber acumulado y aplicable) mide el desarrollo: a mayor información disponible, mayor avance tecnológico.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Clasificación y vocabulario tecnológico
          </h2>

          <div className="mt-4 space-y-4">
            {TECH_CLASSIFICATIONS.map((group) => (
              <div key={group.pair} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {group.itemA.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {group.itemA.desc}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {group.itemB.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {group.itemB.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-6 font-display text-sm font-bold text-slate-900 dark:text-white">
            Conceptos asociados del Laboratorio 3:
          </h3>
          <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {TECH_GLOSSARY.map((item) => (
              <div
                key={item.term}
                className="rounded-lg border border-slate-200 p-3 dark:border-slate-700"
              >
                <dt className="text-xs font-bold text-slate-900 dark:text-white">{item.term}</dt>
                <dd className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {item.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Origen y Evolución Tecnológica por Edades */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Origen y evolución tecnológica a través de las Edades
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          La tecnología no tiene fecha exacta de nacimiento: acompaña a la humanidad desde la conquista del fuego, las herramientas de piedra y el lenguaje articulado.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {TECH_AGES.map((age, idx) => (
            <button
              key={age.id}
              type="button"
              onClick={() => setSelectedAgeIdx(idx)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedAgeIdx === idx
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {age.name}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-6 dark:bg-slate-800/70">
          <p className="font-mono text-xs font-medium text-amber-700 dark:text-amber-400">
            {TECH_AGES[selectedAgeIdx].period}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            {TECH_AGES[selectedAgeIdx].name}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {TECH_AGES[selectedAgeIdx].description}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'Revolución Neolítica', date: '~10.000 a. C.', note: 'Agricultura y paso de vida nómada a poblados.' },
            { name: 'Revolución Industrial', date: '1780 – 1840', note: 'Máquina de vapor (1774) y economía urbana industrial.' },
            { name: 'Segunda Rev. Industrial', date: '1870 – 1914', note: 'Ferrocarril, maquinaria y economía mundial.' },
            { name: 'Revolución Digital', date: '1985 – 2000', note: 'Computadoras personales, redes y globalización.' },
          ].map((rev) => (
            <div key={rev.name} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{rev.date}</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                {rev.name}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{rev.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vida Cotidiana, Trabajo y Familia */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Tecnología en la vida cotidiana, el trabajo y la familia
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Explora tanto las oportunidades como las alertas señaladas en el Laboratorio 3.
            </p>
          </div>

          <div className="inline-flex flex-wrap rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setContextTab('cotidiana')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                contextTab === 'cotidiana'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              Vida cotidiana y mente
            </button>
            <button
              type="button"
              onClick={() => setContextTab('trabajo')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                contextTab === 'trabajo'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Tecnología y trabajo
            </button>
            <button
              type="button"
              onClick={() => setContextTab('familia')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                contextTab === 'familia'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Home className="h-4 w-4" />
              Tecnología y familia
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {contextTab === 'cotidiana' && (
            <>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Aportes positivos en el día a día
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Pasamos del telégrafo a WhatsApp y de la TV en blanco y negro a dispositivos móviles. Bien aplicada, la tecnología permite organizarnos mejor, aprender cosas nuevas, registrar metas personales y acortar distancias con familiares o amistades.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5 dark:border-amber-900/70 dark:bg-amber-950/30">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Riesgos psicológicos y digitales
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Pasar más de 8 horas diarias conectados alimenta la &quot;economía de la atención&quot; (dopamina por likes), la comparación con vidas idealizadas, el <strong>FOMO</strong> (miedo a quedarse fuera), ansiedad, depresión y el <strong>ciberacoso (cyberbullying)</strong>.
                </p>
              </div>
            </>
          )}

          {contextTab === 'trabajo' && (
            <>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Beneficios en las organizaciones
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Posibilita trabajos flexibles (<em>home office</em> / <em>remote office</em>), reduce tiempos de traslado, optimiza horarios, fomenta la asertividad, fortalece la identidad empresarial y acerca a la organización con sus clientes (el 75 % se inclina a consumir productos que sigue en línea).
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5 dark:border-amber-900/70 dark:bg-amber-950/30">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Riesgos laborales y reputacionales
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Puede aumentar el riesgo de <em>mobbing</em> (acoso laboral) o afectar la concentración. Además, el 91 % de los reclutadores revisa redes sociales y puede negar vacantes por publicaciones inapropiadas o por compartir información confidencial de la empresa.
                </p>
              </div>
            </>
          )}

          {contextTab === 'familia' && (
            <>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Convivencia y diálogo familiar
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Las herramientas digitales pueden convertirse en espacios de unión compartiendo películas o actividades, y apoyarse en aplicaciones de acuerdos familiares (como Homester) para fortalecer límites, reglas y comunicación.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5 dark:border-amber-900/70 dark:bg-amber-950/30">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Acompañamiento y protección de menores
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Los niños no &quot;nacen con el chip integrado&quot;: saber usar un dispositivo de forma intuitiva no equivale a usarlo con ética. Es clave fijar edades, tiempos, filtros de seguridad y enseñar a no compartir datos personales.
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Medio ambiente, McLuhan y Uso responsable */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-6">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <Globe2 className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Impactos en el medio ambiente y la sociedad
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Al hacer uso intensivo directo o indirecto de la biosfera, la tecnología mal orientada es causa principal del agotamiento y degradación de recursos naturales. Sin embargo, también puede diseñarse para proteger el ambiente y reducir desigualdades.
          </p>

          <p className="mt-5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Evaluación de impactos (inspirada en McLuhan): selecciona una dimensión
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {MCLUHAN_IMPACTS.map((imp, idx) => (
              <button
                key={imp.dimension}
                type="button"
                onClick={() => setSelectedImpactIdx(idx)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedImpactIdx === idx
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {imp.dimension}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {MCLUHAN_IMPACTS[selectedImpactIdx].dimension}
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {MCLUHAN_IMPACTS[selectedImpactIdx].question}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-6">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Uso responsable, ético y seguro
            </h2>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Las tecnologías son amorales (ni buenas ni malas en sí mismas): el juicio ético depende del uso que hacemos de ellas. Aplica estos 4 pasos en tu vida cotidiana y laboral:
          </p>

          <div className="mt-4 space-y-3">
            {RETHINK_TECH_STEPS.map((st) => (
              <div
                key={st.step}
                className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                  {st.step}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{st.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {st.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actividad interactiva: Inventa una solución tecnológica */}
      <section className="rounded-2xl border border-amber-200 bg-white p-6 dark:border-amber-900/70 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-600 text-white">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                Actividad interactiva
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Inventa una solución tecnológica
              </h2>
            </div>
          </div>

          {progress.lab3Invention && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Ficha creativa guardada
            </span>
          )}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/70">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Reto ambiental propuesto:
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            En muchas organizaciones y centros educativos se desperdicia agua en lavamanos, energía eléctrica en oficinas vacías o se acumulan residuos plásticos y de papel sin separación. Diseña un instrumento o dispositivo tecnológico que ayude a cuidar el medio ambiente y preséntalo en tu ficha creativa.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleSaveInvention} className="space-y-4 lg:col-span-6">
            <div>
              <label
                htmlFor="inv-name"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Nombre del invento
              </label>
              <input
                id="inv-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: EcoSensor SENA de Agua y Energía"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="inv-problem"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Problema que busca solucionar
              </label>
              <textarea
                id="inv-problem"
                rows={2}
                required
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Ej: Desperdicio de agua potable y luces encendidas cuando no hay personal en las aulas u oficinas."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="inv-materials"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Materiales que se podrían utilizar
              </label>
              <input
                id="inv-materials"
                type="text"
                required
                value={materials}
                onChange={(e) => setMaterials(e.target.value)}
                placeholder="Ej: Plástico reciclado, sensor infrarrojo, panel solar pequeño, microcontrolador."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="inv-works"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Cómo funcionaría
              </label>
              <textarea
                id="inv-works"
                rows={3}
                required
                value={howItWorks}
                onChange={(e) => setHowItWorks(e.target.value)}
                placeholder="Describe paso a paso su funcionamiento técnico y práctico."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="inv-benefit"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Beneficio para el medio ambiente
              </label>
              <textarea
                id="inv-benefit"
                rows={2}
                required
                value={environmentalBenefit}
                onChange={(e) => setEnvironmentalBenefit(e.target.value)}
                placeholder="Ej: Reduce el consumo eléctrico y de agua en un 35 %, disminuyendo la huella ecológica organizacional."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
            >
              Generar y guardar ficha creativa (+80 pts)
            </button>
          </form>

          {/* Vista previa de la Ficha Creativa */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-700">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Ficha Creativa Tecnológica
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {name.trim() || 'Tu Invento Ambiental'}
                    </h3>
                  </div>
                </div>
                {showCardPreview && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Imprimir
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="rounded-xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Problema que soluciona
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {problem.trim() ||
                      'Completa el formulario para visualizar aquí el problema ambiental identificado.'}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Materiales sugeridos
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {materials.trim() || 'Enumera materiales reciclados, electrónicos o sostenibles.'}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 dark:bg-slate-900">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Mecanismo de funcionamiento
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {howItWorks.trim() || 'Explica cómo opera tu propuesta paso a paso.'}
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/50">
                  <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Beneficio ambiental
                  </p>
                  <p className="mt-1 text-emerald-950 dark:text-emerald-100">
                    {environmentalBenefit.trim() ||
                      'Describe el impacto positivo en la biosfera y los recursos.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onNavigate('integracion');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          Continuar a Sección 4: Integremos los Tres Laboratorios
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
