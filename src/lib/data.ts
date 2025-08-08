import type { User } from 'lucide-react';

export const doctors = [
  { id: '1', name: 'Dr. Anjali Sharma', specialty: 'Cardiologist', isOnline: true, avatar: 'https://placehold.co/100x100.png' },
  { id: '2', name: 'Dr. Vikram Singh', specialty: 'Dermatologist', isOnline: false, avatar: 'https://placehold.co/100x100.png' },
  { id: '3', name: 'Dr. Priya Mehta', specialty: 'Pediatrician', isOnline: true, avatar: 'https://placehold.co/100x100.png' },
  { id: '4', name: 'Dr. Rohan Gupta', specialty: 'General Physician', isOnline: true, avatar: 'https://placehold.co/100x100.png' },
];

export const articles = [
  {
    id: '1',
    title: 'The Importance of a Balanced Diet',
    category: 'Nutrition',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'vegetables fruits',
    content: `A balanced diet is a cornerstone of good health. It provides your body with the essential nutrients, vitamins, and minerals it needs to function correctly. Without balanced nutrition, your body is more prone to disease, infection, fatigue, and low performance. A healthy diet should include a variety of fruits, vegetables, whole grains, lean proteins, and healthy fats. It's not about strict limitations, but rather feeling great, having more energy, improving your health, and boosting your mood.`
  },
  {
    id: '2',
    title: 'Benefits of Regular Handwashing',
    category: 'Hygiene',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'soap hands',
    content: `Handwashing is one of the most effective and simplest ways to prevent the spread of germs. Clean hands can stop germs from spreading from one person to another and throughout an entire community. You can help yourself and your loved ones stay healthy by washing your hands often, especially during these key times when you are likely to get and spread germs: before, during, and after preparing food; before and after eating food; and after using the toilet.`
  },
  {
    id: '3',
    title: 'Managing Common Cold Symptoms',
    category: 'Common Illnesses',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'sick tissue',
    content: `The common cold is a viral infection of your nose and throat (upper respiratory tract). It's usually harmless, although it might not feel that way. Many types of viruses can cause a common cold. While there's no cure for the common cold, you can manage symptoms by getting plenty of rest, staying hydrated by drinking water, juice, or warm lemon water, and soothing a sore throat with gargling salt water. Over-the-counter medications can also help ease symptoms.`
  },
];

export const medicines = [
    { id: '1', name: 'Paracetamol', dosage: '500mg', time: 'After Lunch', prescription: '/prescriptions/1.jpg' },
    { id: '2', name: 'Atorvastatin', dosage: '20mg', time: 'After Dinner', prescription: '/prescriptions/2.jpg' },
    { id: '3', name: 'Metformin', dosage: '1000mg', time: 'Before Breakfast', prescription: null },
];

export const healthServices = [
    { id: '1', name: 'City Clinic', type: 'Clinic', lat: 28.6139, lng: 77.2090 },
    { id: '2', 'name': 'Wellness Pharmacy', type: 'Pharmacy', lat: 28.6150, lng: 77.2100 },
    { id: '3', 'name': 'Community Health Camp', type: 'Camp', lat: 28.6125, lng: 77.2120 },
    { id: '4', 'name': 'Hope Hospital', type: 'Clinic', lat: 28.6100, lng: 77.2085 },
];
