'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, RotateCcw, Calendar, CheckCircle2 } from 'lucide-react';
import { quizQuestions, getQuizRecommendation, QuizRecommendation } from '@/data/quizData';

export default function HairQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [recommendation, setRecommendation] = useState<QuizRecommendation | null>(null);

  const handleSelectOption = (questionId: string, value: string) => {
    const updatedAnswers = { ...answers, [questionId]: value };
    setAnswers(updatedAnswers);

    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate recommendation
      const rec = getQuizRecommendation(updatedAnswers);
      setRecommendation(rec);
      setCurrentStep(quizQuestions.length); // Results step
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setRecommendation(null);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setRecommendation(null);
  };

  const currentQuestion = quizQuestions[currentStep];
  const progressPercent = (currentStep / quizQuestions.length) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto border border-luxury-border/60 bg-luxury-charcoal/30 backdrop-blur-md p-8 md:p-12 rounded-none relative overflow-hidden">
      {/* Absolute luxury background glow */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="inline-flex items-center space-x-2 text-gold mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="font-sans text-xs tracking-[0.3em] uppercase">Tattvam AI Assistant</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl text-white">AI Hair Consultation Quiz</h2>
        <p className="font-sans text-xs text-gray-400 mt-2">
          Discover the perfect luxury treatment for your unique hair profile in 1 minute.
        </p>
      </div>

      {/* Progress Bar (Only during quiz) */}
      {currentStep < quizQuestions.length && (
        <div className="w-full h-[1px] bg-luxury-border/60 mb-10 relative">
          <motion.div
            className="absolute top-0 bottom-0 left-0 bg-gold"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      {/* Main Container */}
      <div className="min-h-[280px] flex flex-col justify-between relative z-10">
        <AnimatePresence mode="wait">
          {currentStep < quizQuestions.length ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-serif text-lg sm:text-xl text-white">
                  {currentQuestion.question}
                </h3>
                {currentQuestion.description && (
                  <p className="font-sans text-xs text-gray-500 mt-1">
                    {currentQuestion.description}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option.value;
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(currentQuestion.id, option.value)}
                      className={`text-left p-4 border transition-all duration-300 font-sans text-xs tracking-wider uppercase flex items-center justify-between rounded-none ${
                        isSelected
                          ? 'border-gold bg-gold/10 text-white'
                          : 'border-luxury-border/60 bg-luxury-black/40 text-gray-400 hover:border-gold hover:text-white'
                      }`}
                    >
                      <span>{option.text}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            // Results screen
            recommendation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 text-center py-4"
              >
                <div className="mx-auto w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-2">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">
                    Your Tailored Ritual
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                    {recommendation.title}
                  </h3>
                </div>

                <div className="max-w-xl mx-auto bg-luxury-black/50 border border-luxury-border/40 p-6 space-y-4 rounded-none text-left">
                  <h4 className="font-sans text-xs tracking-widest text-white uppercase font-bold">
                    Why this matches you:
                  </h4>
                  <p className="font-sans text-sm text-gray-300 leading-relaxed">
                    {recommendation.matchReason}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center space-x-2 border border-luxury-border/60 text-gray-400 hover:text-white hover:border-gold transition-colors font-sans text-xs tracking-widest uppercase px-6 py-3.5 rounded-none"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                  <Link
                    href={`/booking?service=${recommendation.serviceId}`}
                    className="inline-flex items-center space-x-2 bg-gold text-luxury-black hover:bg-gold-hover transition-colors font-sans text-xs tracking-widest uppercase font-semibold px-8 py-3.5 rounded-none"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Recommended Ritual</span>
                  </Link>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>

        {/* Footer controls (Only during active quiz) */}
        {currentStep > 0 && currentStep < quizQuestions.length && (
          <div className="flex justify-between items-center mt-8 pt-4 border-t border-luxury-border/40">
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 text-xs text-gray-500 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="text-xs text-gray-500 font-sans tracking-widest">
              Question {currentStep + 1} of {quizQuestions.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
