import { Link, useLocation } from 'react-router-dom';
import { useRef, useState } from 'react';
import {
    Home, GitCompareArrows, Brain, FileText, ListChecks,
    Network, Star, Target, MessageCircle, ClipboardCheck
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

const NAV = [
    {
        title: 'Analyze', links: [
            { to: '/', label: 'Dashboard', icon: <Home size={16} /> },
            { to: '/audit', label: 'Resume Audit', icon: <ClipboardCheck size={16} /> },
            { to: '/matcher', label: 'Resume Matcher', icon: <GitCompareArrows size={16} /> },
            { to: '/skills', label: 'Skill Extractor', icon: <Brain size={16} /> },
        ]
    },
    {
        title: 'Optimize', links: [
            { to: '/bullet-review', label: 'Bullet Review', icon: <ListChecks size={16} /> },
            { to: '/summarizer', label: 'Summarizer', icon: <FileText size={16} /> },
        ]
    },
    {
        title: 'AI Insights', links: [
            { to: '/semantic-matcher', label: 'Semantic Matcher', icon: <Network size={16} /> },
            { to: '/score-card', label: 'Score Card', icon: <Star size={16} /> },
            { to: '/role-predictor', label: 'Role Predictor', icon: <Target size={16} /> },
            { to: '/ai-coach', label: 'AI Coach', icon: <MessageCircle size={16} /> },
        ]
    },
];

export default function Sidebar() {
    const loc = useLocation();
    const { handleFileUpload, isUploading } = useResume();
    const [isDrag, setIsDrag] = useState(false);
    const fileRef = useRef(null);

    const onDrop = (e) => {
        e.preventDefault();
        setIsDrag(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFileUpload(file);
    };

    const onClickDropzone = () => {
        if (!isUploading) fileRef.current?.click();
    };

    const onFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) handleFileUpload(file);
        e.target.value = null;
    };
    
    return (
        <aside className="sidebar">
            <Link to="/" className="sb-brand">
                <span className="sb-brand-name">ATSScore<span className="sb-brand-dot">.</span>ai</span>
            </Link>
            
            <div className="sb-upload-widget">
                <span className="sb-upload-label">Resume</span>
                <div 
                    className="sb-dropzone" 
                    style={{ borderColor: isDrag ? 'var(--accent)' : 'var(--border-default)', cursor: 'pointer', opacity: isUploading ? 0.5 : 1 }}
                    onDragOver={e => { e.preventDefault(); setIsDrag(true); }}
                    onDragLeave={() => setIsDrag(false)}
                    onDrop={onDrop}
                    onClick={onClickDropzone}
                >
                    <span className="sb-dropzone-txt">{isUploading ? 'Uploading...' : 'Drop file or click to upload'}</span>
                    <span className="sb-dropzone-sub">PDF · DOCX · TXT</span>
                </div>
                <input type="file" ref={fileRef} accept=".pdf,.docx,.doc,.txt" style={{ display: 'none' }} onChange={onFileSelect} />
            </div>

            <nav className="sb-nav">
                {NAV.map(s => (
                    <div key={s.title}>
                        <div className="sb-section-title">{s.title}</div>
                        {s.links.map(l => (
                            <Link key={l.to} to={l.to} className={`sb-link${loc.pathname === l.to ? ' active' : ''}`}>
                                {l.icon}<span>{l.label}</span>
                            </Link>
                        ))}
                    </div>
                ))}
            </nav>
        </aside>
    );
}
