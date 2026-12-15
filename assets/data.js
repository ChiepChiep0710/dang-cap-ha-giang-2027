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
      { c:[23.065021,104.990587], name:"Cây nghiến cô đơn Cán Tỷ", time:"10:15–10:45", fee:"Miễn phí",
        desc:"Đi đường Cây cô đơn (đẹp hơn QL4C), chụp cây nghiến giữa thung lũng." },
      { c:[23.116111,105.140278], name:"Yên Minh — ăn trưa", time:"11:30–12:30", fee:"70–120k",
        desc:"Yên Minh Quán 4.7★ · Pachidua Ecolodge 4.9★. Cà phê giữa chặng: Mùn Coffee 5.0★." },
      { c:[23.1693868,105.1946859], name:"Dốc Thẩm Mã + View Thụy Sĩ", time:"12:30–13:15", fee:"Miễn phí",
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
    title: "Chợ phiên Đồng Văn → Cột cờ Lũng Cú → Mã Pí Lèng → thuyền Nho Quế → Mèo Vạc",
    km: 113, color: "#4ade80",
    constraint: "⚠️ Ràng buộc: không xuống thuyền trễ quá 15:30 (phải về Mèo Vạc trước tối). 10/1 trúng chợ phiên Đồng Văn — họp chủ nhật từ ~5h sáng.",
    cut: "✂️ Cắt nếu trễ: Dinh Vương → rút thuyền còn 30 phút → bỏ Panorama (ngắm đèo từ bia Đường Hạnh Phúc miễn phí vẫn đẹp).",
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
      "TUYỆT ĐỐI không uống rượu ngô rồi lái xe (đường Sà Phìn–Lũng Cú quanh co)",
      "Thắng cố: bát nhỏ thử trước, ăn với nước ấm, không nước đá",
      "Trưa phố cổ Đồng Văn: Phong Vân Quán 4.8★, Thắng cố A Phủ, cháo ấu tẩu Mộc Miên (140 tổ 2, 40–50k)"
    ],
    stops: [
      { c:[23.27967,105.36078], name:"Chợ phiên Đồng Văn", time:"07:10–09:15", fee:"20–100k/bát thắng cố",
        desc:"Họp chủ nhật từ ~5h. Thắng cố ngon nhất 9–10h sáng (hỏi 'ngựa hay bò', lần đầu xin 'nhiều thịt nạc, ít lòng'). Bánh cuốn 31B Phố Cổ (6:00–10:30), mèn mén." },
      { c:[23.256492,105.262146], name:"Dinh thự họ Vương (nếu dời từ ngày 1)", time:"09:30–10:30", fee:"Vé 30k",
        desc:"Nếu đã tham quan ngày 1 thì bỏ qua, chạy thẳng lên Cột cờ." },
      { c:[23.3637,105.3162], name:"Cột cờ Lũng Cú", time:"10:45–11:45", fee:"Vé 40k",
        desc:"Núi Rồng — biểu tượng cực Bắc. Leo bậc lên cột cờ, ngắm bản làng xung quanh. (Cột cờ không phải điểm cực Bắc địa lý.)" },
      { c:[23.364369,105.3098405], name:"Lô Lô Chải — ăn trưa + đi bộ làng", time:"11:45–12:45", fee:"—",
        desc:"Lần cuối đi bộ: nhà trình tường, nghề dệt vải lanh, vẽ ong sáp. XIN PHÉP trước khi chụp người dân." },
      { c:[23.227154,105.417831], name:"Mã Pí Lèng Panorama", time:"13:00–14:15", fee:"Vé 30k",
        desc:"Điểm nhìn từ sườn đèo xuống sông Nho Quế và vách núi — góc chụp rộng đẹp nhất; có quán café tại điểm." },
      { c:[23.224042596324992,105.44184691914741], name:"⛵ Bến thuyền hẻm Tu Sản — sông Nho Quế", time:"14:15–16:00", fee:"Vé 150k · ĐẶT TRƯỚC",
        desc:"Thuyền ~1h qua hẻm Tu Sản. Hỏi lịch chạy thuyền + lối xuống bến tại chỗ; ăn nhẹ trên bến." },
      { c:[23.163847,105.408989], name:"🏡 Mèo Vạc — NGỦ ĐÊM 2", time:"16:30", fee:"~300–450k/phòng",
        desc:"Cao nguyên đá Homestay (Pả Vi, 4.8★/263 + 9.4 Booking — khuyến nghị) / Tuấn Hưng / Pả Vi. Tối: Adventure Restaurant · Đông Bắc — Thắng Cố Ngựa (81 tổ 2, 0828 128 222) · Dũng Hải (tổ 4, 0987 524 182)." }
    ]
  },
  3: {
    name: "Ngày 3 · Thứ 2, 11/1",
    title: "Dốc chữ M → Mậu Duệ → Yên Minh → Km0",
    km: 147, color: "#60a5fa",
    constraint: "⚠️ Ràng buộc: Km0 trước 17:30 → trả xe → ăn tối → xe đêm 20:30–21:00 về Hà Nội. Ngày dư quỹ ~1,5 tiếng dự phòng sương mù/băng.",
    cut: "✂️ Nếu sáng 11/1 cảnh báo băng giá → dời giờ xuất phát sau 9h, bỏ Dốc chữ M. Không bám xe quá gần trong sương.",
    stays: [],
    warnings: [
      "Sáng xem bản tin thời tiết mỗi giờ trên hagiang.wiki trước khi lên xe",
      "Không chạy đèo sau 17:30 — nắng tắt sớm mùa đông",
      "Về theo Yên Minh → Quản Bạ, KHÔNG đi đoạn xấu Mậu Duệ → Du Già (wiki cảnh báo người mới không đi)"
    ],
    stops: [
      { c:[23.163847,105.408989], name:"Mèo Vạc — ăn sáng, trả phòng", time:"07:00–07:40", fee:"40–70k",
        desc:"Pome Quán (phở sáng chuẩn vị). Nếu đúng phiên chợ Mèo Vạc thì ghé trước khi đi." },
      { c:[23.1046625,105.260078125], name:"Dốc chữ M (TL176, Lũng Phìn)", time:"08:00–08:45", fee:"Miễn phí",
        desc:"Cung đường uốn lượn chữ M trên sườn núi — chụp ảnh, xác nhận chỗ dừng an toàn." },
      { c:[23.116111,105.140278], name:"Rừng thông Yên Minh + cà phê", time:"10:30–11:30", fee:"Miễn phí",
        desc:"Sườn đồi phủ thông dọc cung đường. Qua Mậu Duệ về theo Yên Minh — tránh trọn đoạn đường xấu Mậu Duệ–Du Già." },
      { c:[23.049705,104.992655], name:"Quản Bạ — ăn trưa (tùy chọn)", time:"12:00–13:30", fee:"Vé H'Mong Village 50k",
        desc:"Trưa Tam Sơn/Quản Bạ. Tùy chọn: H'Mong Village Resort (bể bơi tràn) hoặc hồ Nặm Đăm. Sau đó về QL4C qua Tam Sơn." },
      { c:[22.827437,104.984188], name:"🏁 Km0 — trả xe, ăn tối, xe đêm", time:"16:30–21:00", fee:"Vé xe đêm 300–350k",
        desc:"16:30–17:30 trả xe, lấy balo. 18:00 ăn tối: Cháo ấu tẩu Ngân Hà (175 Trần Hưng Đạo, từ 18:00 — xác nhận địa chỉ 175/161 trước khi đi) / Cháo ấu tẩu Hương (171 THĐ). 20:30–21:00 lên xe đêm: Bằng Phấn 21:00 · Ngọc Cường limousine 350k · Quang Tuyến 21:00." }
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
