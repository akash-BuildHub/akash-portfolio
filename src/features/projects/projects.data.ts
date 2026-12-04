import { Camera, Hospital, Radar, ScanFace, ScanText, Smile, Trophy, Vote } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  year?: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  /** Card cover in `public/images/projects/`; without one the card shows placeholder art built from `icon`. */
  image?: string;
  link?: string;
  githubUrl?: string;
  categories: ProjectCategory[];
  featured?: boolean;
}

export type ProjectCategory = 'AI & ML' | 'Computer Vision' | 'Full Stack' | 'Enterprise' | 'Research';

export const projects: Project[] = [
  {
    id: 'ai-hrms-attendance',
    featured: true,
    categories: ['AI & ML', 'Computer Vision', 'Full Stack', 'Enterprise'],
    title: 'AI HRMS & Attendance',
    year: '2026',
    description:
      'AI-powered workforce platform integrating facial recognition, automated attendance, payroll-related workflows, and HR/admin dashboards. Powered by GPU face recognition (InsightFace + ONNX Runtime CUDA) and live multi-camera WebRTC streaming.',
    features: ['InsightFace', 'ONNX Runtime (CUDA)', 'FastAPI', 'WebRTC'],
    icon: ScanFace,
    image: '/images/projects/ai-attendance-cinematic.png',
  },
  {
    id: 'ai-election-prediction',
    featured: true,
    categories: ['AI & ML', 'Research'],
    title: 'AI Election Prediction',
    year: '2026',
    description:
      'A data-driven election forecasting system that leverages machine learning models on historical voting data, demographic indicators, and sentiment signals to predict constituency-level outcomes with confidence scoring and interactive visual analytics.',
    features: ['Machine Learning', 'Forecasting', 'Data Analytics'],
    icon: Vote,
    image: '/images/projects/ai-election-cinematic.png',
    link: 'https://owlytics-election-prediction.vercel.app/',
  },
  {
    id: 'cricket-shot-analysis',
    featured: true,
    categories: ['AI & ML', 'Computer Vision', 'Research'],
    title: 'Cricket Shot Analysis',
    year: '2026',
    description:
      'Cricket shot classifier built on a CNN-LSTM architecture with MobileNetV2 for video-based action recognition. Designed preprocessing and feature-engineering pipelines plus backend APIs for confidence scoring and performance tiering.',
    features: ['CNN-LSTM', 'MobileNetV2', 'FastAPI', 'Action Recognition'],
    icon: Trophy,
    image: '/images/projects/cricket-analysis-cinematic.png',
    link: 'https://ai-batting-classifier.vercel.app/',
  },
  {
    id: 'ai-person-tracking',
    categories: ['AI & ML', 'Computer Vision', 'Enterprise'],
    title: 'AI Person Tracking',
    year: '2026',
    description:
      'Real-time person detection and multi-object tracking pipeline using YOLO, processing RTSP streams with optimized inference. Implements frame-wise analytics and unique person counting.',
    features: ['YOLO', 'Multi-Object Tracking', 'RTSP', 'Python'],
    icon: Radar,
    image: '/images/projects/person-tracking-cinematic.png',
  },
  {
    id: 'emotion-recognition',
    categories: ['AI & ML', 'Computer Vision', 'Research'],
    title: 'Emotion Recognition',
    year: '2026',
    description:
      'An AI-powered emotion recognition system that uses deep learning and computer vision to detect facial expressions in real time and classify emotions such as happiness, sadness, anger, and surprise, enabling intelligent sentiment analysis and human-computer interaction.',
    features: ['Deep Learning', 'Computer Vision', 'Emotion Detection'],
    icon: Smile,
    image: '/images/projects/emotion-recognition-cinematic.png',
    link: 'https://emotion-recognition-two.vercel.app/',
  },
  {
    id: 'vision-snap-dataset-tool',
    categories: ['Computer Vision', 'Full Stack', 'Research'],
    title: 'Vision Snap Dataset Tool',
    year: '2025',
    description:
      'Dataset-generation tool built in React with webcam capture, video frame extraction, and automated dataset packaging workflows for computer vision.',
    features: ['React', 'Webcam Capture', 'Dataset Automation'],
    icon: Camera,
    image: '/images/projects/vision-snap-cinematic.png',
    link: 'https://vision-snap-two.vercel.app/',
  },
  {
    id: 'all-in-one-ocr',
    categories: ['AI & ML', 'Full Stack'],
    title: 'All In One — OCR App',
    year: '2025',
    description:
      'JavaScript OCR web app with a modular architecture and responsive UI for structured, multi-page text and image extraction from documents, PDFs, and uploads.',
    features: ['JavaScript', 'OCR', 'Modular Architecture'],
    icon: ScanText,
    image: '/images/projects/ocr-cinematic.png',
    link: 'https://allinone-snowy.vercel.app/',
  },
  {
    id: 'brain-tumor-detection',
    categories: ['AI & ML', 'Full Stack', 'Research'],
    title: 'Brain Tumor Detection',
    year: '2024',
    description:
      'Django-based hospital management system with authentication workflows and integrated deep-learning brain tumor detection and medical reporting.',
    features: ['Django', 'Deep Learning', 'Medical Imaging'],
    icon: Hospital,
    image: '/images/projects/brain-tumor-cinematic.png',
  },
];


