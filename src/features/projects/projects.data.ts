import { Camera, Hospital, Radar, ScanFace, ScanSearch, Smile, Trophy, Vote, Boxes } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Project = {
  id: string;
  title: string;
  originalTitle?: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  icon: LucideIcon;
  image: string;
  link?: string;
  githubUrl?: string;
  status?: 'Ongoing' | 'Completed';
};

export const projects: Project[] = [
  { id: 'ai-hrms-attendance', title: 'AI Workforce & Attendance Management', originalTitle: 'AI HRMS & Attendance', shortDescription: 'Facial recognition and live camera systems support attendance, employee workflows, payroll processes, and administrative dashboards.', fullDescription: 'AI-powered workforce platform integrating facial recognition, automated attendance, payroll-related workflows, and HR/admin dashboards. Uses InsightFace, ONNX Runtime CUDA, FastAPI, and live multi-camera WebRTC streaming.', features: ['InsightFace', 'ONNX Runtime (CUDA)', 'FastAPI', 'WebRTC'], icon: ScanFace, image: '/images/projects/ai-attendance-cinematic.png', status: 'Ongoing' },
  { id: 'ai-election-prediction', title: 'AI Election Prediction System', originalTitle: 'AI Election Prediction', shortDescription: 'Machine learning analyzes historical voting and demographic signals to forecast constituency outcomes with confidence scoring and visual analytics.', fullDescription: 'A data-driven election forecasting system using historical voting data, demographic indicators, and sentiment signals to predict constituency-level outcomes with confidence scoring and interactive visual analytics.', features: ['Machine Learning', 'Forecasting', 'Data Analytics'], icon: Vote, image: '/images/projects/ai-election-cinematic.png', link: 'https://owlytics-election-prediction.vercel.app/' },
  { id: 'cricket-shot-analysis', title: 'AI Cricket Shot Classification', originalTitle: 'Cricket Shot Analysis', shortDescription: 'CNN-LSTM and MobileNetV2 classify cricket shots from video with preprocessing and confidence-scoring APIs.', fullDescription: 'Cricket shot classifier built on a CNN-LSTM architecture with MobileNetV2 for video-based action recognition. Includes preprocessing and feature-engineering pipelines plus APIs for confidence scoring and performance tiering.', features: ['CNN-LSTM', 'MobileNetV2', 'FastAPI', 'Action Recognition'], icon: Trophy, image: '/images/projects/cricket-analysis-cinematic.png', link: 'https://ai-batting-classifier.vercel.app/' },
  { id: 'ai-person-tracking', title: 'Real-Time Person Detection & Tracking', originalTitle: 'AI Person Tracking', shortDescription: 'YOLO processes RTSP streams for real-time person detection, multi-object tracking, frame analytics, and unique-person counting.', fullDescription: 'Real-time person detection and multi-object tracking pipeline using YOLO to process RTSP streams with optimized inference, frame-wise analytics, and unique-person counting.', features: ['YOLO', 'Multi-Object Tracking', 'RTSP', 'Python'], icon: Radar, image: '/images/projects/person-tracking-cinematic.png' },
  { id: 'emotion-recognition', title: 'Facial Emotion Recognition', originalTitle: 'Emotion Recognition', shortDescription: 'Deep learning and computer vision detect facial expressions in real time and classify common emotions.', fullDescription: 'An AI-powered emotion recognition system using deep learning and computer vision to detect facial expressions in real time and classify emotions including happiness, sadness, anger, and surprise.', features: ['Deep Learning', 'Computer Vision', 'Emotion Detection'], icon: Smile, image: '/images/projects/emotion-recognition-cinematic.png', link: 'https://emotion-recognition-two.vercel.app/' },
  { id: 'vision-snap-dataset-tool', title: 'Computer Vision Dataset Automation', originalTitle: 'Vision Snap Dataset Tool', shortDescription: 'A React dataset tool combines webcam capture, video-frame extraction, and automated packaging for computer vision workflows.', fullDescription: 'Dataset-generation tool built in React with webcam capture, video-frame extraction, and automated dataset-packaging workflows for computer vision.', features: ['React', 'Webcam Capture', 'Dataset Automation'], icon: Camera, image: '/images/projects/vision-snap-cinematic.png', link: 'https://vision-snap-two.vercel.app/' },
  { id: 'all-in-one-ocr', title: 'Intelligent Document Processing & OCR', originalTitle: 'All In One — OCR App', shortDescription: 'A modular JavaScript application extracts structured text and images from multi-page documents, PDFs, and uploads.', fullDescription: 'JavaScript OCR web app with a modular architecture and responsive interface for structured, multi-page text and image extraction from documents, PDFs, and uploads.', features: ['JavaScript', 'OCR', 'Modular Architecture'], icon: ScanSearch, image: '/images/projects/ocr-cinematic.png', link: 'https://allinone-snowy.vercel.app/' },
  { id: 'brain-tumor-detection', title: 'AI Medical Imaging & Tumor Detection', originalTitle: 'Brain Tumor Detection', shortDescription: 'A Django hospital application combines authentication workflows with deep-learning tumor detection and medical reporting.', fullDescription: 'Django-based hospital management system with authentication workflows and integrated deep-learning brain tumor detection and medical reporting.', features: ['Django', 'Deep Learning', 'Medical Imaging'], icon: Hospital, image: '/images/projects/brain-tumor-cinematic.png' },
  { id: 'premier-windows-erp', title: 'Enterprise ERP & Business Management', originalTitle: 'Premier Windows', shortDescription: 'Integrated business platform connects sales, quotations, inventory, payroll, finance, installation planning, and business operations.', fullDescription: 'Premier Windows is an integrated business management platform. Verified modules include lead and client management, measurements, quotations, payment tracking, installation planning, inventory, QR-based stock management, vendor management, attendance, payroll, finance, and business analytics.', features: ['Leads & Clients', 'Measurements & Quotations', 'Payment Tracking', 'Installation Planning', 'Inventory & QR Stock', 'Vendors', 'Attendance & Payroll', 'Finance & Analytics'], icon: Boxes, image: '/images/projects/premier-windows-erp.png', status: 'Ongoing' },
];

export interface ProjectDraft {
  id: string;
  title: string;
  image: string;
  status: 'Draft — not published';
  missing: string[];
}

export const projectDrafts: ProjectDraft[] = [
  { id: 'llm-powered-ai-chatbot', title: 'LLM-Powered AI Chatbot', image: '/images/projects/llm-chatbot-concept.png', status: 'Draft — not published', missing: ['Implemented scope', 'Description', 'Technology stack', 'Demo or repository link'] },
  { id: 'rag-knowledge-assistant', title: 'RAG-Based Knowledge Assistant', image: '/images/projects/rag-assistant-concept.png', status: 'Draft — not published', missing: ['Implemented scope', 'Description', 'Technology stack', 'Demo or repository link'] },
  { id: 'full-stack-web-development', title: 'Full-Stack Web Development', image: '/images/projects/full-stack-concept.png', status: 'Draft — not published', missing: ['Specific implemented project', 'Description', 'Technology stack', 'Demo or repository link'] },
  { id: 'multi-agent-ai-automation', title: 'Multi-Agent AI Automation', image: '/images/projects/multi-agent-concept.png', status: 'Draft — not published', missing: ['Implemented scope', 'Description', 'Technology stack', 'Demo or repository link'] },
  { id: 'ai-powered-lead-management', title: 'AI-Powered Lead Management', image: '/images/projects/premier-windows-erp.png', status: 'Draft — not published', missing: ['Confirmation of AI implementation', 'Description', 'Technology stack', 'Demo or repository link'] },
  { id: 'business-intelligence-analytics', title: 'Business Intelligence & Analytics', image: '/images/projects/premier-windows-erp.png', status: 'Draft — not published', missing: ['Specific implementation details', 'Technology stack', 'Demo or repository link'] },
];

