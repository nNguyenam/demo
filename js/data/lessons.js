/* ============================================================
 * AnatomAR — DỮ LIỆU BÀI HỌC HỆ TUẦN HOÀN
 * ------------------------------------------------------------
 * Cách bổ sung bài học: thêm một đối tượng vào mảng LESSONS
 * theo đúng cấu trúc bên dưới, rồi gắn id vào một chương trong
 * CHAPTERS. Giao diện sẽ tự hiển thị, không cần sửa code khác.
 * Nội dung ở mức nhập môn cho sinh viên y năm đầu, không phải
 * lời khuyên chẩn đoán hay điều trị.
 * ============================================================ */

window.DATA_LESSONS = {
  /* Thứ tự học: tổng quan -> tim -> mạch máu & máu -> đường đi của máu -> ôn tập */
  chapters: [
    {
      id: "c1",
      title: "Chương 1 · Tổng quan hệ tuần hoàn",
      goal: "Hiểu hệ tuần hoàn gồm những gì và vì sao máu đi thành hai vòng.",
      lessons: ["tong-quan"],
    },
    {
      id: "c2",
      title: "Chương 2 · Trái tim và nhịp đập",
      goal: "Nhận biết 4 buồng tim, các van và hệ thống tạo nhịp của tim.",
      lessons: ["tim", "he-dan-truyen"],
    },
    {
      id: "c3",
      title: "Chương 3 · Mạch máu và máu",
      goal: "Phân biệt động mạch, tĩnh mạch, mao mạch và các thành phần của máu.",
      lessons: ["dong-mach", "tinh-mach", "mao-mach", "mau"],
    },
    {
      id: "c4",
      title: "Chương 4 · Đường đi của máu",
      goal: "Mô tả được vòng tuần hoàn phổi và vòng tuần hoàn hệ thống.",
      lessons: ["tuan-hoan-phoi", "tuan-hoan-he-thong"],
    },
    {
      id: "c5",
      title: "Chương 5 · Ôn tập và tự kiểm tra",
      goal: "Làm bài tổng hợp 20 câu để củng cố toàn bộ kiến thức.",
      lessons: [],
      quizSetId: "on-tap",
    },
  ],

  lessons: [
    /* ---------------------------------------------------------- */
    {
      id: "tong-quan",
      chapterId: "c1",
      name: "Tổng quan hệ tuần hoàn",
      short: "Hệ thống vận chuyển của cơ thể: tim, mạch máu và máu cùng nhau đưa oxy và dưỡng chất tới từng tế bào.",
      icon: "overview",
      color: "#f43f5e",
      position:
        "Trải khắp cơ thể: tim nằm trong lồng ngực (trung thất, lệch nhẹ sang trái), mạch máu tỏa đi mọi cơ quan, máu chảy liên tục bên trong lòng mạch.",
      function:
        "Vận chuyển oxy, dưỡng chất, hormone đến tế bào; thu gom CO₂ và chất thải về phổi, thận, gan để thải bỏ; tham gia điều hòa thân nhiệt và bảo vệ cơ thể nhờ bạch cầu.",
      structure: [
        "Tim — chiếc bơm cơ rỗng, co bóp khoảng 100.000 lần mỗi ngày.",
        "Mạch máu — hệ ống kín gồm động mạch, mao mạch và tĩnh mạch, tổng chiều dài ước tính hàng chục nghìn km.",
        "Máu — khoảng 4,5–5,5 lít ở người trưởng thành, chiếm chừng 7–8% khối lượng cơ thể.",
      ],
      howItWorks:
        "Máu đi theo hai vòng nối tiếp qua tim. Vòng tuần hoàn phổi: tim phải → phổi (nhận oxy) → tim trái. Vòng tuần hoàn hệ thống: tim trái → các cơ quan (phát oxy) → tim phải. Hai vòng hoạt động đồng thời, mỗi nhịp tim đẩy máu vào cả hai vòng.",
      example:
        "Hãy hình dung hệ tuần hoàn như mạng lưới giao hàng: tim là tổng kho bơm hàng, động mạch là đường cao tốc đi giao, mao mạch là ngõ nhỏ tới từng nhà (tế bào), tĩnh mạch là đường thu hồi về kho.",
      keywords: ["hai vòng tuần hoàn", "hệ kín", "tim là bơm", "4,5–5,5 lít máu", "vận chuyển oxy"],
      related: ["tim", "tuan-hoan-phoi", "tuan-hoan-he-thong"],
      selfCheck: [
        {
          q: "Hệ tuần hoàn gồm ba thành phần chính nào?",
          a: ["Tim, mạch máu, máu", "Tim, phổi, máu", "Động mạch, tĩnh mạch, bạch huyết", "Tim, gan, thận"],
          c: 0,
          e: "Ba thành phần chính là tim (bơm), mạch máu (ống dẫn) và máu (dịch vận chuyển). Phổi, gan, thận là cơ quan mà hệ tuần hoàn phục vụ.",
        },
        {
          q: "Máu từ tim phải sẽ đi đâu trước tiên?",
          a: ["Đến phổi", "Đến não", "Đến gan", "Đến chân"],
          c: 0,
          e: "Tim phải bơm máu nghèo oxy vào vòng tuần hoàn phổi để nhận oxy trước khi về tim trái.",
        },
        {
          q: "Lượng máu ở người trưởng thành vào khoảng bao nhiêu?",
          a: ["4,5–5,5 lít", "1–2 lít", "10–12 lít", "20 lít"],
          c: 0,
          e: "Người trưởng thành có khoảng 4,5–5,5 lít máu, tương đương 7–8% khối lượng cơ thể.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tim",
      chapterId: "c2",
      name: "Tim",
      short: "Chiếc bơm cơ bốn buồng, lớn chừng nắm tay, giữ cho máu chảy không ngừng theo một chiều duy nhất.",
      icon: "heart",
      color: "#ef4444",
      position:
        "Trong lồng ngực, giữa hai phổi (vùng trung thất), sau xương ức, đỉnh tim hướng xuống dưới và lệch sang trái. Khoảng 2/3 khối tim nằm bên trái đường giữa.",
      function:
        "Co bóp tạo lực đẩy máu: nửa phải bơm máu nghèo oxy lên phổi, nửa trái bơm máu giàu oxy đi toàn cơ thể. Các van bảo đảm máu chỉ chảy theo một chiều.",
      structure: [
        "4 buồng: tâm nhĩ phải, tâm thất phải (nửa phải, máu nghèo oxy); tâm nhĩ trái, tâm thất trái (nửa trái, máu giàu oxy).",
        "4 van: van ba lá (nhĩ phải → thất phải), van động mạch phổi (thất phải → động mạch phổi), van hai lá (nhĩ trái → thất trái), van động mạch chủ (thất trái → động mạch chủ).",
        "Thành tim có 3 lớp: nội tâm mạc (trong), cơ tim (giữa, dày nhất ở thất trái), ngoại tâm mạc (ngoài).",
        "Vách liên thất ngăn cách hai nửa tim, không cho máu giàu và nghèo oxy trộn nhau.",
      ],
      howItWorks:
        "Mỗi chu kỳ tim gồm thì tâm trương (tim giãn, máu đổ đầy các buồng) và thì tâm thu (tim co, đẩy máu ra động mạch). Nhịp nghỉ ở người lớn khoảng 60–100 lần/phút. Thất trái có thành cơ dày nhất vì phải tạo áp lực thắng sức cản của toàn bộ vòng tuần hoàn hệ thống.",
      example:
        "Nắm chặt nắm tay lại — đó gần đúng kích thước tim bạn. Khi nghe 'thùm–chặp' của tiếng tim, đó là tiếng đóng van: 'thùm' do van nhĩ–thất đóng, 'chặp' do van động mạch đóng.",
      keywords: ["4 buồng tim", "van một chiều", "thất trái dày nhất", "tâm thu – tâm trương", "60–100 lần/phút"],
      related: ["he-dan-truyen", "tuan-hoan-phoi", "tuan-hoan-he-thong", "dong-mach"],
      selfCheck: [
        {
          q: "Buồng tim nào có thành cơ dày nhất?",
          a: ["Tâm thất trái", "Tâm nhĩ trái", "Tâm thất phải", "Tâm nhĩ phải"],
          c: 0,
          e: "Thất trái bơm máu đi toàn cơ thể nên cần áp lực lớn nhất, vì vậy thành cơ dày nhất.",
        },
        {
          q: "Van nằm giữa tâm nhĩ trái và tâm thất trái là van nào?",
          a: ["Van hai lá", "Van ba lá", "Van động mạch chủ", "Van động mạch phổi"],
          c: 0,
          e: "Van hai lá (còn gọi van mitral) nằm giữa nhĩ trái và thất trái; van ba lá ở bên phải.",
        },
        {
          q: "Nửa tim phải chứa loại máu nào?",
          a: ["Máu nghèo oxy", "Máu giàu oxy", "Máu trộn lẫn", "Chỉ huyết tương"],
          c: 0,
          e: "Nửa phải nhận máu nghèo oxy từ cơ thể về và bơm lên phổi; nửa trái chứa máu giàu oxy.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "he-dan-truyen",
      chapterId: "c2",
      name: "Hệ dẫn truyền tim",
      short: "Mạng lưới 'dây điện' tự phát nhịp giúp tim co bóp đều đặn, đúng trình tự mà không cần não ra lệnh.",
      icon: "spark",
      color: "#f59e0b",
      position:
        "Nằm ngay trong thành tim: nút xoang nhĩ ở thành tâm nhĩ phải gần nơi đổ vào của tĩnh mạch chủ trên; nút nhĩ thất ở vách liên nhĩ thấp; bó His và các nhánh chạy dọc vách liên thất; sợi Purkinje tỏa trong thành tâm thất.",
      function:
        "Tự phát xung điện (tính tự động) và dẫn truyền xung theo trình tự: nhĩ co trước, thất co sau, để tim bơm máu hiệu quả. Nút xoang nhĩ là 'máy tạo nhịp' chính của tim.",
      structure: [
        "Nút xoang nhĩ (SA) — phát nhịp nhanh nhất, khoảng 60–100 xung/phút, quyết định nhịp tim.",
        "Nút nhĩ thất (AV) — trạm trung chuyển, làm chậm xung khoảng 0,1 giây để nhĩ kịp đẩy máu xuống thất.",
        "Bó His cùng nhánh phải và nhánh trái — đường dẫn xung xuống vách liên thất.",
        "Mạng sợi Purkinje — phân phối xung khắp cơ thất, giúp hai thất co gần như đồng thời từ dưới lên.",
      ],
      howItWorks:
        "Xung từ nút xoang nhĩ lan khắp hai nhĩ gây co nhĩ → tới nút nhĩ thất (bị 'giữ lại' một chút) → theo bó His, các nhánh và sợi Purkinje gây co thất. Vì nút xoang nhĩ tự phát nhịp nhanh nhất nên nó 'chỉ huy' toàn tim. Điện tâm đồ (ECG) ghi lại hoạt động điện này: sóng P (nhĩ khử cực), phức bộ QRS (thất khử cực), sóng T (thất tái cực).",
      example:
        "Ví như một dàn nhạc: nút xoang nhĩ là nhạc trưởng giữ nhịp, nút nhĩ thất là người đếm 'một nhịp nghỉ' cho nhóm violin (nhĩ) chơi xong, rồi cả dàn cello (thất) mới đồng loạt vào nhạc.",
      keywords: ["nút xoang nhĩ", "nút nhĩ thất", "bó His", "sợi Purkinje", "sóng P – QRS – T"],
      related: ["tim", "tong-quan"],
      selfCheck: [
        {
          q: "Cấu trúc nào là máy tạo nhịp tự nhiên của tim?",
          a: ["Nút xoang nhĩ (SA)", "Nút nhĩ thất (AV)", "Bó His", "Sợi Purkinje"],
          c: 0,
          e: "Nút xoang nhĩ tự phát xung nhanh nhất (60–100/phút) nên giữ vai trò chủ nhịp.",
        },
        {
          q: "Vì sao nút nhĩ thất dẫn truyền xung chậm lại?",
          a: [
            "Để nhĩ kịp co và đổ máu xuống thất trước khi thất co",
            "Để tiết kiệm năng lượng",
            "Để máu chảy ngược về tĩnh mạch",
            "Để phổi kịp trao đổi khí",
          ],
          c: 0,
          e: "Độ trễ ~0,1 giây ở nút AV giúp thì co nhĩ hoàn tất trước khi thất co, tránh hai buồng co cùng lúc.",
        },
        {
          q: "Phức bộ QRS trên điện tâm đồ tương ứng với điều gì?",
          a: ["Thất khử cực (chuẩn bị co thất)", "Nhĩ khử cực", "Thất tái cực", "Tim ngừng hoạt động"],
          c: 0,
          e: "Sóng P là nhĩ khử cực, QRS là thất khử cực, sóng T là thất tái cực.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "dong-mach",
      chapterId: "c3",
      name: "Động mạch",
      short: "Mạch máu đưa máu RỜI khỏi tim, thành dày và đàn hồi để chịu áp lực cao của từng nhịp bơm.",
      icon: "artery",
      color: "#ff5a5f",
      position:
        "Bắt đầu từ tim: động mạch chủ rời thất trái, động mạch phổi rời thất phải; các nhánh tỏa đi đầu, tay, tạng và chân. Nhiều động mạch nằm sâu trong cơ thể để được bảo vệ.",
      function:
        "Dẫn máu từ tim đến các cơ quan với áp lực cao; tính đàn hồi của thành mạch giúp duy trì dòng chảy liên tục ngay cả khi tim đang giãn (tạo nên mạch đập bắt được ở cổ tay, cổ).",
      structure: [
        "Thành mạch 3 lớp: áo trong (nội mô trơn láng), áo giữa (cơ trơn + sợi đàn hồi, dày nhất ở động mạch), áo ngoài (mô liên kết).",
        "Động mạch chủ — động mạch lớn nhất, đường kính khoảng 2,5 cm, nhiều sợi đàn hồi.",
        "Động mạch cỡ vừa (như động mạch quay) nhiều cơ trơn, điều tiết lượng máu đến từng vùng.",
        "Tiểu động mạch — nhánh nhỏ cuối cùng, 'van điều tiết' quyết định máu vào mao mạch nào.",
      ],
      howItWorks:
        "Mỗi lần thất co, máu bị đẩy vào động mạch làm thành mạch căng ra; khi thất giãn, thành mạch đàn hồi co lại đẩy máu tiếp tục đi — nhờ vậy dòng máu không đứt quãng. Lưu ý ngoại lệ quan trọng: động mạch phổi mang máu NGHÈO oxy (vì 'động mạch' định nghĩa theo chiều chảy rời tim, không theo màu máu).",
      example:
        "Bắt mạch ở cổ tay chính là cảm nhận sóng áp lực lan dọc thành động mạch quay mỗi khi tim co. Huyết áp '120/80' là áp lực trong động mạch lúc tim co / lúc tim giãn.",
      keywords: ["rời khỏi tim", "thành dày, đàn hồi", "áp lực cao", "động mạch chủ", "ngoại lệ động mạch phổi"],
      related: ["tinh-mach", "mao-mach", "tim", "tuan-hoan-he-thong"],
      selfCheck: [
        {
          q: "Động mạch được định nghĩa là mạch máu…",
          a: ["Đưa máu rời khỏi tim", "Luôn mang máu giàu oxy", "Đưa máu về tim", "Có van một chiều"],
          c: 0,
          e: "Định nghĩa dựa vào chiều chảy (rời tim), không dựa vào loại máu — động mạch phổi mang máu nghèo oxy.",
        },
        {
          q: "Lớp nào của thành động mạch dày nhất và tạo tính đàn hồi?",
          a: ["Áo giữa (cơ trơn + sợi đàn hồi)", "Áo trong", "Áo ngoài", "Lớp mỡ quanh mạch"],
          c: 0,
          e: "Áo giữa chứa cơ trơn và sợi đàn hồi, dày hơn hẳn so với tĩnh mạch, giúp chịu áp lực cao.",
        },
        {
          q: "Động mạch lớn nhất cơ thể là động mạch nào?",
          a: ["Động mạch chủ", "Động mạch phổi", "Động mạch cảnh", "Động mạch đùi"],
          c: 0,
          e: "Động mạch chủ rời thất trái, đường kính khoảng 2,5 cm, là gốc của mọi nhánh động mạch hệ thống.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tinh-mach",
      chapterId: "c3",
      name: "Tĩnh mạch",
      short: "Mạch máu đưa máu TRỞ VỀ tim, thành mỏng, áp lực thấp và có van chống chảy ngược.",
      icon: "vein",
      color: "#4f7cff",
      position:
        "Đổ về tim: tĩnh mạch chủ trên nhận máu từ đầu – tay, tĩnh mạch chủ dưới nhận máu từ phần dưới cơ thể, cả hai đổ vào tâm nhĩ phải. Tĩnh mạch nằm cả sâu (đi kèm động mạch) và nông (thấy được dưới da).",
      function:
        "Thu hồi máu sau khi trao đổi chất ở mao mạch và đưa về tâm nhĩ phải; đồng thời là 'kho dự trữ máu' — phần lớn lượng máu cơ thể nằm trong hệ tĩnh mạch tại một thời điểm.",
      structure: [
        "Thành mạch cũng 3 lớp như động mạch nhưng mỏng hơn, ít cơ trơn và đàn hồi hơn, lòng mạch rộng hơn.",
        "Van tĩnh mạch — các nếp hình túi xếp theo cặp, đặc biệt nhiều ở chi dưới, chỉ cho máu chảy về tim.",
        "Tĩnh mạch chủ trên và chủ dưới — hai tĩnh mạch lớn nhất, đổ vào nhĩ phải.",
        "Tĩnh mạch phổi — ngoại lệ: mang máu GIÀU oxy từ phổi về nhĩ trái.",
      ],
      howItWorks:
        "Áp lực trong tĩnh mạch thấp nên máu cần 'trợ giúp' để về tim: van một chiều kết hợp bơm cơ vân (cơ bắp co ép tĩnh mạch khi vận động) và bơm hô hấp (thay đổi áp lực lồng ngực khi thở). Khi van suy yếu, máu ứ lại có thể gây giãn tĩnh mạch.",
      example:
        "Ngồi bất động lâu trên máy bay dễ mỏi và phù chân vì thiếu bơm cơ vân; đứng dậy đi lại giúp cơ chân 'bóp' tĩnh mạch đẩy máu về tim. Các đường tĩnh mạch nông ở mu bàn tay là nơi thường lấy máu xét nghiệm.",
      keywords: ["trở về tim", "van một chiều", "bơm cơ vân", "tĩnh mạch chủ", "ngoại lệ tĩnh mạch phổi"],
      related: ["dong-mach", "mao-mach", "tuan-hoan-he-thong", "tim"],
      selfCheck: [
        {
          q: "Tĩnh mạch là mạch máu…",
          a: ["Đưa máu trở về tim", "Luôn mang máu nghèo oxy", "Đưa máu rời khỏi tim", "Có thành dày nhất"],
          c: 0,
          e: "Tĩnh mạch định nghĩa theo chiều chảy về tim; tĩnh mạch phổi là ngoại lệ mang máu giàu oxy.",
        },
        {
          q: "Cơ chế nào giúp máu tĩnh mạch ở chân thắng trọng lực về tim?",
          a: [
            "Van một chiều + co cơ vân ép vào tĩnh mạch",
            "Tim hút máu trực tiếp từ chân",
            "Thành tĩnh mạch tự co bóp mạnh",
            "Máu tự chảy ngược lên do nhẹ hơn",
          ],
          c: 0,
          e: "Bơm cơ vân ép tĩnh mạch, van chỉ mở theo hướng về tim nên máu được đẩy dần lên trên.",
        },
        {
          q: "Hai tĩnh mạch chủ đổ máu vào buồng tim nào?",
          a: ["Tâm nhĩ phải", "Tâm thất phải", "Tâm nhĩ trái", "Tâm thất trái"],
          c: 0,
          e: "Tĩnh mạch chủ trên và dưới đều đổ máu nghèo oxy về tâm nhĩ phải.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "mao-mach",
      chapterId: "c3",
      name: "Mao mạch",
      short: "Những mạch máu siêu nhỏ nối động mạch với tĩnh mạch — nơi diễn ra mọi cuộc trao đổi chất với tế bào.",
      icon: "capillary",
      color: "#c084fc",
      position:
        "Dày đặc trong hầu hết mọi mô: cơ, da, phổi, não, ruột… Mỗi mô được đan một 'lưới' mao mạch; ước tính cơ thể có hàng tỷ mao mạch, tổng diện tích trao đổi rất lớn.",
      function:
        "Trao đổi khí (O₂, CO₂), dưỡng chất, nước và chất thải giữa máu và dịch quanh tế bào bằng khuếch tán; tại phổi là nơi máu nhận oxy, tại mô là nơi máu phát oxy.",
      structure: [
        "Thành chỉ MỘT lớp tế bào nội mô mỏng (~0,5 µm) — mỏng nhất trong các loại mạch, tối ưu cho khuếch tán.",
        "Lòng rất hẹp, đường kính khoảng 5–10 µm — hồng cầu phải đi hàng một, thậm chí biến dạng nhẹ để lách qua.",
        "Không có lớp cơ trơn hay van; tiểu động mạch trước nó điều tiết lượng máu vào lưới.",
        "Dòng chảy chậm nhất trong hệ mạch, tạo thời gian cho trao đổi chất.",
      ],
      howItWorks:
        "Ở đầu gần động mạch, áp lực đẩy nước và chất hòa tan ra khỏi lòng mạch; ở đầu gần tĩnh mạch, áp suất thẩm thấu kéo nước trở lại. O₂ và dưỡng chất khuếch tán từ máu sang tế bào, CO₂ và chất thải đi chiều ngược lại. Máu rời mao mạch đã trở thành máu nghèo oxy (trừ mao mạch phổi).",
      example:
        "Khi bạn bị đứt tay, máu rỉ ra từ các mao mạch dưới da. Sắc hồng của da môi và niêm mạc chính là màu máu trong lưới mao mạch nhìn xuyên qua lớp tế bào mỏng.",
      keywords: ["một lớp nội mô", "5–10 µm", "khuếch tán", "trao đổi chất", "dòng chảy chậm nhất"],
      related: ["dong-mach", "tinh-mach", "mau", "tuan-hoan-phoi"],
      selfCheck: [
        {
          q: "Thành mao mạch có cấu tạo thế nào?",
          a: ["Một lớp tế bào nội mô", "Ba lớp như động mạch", "Hai lớp cơ trơn", "Sụn mỏng"],
          c: 0,
          e: "Chỉ một lớp nội mô để chất khuếch tán qua dễ dàng — đó là lý do mao mạch là nơi trao đổi chất.",
        },
        {
          q: "Vì sao hồng cầu đi qua mao mạch theo hàng một?",
          a: [
            "Lòng mao mạch chỉ rộng 5–10 µm, gần bằng hồng cầu",
            "Vì có van chặn từng tế bào",
            "Vì hồng cầu dính vào nhau",
            "Vì máu trong mao mạch đã đông đặc",
          ],
          c: 0,
          e: "Đường kính mao mạch xấp xỉ kích thước hồng cầu (~7–8 µm) nên chúng phải xếp hàng một, giúp trao đổi khí hiệu quả.",
        },
        {
          q: "Quá trình chính xảy ra ở mao mạch mô là gì?",
          a: [
            "O₂ và dưỡng chất từ máu sang tế bào, CO₂ theo chiều ngược lại",
            "Máu được bơm tăng áp",
            "Hồng cầu được sinh ra",
            "Van mở cho máu chảy ngược",
          ],
          c: 0,
          e: "Mao mạch mô là nơi 'giao hàng': phát oxy, dưỡng chất và nhận CO₂, chất thải từ tế bào.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "mau",
      chapterId: "c3",
      name: "Máu",
      short: "Mô lỏng duy nhất của cơ thể: huyết tương chở hồng cầu, bạch cầu và tiểu cầu đi khắp nơi.",
      icon: "blood",
      color: "#fb7185",
      position:
        "Lưu thông trong toàn bộ hệ mạch kín; được tạo ra chủ yếu ở tủy xương (hồng cầu, bạch cầu, tiểu cầu) và được lọc, xử lý bởi gan, lách, thận.",
      function:
        "Vận chuyển khí và dưỡng chất (hồng cầu), bảo vệ chống nhiễm khuẩn (bạch cầu), cầm máu (tiểu cầu), chở hormone, phân phối nhiệt và giữ cân bằng nước – pH.",
      structure: [
        "Huyết tương (~55% thể tích) — dịch vàng nhạt, 90% là nước, còn lại protein (albumin, globulin, fibrinogen), muối, hormone, chất dinh dưỡng.",
        "Hồng cầu (~45%) — hình đĩa lõm hai mặt, không nhân, chứa hemoglobin gắn oxy; đời sống ~120 ngày.",
        "Bạch cầu (<1%) — có nhân, nhiều loại (bạch cầu trung tính, lympho…), là lực lượng miễn dịch.",
        "Tiểu cầu (<1%) — mảnh tế bào nhỏ từ tủy xương, kết tụ và khởi động đông máu khi mạch bị tổn thương.",
      ],
      howItWorks:
        "Hemoglobin trong hồng cầu gắn O₂ ở phổi (máu đỏ tươi) và nhả O₂ ở mô (máu đỏ thẫm). Khi mạch máu rách, tiểu cầu bám vào chỗ tổn thương tạo nút chặn, chuỗi yếu tố đông máu biến fibrinogen thành lưới fibrin giữ các tế bào máu lại thành cục đông. Nhóm máu ABO (A, B, AB, O) và Rh quyết định tương hợp khi truyền máu.",
      example:
        "Khi ly tâm một ống máu chống đông, máu tách thành hai tầng rõ: tầng dưới đỏ sẫm là hồng cầu (~45%), tầng trên vàng nhạt là huyết tương, ranh giới mỏng trắng ở giữa là bạch cầu và tiểu cầu.",
      keywords: ["huyết tương 55%", "hồng cầu – hemoglobin", "bạch cầu miễn dịch", "tiểu cầu đông máu", "120 ngày"],
      related: ["mao-mach", "tuan-hoan-phoi", "tong-quan"],
      selfCheck: [
        {
          q: "Thành phần nào của máu đảm nhiệm vận chuyển oxy?",
          a: ["Hồng cầu (hemoglobin)", "Bạch cầu", "Tiểu cầu", "Huyết tương"],
          c: 0,
          e: "Hemoglobin trong hồng cầu gắn và chở oxy; huyết tương chỉ hòa tan một lượng khí rất nhỏ.",
        },
        {
          q: "Tế bào máu nào tham gia trực tiếp vào quá trình đông máu?",
          a: ["Tiểu cầu", "Hồng cầu", "Bạch cầu lympho", "Tế bào nội mô"],
          c: 0,
          e: "Tiểu cầu kết tụ tạo nút chặn ban đầu và khởi động chuỗi đông máu tạo lưới fibrin.",
        },
        {
          q: "Hồng cầu trưởng thành có đặc điểm gì?",
          a: [
            "Không nhân, hình đĩa lõm hai mặt, sống ~120 ngày",
            "Có nhân lớn, sống vài năm",
            "Hình cầu, chứa nhiều lysosome",
            "Không chứa hemoglobin",
          ],
          c: 0,
          e: "Mất nhân giúp hồng cầu chứa được nhiều hemoglobin; hình đĩa lõm tăng diện tích trao đổi khí.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tuan-hoan-phoi",
      chapterId: "c4",
      name: "Phổi và tuần hoàn phổi",
      short: "Vòng tuần hoàn ngắn: tim phải → phổi → tim trái, nơi máu 'nạp oxy' và thải CO₂.",
      icon: "lungs",
      color: "#38bdf8",
      position:
        "Hai phổi nằm trong lồng ngực hai bên tim. Động mạch phổi tách đôi dẫn máu vào hai phổi; mao mạch phổi bao quanh hàng trăm triệu phế nang; bốn tĩnh mạch phổi đưa máu về nhĩ trái.",
      function:
        "Trao đổi khí: máu nhả CO₂ vào phế nang để thở ra và nhận O₂ từ khí hít vào. Đây là vòng duy nhất mà động mạch mang máu nghèo oxy và tĩnh mạch mang máu giàu oxy.",
      structure: [
        "Thân động mạch phổi rời thất phải, chia thành động mạch phổi phải và trái.",
        "Lưới mao mạch phổi dày đặc quấn quanh phế nang — màng hô hấp mỏng giúp khí khuếch tán nhanh.",
        "Bốn tĩnh mạch phổi (hai mỗi bên) đổ máu giàu oxy vào tâm nhĩ trái.",
        "Phế nang — túi khí nhỏ, tổng diện tích trao đổi khí cỡ một sân quần vợt.",
      ],
      howItWorks:
        "Đường đi đầy đủ: Tâm thất phải → van động mạch phổi → thân động mạch phổi → động mạch phổi hai bên → mao mạch quanh phế nang (nhả CO₂, nhận O₂) → tiểu tĩnh mạch → 4 tĩnh mạch phổi → tâm nhĩ trái. Vòng phổi là hệ áp lực thấp (~25/8 mmHg) để bảo vệ màng hô hấp mỏng manh.",
      example:
        "Hãy nghĩ của vòng phổi như 'trạm sạc': máu 'hết pin oxy' từ cơ thể ghé phổi sạc đầy rồi quay lại nửa trái của tim để đi giao hàng tiếp. Đó là lý do máu trong động mạch phổi lại có màu đỏ thẫm.",
      keywords: ["tim phải → phổi → tim trái", "trao đổi khí", "phế nang", "áp lực thấp", "ngoại lệ màu máu"],
      related: ["tim", "mao-mach", "tuan-hoan-he-thong", "mau"],
      selfCheck: [
        {
          q: "Đường đi đúng của máu trong vòng tuần hoàn phổi là?",
          a: [
            "Thất phải → động mạch phổi → mao mạch phổi → tĩnh mạch phổi → nhĩ trái",
            "Thất trái → phổi → nhĩ phải",
            "Nhĩ phải → tĩnh mạch phổi → phổi → thất trái",
            "Thất phải → tĩnh mạch phổi → phổi → nhĩ trái",
          ],
          c: 0,
          e: "Máu rời thất phải theo động mạch phổi, trao đổi khí ở mao mạch phổi rồi về nhĩ trái qua tĩnh mạch phổi.",
        },
        {
          q: "Vì sao động mạch phổi mang máu nghèo oxy?",
          a: [
            "Vì nó đưa máu rời tim lên phổi để nhận oxy",
            "Vì phổi tiêu thụ hết oxy của máu",
            "Vì máu bị pha loãng trong phổi",
            "Đó là nhầm lẫn, động mạch phổi mang máu giàu oxy",
          ],
          c: 0,
          e: "'Động mạch' nghĩa là rời tim. Máu rời thất phải chưa qua phổi nên còn nghèo oxy.",
        },
        {
          q: "Vòng tuần hoàn phổi có áp lực thấp hơn vòng hệ thống để làm gì?",
          a: [
            "Bảo vệ màng hô hấp mỏng và tránh phù phổi",
            "Để tim phải nghỉ ngơi",
            "Vì phổi ở gần tim hơn",
            "Để máu chảy ngược dễ dàng",
          ],
          c: 0,
          e: "Mao mạch phổi rất mỏng; áp lực cao sẽ đẩy dịch vào phế nang gây phù phổi, nên vòng phổi duy trì áp lực thấp.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tuan-hoan-he-thong",
      chapterId: "c4",
      name: "Tuần hoàn hệ thống",
      short: "Vòng tuần hoàn dài: tim trái → toàn cơ thể → tim phải, phát oxy và dưỡng chất cho mọi cơ quan.",
      icon: "body",
      color: "#34d399",
      position:
        "Từ động mạch chủ tỏa đi khắp cơ thể: mạch cảnh lên não, mạch vành nuôi tim, mạch tạng tới gan – ruột – thận, mạch chi tới tay chân; máu hồi lưu theo các tĩnh mạch về tĩnh mạch chủ.",
      function:
        "Cung cấp oxy, dưỡng chất, hormone cho mọi tế bào và thu gom CO₂, chất thải. Nhánh cửa (tĩnh mạch cửa gan) đưa dưỡng chất vừa hấp thu từ ruột qua gan xử lý trước khi về tim.",
      structure: [
        "Động mạch chủ: chủ lên → quai động mạch chủ → chủ ngực → chủ bụng, tách các nhánh dọc đường.",
        "Các giường mao mạch của cơ quan — nơi thực sự diễn ra trao đổi chất.",
        "Hệ tĩnh mạch: tĩnh mạch sâu đi kèm động mạch + tĩnh mạch nông dưới da, hợp về chủ trên/dưới.",
        "Hệ cửa gan — ngoại lệ: máu từ ruột qua mao mạch ruột → tĩnh mạch cửa → mao mạch gan (hai lưới mao mạch nối tiếp).",
      ],
      howItWorks:
        "Đường đi đầy đủ: Tâm thất trái → van động mạch chủ → động mạch chủ → các động mạch → tiểu động mạch → mao mạch cơ quan (phát O₂, nhận CO₂) → tiểu tĩnh mạch → tĩnh mạch → tĩnh mạch chủ trên/dưới → tâm nhĩ phải. Vòng hệ thống là hệ áp lực cao (~120/80 mmHg) vì phải thắng sức cản của mạng mạch khổng lồ.",
      example:
        "Một phân tử oxy từ phổi về tim trái, rồi chỉ mất chưa đầy một phút để theo động mạch cảnh lên não. Ngược lại, dưỡng chất từ bữa ăn không về tim ngay mà 'ghé' gan qua hệ cửa để kiểm tra và xử lý trước.",
      keywords: ["tim trái → cơ thể → tim phải", "động mạch chủ", "áp lực cao", "hệ cửa gan", "mao mạch cơ quan"],
      related: ["tuan-hoan-phoi", "dong-mach", "tinh-mach", "tim"],
      selfCheck: [
        {
          q: "Tuần hoàn hệ thống bắt đầu và kết thúc ở đâu?",
          a: [
            "Bắt đầu từ thất trái, kết thúc ở nhĩ phải",
            "Bắt đầu từ thất phải, kết thúc ở nhĩ trái",
            "Bắt đầu từ nhĩ trái, kết thúc ở thất phải",
            "Bắt đầu từ động mạch phổi, kết thúc ở phổi",
          ],
          c: 0,
          e: "Máu giàu oxy rời thất trái qua động mạch chủ đi cơ thể và trở về nhĩ phải qua hai tĩnh mạch chủ.",
        },
        {
          q: "Điểm đặc biệt của hệ cửa gan là gì?",
          a: [
            "Máu đi qua hai lưới mao mạch nối tiếp trước khi về tim",
            "Máu chảy ngược từ gan về ruột",
            "Không có mao mạch",
            "Máu không qua tim",
          ],
          c: 0,
          e: "Máu từ mao mạch ruột theo tĩnh mạch cửa tới lưới mao mạch (xoang) gan rồi mới về tim — gọi là hệ cửa.",
        },
        {
          q: "Vì sao vòng hệ thống cần áp lực cao hơn vòng phổi?",
          a: [
            "Phải thắng sức cản của mạng mạch dài đi khắp cơ thể",
            "Vì máu hệ thống đặc hơn",
            "Vì thất trái nhỏ hơn thất phải",
            "Vì tĩnh mạch có nhiều van",
          ],
          c: 0,
          e: "Đường đi dài, nhiều nhánh nhỏ tạo sức cản lớn; thất trái thành cơ dày để tạo áp lực đủ đẩy máu đi.",
        },
      ],
    },
  ],
};