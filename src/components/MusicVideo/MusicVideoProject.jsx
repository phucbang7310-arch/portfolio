import React from 'react';
import PhotographerFolders from '../Photographer/PhotographerFolders';
import VideographerFolders from '../Videographer/VideographerFolders';
import CreativeVisualFolders from '../CreativeVisual/CreativeVisualFolders';
import './MusicVideoProject.css';

function MusicVideoProject({ onOpenFolder, onOpenVideoFolder }) {
  return (
    <section className="mv-project-section" id="photographer">
      {/* 1. Ảnh banner tiêu đề ở trên cùng (Thumbnail có chữ Photographer) */}
      <div className="mv-banner">
        <img 
          src="/photographer-banner.png" 
          alt="Photographer" 
          className="mv-banner-img"
        />
      </div>

      {/* 2. Dưới thumbnail: 3 Thư mục dự án Photographer */}
      <PhotographerFolders onOpenFolder={onOpenFolder} />

      {/* 3. Banner Videographer tràn viền phía dưới mục PROJECT DIRECTORY */}
      <div className="mv-banner videographer-banner" id="videographer-section">
        <img 
          src="/videographer-banner.png" 
          alt="Videographer" 
          className="mv-banner-img"
        />
      </div>

      {/* 4. Dưới banner Videographer: 6 Thư mục dự án Videographer */}
      <VideographerFolders onOpenFolder={onOpenVideoFolder || onOpenFolder} />

      {/* 5. Banner Creative Visual tràn viền */}
      <div className="mv-banner videographer-banner" id="creative-visual-section">
        <img 
          src="/creative-visual-banner.jpg" 
          alt="Creative Visual" 
          className="mv-banner-img"
        />
      </div>

      {/* 6. Dưới banner Creative Visual: 5 Thư mục dự án Creative Visual */}
      <CreativeVisualFolders onOpenFolder={onOpenFolder} />
    </section>
  );
}

export default MusicVideoProject;
