"use client";

import { useState } from "react";

import { motion } from "framer-motion";

import {
  Brain,
  Shield,
  Scale,
  Send,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export default function Home() {

  // =========================
  // CASOS DE ESTUDIO
  // =========================

  const studyCases = [

    {
      id: 1,

      title: "Caso de Privacidad Digital",

      content: `
Una empresa tecnológica desarrolla una aplicación móvil
que permite a los usuarios compartir su ubicación en tiempo real
para obtener recomendaciones personalizadas de servicios cercanos.

Durante el registro, la aplicación solicita acceso permanente
a la ubicación y otros datos personales, pero las políticas
de privacidad son extensas, poco claras y difíciles de comprender.

Meses después, diversos medios de comunicación revelan
que la empresa vendió información de ubicación y hábitos
de consumo de los usuarios a compañías de publicidad
y análisis de mercado sin consentimiento explícito.

Como consecuencia, varios usuarios presentan demandas
argumentando vulneración del derecho a la privacidad,
uso indebido de datos personales y falta de transparencia
en el tratamiento de la información.

Analice el caso desde la perspectiva social, tecnológica y jurídica.
Considere los riesgos asociados al manejo de datos personales,
la responsabilidad de las empresas tecnológicas y el impacto
que este tipo de prácticas puede generar en la sociedad.
`,
    },

    {
      id: 2,

      title: "Caso de Inteligencia Artificial y Vigilancia",

      content: `
Una universidad implementa un sistema de reconocimiento facial
basado en inteligencia artificial para registrar automáticamente
la asistencia de los estudiantes y reforzar la seguridad dentro del campus.

El sistema utiliza cámaras ubicadas en diferentes áreas
de la institución y almacena información biométrica
de todos los estudiantes en una base de datos centralizada.

Aunque las autoridades universitarias afirman que la medida
mejora la seguridad y optimiza procesos administrativos,
un grupo de estudiantes y docentes expresa preocupación
por el posible uso indebido de los datos biométricos,
la vigilancia constante y la falta de consentimiento informado.

Además, algunos estudiantes denuncian errores en el sistema,
ya que ciertos rostros no son identificados correctamente,
generando problemas en el registro de asistencia.

Analice las implicaciones sociales, tecnológicas y legales del caso.
Considere aspectos relacionados con privacidad,
protección de datos, ética en inteligencia artificial
y responsabilidad institucional.
`,
    },

    {
      id: 3,

      title: "Caso de Redes Sociales y Libertad de Expresión",

      content: `
Una reconocida red social elimina publicaciones y suspende cuentas
de varios usuarios por considerar que difundían información falsa
y contenido potencialmente dañino para la sociedad.

Los usuarios afectados argumentan que la plataforma
está vulnerando su derecho a la libertad de expresión,
mientras que la empresa sostiene que sus políticas internas
buscan proteger a la comunidad digital y evitar la desinformación.

El caso genera un amplio debate público sobre el poder
de las plataformas tecnológicas para controlar el contenido
publicado por millones de personas y sobre los límites
entre moderación digital y censura.

Por otro lado, especialistas en tecnología advierten
que los algoritmos utilizados para detectar contenido inapropiado
pueden cometer errores y afectar injustamente a ciertos usuarios.

Analice el caso desde el enfoque social, tecnológico y jurídico.
Considere temas relacionados con libertad de expresión,
responsabilidad de las plataformas digitales,
uso de algoritmos y regulación tecnológica.
`,
    },

  ];

  // =========================
  // STATES
  // =========================

  const [selectedCase, setSelectedCase] =
    useState(studyCases[0]);

  const [studentResponse, setStudentResponse] =
    useState("");

  const [evaluation, setEvaluation] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(false);

  // =========================
  // EVALUAR RESPUESTA
  // =========================

  const handleEvaluate = async () => {

    if (!studentResponse) {

      alert("Escribe una respuesta");

      return;

    }

    try {

      setLoading(true);

      const response = await fetch(
        "/api/evaluate",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            caseText:
              selectedCase.content,

            studentResponse,

          }),

        }
      );

      const data =
        await response.json();

      setEvaluation(data);

    } catch (error) {

      console.log(error);

      alert(
        "Error evaluando respuesta"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <main className="relative flex min-h-screen overflow-hidden bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white">
      {/* BACKGROUND LIGHTS */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[150px]" />

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[150px]" />

      <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-violet-500/10 rounded-full blur-[120px]" />

      {/* SIDEBAR */}

      <motion.aside

        initial={{ x: -80, opacity: 0 }}

        animate={{ x: 0, opacity: 1 }}

        transition={{ duration: 0.6 }}

        className="w-80 bg-white/5 backdrop-blur-xl border-r border-white/10 p-8 z-10"
      >

        <h1 className="flex items-center gap-3 text-4xl font-black mb-12">

          <Brain className="text-cyan-400" size={40} />

          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AI Dashboard
          </span>

        </h1>

        <nav className="space-y-4">

          {studyCases.map((studyCase) => (

            <button
              key={studyCase.id}

              onClick={() => {

                setSelectedCase(studyCase);

                setEvaluation(null);

                setStudentResponse("");

              }}

              className={`
w-full text-left p-5 rounded-2xl transition-all duration-300 font-medium

${selectedCase.id === studyCase.id
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-2xl scale-[1.02]"
                  : "bg-white/5 hover:bg-white/10 border border-white/5"
                }
`}
            >

              {studyCase.title}

            </button>

          ))}

        </nav>

      </motion.aside>

      {/* CONTENIDO */}

      <motion.section

        initial={{ opacity: 0, y: 30 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.7 }}

        className="flex-1 p-12 overflow-y-auto z-10"
      >

        <div className="mb-8">

          <div className="flex items-center gap-5 mb-6">

            <div className="p-4 rounded-3xl bg-cyan-500/10 border border-cyan-400/20">
              <Sparkles className="text-cyan-400" size={40} />
            </div>

            <h2 className="text-6xl font-black leading-tight">

              Academic AI

              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Evaluation Platform
              </span>

            </h2>

          </div>

          <p className="text-zinc-400 text-lg">
            Plataforma de evaluación académica con inteligencia artificial.
          </p>

        </div>

        {/* CARD */}

        <motion.div

          initial={{ opacity: 0, scale: 0.95 }}

          animate={{ opacity: 1, scale: 1 }}

          transition={{ duration: 0.5 }}

          className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-10 shadow-2xl"
        >

          <h3 className="text-4xl font-bold mb-8">
            {selectedCase.title}
          </h3>

          {/* CASO */}

          <div className="space-y-5 text-zinc-300 leading-loose max-h-[400px] overflow-y-auto pr-4 bg-black/20 border border-white/5 rounded-3xl p-6">

            <p className="whitespace-pre-wrap">
              {selectedCase.content}
            </p>

          </div>

          {/* RESPUESTA */}

          <div className="mt-10">

            <h4 className="text-xl font-semibold mb-4">
              Resolución del estudiante
            </h4>

            <textarea
              value={studentResponse}

              onChange={(e) =>
                setStudentResponse(
                  e.target.value
                )
              }

              placeholder="Escribe aquí tu análisis..."

              className="
w-full h-60
bg-black/30
border border-white/10
rounded-3xl
p-6
outline-none
resize-none
backdrop-blur-xl
focus:border-cyan-400
transition-all
text-lg
"
            />

            <button
              onClick={handleEvaluate}

              className="
mt-6
bg-gradient-to-r from-cyan-500 to-blue-600
px-8
py-4
rounded-2xl
font-bold
text-lg
hover:scale-105
hover:shadow-2xl
transition-all
duration-300
"
            >

              <div className="flex items-center gap-2">

                <Send size={20} />

                Enviar resolución

              </div>

            </button>

            {/* LOADING */}

            {loading && (

              <div className="flex items-center gap-3 mt-6">

                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></div>

                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-100"></div>

                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-200"></div>

                <p className="text-zinc-400">
                  AI is analyzing the response...
                </p>

              </div>

            )}

            {/* RESULTADOS */}

            {evaluation && (

              <div className="mt-10 bg-black/30 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl">

                <h3 className="text-2xl font-bold mb-6">
                  Resultado IA
                </h3>

                <p className="mb-8 text-3xl font-bold text-cyan-400">

                  <strong>Nota:</strong>{" "}

                  {evaluation.nota}/10

                </p>

                {/* FORTALEZAS */}

                <div className="mb-6">

                  <h4 className="font-semibold mb-2">
                    <div className="flex items-center gap-2">

                      <CheckCircle2
                        className="text-green-400"
                        size={20}
                      />

                      Fortalezas

                    </div>
                  </h4>

                  <ul className="list-disc ml-6 space-y-2">

                    {evaluation.fortalezas?.map(
                      (
                        item: string,
                        index: number
                      ) => (

                        <li key={index}>
                          {item}
                        </li>

                      )
                    )}

                  </ul>

                </div>

                {/* ERRORES */}

                <div className="mb-6">

                  <h4 className="font-semibold mb-2">
                    <div className="flex items-center gap-2">

                      <AlertTriangle
                        className="text-red-400"
                        size={20}
                      />

                      Errores

                    </div>
                  </h4>

                  <ul className="list-disc ml-6 space-y-2">

                    {evaluation.errores?.map(
                      (
                        item: string,
                        index: number
                      ) => (

                        <li key={index}>
                          {item}
                        </li>

                      )
                    )}

                  </ul>

                </div>

                {/* RETROALIMENTACIÓN */}

                <div>

                  <h4 className="font-semibold mb-2">
                    Retroalimentación
                  </h4>

                  <p className="text-zinc-300 leading-relaxed">

                    {evaluation.retroalimentacion}

                  </p>

                </div>

              </div>

            )}

          </div>

        </motion.div>

      </motion.section>

    </main>

  );

}