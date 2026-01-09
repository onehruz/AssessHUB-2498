import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Question {
  id: string;
  type: "multiple-choice" | "short-text";
  question: string;
  options?: string[];
}

interface Answer {
  questionId: string;
  value: string;
}

// Mock test data
const mockTest = {
  title: "Frontend Developer Assessment",
  description: "This assessment evaluates your React, TypeScript, and CSS skills.",
  timeLimit: 45, // minutes
  passingScore: 70,
  questions: [
    {
      id: "1",
      type: "multiple-choice" as const,
      question: "What is the correct way to create a functional component in React?",
      options: [
        "function MyComponent() { return <div />; }",
        "class MyComponent { render() { return <div />; } }",
        "const MyComponent = new Component(<div />);",
        "React.createComponent('MyComponent', <div />);",
      ],
    },
    {
      id: "2",
      type: "multiple-choice" as const,
      question: "Which hook is used to manage state in a functional component?",
      options: ["useEffect", "useState", "useContext", "useReducer"],
    },
    {
      id: "3",
      type: "short-text" as const,
      question: "Explain the difference between 'props' and 'state' in React. Provide a brief example of when you would use each.",
    },
    {
      id: "4",
      type: "multiple-choice" as const,
      question: "What CSS property is used to create a flexbox container?",
      options: ["display: flex", "position: flex", "flex: container", "layout: flexbox"],
    },
    {
      id: "5",
      type: "short-text" as const,
      question: "Describe how you would optimize a React application that is experiencing slow rendering performance.",
    },
  ],
};

export default function TakeTest() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [timeRemaining, setTimeRemaining] = useState(mockTest.timeLimit * 60);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Timer
  useEffect(() => {
    if (!hasStarted || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasStarted, isSubmitted]);

  // Auto-save
  useEffect(() => {
    if (!hasStarted || isSubmitted || answers.length === 0) return;

    const saveTimer = setTimeout(() => {
      setLastSaved(new Date());
      // Mock save to server
      console.log("Auto-saved answers:", answers);
    }, 2000);

    return () => clearTimeout(saveTimer);
  }, [answers, hasStarted, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getCurrentAnswer = useCallback(() => {
    const question = mockTest.questions[currentQuestion];
    return answers.find((a) => a.questionId === question.id)?.value || "";
  }, [currentQuestion, answers]);

  const setAnswer = (value: string) => {
    const question = mockTest.questions[currentQuestion];
    setAnswers((prev) => {
      const existing = prev.findIndex((a) => a.questionId === question.id);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { questionId: question.id, value };
        return updated;
      }
      return [...prev, { questionId: question.id, value }];
    });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setIsSubmitDialogOpen(false);
    // Mock submission
    console.log("Submitted answers:", answers);
  };

  const answeredCount = mockTest.questions.filter((q) =>
    answers.find((a) => a.questionId === q.id && a.value)
  ).length;

  // Start screen
  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg border-0 shadow-xl shadow-black/10 animate-fade-in-up">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <ClipboardIcon className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mb-2">{mockTest.title}</h1>
              <p className="text-muted-foreground">{mockTest.description}</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Questions</span>
                <span className="font-semibold">{mockTest.questions.length}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Time Limit</span>
                <span className="font-semibold">{mockTest.timeLimit} minutes</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Passing Score</span>
                <span className="font-semibold">{mockTest.passingScore}%</span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <div className="flex gap-3">
                <AlertIcon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-medium mb-1">Before you begin</p>
                  <ul className="list-disc list-inside space-y-1 text-amber-700">
                    <li>Ensure you have a stable internet connection</li>
                    <li>The timer starts as soon as you begin</li>
                    <li>Your progress is auto-saved</li>
                    <li>You can navigate between questions</li>
                  </ul>
                </div>
              </div>
            </div>

            <Button
              className="w-full h-12 text-base font-semibold rounded-xl"
              onClick={() => setHasStarted(true)}
            >
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Submitted screen
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg border-0 shadow-xl shadow-black/10 animate-fade-in-up">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-6">
              <CheckIcon className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Assessment Completed!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for completing the {mockTest.title}. Your responses have been submitted successfully.
            </p>
            <div className="bg-muted rounded-xl p-4 mb-6">
              <p className="text-sm text-muted-foreground">
                You answered {answeredCount} of {mockTest.questions.length} questions
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              The hiring team will review your submission and get back to you soon.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = mockTest.questions[currentQuestion];
  const isTimeWarning = timeRemaining < 300; // Less than 5 minutes

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{mockTest.title}</p>
            <p className="text-sm font-medium">
              Question {currentQuestion + 1} of {mockTest.questions.length}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {lastSaved && (
              <span className="text-xs text-muted-foreground hidden sm:block">
                Auto-saved
              </span>
            )}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-semibold ${
                isTimeWarning
                  ? "bg-red-100 text-red-700"
                  : "bg-muted text-foreground"
              }`}
            >
              <ClockIcon className="w-4 h-4" />
              {formatTime(timeRemaining)}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{
              width: `${((currentQuestion + 1) / mockTest.questions.length) * 100}%`,
            }}
          />
        </div>
      </header>

      {/* Question */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <Card className="border-0 shadow-lg shadow-black/5 animate-fade-in-up">
          <CardContent className="p-8">
            <div className="mb-8">
              <span className="text-sm font-medium text-primary mb-2 block">
                Question {currentQuestion + 1}
              </span>
              <h2 className="text-xl font-semibold">{question.question}</h2>
            </div>

            {question.type === "multiple-choice" ? (
              <RadioGroup
                value={getCurrentAnswer()}
                onValueChange={setAnswer}
                className="space-y-3"
              >
                {question.options?.map((option, index) => (
                  <Label
                    key={index}
                    htmlFor={`option-${index}`}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      getCurrentAnswer() === index.toString()
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-muted-foreground/30"
                    }`}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <span>{option}</span>
                  </Label>
                ))}
              </RadioGroup>
            ) : (
              <div className="space-y-2">
                <Textarea
                  placeholder="Type your answer here..."
                  value={getCurrentAnswer()}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="min-h-40 rounded-xl text-base"
                />
                <p className="text-xs text-muted-foreground text-right">
                  {getCurrentAnswer().length} characters
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="gap-2"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Previous
          </Button>

          <div className="flex gap-2">
            {/* Question dots */}
            <div className="hidden sm:flex items-center gap-1.5">
              {mockTest.questions.map((q, i) => {
                const isAnswered = answers.find((a) => a.questionId === q.id && a.value);
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      i === currentQuestion
                        ? "w-6 bg-primary"
                        : isAnswered
                        ? "bg-primary/50"
                        : "bg-muted"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {currentQuestion === mockTest.questions.length - 1 ? (
            <Button onClick={() => setIsSubmitDialogOpen(true)} className="gap-2">
              Submit Test
              <CheckIcon className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={() =>
                setCurrentQuestion(Math.min(mockTest.questions.length - 1, currentQuestion + 1))
              }
              className="gap-2"
            >
              Next
              <ArrowRightIcon className="w-4 h-4" />
            </Button>
          )}
        </div>
      </main>

      {/* Submit Dialog */}
      <Dialog open={isSubmitDialogOpen} onOpenChange={setIsSubmitDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit your assessment?</DialogTitle>
            <DialogDescription>
              You have answered {answeredCount} of {mockTest.questions.length} questions.
              {answeredCount < mockTest.questions.length && (
                <span className="block mt-2 text-amber-600">
                  Warning: You have {mockTest.questions.length - answeredCount} unanswered questions.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setIsSubmitDialogOpen(false)}
            >
              Review Answers
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              Submit Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ClipboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}
