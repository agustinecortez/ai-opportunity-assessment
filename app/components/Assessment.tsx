"use client";

import { useState } from "react";
import LandingScreen from "./LandingScreen";
import OverviewScreen from "./OverviewScreen";
import QuestionScreen from "./QuestionScreen";
import TransitionScreen from "./TransitionScreen";
import ResultsScreen from "./ResultsScreen";
import { QUESTIONS } from "@/app/data/questions";

type Screen = "landing" | "overview" | "question" | "transition" | "results";

// Section boundaries (0-indexed question indices)
const SECTION_END = { 1: 3, 2: 7, 3: 11 } as const;

export default function Assessment() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [completedSection, setCompletedSection] = useState<1 | 2>(1);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUESTIONS.length).fill(null)
  );

  // Landing → Overview
  const handleStart = () => setScreen("overview");

  // Overview → Q1
  const handleBeginAssessment = () => {
    setCurrentQuestion(0);
    setScreen("question");
  };

  // Record answer for current question
  const handleAnswer = (value: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentQuestion] = value;
      return next;
    });
  };

  // Advance — intercept section boundaries to show transition screens
  const handleNext = () => {
    if (currentQuestion === SECTION_END[1]) {
      setCompletedSection(1);
      setScreen("transition");
    } else if (currentQuestion === SECTION_END[2]) {
      setCompletedSection(2);
      setScreen("transition");
    } else if (currentQuestion === SECTION_END[3]) {
      setScreen("results");
    } else {
      setCurrentQuestion((q) => q + 1);
    }
  };

  // Transition → next section Q1
  const handleContinueFromTransition = () => {
    setCurrentQuestion((q) => q + 1);
    setScreen("question");
  };

  // Go back one question (stays within question screen)
  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((q) => q - 1);
    }
  };

  // Reset everything to landing
  const handleRestart = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setCurrentQuestion(0);
    setScreen("landing");
  };

  if (screen === "landing")
    return <LandingScreen onStart={handleStart} />;

  if (screen === "overview")
    return <OverviewScreen onBegin={handleBeginAssessment} />;

  if (screen === "question")
    return (
      <QuestionScreen
        question={QUESTIONS[currentQuestion]}
        questionIndex={currentQuestion}
        totalQuestions={QUESTIONS.length}
        selectedValue={answers[currentQuestion]}
        onAnswer={handleAnswer}
        onNext={handleNext}
        onBack={handleBack}
      />
    );

  if (screen === "transition")
    return (
      <TransitionScreen
        completedSection={completedSection}
        onContinue={handleContinueFromTransition}
      />
    );

  return (
    <ResultsScreen answers={answers as number[]} onRestart={handleRestart} />
  );
}
