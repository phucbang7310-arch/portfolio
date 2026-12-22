import React from 'react';
import { Sparkles } from 'lucide-react';
import { creativeVisualFolders } from '../../data/creativeVisualFoldersData';
import ProjectFoldersGrid from '../common/ProjectFoldersGrid';

/**
 * Creative Visual project directory displaying 5 placeholder folders.
 */
export default function CreativeVisualFolders({ onOpenFolder }) {
  return (
    <ProjectFoldersGrid
      folders={creativeVisualFolders}
      heading="Thư Mục Dự Án Creative Visual"
      subtext="Không gian ý tưởng, định hướng hình ảnh và concept sáng tạo. Các thư mục sẽ sớm được cập nhật."
      wrapperClassName="creative-visual-folders-wrapper"
      TabIcon={Sparkles}
      blankDescription="Dự án Creative Visual sắp cập nhật..."
      onOpenFolder={onOpenFolder}
    />
  );
}
