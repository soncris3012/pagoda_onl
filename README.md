# Chùa Online (Pagoda Online) · Chánh Điện Tịnh Tâm

**Một góc tĩnh lặng nuôi dưỡng thân tâm.** Ứng dụng chánh điện mô phỏng 2.5D tương tác tâm linh, tích hợp Mõ điện tử, Thả hoa đăng trực tuyến, Xin xăm Quan Âm, Sớ Cầu An Cầu Siêu, Tụng kinh niệm Phật, kết nối cơ sở dữ liệu **Supabase Realtime** và triển khai sẵn sàng trên **Vercel**.

Repository: [https://github.com/soncris3012/pagoda_onl](https://github.com/soncris3012/pagoda_onl)

---

## 🌟 Các Tính Năng Nổi Bật Mới Được Mở Rộng

1. **🏛️ Chánh Điện 2.5D Trang Nghiêm:**
   - Phối cảnh Chánh Điện 2.5D với tượng Phật tỏa hào quang, ánh nến lung linh bập bùng, khói trầm bay.
   - Thao tác lễ Phật: **🕯️ Thắp Hương**, **🪷 Dâng Hoa**, **🔔 Thỉnh Chuông**, **📿 Niệm Phật 108 biến**.
   - Âm thanh chuông ngân và mõ gỗ chân thực mô phỏng bằng **Web Audio API Synthesis**.

2. **🪵 Mõ Điện Tử Tương Tác (Virtual Wooden Fish):**
   - Chiếc Mõ Gỗ cổ truyền với âm thanh gõ ấm áp.
   - Hiệu ứng sóng âm lan tỏa cùng dòng chữ nổi `+1 Công Đức`, `+1 Tịnh Tâm`, `+1 Tiêu Tai`.
   - **Chế độ Tự Động Gõ (Auto Mok):** Chọn nhịp 60 BPM (Tĩnh tâm), 90 BPM (Khoan thai), 120 BPM (Trầm hùng) để hỗ trợ ngồi thiền, trì chú.

3. **🪷 Thả Đèn Hoa Đăng Trực Tuyến (River of Lanterns):**
   - Dòng sông hoa đăng đêm trăng lung linh trên nền trời đêm thơ mộng.
   - Chọn màu hoa đăng (Vàng, Hồng, Lam, Trắng, Tím), viết lời nguyện ước dâng Phật.
   - **Đồng bộ thời gian thực (Supabase Realtime):** Hoa đăng của tất cả Phật tử cùng trôi bồng bềnh trên sông. Chạm vào bất kỳ hoa đăng nào để đọc lời chúc an lành của người khác.

4. **🎋 Xin Xăm & Gieo Quẻ Quan Thế Âm (100 Quẻ Xăm Chi Tiết):**
   - Ống xăm gỗ 100 quẻ Quan Âm linh ứng.
   - Hiệu ứng lắc ống xăm với âm thanh va lách cách của thẻ tre.
   - Gieo keo Âm Dương (2 đồng xu cổ) để xin chứng minh thánh ý.
   - Thơ quẻ chữ Hán, thơ lục bát dịch nghĩa, luận giải chi tiết (Gia trạch, Bản thân, Cầu tài, Hôn nhân, Bệnh tật) và Lời Phật dạy tu tâm chuyển nghiệp.
   - Lưu trữ kết quả quẻ xăm vào Supabase (`pagoda_fortunes`).

5. **📜 Sớ Cầu An & Sớ Cầu Siêu Trực Tuyến:**
   - Dâng **Sớ Cầu An** cho bản thân, cha mẹ, con cái, gia quyến bình an, tiêu trừ tai ách.
   - Dâng **Sớ Cầu Siêu** cho Cửu Huyền Thất Tổ, các hương linh quá vãng vãng sanh Cực Lạc.
   - Lưu trữ sớ trong bảng `pagoda_prayers` (Supabase).
   - Cộng đồng Phật tử có thể bấm **🙏 Tùy Hỷ** để tán thán và hồi hướng phước đức.

6. **📖 Thư Viện Kinh Phật & Pháp Âm:**
   - Chú Đại Bi (Đại Bi Tâm Đà La Ni).
   - Bát Nhã Ba La Mật Đa Tâm Kinh.
   - Dược Sư Quán Đỉnh Chân Ngôn (Cầu tiêu bệnh tật).
   - Kinh Niệm Phật A Di Đà.
   - Chế độ Cuộn Tự Động (Auto-scroll) chữ to rõ ràng giúp dễ dàng hòa giọng tụng niệm.
   - Tuyển tập nhạc thiền tĩnh tâm êm dịu.

7. **🏅 Sổ Vàng Tùy Hỷ Công Đức & Thống Kê Toàn Cầu:**
   - Thống kê thời gian thực: Tổng số biến niệm Phật, Nhang trầm đã thắp, Hoa đăng đã thả.
   - Ghi danh vào Sổ Vàng công đức dâng hương, dâng hoa, phát nguyện ăn chay.

8. **📡 Hỗ Trợ TikTok LIVE Streamer Kit:**
   - Bộ công cụ phát sóng OBS / TikTok LIVE Studio (`live/`) với màn hình overlay 9:16 (1080×1920) và bảng điều khiển (`live/control.html`).

---

## 🗄️ Cấu Trúc Database Supabase

Ứng dụng kết nối trực tiếp với Supabase PostgreSQL qua Row Level Security (RLS) an toàn:

- `public.pagoda_prayers`: Lưu danh sách sớ Cầu An và Cầu Siêu.
- `public.pagoda_lanterns`: Lưu hoa đăng trôi sông (tên, màu sắc, lời ước nguyện).
- `public.pagoda_merits`: Sổ vàng tùy hỷ công đức của Phật tử.
- `public.pagoda_fortunes`: Lịch sử các lần xin xăm Quan Thế Âm.
- `public.pagoda_global_stats`: Thống kê tổng số biến niệm, hoa đăng, nén hương toàn cầu.
- Kích hoạt **Realtime Publication** cho các bảng để đồng bộ tức thì trên toàn thế giới.

---

## 🚀 Triển Khai Lên Vercel

Dự án đã có sẵn cấu hình `vercel.json` tối ưu cho caching và routing tĩnh:

```bash
# 1. Cài đặt Vercel CLI (nếu chưa có)
npm i -g vercel

# 2. Đăng nhập và deploy production
vercel --prod
```

---

## 💻 Chạy Cục Bộ (Local Development)

```bash
# Xem web tĩnh trên máy:
npx serve .
# Hoặc:
python3 -m http.server 8080

# Chạy bộ LIVE Streamer kit (nếu muốn stream lên TikTok / OBS):
cd live
npm install
npm start
# Mở http://localhost:3000/live/control.html
```

---

## 📜 Giấy Phép & Tôn Chỉ

Phát triển từ dự án `kentjuno/chanh-dien-online` (giấy phép MIT) và `DANG-PH/chua-online`.
- Tôn chỉ: Không gian mô phỏng thư giãn, không thu phí, không bán công đức.
- Tuân thủ Luật Tín ngưỡng, tôn giáo và chính sách an toàn nội dung.
