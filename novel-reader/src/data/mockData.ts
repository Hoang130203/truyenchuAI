export interface Chapter {
  id: number;
  title: string;
  date: string;
  words: number;
}

export interface Story {
  id: number;
  title: string;
  author: string;
  genre: string;
  totalChapters: number;
  views: string;
  rating: number;
  ratingCount: number;
  status: string;
  color1: string;
  color2: string;
  tags: string[];
  desc: string;
  featured: boolean;
  updated: string;
  readChapters: number[];
  lastRead: number | null;
  progress: number;
  inLibrary: boolean;
  chapters: Chapter[];
}

export interface Comment {
  id: number;
  user: string;
  avatar: string;
  text: string;
  likes: number;
  time: string;
  replies: number;
  color: string;
}

export interface ChapterContent {
  paragraphs: string[];
}

export const GENRES: string[] = [
  "Tất cả", "Kiếm Hiệp", "Tiên Hiệp", "Huyền Huyễn", "Ngôn Tình", 
  "Trinh Thám", "Kinh Dị", "Cung Đấu", "Dã Sử", "Sci-Fi", "Hiện Đại", "Tâm Lý"
];

export const STORIES: Story[] = [
  {
    id: 1, title: "Vùng Đất Không Tên", author: "Nguyễn Minh Khoa",
    genre: "Kiếm Hiệp", totalChapters: 312, views: "2.4M", rating: 4.8, ratingCount: 1842,
    status: "ongoing", color1: "#c4780a", color2: "#7c2d12",
    tags: ["kiếm hiệp", "hành động", "phiêu lưu", "nam chính mạnh", "tu tiên"],
    desc: "Trong một thế giới nơi sức mạnh quyết định tất cả, Trần Minh — một cậu bé mồ côi từ làng Vân Hạc nhỏ bé — tình cờ thừa hưởng một mảnh ký ức từ kiếm sĩ huyền thoại. Từ đây, hành trình đi tìm danh tính thật sự và sức mạnh tối thượng bắt đầu, dẫn chàng qua những vùng đất bí ẩn, những kẻ thù tàn bạo, và những người bạn đồng hành trung thành.",
    featured: true, updated: "2 giờ trước", readChapters: [1, 2, 3, 4], lastRead: 4, progress: 13, inLibrary: true,
    chapters: [
      { id: 1, title: "Đứa Trẻ Không Cha", date: "01/01/2024", words: 2800 },
      { id: 2, title: "Bí Ẩn Của Làng Vân Hạc", date: "03/01/2024", words: 3100 },
      { id: 3, title: "Kiếm Pháp Vô Danh", date: "05/01/2024", words: 3400 },
      { id: 4, title: "Cuộc Gặp Gỡ Định Mệnh", date: "07/01/2024", words: 2900 },
      { id: 5, title: "Thung Lũng Sương Mù", date: "10/01/2024", words: 3200 },
      { id: 6, title: "Trận Chiến Trên Đỉnh Thiên Sơn", date: "13/01/2024", words: 4100 },
      { id: 7, title: "Bí Mật Của Cổ Thư", date: "16/01/2024", words: 3600 },
      { id: 8, title: "Hành Trình Về Phương Đông", date: "19/01/2024", words: 2800 },
      { id: 9, title: "Kẻ Thù Trong Bóng Tối", date: "22/01/2024", words: 3900 },
      { id: 10, title: "Vùng Đất Không Tên", date: "25/01/2024", words: 4200 },
    ]
  },
  {
    id: 2, title: "Thiên Ý", author: "Lưu Thanh Vân",
    genre: "Tiên Hiệp", totalChapters: 587, views: "5.1M", rating: 4.9, ratingCount: 3241,
    status: "ongoing", color1: "#3b82f6", color2: "#1e1b4b",
    tags: ["tiên hiệp", "tu tiên", "huyền huyễn", "hài hước"],
    desc: "Tề Thiên — một kẻ vô danh tiểu tốt ở cõi trần — tình cờ nuốt phải một viên đan dược rơi từ thiên giới. Kể từ đó, cuộc đời bình lặng của hắn bị đảo lộn hoàn toàn khi các thần tiên lần lượt kéo đến đòi lại bảo vật, trong khi hắn chỉ muốn về nhà ăn cơm tối với mẹ.",
    featured: false, updated: "5 giờ trước", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Cái Dạ Dày Của Tề Thiên", date: "15/03/2023", words: 2400 },
      { id: 2, title: "Thiên Đình Náo Loạn", date: "17/03/2023", words: 2900 },
      { id: 3, title: "Vị Tiên Nữ Bướng Bỉnh", date: "19/03/2023", words: 3200 },
      { id: 4, title: "Đan Dược Quý Giá", date: "21/03/2023", words: 2700 },
      { id: 5, title: "Lên Núi Tu Tiên", date: "23/03/2023", words: 3500 },
    ]
  },
  {
    id: 3, title: "Bóng Đêm Thành Phố", author: "Phạm Hồng Nhung",
    genre: "Trinh Thám", totalChapters: 145, views: "1.8M", rating: 4.7, ratingCount: 956,
    status: "completed", color1: "#374151", color2: "#111827",
    tags: ["trinh thám", "hình sự", "tâm lý", "bí ẩn", "hành động"],
    desc: "Thám tử Lê Minh Đức — cựu cảnh sát với ký ức bị xóa bỏ — nhận một vụ án tưởng chừng đơn giản: tìm một người mất tích. Nhưng càng đào sâu, hắn càng nhận ra đây là sợi chỉ dẫn đến tổ chức ngầm kiểm soát cả thành phố. Và ai đó muốn hắn dừng lại — bằng mọi cách.",
    featured: false, updated: "Hoàn thành", readChapters: [1, 2, 3], lastRead: 3, progress: 2, inLibrary: true,
    chapters: [
      { id: 1, title: "Vụ Án Đêm Mưa", date: "01/06/2023", words: 3800 },
      { id: 2, title: "Người Phụ Nữ Trong Ảnh", date: "03/06/2023", words: 4100 },
      { id: 3, title: "Manh Mối Đầu Tiên", date: "05/06/2023", words: 3600 },
    ]
  },
  {
    id: 4, title: "Mùa Hè Cuối Cùng", author: "Trịnh Ngọc Anh",
    genre: "Ngôn Tình", totalChapters: 88, views: "3.2M", rating: 4.6, ratingCount: 2104,
    status: "completed", color1: "#ec4899", color2: "#9d174d",
    tags: ["ngôn tình", "lãng mạn", "học đường", "ngọt ngào", "HE"],
    desc: "Ngày cuối cùng của mùa hè, Linh vô tình gặp lại người mà cô đã cố quên suốt bốn năm. Và kỳ diệu thay, họ lại trở thành đồng nghiệp. Câu chuyện về tình yêu bị bỏ lỡ, về những lời không nói được, và về cơ hội thứ hai không phải ai cũng nhận ra.",
    featured: false, updated: "Hoàn thành", readChapters: [1, 2, 3, 4, 5], lastRead: 5, progress: 6, inLibrary: true,
    chapters: [
      { id: 1, title: "Người Quen Cũ", date: "10/02/2023", words: 2200 },
      { id: 2, title: "Văn Phòng Chật Hẹp", date: "12/02/2023", words: 2500 },
      { id: 3, title: "Cà Phê Sáng", date: "14/02/2023", words: 2100 },
      { id: 4, title: "Đêm Mưa Và Ký Ức", date: "16/02/2023", words: 2800 },
      { id: 5, title: "Điều Chưa Nói", date: "18/02/2023", words: 2600 },
    ]
  },
  {
    id: 5, title: "Xác Sống Thức Tỉnh", author: "Đặng Quang Minh",
    genre: "Kinh Dị", totalChapters: 234, views: "1.2M", rating: 4.5, ratingCount: 678,
    status: "ongoing", color1: "#6b21a8", color2: "#1a0533",
    tags: ["kinh dị", "zombie", "sinh tồn", "hậu tận thế", "hành động"],
    desc: "Khi đại dịch bùng phát trong đêm, Tuấn thức dậy và nhận ra thế giới đã thay đổi mãi mãi. Người hàng xóm, người bạn, người thân — tất cả đều trở thành mối đe dọa. Chỉ có một mục tiêu: sống sót đến ngày mai.",
    featured: false, updated: "1 ngày trước", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Đêm Đầu Tiên", date: "01/08/2023", words: 4200 },
      { id: 2, title: "Siêu Thị Bỏ Hoang", date: "03/08/2023", words: 3800 },
      { id: 3, title: "Nhóm Sống Sót", date: "05/08/2023", words: 3500 },
    ]
  },
  {
    id: 6, title: "Hoàng Hậu Giả Mạo", author: "Ngô Bích Phương",
    genre: "Cung Đấu", totalChapters: 412, views: "4.7M", rating: 4.7, ratingCount: 2890,
    status: "ongoing", color1: "#dc2626", color2: "#7f1d1d",
    tags: ["cung đấu", "dã sử", "nữ chính mạnh", "mưu lược", "lãng mạn"],
    desc: "Bị đẩy vào cung với thân phận giả mạo của người chị song sinh đã khuất, Ngọc Hoa chỉ muốn tồn tại qua từng ngày. Nhưng trong mê cung của quyền lực, ân oán, và tình yêu — cô nhận ra rằng mình không thể mãi đứng bên lề cuộc chơi.",
    featured: false, updated: "3 giờ trước", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Ngày Nhập Cung", date: "01/09/2022", words: 3100 },
      { id: 2, title: "Vị Hoàng Đế Lạnh Lùng", date: "03/09/2022", words: 3400 },
      { id: 3, title: "Kẻ Thù Đầu Tiên", date: "05/09/2022", words: 2900 },
    ]
  },
  {
    id: 7, title: "Ngân Hà Ký Sự", author: "Bùi Thiên Phúc",
    genre: "Sci-Fi", totalChapters: 201, views: "987K", rating: 4.8, ratingCount: 543,
    status: "completed", color1: "#0891b2", color2: "#164e63",
    tags: ["sci-fi", "vũ trụ", "du hành thời gian", "triết học", "phiêu lưu"],
    desc: "Năm 2387, tàu thám hiểm Ngân Hà 7 mất liên lạc sau khi đi qua một dị thường không gian. Khi phi hành đoàn thức dậy, họ không biết mình đang ở đâu — hay khi nào. Hành trình trở về nhà trở thành cuộc hành trình khám phá ý nghĩa của sự tồn tại.",
    featured: false, updated: "Hoàn thành", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Dị Thường Không Gian", date: "01/01/2023", words: 3600 },
      { id: 2, title: "Phi Hành Đoàn", date: "03/01/2023", words: 3200 },
    ]
  },
  {
    id: 8, title: "Nhà Số 47", author: "Lê Hương Giang",
    genre: "Tâm Lý", totalChapters: 67, views: "756K", rating: 4.9, ratingCount: 412,
    status: "completed", color1: "#059669", color2: "#064e3b",
    tags: ["tâm lý", "trinh thám", "bí ẩn", "gia đình", "giải đố"],
    desc: "Mỗi cư dân của chung cư số 47 đều mang một bí mật. Khi người đàn ông ở tầng ba mất tích không dấu vết, mọi người bắt đầu nghi ngờ nhau — và tự hỏi liệu ai trong số họ đã biết điều gì từ trước.",
    featured: false, updated: "Hoàn thành", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Tiếng Động Đêm Khuya", date: "05/04/2023", words: 2800 },
      { id: 2, title: "Người Ở Tầng Ba", date: "07/04/2023", words: 2600 },
    ]
  },
  {
    id: 9, title: "Diệt Thần", author: "Vũ Hoàng Long",
    genre: "Huyền Huyễn", totalChapters: 1203, views: "8.9M", rating: 4.6, ratingCount: 5621,
    status: "ongoing", color1: "#7c3aed", color2: "#2e1065",
    tags: ["huyền huyễn", "tu tiên", "chiến đấu", "harem", "power fantasy"],
    desc: "Từ một phế vật bị cả thiên hạ khinh thường, Hắc Dạ bỗng giác ngộ hệ thống tu luyện cổ xưa nhất vũ trụ. Từng bước một, hắn đạp lên đầu tất cả những kẻ từng nhìn xuống mình — và tiến thẳng đến ngai vàng thần giới.",
    featured: false, updated: "30 phút trước", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Phế Vật Thức Tỉnh", date: "01/01/2022", words: 3100 },
      { id: 2, title: "Hệ Thống Cổ Xưa", date: "02/01/2022", words: 3400 },
      { id: 3, title: "Bước Đầu Tiên", date: "03/01/2022", words: 2900 },
    ]
  },
  {
    id: 10, title: "Phía Sau Ánh Đèn", author: "Cao Minh Thư",
    genre: "Hiện Đại", totalChapters: 156, views: "2.1M", rating: 4.7, ratingCount: 1230,
    status: "ongoing", color1: "#d97706", color2: "#451a03",
    tags: ["hiện đại", "showbiz", "ngôn tình", "drama", "lãng mạn"],
    desc: "Minh Thy — một stylist bình thường — bất ngờ trở thành người phụ trách hình ảnh cho nam ca sĩ nổi tiếng và nổi tiếng khó tính nhất Việt Nam. Giữa ánh đèn sân khấu và hậu trường đầy áp lực, ranh giới giữa chuyên nghiệp và cảm xúc ngày càng mờ dần.",
    featured: false, updated: "6 giờ trước", readChapters: [], lastRead: null, progress: 0, inLibrary: false,
    chapters: [
      { id: 1, title: "Buổi Casting Thảm Hoạ", date: "01/11/2023", words: 2500 },
      { id: 2, title: "Nam Thần Khó Chịu", date: "03/11/2023", words: 2800 },
      { id: 3, title: "Đằng Sau Vẻ Ngoài", date: "05/11/2023", words: 2400 },
    ]
  },
];

export const CHAPTER_CONTENT: Record<string, ChapterContent> = {
  "1-4": {
    paragraphs: [
      "Bầu trời phương Đông vừa ửng hồng khi Trần Minh bước ra khỏi căn lều tranh dựng tạm bên vách núi. Sương sớm còn vương vấn trên những ngọn cỏ xanh mướt, từng giọt ngọc lung linh dưới ánh ban mai. Chàng hít một hơi dài, cảm nhận làn không khí trong lành thấm sâu vào từng lỗ chân lông, xua tan cơn mộng mị kỳ lạ đêm qua.",
      "Đã ba ngày kể từ khi chàng rời bỏ làng Vân Hạc — ngôi làng nhỏ ẩn mình sau dãy núi Thanh Lam mà chàng gọi là quê hương suốt mười tám năm. Ba ngày đi bộ qua rừng sâu, qua những con đường mòn quanh co uốn khúc mà chỉ những kẻ thông thuộc địa hình mới dám bước vào.",
      "Tiếng động lạ phá vỡ sự tĩnh lặng của buổi sáng. Trần Minh quay nhanh, tay đã vô thức đặt lên cán kiếm gỗ bên hông — thanh kiếm tập luyện mà lão Võ đã tặng cho chàng trước khi lâm chung. Thanh kiếm đơn sơ, không có gì đặc biệt, nhưng với Trần Minh nó quý hơn vàng bạc.",
      "Từ sau bụi cây rậm rạp, một bóng người bước ra. Đó là một thiếu nữ trạc mười sáu mười bảy tuổi, mặc áo xanh lam, trên lưng mang túi vải nhỏ. Mái tóc đen nhánh buộc gọn bằng sợi lụa đỏ, đôi mắt to tròn long lanh như hai viên ngọc đen nhìn chàng không chút sợ hãi.",
      "\"Ngươi bị thương à?\" — Giọng cô bé trong vắt như suối reo. Cô chỉ vào cánh tay phải của Trần Minh, nơi vết cắt từ cành cây tối qua vẫn còn rỉ máu thấm qua lớp vải. Chàng ngạc nhiên, không ngờ một đứa trẻ lại tinh mắt đến vậy.",
      "\"Không sao.\" Trần Minh buông tay khỏi kiếm, cố tỏ ra tự nhiên. \"Chỉ là vết xước nhỏ. Cô đi một mình trong rừng sao? Nguy hiểm lắm đó.\"",
      "Thiếu nữ bật cười — tiếng cười giòn tan như chuỗi hạt rơi xuống sàn đá. \"Ta đã đi một mình trong cánh rừng này từ năm lên tám. Ngươi mới là người lạ ở đây, đừng lo cho ta.\" Cô móc từ trong túi ra một nắm lá xanh đậm, bước lại gần Trần Minh không chút do dự.",
      "Chàng đứng im cho cô băng bó vết thương. Bàn tay nhỏ nhắn nhưng thuần thục, cẩn thận đặt từng chiếc lá lên vết cắt rồi buộc chặt bằng dải vải mỏng lấy từ góc khăn. Mùi thảo dược thoang thoảng, dịu nhẹ, khiến cơn đau tê tê tan biến nhanh đến kỳ lạ.",
      "\"Ngươi biết y thuật?\" Trần Minh hỏi, ánh mắt không giấu được sự ngạc nhiên.",
      "\"Cha ta là thầy thuốc.\" Cô bé không ngẩng đầu, vẫn tập trung vào công việc. \"Còn ngươi... ngươi đang đi về phía Tây Sơn phải không? Ta thấy ngươi nhìn về hướng đó từ nãy.\"",
      "Trần Minh giật mình. Chàng không hề nhận ra mình đang nhìn về phía nào. Nhưng đúng vậy — mỗi khi dừng chân, mắt chàng lại vô thức hướng về dãy núi mờ xanh phía Tây, nơi người ta đồn rằng có một cái gì đó... khác biệt với phần còn lại của thế giới.",
      "\"Ta tên Lam Nhi.\" Cô bé cuối cùng cũng ngẩng đầu, mỉm cười. Trong ánh sáng ban mai, đôi mắt cô sáng lên một cách kỳ lạ — không phải ánh sáng phản chiếu thông thường mà là thứ gì đó ẩn sâu bên trong, như ngọn lửa nhỏ chưa bùng cháy. \"Và đây là điều mà cha ta nói với ta trước khi ông qua đời: 'Nếu một ngày con gặp người trẻ mang kiếm gỗ đi về phía Tây, hãy dẫn họ đến Thác Trắng. Thôi Sơn đang chờ đợi.'\"",
      "Trần Minh đứng im lặng hồi lâu. Gió sớm thổi qua, lay nhẹ mái tóc cô bé và vạt áo chàng. Đâu đó trong lồng ngực, thứ gì đó vừa dịch chuyển — một linh cảm mơ hồ nhưng mạnh mẽ, như trang đầu của một cuốn sách dày đang từ từ lật sang.",
    ]
  }
};

export const STORY_COMMENTS: Comment[] = [
  { id: 1, user: "Minh_HN", avatar: "M", text: "Chương này hay quá! Nhân vật Lam Nhi được xây dựng rất tốt, có chiều sâu. Tác giả viết cảnh thiên nhiên đẹp lắm.", likes: 142, time: "3 giờ trước", replies: 8, color: "#3b82f6" },
  { id: 2, user: "ThuHuong_QN", avatar: "T", text: "Mình đọc từ đầu tới giờ không bỏ được. Trần Minh là nhân vật nam chính hiếm hoi không bị OP quá sớm, cảm giác phát triển tự nhiên.", likes: 98, time: "5 giờ trước", replies: 3, color: "#ec4899" },
  { id: 3, user: "book_lover_99", avatar: "B", text: "Hành văn đẹp, tình tiết chặt chẽ. Chỉ ước gì tác giả ra chương nhanh hơn chút xíu thôi 😅", likes: 76, time: "1 ngày trước", replies: 12, color: "#059669" },
  { id: 4, user: "KiemHiep_Fan", avatar: "K", text: "Đây là bộ kiếm hiệp hay nhất mình đọc trong mấy năm gần đây. Cảnh chiến đấu được miêu tả rất chi tiết và logic.", likes: 61, time: "1 ngày trước", replies: 5, color: "#7c3aed" },
  { id: 5, user: "Nga_SG", avatar: "N", text: "Mới đọc chương 1 nhưng đã bị cuốn vào ngay. Cái không khí làng quê đầu truyện được tạo ra rất thật.", likes: 44, time: "2 ngày trước", replies: 2, color: "#d97706" },
];

export const READING_HISTORY: number[] = [1, 3, 4];
