import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { QuizResult } from "@/pages/Home";

interface ResultsScreenProps {
  result: QuizResult;
  onRestart: () => void;
}

export default function ResultsScreen({ result, onRestart }: ResultsScreenProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<any>(null);

  useEffect(() => {
    renderChart();
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [result]);

  const renderChart = () => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    // Destruir gráfico anterior se existir
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Aguardar Chart.js estar disponível
    const checkChart = setInterval(() => {
      const Chart = (window as any).Chart;
      if (Chart) {
        clearInterval(checkChart);
        try {
          chartInstanceRef.current = new Chart(ctx, {
            type: "doughnut",
            data: {
              labels: ["Acertos", "Erros"],
              datasets: [
                {
                  data: [
                    result.correctAnswers,
                    result.totalQuestions - result.correctAnswers,
                  ],
                  backgroundColor: ["#10b981", "#ef4444"],
                  borderColor: ["#059669", "#dc2626"],
                  borderWidth: 2,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: {
                  position: "bottom" as const,
                  labels: {
                    font: {
                      size: 14,
                      weight: "bold" as const,
                    },
                    padding: 20,
                    usePointStyle: true,
                  },
                },
              },
            },
          });
        } catch (error) {
          console.error("Erro ao criar gráfico:", error);
        }
      }
    }, 100);

    // Limpar intervalo após 5 segundos se Chart.js não estiver disponível
    setTimeout(() => clearInterval(checkChart), 5000);
  };

  const getPerformanceColor = () => {
    if (result.percentage >= 80) return "text-green-600";
    if (result.percentage >= 50) return "text-blue-600";
    return "text-red-600";
  };

  const getPerformanceBgColor = () => {
    if (result.percentage >= 80) return "bg-green-50 border-green-200";
    if (result.percentage >= 50) return "bg-blue-50 border-blue-200";
    return "bg-red-50 border-red-200";
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <Card className="p-8 space-y-8">
          {/* Cabeçalho com resultado */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-800">Quiz Concluído!</h1>
            <p className="text-xl text-gray-600">Parabéns, {result.userName}!</p>
          </div>

          {/* Estatísticas principais */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Acertos</p>
              <p className="text-3xl font-bold text-green-600">{result.correctAnswers}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Erros</p>
              <p className="text-3xl font-bold text-red-600">
                {result.totalQuestions - result.correctAnswers}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Percentual</p>
              <p className={`text-3xl font-bold ${getPerformanceColor()}`}>
                {result.percentage}%
              </p>
            </div>
          </div>

          {/* Mensagem de desempenho */}
          <div
            className={`border rounded-lg p-6 text-center ${getPerformanceBgColor()}`}
          >
            <p className={`text-2xl font-bold ${getPerformanceColor()}`}>
              {result.performance}
            </p>
          </div>

          {/* Gráfico */}
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
              Gráfico de Desempenho
            </h3>
            <div className="flex justify-center">
              <div style={{ width: "300px", height: "300px" }}>
                <canvas ref={chartRef} />
              </div>
            </div>
          </div>

          {/* Botão para reiniciar */}
          <Button
            onClick={onRestart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Fazer Quiz Novamente
          </Button>
        </Card>
      </div>
    </div>
  );
}

