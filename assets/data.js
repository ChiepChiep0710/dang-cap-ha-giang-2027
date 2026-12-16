// Dữ liệu hành trình — tọa độ từ hagiang.wiki (đã kiểm tra bản đồ 10/2026)
// km đo bằng OSRM (đường xế thực tế) ngày 15/12/2026
const MEMBERS = ["Đỗ Đức Mạnh", "Mai Phương Thu", "Hoàng Nguyễn Hà Trang", "Nguyễn Mạnh Hiếu", "Bùi Xuân Quang", null]; // null = chỗ trống "?"

const DAYS = {
  1: {
    name: "Ngày 1 · Thứ 7, 9/1",
    title: "Km0 → Quản Bạ → Yên Minh → Sủng Là → Lô Lô Chải",
    km: 173, color: "#f5a524",
    constraint: "⚠️ Ràng buộc cứng: trời tối 17:40 — phải nhận phòng Lô Lô trước 17:30. Xuất phát 7:30–8:00 sau khi sương tan. Ngày dài nhất chuyến.",
    cut: "✂️ Cắt nếu trễ (theo thứ tự): Cán Tỷ → Bãi đá Mặt Trăng → Phố Cáo. Dinh Vương có thể dời sang sáng mai (nằm ngay đường Lô Lô → Cột cờ).",
    stays: [
      {name:"Then Pa Village", rate:"8.7/10 (116 review Trip.com)", price:"~310–340k/phòng · KS chuẩn 3★ giữa làng · tiện nghi tốt nhất cho đêm gần 0°C → khuyến nghị #1",
       links:[
         {l:"🌐 Trip.com", u:"https://vn.trip.com/global-search/searchlist/search/?keyword=Then%20Pa%20Village"},
         {l:"🗺️ Google Maps", u:"https://www.google.com/maps/search/?api=1&query=Then%20Pa%20Village%20L%C3%B4%20L%C3%B4%20Ch%E1%BA%A3i"}
       ]},
      {name:"The Lover (nhà trưởng thôn)", rate:"—", price:"dorm 150k/người (phòng 6, rèm tre riêng) · phòng 600k–1,2tr · nhà ăn riêng: lẩu 150k, cơm mâm 100–150k · view cột cờ · hết phòng nhanh, gọi đặt trước",
       links:[
         {l:"🏨 Booking", u:"https://www.booking.com/searchresults.vi.html?ss=The%20Lover%20Lo%20Lo%20Chai%20L%C5%A9ng%20C%C3%BA"},
         {l:"🗺️ Google Maps", u:"https://www.google.com/maps/search/?api=1&query=The%20Lover%20Lo%20Lo%20Chai"}
       ]},
      {name:"À Lôi (đầu cổng làng)", rate:"—", price:"150–850k · phòng tắm tốt, lửa trại sân vườn · nổi tiếng lẩu gà đen",
       links:[
         {l:"🏨 Booking", u:"https://www.booking.com/searchresults.vi.html?ss=%C3%80%20L%C3%B4i%20L%C3%B4%20L%C3%B4%20Ch%E1%BA%A3i"},
         {l:"🗺️ Google Maps", u:"https://www.google.com/maps/search/?api=1&query=%C3%80%20L%C3%B4i%20L%C3%B4%20L%C3%B4%20Ch%E1%BA%A3i%20homestay"}
       ]}
    ],
    warnings: [
      "Không chạy đoạn Đồng Văn → Lô Lô sau 18h (đèo, tối, lạnh)",
      "Đặt cơm tối Lô Lô ngay khi booking homestay — làng không có nhà hàng ngoài",
      "Ăn sáng 6:30 tại homestay trước khi đi chợ phiên ngày mai"
    ],
    stops: [
      { c:[22.827437,104.984188], name:"Cột mốc số 0 (Km0) Hà Giang", time:"07:30–08:45", fee:"—",
        desc:"Ăn sáng, nhận xe thuê (gửi balo tại shop), xuất phát. Ăn sáng: Phở 24/7 (9.2★) · Bánh cuốn Hải Yến (9.0★) · Phở Tuấn Chi (9.0★) — 40–60k/suất." },
      { c:[22.996190,104.934902], name:"Dốc Bắc Sum", time:"08:45–09:30", fee:"Miễn phí",
        desc:"Điểm ngắm toàn cảnh dãy núi đầu tiên của cung — dừng chụp 15 phút." },
      { c:[23.049705,104.992655], name:"Cổng trời Quản Bạ + Núi Đôi", time:"09:30–10:15", fee:"Miễn phí",
        desc:"Ngắm Núi Đôi từ điểm nhìn Cổng trời (không cần leo xuống thung lũng)." },
      { c:[23.065021,104.990587], name:"Ngã ba Cán Tỷ — cây nghiến cô đơn", time:"10:15–10:45", fee:"Miễn phí",
        desc:"CHỐT ĐƯỜNG Ở ĐÂY: chụp cây nghiến rồi RẼ ĐƯỜNG MỚI Cán Tỷ → Yên Minh (~22km, nhựa mới, vắng xe) thay vì đi thẳng QL4C (42km) — tiết kiệm 20km cho ngày dài nhất. Đường băng qua 1 đỉnh đèo ~1.400m ở giữa (leo từ thung lũng ~900m lên rồi xuống) — sương mù/băng thì đi thẳng QL4C cho chắc, hỏi nhanh chủ shop thuê xe Km0." },
      { c:[23.116111,105.140278], name:"Yên Minh — ăn trưa", time:"11:30–12:30", fee:"70–120k",
        desc:"Yên Minh Quán 4.7★ · Pachidua Ecolodge 4.9★. Cà phê giữa chặng: Mùn Coffee 5.0★." },
      { c:[23.1693868,105.1946859], name:"Dốc Thẩm Mã + Dốc Chín Khoanh (View Thụy Sĩ)", time:"12:30–13:15", fee:"Miễn phí",
        desc:"Cung đường uốn nhiều khúc nổi tiếng nhất cung; có dự phòng tắc đường 30 phút." },
      { c:[23.225789,105.2037602], name:"Nhà của Pao (Lũng Cẩm)", time:"14:15–15:00", fee:"Vé 10k",
        desc:"Bối cảnh phim Chuyện của Pao — nhà trình tường, mái ngói, sân truyền thống." },
      { c:[23.2604875,105.252953125], name:"Bãi đá Mặt Trăng (Sà Phìn)", time:"15:00–15:45", fee:"Miễn phí",
        desc:"Sườn đá vôi xám lởm chởm — chụp ảnh trên QL4C, xác nhận chỗ dừng xe tại chỗ." },
      { c:[23.256492,105.262146], name:"Dinh thự họ Vương", time:"15:45–16:30", fee:"Vé 30k",
        desc:"Công trình lịch sử họ Vương — dãy nhà, sân trong, chi tiết gỗ đá; thuyết minh tùy dịch vụ." },
      { c:[23.364369,105.3098405], name:"🏡 Lô Lô Chải — NGỦ ĐÊM 1", time:"17:30", fee:"~310–340k/phòng",
        desc:"Nhận phòng Then Pa Village (8.7/10 — khuyến nghị) / The Lover / À Lôi. Ăn tối tại homestay 150–200k (đặt trước khi booking!). Xem chi tiết ở khung Ở đêm." }
    ]
  },
  2: {
    name: "Ngày 2 · Chủ nhật, 10/1",
    title: "Lô Lô Chải → Cột cờ → mai anh đào → Hảo Sá → trưa sông Nho Quế → Mèo Vạc",
    km: 102, color: "#2F7D4F",
    constraint: "⚠️ Sáng tự do ở Lô Lô đến 8:30. Điểm nặng nhất ngày: đường vào Hảo Sá (xấu, hỏi người dẫn trước). Xuống thuyền 13:30 — trưa trên sông 14:30–16:00. Ngày ~102km.",
    cut: "✂️ Nếu trễ: rút Hảo Sá còn 45 phút (đường vào khó nhất) → rút thuyền còn 30–45 phút → về Mèo Vạc nghỉ sớm. Không bao giờ chạy sông Nho Quế–Mèo Vạc sau 17:30.",
    stays: [
      {name:"Cao nguyên đá Homestay (Pả Vi)", rate:"4.8★ Google (263 review) + 9.4 Booking", price:"~300–450k/phòng · có ăn sáng · chủ đốt lửa sưởi cho khách lạnh · nhà hàng riêng (lợn cày, gà đồi, cá sông) → khuyến nghị #1",
       links:[
         {l:"🏨 Booking", u:"https://www.booking.com/searchresults.vi.html?ss=Cao%20nguy%C3%AAn%20%C4%91%C3%A1%20homestay%20P%E1%BA%A3%20Vi%20M%C3%A8o%20V%E1%BA%B7c"},
         {l:"🗺️ Google Maps", u:"https://www.google.com/maps/search/?api=1&query=Cao%20nguy%C3%AAn%20%C4%91%C3%A1%20homestay%20P%E1%BA%A3%20Vi"},
         {l:"📞 0979 649 289", u:"tel:+84979649289"},
         {l:"🌐 dulichmeovac.vn", u:"http://dulichmeovac.vn/"}
       ]},
      {name:"Tuấn Hưng Mèo Vạc", rate:"8.7/10 Booking", price:"phòng 4 người rộng · chủ nhận đặt đồ ăn trước · cạnh tạp hóa",
       links:[
         {l:"🏨 Booking (trang phòng)", u:"https://www.booking.com/hotel/vn/tuan-hung-02.vi.html"},
         {l:"🗺️ Google Maps", u:"https://www.google.com/maps/search/?api=1&query=Homestay%20Tu%E1%BA%A5n%20H%C6%B0ng%20M%C3%A8o%20V%E1%BA%B7c"}
       ]},
      {name:"Pả Vi Homestay", rate:"4.4★/143 review", price:"BBQ ngoài trời nhưng karaoke ồn đến khuya → chỉ chọn nếu nhóm định quẩy",
       links:[
         {l:"🏨 Booking", u:"https://www.booking.com/searchresults.vi.html?ss=P%E1%BA%A3%20Vi%20Homestay%20M%C3%A8o%20V%E1%BA%B7c"},
         {l:"📞 0986 445 204", u:"tel:+84986445204"},
         {l:"📘 Facebook", u:"https://www.facebook.com/Pa-vi-Homestay-457081195108031"}
       ]}
    ],
    warnings: [
      "Đường vào Hảo Sá xấu và hẹp — 3 xe đi sát nhau, người quen đường đi đầu; xin lỗi dừng nhường xe ngược",
      "Trưa trên sông không uống rượu bia rồi lái chiều — 3 xe đi cụm",
      "Thuyền giờ chiều vắng hơn — vẫn gọi đặt bàn trước khi rời Lô Lô sáng sớm"
    ],
    stops: [
      { c:[23.364369,105.3098405], name:"🏡 Lô Lô Chải — buổi sáng thong thả", time:"06:30–08:30", fee:"—",
        desc:"Ăn sáng tại homestay, đi bộ làng lúc sương sớm đẹp nhất: nhà trình tường, nghề dệt vải lanh, vẽ ong sáp (xin phép trước khi chụp). 8:30 trả phòng, xuất phát." },
      { c:[23.3637,105.3162], name:"Cột cờ Lũng Cú", time:"08:35–09:25", fee:"Vé 40k",
        desc:"Cách làng 900m — lên ngắm rồi mới đi, không mất đường nào." },
      { c:[23.3622,105.3139], name:"🌸 Đồn Biên phòng Lũng Cú — mai anh đào", time:"09:25–10:10", fee:"Miễn phí (xin phép đồn)",
        dirQuery:"%C4%90%E1%BB%93n%20Bi%C3%AAn%20ph%C3%B2ng%20L%C5%A9ng%20C%C3%BA",
        desc:"Cách Cột cờ 330m xuống chân núi — hàng mai anh đào trước sân đồn là điểm 'sốt' nhất Hà Giang đầu năm (mùa nở T12–T3, đầu T1 có thể mới nhú nở). Xin phép cán bộ đồn trước khi vào chụp. (≈ vị trí chân núi Rồng — bấm Chỉ đường để tới đúng đồn)." },
      { c:null, noPin:true, name:"🏘️ Làng Hảo Sá / Sảo Há — 'làng địa ngục'", time:"10:45–12:00", fee:"—",
        dirQuery:"S%E1%BA%A3o%20H%C3%A1%20V%E1%BA%A7n%20Ch%E1%BA%A3i%20H%C3%A0%20Giang",
        desc:"ĐÃ CHỐT — làng người Mông ở xã Vần Chải, bối cảnh phim 'Tết ở làng địa ngục', vào từ Đồng Văn ~20km (đi và về ~40km). Đường vào khó: hỏi chủ homestay Lô Lô/người dẫn tối 9/1 trước khi đi, chạy chậm. Đổi lại trưa trên sông muộn hơn ~1 tiếng." },
      { c:[23.224042596324992,105.44184691914741], name:"⛵ Bến thuyền hẻm Tu Sản + ăn trưa trên sông Nho Quế", time:"13:30–16:00", fee:"Vé thuyền 150k · ĐẶT TRƯỚC",
        desc:"Rời Hảo Sá 12:00, qua đỉnh đèo Mã Pí Lèng ~12:30–13:00 (nắng gần trưa — chụp vài tấm). Thuyền ~1h rồi trưa cá sông tại quán trên bến." },
      { c:[23.163847,105.408989], name:"🏡 Mèo Vạc — NGỦ ĐÊM 2", time:"16:45", fee:"~300–450k/phòng",
        desc:"Cao nguyên đá Homestay (Pả Vi) / Tuấn Hưng / Pả Vi. Tối: Adventure Restaurant · Đông Bắc (0828 128 222) · Dũng Hải (0987 524 182). Nghỉ sớm — mai ngày dài." }
    ]
  },
  3: {
    name: "Ngày 3 · Thứ 2, 11/1",
    title: "Mèo Vạc → Mã Pí Lèng Panorama → Yên Minh → Km0",
    km: 165, color: "#3B6EA5",
    constraint: "⚠️ Ngày ~165km, toàn đường nhựa lớn (đèo Mã Pí Lèng đã quen từ hôm qua). Km0 trước 17:30. Có sương mù/băng → dời giờ sau 9h.",
    cut: "✂️ Nếu trễ: Panorama dừng 15 phút thay vì 45 → bỏ Rừng thông → bỏ Quản Bạ. Tuyệt đối không chạy đèo sau 17:30.",
    stays: [],
    warnings: [
      "Sáng xem bản tin thời tiết hagiang.wiki — băng giá thì dời sau 9h",
      "Panorama chuyển từ ngày 2 sang — dừng đúng điểm, không dừng lốp giữa đèo",
      "Chạy theo đúng làn QL4C đèo Mã Pí Lèng — xe tải container nhiều, không vượt trong cua"
    ],
    stops: [
      { c:[23.163847,105.408989], name:"Chợ dân sinh Mèo Vạc — ăn sáng, dạo chợ", time:"07:00–07:55", fee:"30–70k",
        desc:"Phiên lớn của Mèo Vạc họp sáng CHỦ NHẬT (nhóm đang ở Lô Lô nên lỡ) — thứ Hai chỉ chợ dân sinh: vẫn lắt léo người Mông bán thổ cẩm, lạp xưởng, rượu ngô, mèn mén gói sẵn — dạo 15 phút rất vui. Ăn sáng: quán phở Pome Quán hoặc hỏi chạ quán thắng cố/đặc sản trong chợ; không uống rượu trước khi lái. Đổ xăng đầy trước khi lên đèo." },
      { c:[23.227154,105.417831], name:"Mã Pí Lèng Panorama — trên đường về", time:"08:25–09:10", fee:"Vé 30k",
        desc:"Điểm nhìn xuống hẻm Nho Quế đẹp nhất — sáng quang trời thì lộng lẫy. Ghé thêm bia Đường Hạnh Phúc bên cạnh (miễn phí)." },
      { c:[23.27967,105.36078], name:"Đồng Văn — nghỉ/cà phê (tùy chọn)", time:"09:40–10:00", fee:"—",
        desc:"Đi qua ngày 2 rồi — dừng ngắn nếu muốn, hoặc chạy thẳng." },

      { c:[23.116111,105.140278], name:"Rừng thông Yên Minh + ăn trưa", time:"11:00–13:00", fee:"Miễn phí",
        desc:"Sườn đồi phủ thông — dừng chụp, ăn trưa Yên Minh Quán 4.7★ / Pachidua 4.9★." },
      { c:[23.049705,104.992655], name:"Quản Bạ — tùy chọn H'Mong Village / hồ Nặm Đăm", time:"14:00–15:30", fee:"Vé 50k",
        desc:"Bể bơi tràn nhìn thung lũng, hoặc hồ Nặm Đăm. Sau đó QL4C qua Tam Sơn về Hà Giang." },
      { c:[22.827437,104.984188], name:"🏁 Km0 — trả xe, ăn tối, xe đêm", time:"16:30–21:00", fee:"Vé xe đêm 300–350k",
        desc:"16:30–17:30 trả xe. 18:00 ăn tối: Cháo ấu tẩu Ngân Hà (175 Trần Hưng Đạo, từ 18:00). 20:30–21:00 lên xe đêm: Bằng Phấn 21:00 · Ngọc Cường limousine 350k · Quang Tuyến 21:00." }
    ]
  }
};

// Điểm xe đêm (chỉ trên bản đồ tổng)
const BUS = [
  { c:[21.0295,105.8175], name:"🚌 Bến xe Mỹ Đình (Hà Nội)", time:"8/1 & 12/1", fee:"300–375k/vé",
    desc:"Đi tối 8/1: 21:00–22:15 (Bằng Phấn 21:30/21:45, Quang Đạo 22:00, Toán Oanh 21:40, Cầu Mè 21:00) — đến Hà Giang 04:00–05:30. Về tối 11/1: 20:30–21:00 — đến Mỹ Đình 04:00–05:00." },
  { c:[22.8295,104.9837], name:"🚌 Bến xe Hà Giang", time:"11/1 · 20:30–21:00", fee:"—",
    desc:"Bằng Phấn 21:00 · Ngọc Cường 21:00 (limousine 34 giường, 350k) · Quang Tuyến 21:00 (được ngủ thêm trên xe đến 8h sáng). Xác nhận lại lịch trên Vexere/redBus khi đặt." }
];
