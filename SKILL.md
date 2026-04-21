---
name: novel-writing
description: Hướng dẫn viết truyện tiếng Việt chất lượng cao cho web novel — cấu trúc, kỹ thuật, SEO, từ phân tích 231K chương thực tế + đúc kết 3 bộ truyện đã viết.
---

# Skill Viết Truyện Tiếng Việt

Skill này hướng dẫn AI viết truyện tiếng Việt chất lượng cao cho web novel.

> [!CAUTION]
> **ĐỘ DÀI TỐI THIỂU: 1,200 từ / chương. KHÔNG ĐƯỢC viết dưới 1,000 từ.**
> Đây là yêu cầu cứng cho SEO và trải nghiệm độc giả web novel.
> Nếu đang viết batch nhiều chương, TỪNG chương phải đạt 1,200+ từ.

> [!WARNING]
> **QUẢN LÝ CONTEXT WINDOW**: Khi viết truyện, BẮT BUỘC theo workflow `/batch-write`.
> - Chỉ đọc skill NÀY — KHÔNG đọc `novel-writing-en`, `novel-genres`, `pen-names`
> - Viết mỗi chương ra file `.md` riêng (`novels/{slug}/ch{NN}.md`)
> - Chỉ đọc 500 từ cuối chương trước để nối mạch
> - Bắt đầu conversation MỚI cho mỗi batch 6 chương
> - Bút danh VN: **Vũ Dạ Lâm**

---

## 1. Cấu Trúc Chương Chuẩn

### Độ dài (BẮT BUỘC)

| Loại chương | Số từ | Ký tự | Khi nào dùng |
|---|---|---|---|
| **Tối thiểu** | **1,200 từ** | ~6,000 ký tự | Mọi chương |
| Tiêu chuẩn | 1,500–2,500 từ | 7,500–12,500 ký tự | Chương thường |
| Quan trọng | 2,500–3,500 từ | 12,500–17,500 ký tự | Mở đầu, climax, kết thúc |
| Dài (trường thiên) | 3,500–5,000 từ | 17,500–25,000 ký tự | Battle lớn, revelation |

> [!WARNING]
> **Lỗi phổ biến khi viết batch**: Khi viết 8-10 chương cùng lúc, chương cuối batch thường bị ngắn lại (200-400 từ). 
> **Giải pháp**: Viết tối đa 6 chương/batch. Kiểm tra word count từng chương trước khi submit.

### Bố cục chương

```
1. MỞ ĐẦU (Hook) — 150-300 từ
   └ Câu hook mạnh, kết nối chương trước, thiết lập bối cảnh scene

2. PHÁT TRIỂN — 600-1,500 từ  
   └ Xây dựng xung đột qua đối thoại + hành động + miêu tả
   └ Ít nhất 2 scene/location thay đổi
   └ Ít nhất 3 đoạn đối thoại (mỗi đoạn 4-8 lượt nói)
   └ Ít nhất 2 đoạn miêu tả nội tâm/cảnh vật

3. ĐỈNH ĐIỂM — 200-500 từ
   └ Twist nhỏ hoặc revelation trong chương

4. KẾT CHƯƠNG (Cliffhanger) — 100-200 từ
   └ Hook cho chương sau, tạo sự tò mò
```

### Đặt tên chương
- **KHÔNG** thêm prefix "Chương X:" vào title (web tự render)
- Tiêu đề gợi mở nội dung nhưng không spoil
- VD đúng: `"title": "Gặp lại người xưa"` 
- VD sai: `"title": "Chương 15: Gặp lại người xưa"` (bị double)

---

## 2. Kỹ Thuật Viết — Bài Học Từ 3 Bộ Truyện

### 2.1 Show, Don't Tell — VẤN ĐỀ LỚN NHẤT

> [!IMPORTANT]
> Đây là lỗi #1 khiến chương bị ngắn. AI có xu hướng "kể" thay vì "miêu tả".

```markdown
# ❌ TELLING (kém — 30 từ, đọc xong trong 5 giây)
"Tiểu Kiếm rất buồn khi sư phụ chết. Nàng khóc suốt 3 ngày.
Sau đó nàng quyết tâm trả thù."

# ✅ SHOWING (tốt — 150 từ, cảm xúc sâu sắc)
"Tiểu Kiếm quỳ bên thi thể sư phụ, tay run rẩy nắm chặt vạt áo 
người — vạt áo còn ấm, nhưng hơi thở đã tắt.

Nước mắt rơi xuống — giọt đầu tiên ngấm vào vải áo, giọt thứ hai 
lăn trên gò má sư phụ. Nàng muốn gào thét, nhưng cổ họng nghẹn lại, 
chỉ có thể phát ra tiếng nấc vỡ vụn.

'Sư phụ...' Giọng nàng khàn đặc. 'Con chưa học xong chiêu thứ 
mười một...'

Ba ngày, nàng không ăn không ngủ. Ngồi bên mộ đất mới đắp, nhìn 
ánh trăng chiếu lên bia đá. Tay nàng vô thức nắm chặt chuôi kiếm — 
siết đến mức ngón tay tê dại, máu rỉ ra mà không hay biết.

Bình minh ngày thứ tư, nàng đứng dậy. Đôi mắt — đã khô — 
sáng rực một thứ ánh lửa mới.

'Sư phụ. Con sẽ không khóc nữa. Con sẽ — trả thù.'"
```

### 2.2 Đối Thoại Sống Động

```markdown
# ❌ Dialogue nhạt (script-like)
"Em giỏi lắm," Hàn Vương nói.
"Cảm ơn Vương gia," Ninh Uyên đáp.

# ✅ Dialogue giàu hành động + tâm lý
Hàn Vương đặt chén trà xuống, ngón tay gõ nhẹ lên bàn — 
một nhịp, hai nhịp — thói quen khi hắn đang suy nghĩ.

"Nàng giỏi." Giọng hắn bình thản, nhưng khóe miệng hơi 
nhếch lên — đối với Tiêu Dạ Hàn, đó đã là khen ngợi nồng 
nhiệt nhất.

Ninh Uyên nâng chén trà lên che nụ cười. "Vương gia quá khen."

"Ta không biết khen. Ta chỉ nói sự thật." Hắn ngừng gõ 
ngón tay, nhìn thẳng vào mắt nàng. "Và sự thật là — ngươi 
khiến ta ngạc nhiên lần nữa."

Tim Ninh Uyên đập lỡ một nhịp. Nàng vội nhấp trà — 
trà đã nguội từ lâu.
```

### 2.3 Miêu Tả Cảnh/Bối Cảnh — KHÔNG SKIP

```markdown
# ❌ Skip cảnh (kém)
"Hai người đến quán trà."

# ✅ Dựng cảnh (tốt — 80 từ, tạo không khí)
"Hồi Xuân Đường nằm ở góc phố Tây Lâm, mái ngói cổ phủ 
rêu xanh. Bên trong, khói ấm từ những bình trà sứ bốc lên 
lười biếng, quyện với mùi nhài héo và trầm hương. Mỗi bàn 
ngăn bằng bình phong lụa mỏng — đủ kín để nói chuyện riêng, 
đủ thưa để nghe tiếng đàn tì bà từ lầu trên vọng xuống.

Ninh Uyên chọn phòng riêng cuối hành lang — phòng có cửa 
sổ nhìn ra hồ sen."
```

### 2.4 Pacing — CHẬM LẠI

> [!WARNING]
> **Lỗi phổ biến**: Nhồi 3-5 sự kiện vào 1 chương 400 từ.
> **Quy tắc**: 1 chương = 1-2 sự kiện chính + miêu tả + hội thoại.

```markdown
# ❌ Pacing tệ (3 sự kiện trong 1 chương ngắn)
Chương 25: Ninh Uyên trình bằng chứng. Lý thị bị phạt. 
Minh Ngọc bị cấm cung. Cố Hành Lãnh đến cầu hôn. 
Ninh Uyên từ chối. Cả kinh thành sốc.

# ✅ Pacing tốt (mỗi sự kiện là 1 chương riêng)
Chương 25: Trình bằng chứng (chi tiết cảnh quỳ, đối thoại cha con,
           phản ứng Lý thị, phán quyết, cảm xúc sau)
Chương 26: Cố Hành Lãnh cầu hôn (build-up, cảnh cầu hôn,
           nội tâm Ninh Uyên kiếp trước vs kiếp này, từ chối)
Chương 27: Hậu quả từ chối (phản ứng kinh thành, Cố Hành Lãnh 
           tức giận, liên minh mới hình thành)
```

### 2.5 Nhân Vật Phản Diện — KHÔNG HẠ QUÁ NHANH

```markdown
# ❌ Villain yếu (thua ngay lập tức)
Minh Ngọc giả bệnh → bị bóc phốt ngay → xong.

# ✅ Villain đủ thời gian phát triển
- Chương A: Minh Ngọc giả bệnh, tạo dư luận
- Chương B: Dư luận lan rộng, Ninh Uyên chịu áp lực thật sự
- Chương C: Ninh Uyên chuẩn bị phản công, nhưng gặp trở ngại mới
- Chương D: Phản công — nhưng chỉ thắng một phần
- Chương E: Minh Ngọc rút lui, lên kế hoạch khác (villain learn & adapt)
```

---

## 3. Phong Cách Viết Theo Thể Loại

### Ngôn Tình / Sủng Văn
- Miêu tả cảm xúc nội tâm chi tiết, sâu sắc
- Nhiều đối thoại lãng mạn, ngọt ngào
- Câu văn mềm mại, uyển chuyển
- Khai thác hiểu lầm → giải quyết → ngọt
- Nhịp: chậm rãi, tập trung tâm lý
- **Từ vựng**: tim đập, má đỏ, hơi thở nóng, mùi hương, ánh mắt dịu dàng

### Cổ Đại / Cung Đấu
- Ngôn ngữ bán cổ trang: "nàng", "hắn", "thiếp", "điện hạ"
- Miêu tả trang phục, kiến trúc cung đình chi tiết
- Âm mưu chính trị, đấu đá hậu cung
- **Xưng hô**: thần, bệ hạ, hoàng thượng, nương nương, vương gia
- **Cảnh vật**: lam sam, phượng bào, lầu các, hành lang, đèn lồng

### Trọng Sinh / Xuyên Không
- So sánh "kiếp trước" vs "kiếp này" (flashback xen kẽ)
- Nội tâm phong phú — nhân vật biết trước nhưng phải **diễn** bình thường
- Tension: độc giả biết, nhân phụ không biết (dramatic irony)
- **Lỗi cần tránh**: đừng để MC thắng quá dễ — phải có unexpected twists

### Huyền Huyễn / Tiên Hiệp
- Hệ thống tu luyện: Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần
- Miêu tả chiến đấu: pháp thuật, kiếm khí, thần thông — **phải có choreography**
- **Chiến đấu tốt** = vòng vòng (tấn công → phản kích → biến số → đột phá)
- **Chiến đấu tệ** = "A chém B. B chết." (quá ngắn, không tension)
- **Từ vựng**: linh khí, đan dược, pháp bảo, thủ ấn, tu vi, cảnh giới

### Đô Thị / Hiện Đại
- Ngôn ngữ tự nhiên, có internet slang phù hợp
- Bối cảnh cụ thể: quán café tên gì, đường phố nào, thời tiết
- Nhiều đối thoại — nhưng đối thoại phải có "subtext" (nói vậy ý khác)

---

## 4. Hệ Thống Nhân Vật

### Nữ Chính (Nữ Cường)
| Type | Traits | Dùng cho |
|---|---|---|
| Nữ cường tái sinh | Thông minh, quyết đoán, biết trước tương lai | Trọng Sinh |
| Thiên kim kiêu ngạo | Xuất thân cao quý, tự tin, mạnh mẽ | Hào Môn, Cung Đấu |
| Cô gái bình thường | Chăm chỉ, hiền lành, dần phát triển | Ngôn Tình |
| Nữ tu luyện | Kiên cường, không giỏi từ đầu, phải nỗ lực | Huyền Huyễn |

### Nam Chính
| Type | Traits | Dùng cho |
|---|---|---|
| Tổng tài lạnh lùng | Quyền lực, chỉ dịu dàng với nữ chính | Ngôn Tình |
| Vương gia bí ẩn | Ẩn giấu thực lực, thâm tình không lộ | Cổ Đại |
| Thiếu niên nhiệt huyết | Phát triển từ yếu đến mạnh | Huyền Huyễn |

### Phản Diện — QUAN TRỌNG
- Phản diện PHẢI có **động cơ** rõ ràng (không ác vô cớ)
- Phản diện PHẢI **thắng ít nhất 1-2 lần** trước khi thua
- Phản diện PHẢI **learn & adapt** khi kế hoạch thất bại
- Phản diện NÊN có 1 khoảnh khắc "đáng thương" để tạo chiều sâu

---

## 5. Công Thức Cốt Truyện

### Trọng Sinh (80-100 chương)
```
ARC 1 (Ch 1-15): Trọng sinh → Ổn định → Vả mặt đầu tiên
ARC 2 (Ch 16-35): Xây thế lực → Chiêu mộ đồng minh → Villain thua lần 1
ARC 3 (Ch 36-60): Villain phản công → MC chịu thiệt → Tìm cách mới
ARC 4 (Ch 61-80): Đối đầu tổng → Villain lộ bản chất → MC thắng
ARC 5 (Ch 81-100): Hậu quả → Hòa giải → HE
```

### Huyền Huyễn (50-80 chương)
```
ARC 1 (Ch 1-15): Nhập môn → Luyện tập → Đánh nhỏ
ARC 2 (Ch 16-30): Đại hội/Tournament → Kết bạn → Phát hiện bí mật
ARC 3 (Ch 31-50): Bí cảnh/Quest → Nâng cấp → Villain lớn xuất hiện
ARC 4 (Ch 51-70): Nội chiến → Phản bội → Mất mát
ARC 5 (Ch 71-80): Boss cuối → Đột phá → Kết
```

### Ngôn Tình (40-60 chương)
```
ARC 1 (Ch 1-10): Gặp gỡ → Hiểu lầm → Bắt đầu tình cảm
ARC 2 (Ch 11-25): Phát triển tình cảm → Ngọt ngào → Trở ngại
ARC 3 (Ch 26-40): Chia cách → Villain phá hoại → Đau khổ
ARC 4 (Ch 41-50): Giải quyết → Tái hợp → HE
```

---

## 6. Kỹ Thuật Nâng Cao

### Hook Patterns
```
# Pattern 1: Hành động ngay
"Thanh kiếm lao thẳng vào mặt — Tiểu Kiếm nghiêng người, cảm nhận 
luồng gió sắc bén lướt qua vành tai."

# Pattern 2: Tâm lý nội tâm
"Ninh Uyên biết rõ — người đang cười trước mặt nàng, kiếp trước 
chính là kẻ đã đẩy nàng vào lửa."

# Pattern 3: Đối thoại mở màn
"'Cô có biết cô đang nói gì không?' Giọng anh lạnh như băng."

# Pattern 4: Miêu tả cảnh/bối cảnh
"Hoàng cung về đêm tĩnh lặng đến đáng sợ — chỉ có tiếng gió lạnh 
thổi qua hành lang dài hun hút, và bóng đèn lồng đỏ lung linh."
```

### Cliffhanger Types
```
# Ngắt giữa hành động
"Cánh cửa bật mở. Người đứng ngoài — là người nàng không ngờ nhất."

# Revelation
"Nàng lật trang cuối cùng của cuốn sổ. Và tên viết ở đó... là tên mình."

# Double meaning
"'Ta sẽ bảo vệ nàng.' Hắn nói. Nhưng nàng không biết — hắn nói 
câu đó với cả hai người."
```

### Cân Bằng Nội Dung (mỗi chương 1,200+ từ)
| Thành phần | Tỷ lệ | Số từ (~1,500 từ/ch) |
|---|---|---|
| Đối thoại | 35% | ~525 từ |
| Hành động/Sự kiện | 25% | ~375 từ |
| Miêu tả (cảnh, ngoại hình, trang phục) | 20% | ~300 từ |
| Nội tâm (suy nghĩ, cảm xúc) | 15% | ~225 từ |
| Narration (timeline, transition) | 5% | ~75 từ |

---

## 7. Template Viết Chương

```
Input cần thiết:
- Tên truyện, thể loại
- Số chương + outline chương này
- Bible (nhân vật, thế giới, bí mật)
- 1-2 chương gần nhất (style reference)
- Danh sách nhân vật xuất hiện

Output BẮT BUỘC:
- Tiêu đề: KHÔNG có prefix "Chương X:" 
- Nội dung: TỐI THIỂU 1,200 từ (đếm bằng split(' ').length)
- Chia thành 50-100 đoạn ngắn (web novel style)
- Kết thúc bằng cliffhanger (trừ chương cuối cùng)
- Ít nhất 3 đoạn đối thoại, 2 đoạn miêu tả, 1 đoạn nội tâm
```

---

## 8. Checklist Chất Lượng (Kiểm tra trước khi submit)

- [ ] Word count ≥ 1,200 từ?
- [ ] Có ít nhất 3 đoạn đối thoại (4+ lượt nói mỗi đoạn)?
- [ ] Có miêu tả cảnh/bối cảnh (không chỉ "đến nơi X")?
- [ ] Có nội tâm nhân vật (suy nghĩ, cảm xúc, flashback)?
- [ ] Show don't tell — không có câu "X rất buồn/vui/giận"?
- [ ] Cliffhanger hoặc hook ở cuối?
- [ ] Villain không bị hạ quá dễ (nếu có confrontation)?
- [ ] Pacing: chỉ 1-2 sự kiện chính, không nhồi?
- [ ] Tiêu đề KHÔNG có prefix "Chương X:"?
- [ ] Xưng hô nhất quán với thể loại?
