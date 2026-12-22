// Dữ liệu 5 thư mục dự án Creative Visual (tạm để trống)
const EMPTY_CREATIVE_FOLDER_COUNT = 5;

export const creativeVisualFolders = Array.from(
  { length: EMPTY_CREATIVE_FOLDER_COUNT },
  (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `creative-visual-${number}`,
      number,
      title: `Dự án Creative Visual ${number}`,
      subtitle: `Creative Visual — Folder ${number}`,
      category: 'Creative Visual',
      tags: ['CREATIVE VISUAL', 'CONCEPT', `FOLDER ${number}`],
      coverImage: null,
      photoCount: 'Trống',
      date: 'Upcoming',
      client: 'Đang cập nhật',
      role: 'Creative Visual',
      description: 'Thư mục dự án Creative Visual đang trong quá trình chuẩn bị và sẽ sớm được cập nhật.',
      brandBanner: null,
      isEmpty: true,
      albums: [],
      videos: [],
    };
  }
);
