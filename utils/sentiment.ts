import React from 'react';

const positiveWords = [
  'happy', 'joy', 'wonderful', 'amazing', 'great', 'love', 'beautiful', 'fun', 'excited',
  'celebrate', 'fantastic', 'excellent', 'awesome', 'proud', 'thrilled', 'delightful',
  'good', 'nice', 'sweet', 'kind', 'pretty', 'lovely', 'hope', 'friend', 'memory',
  'laugh', 'smile', 'win', 'success', 'achieved', 'grateful', 'blessed', 'sunny',
  'peaceful', 'joyful', 'vibrant', 'brilliant', 'perfect'
];

const negativeWords = [
  'sad', 'angry', 'bad', 'terrible', 'hate', 'cried', 'frustrated', 'awful', 'miserable',
  'lonely', 'disappointed', 'stressed', 'anxious', 'pain', 'hurts', 'tough',
  'scared', 'wrong', 'nothing', 'never', 'cruel', 'vicious', 'leave', 'ends', 'don\'t',
  'won\'t', 'can\'t', 'not', 'no', 'without', 'lost', 'fear', 'grief', 'cry', 'alone',
  'empty', 'broken', 'worst', 'failed', 'scare', 'sorry'
];

const messages = {
  happy: [
    "What a wonderful day! Your happiness is making the flowers bloom brighter.",
    "Your garden is glowing with your good vibes!",
    "It sounds like you had an amazing day! Keep shining!",
    "Your cheerful words are like sunshine for the garden!"
  ],
  sad: [
    "It sounds like a tough day. Remember your garden is still growing, just like you are.",
    "Sending a little warmth. Even on cloudy days, flowers can grow.",
    "It's okay to have a bad day. Your garden is here to listen without judgement.",
    "Be gentle with yourself. Tomorrow is a new chance for sunshine."
  ],
  neutral: [
    "Did you know there are over 400,000 types of flowering plants?",
    "Every word you write is like a seed planted in your garden.",
    "The simple act of writing is a wonderful way to care for yourself.",
    "Your garden is growing beautifully with every thought you share."
  ]
};

type Mood = 'happy' | 'sad' | 'neutral';

// Simple function to get a random item from an array
const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const getLocalCompanionMessage = (text: string): string => {
  const words = text.toLowerCase().replace(/[^\w\s']/g, "").split(/\s+/);
  let positiveScore = 0;
  let negativeScore = 0;

  words.forEach(word => {
    if (positiveWords.includes(word)) {
      positiveScore++;
    }
    if (negativeWords.includes(word)) {
      negativeScore++;
    }
  });

  let mood: Mood = 'neutral';
  if (positiveScore > negativeScore) {
    mood = 'happy';
  } else if (negativeScore > positiveScore) {
    mood = 'sad';
  }

  return getRandom(messages[mood]);
};
