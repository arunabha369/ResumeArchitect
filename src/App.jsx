import React from 'react';
import { ResumeProvider } from './context/ResumeContext';
import MainLayout from './layout/MainLayout';
import Editor from './features/editor/Editor';
import Preview from './features/preview/Preview';
import './App.css';

import { generatePDF } from './utils/pdfExport';

function App() {
  const handleDownload = async () => {
    await generatePDF();
  };

  return (
    <ResumeProvider>
      <MainLayout onDownload={handleDownload}>
        <div className="split-view">
          <div className="editor-pane">
            <Editor />
          </div>
          <div className="preview-pane">
            <Preview />
          </div>
        </div>
      </MainLayout>
    </ResumeProvider>
  );
}

export default App;
