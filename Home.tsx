import { useState } from "react";
import Quiz from "@/components/Quiz";
import WelcomeScreen from "@/components/WelcomeScreen";
import ResultsScreen from "@/components/ResultsScreen";

export type QuizState = "welcome" | "quiz" | "results";

export interface QuizResult {
  userName: string;
  correctAnswers: number;
  totalQuestions: number;
  percentage: number;
  performance: string;
}

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>("welcome");
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [userName, setUserName] = useState("");

  const handleStartQuiz = (name: string) => {
    setUserName(name);
    setQuizState("quiz");
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
    setQuizState("results");
  };

  const handleRestart = () => {
    setQuizState("welcome");
    setUserName("");
    setQuizResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {quizState === "welcome" && (
        <WelcomeScreen onStart={handleStartQuiz} />
      )}
      {quizState === "quiz" && (
        <Quiz userName={userName} onComplete={handleQuizComplete} />
      )}
      {quizState === "results" && quizResult && (
        <ResultsScreen result={quizResult} onRestart={handleRestart} />
      )}
    </div>
  );
}

