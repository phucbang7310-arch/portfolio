import React from 'react';
import { Film } from 'lucide-react';
import { videographerFolders } from '../../data/videographerFoldersData';
import ProjectFoldersGrid from '../common/ProjectFoldersGrid';

export default function VideographerFolders({ onOpenFolder }) {
  return (
    <ProjectFoldersGrid
      folders={videographerFolders}
      heading="Thư Mục Dự Án Thước Phim (Videographer)"
      subtext="Khám phá các dự án video, TVC và thước phim ngắn. Nhấp vào mỗi thư mục để xem chi tiết."
      wrapperClassName="videographer-folders-wrapper"
      TabIcon={Film}
      blankDescription="Dự án sắp cập nhật video & hình ảnh..."
      onOpenFolder={onOpenFolder}
    />
  );
}
