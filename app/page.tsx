"use client";

import { useState } from "react";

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

    <main className="flex min-h-screen bg-zinc-950 text-white">

      {/* SIDEBAR */}

      <aside className="w-72 bg-zinc-900 border-r border-zinc-800 p-6">

        <h1 className="text-2xl font-bold mb-10">
          Dashboard IA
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

              className={`w-full text-left p-3 rounded-xl transition

              ${selectedCase.id === studyCase.id

                  ? "bg-white text-black"

                  : "bg-zinc-800 hover:bg-zinc-700"

                }`}
            >

              {studyCase.title}

            </button>

          ))}

        </nav>

      </aside>

      {/* CONTENIDO */}

      <section className="flex-1 p-10">

        <div className="mb-8">

          <h2 className="text-4xl font-bold mb-3">
            Sociedad, Tecnología y Derecho
          </h2>

          <p className="text-zinc-400">
            Plataforma de evaluación académica con inteligencia artificial.
          </p>

        </div>

        {/* CARD */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <h3 className="text-2xl font-semibold mb-6">
            {selectedCase.title}
          </h3>

          {/* CASO */}

          <div className="space-y-5 text-zinc-300 leading-relaxed max-h-[400px] overflow-y-auto pr-4">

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

              className="w-full h-52 bg-zinc-950 border border-zinc-700 rounded-2xl p-5 outline-none resize-none"
            />

            <button
              onClick={handleEvaluate}

              className="mt-6 bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:opacity-80 transition"
            >

              Enviar resolución

            </button>

            {/* LOADING */}

            {loading && (

              <p className="mt-4 text-zinc-400">
                La IA está evaluando...
              </p>

            )}

            {/* RESULTADOS */}

            {evaluation && (

              <div className="mt-10 bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                <h3 className="text-2xl font-bold mb-6">
                  Resultado IA
                </h3>

                <p className="mb-6 text-lg">

                  <strong>Nota:</strong>{" "}

                  {evaluation.nota}/10

                </p>

                {/* FORTALEZAS */}

                <div className="mb-6">

                  <h4 className="font-semibold mb-2">
                    Fortalezas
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
                    Errores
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

        </div>

      </section>

    </main>

  );

}