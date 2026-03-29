import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useRef } from 'react';
import Sidebar from './components/Navbar';
import { useResume } from './context/ResumeContext';
import HomePage from './pages/HomePage';
import MatcherPage from './pages/MatcherPage';
import SkillsPage from './pages/SkillsPage';
import SummarizerPage from './pages/SummarizerPage';
import BulletReviewPage from './pages/BulletReviewPage';
import SemanticMatcherPage from './pages/SemanticMatcherPage';
import ScoreCardPage from './pages/ScoreCardPage';
import RolePredictorPage from './pages/RolePredictorPage';
import AiCoachPage from './pages/AiCoachPage';
import ResumeAuditPage from './pages/ResumeAuditPage';

const PAGE_NAMES = {
  '/': 'Dashboard',
  '/audit': 'Resume Audit',
  '/matcher': 'Resume Matcher',
  '/skills': 'Skill Extractor',
  '/summarizer': 'Summarizer',
  '/bullet-review': 'Bullet Review',
  '/semantic-matcher': 'Semantic Matcher',
  '/score-card': 'Score Card',
  '/role-predictor': 'Role Predictor',
  '/ai-coach': 'AI Coach'
};

function Topbar() {
  const loc = useLocation();
  const title = PAGE_NAMES[loc.pathname] || 'Dashboard';
  const { fileName, isUploading, handleFileUpload } = useResume();
  const fileInputRef = useRef(null);
  
  const handleUploadClick = () => {
      fileInputRef.current?.click();
  };

  const onFileChange = (e) => {
      const file = e.target.files?.[0];
      if (file) handleFileUpload(file);
      e.target.value = null; // reset input
  };
  
  return (
    <div className="topbar">
      <div className="topbar-title">{title}</div>
      <div className="topbar-right">
        <div className="topbar-status">
          <div className={`status-dot ${fileName !== 'No file loaded' && !isUploading ? 'active' : ''}`}></div>
          {isUploading ? 'Parsing...' : fileName}
        </div>
        <button className="topbar-btn" onClick={handleUploadClick} disabled={isUploading}>
          {isUploading ? 'Uploading...' : 'Upload Resume'}
        </button>
        <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
            accept=".pdf,.docx,.doc,.txt" 
            onChange={onFileChange} 
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="main-area">
          <Topbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/audit" element={<ResumeAuditPage />} />
            <Route path="/matcher" element={<MatcherPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/summarizer" element={<SummarizerPage />} />
            <Route path="/bullet-review" element={<BulletReviewPage />} />
            <Route path="/semantic-matcher" element={<SemanticMatcherPage />} />
            <Route path="/score-card" element={<ScoreCardPage />} />
            <Route path="/role-predictor" element={<RolePredictorPage />} />
            <Route path="/ai-coach" element={<AiCoachPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
