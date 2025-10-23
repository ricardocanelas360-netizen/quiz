import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { QuizResult } from "@/pages/Home";
import questions from "@/data/questions.json";

interface QuizProps {
  userName: string;
  onComplete: (result: QuizResult) => void;
}

interface Question {
  id: number;
  question: string;
  alternatives: string[];
  correctAnswer: number;
}

export default function Quiz({ userName, onComplete }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [answered, setAnswered] = useState(false);

  const currentQuestion = questions[currentQuestionIndex] as Question;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasAnswered = selectedAnswers[currentQuestionIndex] !== null;

  const handleSelectAnswer = (index: number) => {
    if (!answered) {
      const newAnswers = [...selectedAnswers];
      newAnswers[currentQuestionIndex] = index;
      setSelectedAnswers(newAnswers);
      setAnswered(true);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      completeQuiz();
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswered(false);
    }
  };

  const completeQuiz = () => {
    const correctAnswers = selectedAnswers.reduce((count: number, answer: number | null, index: number) => {
      return answer === (questions[index] as Question).correctAnswer ? count + 1 : count;
    }, 0);

    const percentage = Math.round((correctAnswers / questions.length) * 100);
    let performance = "";

    if (percentage >= 80) {
      performance = "Excelente!";
    } else if (percentage >= 50) {
      performance = "Bom desempenho";
    } else {
      performance = "Precisa melhorar";
    }

    onComplete({
      userName,
      correctAnswers,
      totalQuestions: questions.length,
      percentage,
      performance,
    });
  };

  const isCorrect =
    answered && selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer;

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Questão {currentQuestionIndex + 1} de {questions.length}
            </span>
            <span className="text-sm font-medium text-indigo-600">
              {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <Card className="p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.alternatives.map((alternative, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={answered}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswers[currentQuestionIndex] === index
                      ? isCorrect
                        ? "border-green-500 bg-green-50"
                        : "border-red-500 bg-red-50"
                      : answered && index === currentQuestion.correctAnswer
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-indigo-300 bg-white"
                  } ${answered ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${
                        selectedAnswers[currentQuestionIndex] === index
                          ? isCorrect
                            ? "border-green-500 bg-green-500"
                            : "border-red-500 bg-red-500"
                          : answered && index === currentQuestion.correctAnswer
                          ? "border-green-500 bg-green-500"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedAnswers[currentQuestionIndex] === index && (
                        <span className="text-white font-bold">✓</span>
                      )}
                      {answered &&
                        index === currentQuestion.correctAnswer &&
                        selectedAnswers[currentQuestionIndex] !== index && (
                          <span className="text-white font-bold">✓</span>
                        )}
                    </div>
                    <span className="text-gray-800 font-medium">{alternative}</span>
                  </div>
                </button>
              ))}
            </div>

            {answered && (
              <div
                className={`mt-4 p-4 rounded-lg ${
                  isCorrect
                    ? "bg-green-50 border border-green-200 text-green-800"
                    : "bg-red-50 border border-red-200 text-red-800"
                }`}
              >
                <p className="font-semibold">
                  {isCorrect ? "✓ Resposta correta!" : "✗ Resposta incorreta"}
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            {currentQuestionIndex > 0 && (
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentQuestionIndex(currentQuestionIndex - 1);
                  setAnswered(true);
                }}
                className="flex-1"
              >
                Anterior
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!hasAnswered}
              className={`flex-1 ${
                hasAnswered
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {isLastQuestion ? "Finalizar" : "Próxima"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

