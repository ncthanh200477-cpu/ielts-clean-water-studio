import type { SpaceTopicData } from '../../types/space';

export const intelligentLifeTopic: SpaceTopicData = {
  id: 'intelligent-life-forms',
  badge: 'SỔ TAY NÂNG BAND CHUYÊN BIỆT: TỪ BAND 5.0 LÊN BAND 6.0 – 6.5',
  title: 'Intelligent Life Forms on Other Planets',
  subtitle:
    'Thiết kế riêng cho người đang ở mức Band 5.0: Viết ĐÚNG trước khi viết HAY • Chẩn đoán lỗi Band 5.0 • Từ vựng 2 tầng dễ thuộc • 5 Công thức lắp ghép câu • Khung Template điền từ • So sánh trực tiếp bài 5.0 → 6.0 → 6.5 • 4 Bài tập thực chiến & Kế hoạch học 5 ngày',
  whyStuckMistake:
    'Cố gắng học thuộc bài mẫu Band 8.0 với từ vựng quá hàn lâm và câu dài 40-50 chữ. Khi vào phòng thi, bạn dễ dùng sai ngữ cảnh, sai ngữ pháp cơ bản và điểm vẫn dừng ở 5.0.',
  goldenRule:
    'VIẾT ĐÚNG TRƯỚC, VIẾT HAY SAU. Giám khảo chấm 6.5 cho bài viết có câu rõ ràng, ít lỗi ngữ pháp cơ bản, ý được giải thích tới nơi tới chốn và có 5–6 cụm từ chủ đề dùng chuẩn xác — không cần từ đao to búa lớn.',

  bandComparisons: [
    {
      criterion: 'Ý tưởng (Task Response)',
      band50:
        'Nêu nhiều ý nhưng chỉ liệt kê, không giải thích. Đôi khi quên nêu quan điểm cá nhân.',
      band60:
        'Trả lời đủ đề, có quan điểm rõ. Mỗi đoạn thân bài có 1–2 ý và giải thích được lý do.',
      band65: 'Mỗi ý có đủ 3 bước: Luận điểm → Giải thích → Ví dụ cụ thể (GPS, y tế, nạn đói...).',
    },
    {
      criterion: 'Mạch lạc (Coherence)',
      band50:
        "Đoạn văn lộn xộn, dùng 'First, Second, Also' máy móc hoặc thiếu từ nối giữa các câu.",
      band60:
        'Chia đúng 4 đoạn rõ ràng. Biết dùng On the one hand / On the other hand, For example.',
      band65:
        'Các câu liên kết mượt nhờ đại từ thay thế (this, these funds, such research) và từ nối tự nhiên.',
    },
    {
      criterion: 'Từ vựng (Lexical Resource)',
      band50:
        'Lặp từ đề bài liên tục (aliens, money, problems). Dịch word-by-word (waste money, spend money for).',
      band60:
        'Biết thay thế từ cơ bản (alien life, public money, urgent issues). Ít lỗi sai chính tả.',
      band65:
        'Dùng đúng Collocations chủ đề (allocate funds to, habitable planet, concrete evidence, short-sighted).',
    },
    {
      criterion: 'Ngữ pháp (Grammar)',
      band50:
        "Hay sai chia động từ, thiếu 'to be', lỗi nối câu bằng dấu phẩy. Chủ yếu dùng câu đơn ngắn.",
      band60:
        'Câu đơn viết ĐÚNG, bắt đầu dùng được câu ghép (because, although, if) dù còn vài lỗi nhỏ.',
      band65:
        'Kết hợp nhuần nhuyễn 4–5 mẫu câu phức (Although, If loại 2, , which..., bị động khách quan) với độ chính xác cao.',
    },
  ],

  threeSentenceRule: [
    {
      step: 1,
      title: 'Nêu ý',
      question: 'What?',
      description:
        'Nói thẳng lý do của bạn là gì. (VD: Nghiên cứu không gian giúp tạo ra nhiều công nghệ hữu ích.)',
    },
    {
      step: 2,
      title: 'Giải thích / Ví dụ',
      question: 'Why / Example?',
      description:
        'Đưa ra ví dụ ai cũng biết. (VD: Ví dụ, GPS và pin mặt trời ban đầu được tạo ra cho các chuyến bay vũ trụ.)',
    },
    {
      step: 3,
      title: 'Chốt kết quả',
      question: 'So what?',
      description:
        'Chỉ ra lợi ích cho con người. (VD: Vì vậy, công nghệ này giúp cuộc sống hàng ngày của chúng ta tiện lợi hơn.)',
    },
  ],

  vietlishErrors: [
    {
      id: 'err-1',
      number: 1,
      title: 'Hai động từ chính trong 1 câu',
      wrongEn: 'There are many people think aliens exist.',
      correctEn: 'Many people think that aliens exist. (Hoặc: There are many people who think...)',
      tipVi: "Không dùng 'There are + S + V'. Hãy viết thẳng 'Many people think...'.",
    },
    {
      id: 'err-2',
      number: 2,
      title: "Quên động từ 'to be' trước tính từ",
      wrongEn: 'Space exploration very expensive.',
      correctEn: 'Space exploration is very expensive.',
      tipVi:
        "Trong tiếng Anh, trước tính từ (expensive, dangerous, useful) LUÔN phải có 'is / are / can be'.",
    },
    {
      id: 'err-3',
      number: 3,
      title: "Dùng sai giới từ với 'spend / waste'",
      wrongEn: 'Governments spend money for space. It is waste money.',
      correctEn: 'Governments spend money on space. It is a waste of money.',
      tipVi: 'Nhớ cụm cố định: spend money ON + N/V-ing; a waste OF money.',
    },
    {
      id: 'err-4',
      number: 4,
      title: "Dùng sai 'on Earth' và 'outer space'",
      wrongEn: 'There are many problems on the Earth and in the outer space.',
      correctEn: 'There are many problems on Earth and in outer space.',
      tipVi: "Không thêm 'the' trước 'outer space'. Với 'Earth', viết 'on Earth'.",
    },
    {
      id: 'err-5',
      number: 5,
      title: 'Nối 2 câu bằng dấu phẩy (Comma splice)',
      wrongEn: 'Space research is costly, it helps science.',
      correctEn:
        'Space research is costly, but it helps science. (Hoặc: Although space research is costly, it helps science.)',
      tipVi:
        'Không bao giờ nối 2 mệnh đề S+V chỉ bằng 1 dấu phẩy. Phải có liên từ (but, so, because, although) hoặc dấu chấm.',
    },
    {
      id: 'err-6',
      number: 6,
      title: "Dùng 'although' đi kèm với 'but'",
      wrongEn: 'Although it is expensive, but we should do it.',
      correctEn: 'Although it is expensive, we should do it.',
      tipVi: "Đã có 'Although / While' ở đầu câu thì TUYỆT ĐỐI bỏ 'but' ở vế sau.",
    },
  ],

  formulas: [
    {
      id: 'sp-form-1',
      number: 1,
      title: 'Mở bài / Nêu quan điểm chung (Bị động khách quan)',
      pattern: 'It is widely believed that + [Chủ ngữ] + [Động từ]...',
      examples: [
        'It is widely believed that humans are not alone in the universe.',
        'It is often argued that space exploration is a waste of public money.',
      ],
      template: 'It is widely believed that {subject} {predicate}.',
      slots: [
        {
          id: 'subject',
          label: 'Chủ ngữ',
          placeholder: 'humans',
          suggestions: ['humans', 'space exploration', 'searching for alien life'],
        },
        {
          id: 'predicate',
          label: 'Vị ngữ (Động từ + phần còn lại)',
          placeholder: 'are not alone in the vast universe',
          suggestions: [
            'are not alone in the vast universe',
            'is a waste of public money',
            'offers long-term benefits to humanity',
          ],
        },
      ],
    },
    {
      id: 'sp-form-2',
      number: 2,
      title: 'Nhượng bộ 2 chiều (Cực kỳ hữu ích cho Mở bài & Kết bài)',
      pattern: 'Although / While + [Mệnh đề 1], [Mệnh đề 2].',
      examples: [
        'Although searching for alien life is very expensive, it brings many benefits to science.',
        'While governments must solve problems on Earth, they should still fund space research.',
      ],
      template: '{linker} {clause1}, {clause2}.',
      slots: [
        {
          id: 'linker',
          label: 'Liên từ nhượng bộ',
          placeholder: 'Although',
          suggestions: ['Although', 'While'],
        },
        {
          id: 'clause1',
          label: 'Mệnh đề 1',
          placeholder: 'searching for alien life is very expensive',
          suggestions: [
            'searching for alien life is very expensive',
            'governments must solve urgent problems on Earth',
            'contacting intelligent beings could help science',
          ],
        },
        {
          id: 'clause2',
          label: 'Mệnh đề 2 (KHÔNG có "but")',
          placeholder: 'it brings many benefits to science',
          suggestions: [
            'it brings many benefits to science',
            'they should still fund space research',
            'the risks are too serious to ignore',
          ],
        },
      ],
    },
    {
      id: 'sp-form-3',
      number: 3,
      title: 'Nêu lý do & Hệ quả rõ ràng (Thay vì viết 2 câu cụt)',
      pattern:
        '[Mệnh đề nguyên nhân], so / therefore, [Mệnh đề kết quả]. HOẶC Because + [Nguyên nhân], [Kết quả].',
      examples: [
        'Because millions of people are still poor, public money should be spent on food and healthcare.',
        'The universe has billions of planets, so it is very likely that other life forms exist.',
      ],
      template: 'Because {reason}, {result}.',
      slots: [
        {
          id: 'reason',
          label: 'Mệnh đề nguyên nhân',
          placeholder: 'millions of people are still poor',
          suggestions: [
            'millions of people are still poor',
            'the universe has billions of planets',
            'we cannot protect ourselves against a stronger force',
          ],
        },
        {
          id: 'result',
          label: 'Mệnh đề kết quả',
          placeholder: 'public money should be spent on food and healthcare',
          suggestions: [
            'public money should be spent on food and healthcare',
            'it is very likely that other life forms exist',
            'sending signals into space is too risky',
          ],
        },
      ],
    },
    {
      id: 'sp-form-4',
      number: 4,
      title: 'Giả định tương lai (Câu điều kiện loại 2 — Ăn điểm ngữ pháp 6.5)',
      pattern: 'If + [Chủ ngữ] + [V quá khứ đơn], [Chủ ngữ] + would / could + [V nguyên mẫu].',
      examples: [
        'If scientists found intelligent life on another planet, it would change human history.',
        'If we contacted a hostile alien species, they could pose a serious threat to Earth.',
      ],
      template: 'If {condition}, {consequence}.',
      slots: [
        {
          id: 'condition',
          label: 'Điều kiện (V quá khứ đơn)',
          placeholder: 'scientists found intelligent life on another planet',
          suggestions: [
            'scientists found intelligent life on another planet',
            'we contacted a hostile alien species',
            'we discovered a habitable planet',
          ],
        },
        {
          id: 'consequence',
          label: 'Kết quả (would / could + V)',
          placeholder: 'it would change human history',
          suggestions: [
            'it would change human history',
            'they could pose a serious threat to Earth',
            'it could save the human race in the future',
          ],
        },
      ],
    },
    {
      id: 'sp-form-5',
      number: 5,
      title: "Mệnh đề quan hệ nối tiếp ', which...' (Nâng câu đơn 5.0 lên 6.5)",
      pattern: '[Cả câu hoàn chỉnh], which + [Động từ chia số ít] + [Tân ngữ].',
      examples: [
        'Space missions create new technologies, which helps improve our daily lives.',
        'Sending signals into space reveals our location, which could be very dangerous.',
      ],
      template: '{mainSentence}, which {effect}.',
      slots: [
        {
          id: 'mainSentence',
          label: 'Câu hoàn chỉnh',
          placeholder: 'Space missions create new technologies',
          suggestions: [
            'Space missions create new technologies',
            'Sending signals into space reveals our location',
            'Space research pushes the boundaries of science',
          ],
        },
        {
          id: 'effect',
          label: 'Hệ quả (động từ số ít)',
          placeholder: 'helps improve our daily lives',
          suggestions: [
            'helps improve our daily lives',
            'could be very dangerous',
            'leads to major scientific breakthroughs',
          ],
        },
      ],
    },
  ],

  bandUpgrades: [
    {
      id: 'up-aliens',
      band50Word: 'aliens (lặp nhiều)',
      upgradedOptions: ['alien life', 'extraterrestrial life', 'intelligent beings'],
      meaningVi: 'sự sống ngoài hành tinh / sinh vật thông minh',
      demoTemplate: 'Many scientists are still searching for {{phrase}} in distant galaxies.',
    },
    {
      id: 'up-very-big',
      band50Word: 'very big (universe)',
      upgradedOptions: ['huge', 'vast', 'vast universe'],
      meaningVi: 'rộng lớn, bao la',
      demoTemplate: 'Humans are unlikely to be alone in such a {{phrase}} universe.',
    },
    {
      id: 'up-good-useful',
      band50Word: 'good / useful',
      upgradedOptions: ['beneficial', 'valuable', 'practical'],
      meaningVi: 'có lợi / có giá trị / thiết thực',
      demoTemplate: 'Space programs produce {{phrase}} technologies for everyday life.',
    },
    {
      id: 'up-bad-dangerous',
      band50Word: 'bad / dangerous',
      upgradedOptions: ['harmful', 'risky', 'hazardous', 'hostile'],
      meaningVi: 'có hại / rủi ro / thù địch',
      demoTemplate: 'Contacting an unknown civilization could be extremely {{phrase}}.',
    },
    {
      id: 'up-a-lot-of',
      band50Word: 'a lot of / many',
      upgradedOptions: ['numerous', 'a large number of', 'billions of'],
      meaningVi: 'rất nhiều / hàng tỷ',
      demoTemplate: 'There are {{phrase}} planets orbiting other stars in the sky.',
    },
    {
      id: 'up-important-problems',
      band50Word: 'important problems',
      upgradedOptions: ['urgent problems', 'pressing issues'],
      meaningVi: 'những vấn đề cấp bách',
      demoTemplate: 'Governments must solve {{phrase}} such as hunger and healthcare first.',
    },
    {
      id: 'up-give-money',
      band50Word: 'give money to',
      upgradedOptions: ['spend money on', 'invest in', 'allocate funds to'],
      meaningVi: 'chi tiền cho / đầu tư vào / phân bổ ngân sách cho',
      demoTemplate: 'Authorities should {{phrase}} improving education and hospitals.',
    },
    {
      id: 'up-think',
      band50Word: 'think (lặp nhiều)',
      upgradedOptions: ['believe', 'argue', 'claim', 'consider'],
      meaningVi: 'tin rằng / lập luận / cho rằng',
      demoTemplate: 'Some experts {{phrase}} that space research is essential for our future.',
    },
  ],

  vocabItems: [
    // Tầng 1 — 16 Từ/Cụm từ NỀN TẢNG (Band 6.0)
    {
      id: 'sp-v-outer-space',
      tier: 1,
      term: 'outer space',
      pos: '(n)',
      meaningVi: 'ngoài không gian',
      exampleEn: 'Humans are always curious about outer space.',
      highlightText: 'outer space',
    },
    {
      id: 'sp-v-space-exploration',
      tier: 1,
      term: 'space exploration',
      pos: '(n)',
      meaningVi: 'thám hiểm không gian',
      exampleEn: 'Space exploration costs billions of dollars.',
      highlightText: 'Space exploration',
    },
    {
      id: 'sp-v-intelligent-life-forms',
      tier: 1,
      term: 'intelligent life forms',
      pos: '(n)',
      meaningVi: 'các dạng sống thông minh',
      exampleEn: 'Some scientists look for intelligent life forms.',
      highlightText: 'intelligent life forms',
    },
    {
      id: 'sp-v-habitable-planet',
      tier: 1,
      term: 'habitable planet',
      pos: '(n)',
      meaningVi: 'hành tinh có thể sống được',
      exampleEn: 'Mars might not be a habitable planet yet.',
      highlightText: 'habitable planet',
    },
    {
      id: 'sp-v-living-organisms',
      tier: 1,
      term: 'living organisms',
      pos: '(n)',
      meaningVi: 'sinh vật sống',
      exampleEn: 'Water is necessary for living organisms.',
      highlightText: 'living organisms',
    },
    {
      id: 'sp-v-make-contact-with',
      tier: 1,
      term: 'make contact with',
      pos: '(v)',
      meaningVi: 'liên lạc với',
      exampleEn: 'We may make contact with aliens one day.',
      highlightText: 'make contact with',
    },
    {
      id: 'sp-v-concrete-evidence',
      tier: 1,
      term: 'clear / concrete evidence',
      pos: '(n)',
      meaningVi: 'bằng chứng rõ ràng / cụ thể',
      exampleEn: 'There is no concrete evidence of alien life.',
      highlightText: 'concrete evidence',
    },
    {
      id: 'sp-v-public-money',
      tier: 1,
      term: 'public money',
      pos: '(n)',
      meaningVi: 'tiền công quỹ (nhà nước)',
      exampleEn: 'Governments must use public money carefully.',
      highlightText: 'public money',
    },
    {
      id: 'sp-v-waste-of-money',
      tier: 1,
      term: 'a waste of money',
      pos: '(n)',
      meaningVi: 'sự lãng phí tiền bạc',
      exampleEn: 'Many people call this project a waste of money.',
      highlightText: 'a waste of money',
    },
    {
      id: 'sp-v-urgent-problems',
      tier: 1,
      term: 'urgent problems',
      pos: '(n)',
      meaningVi: 'những vấn đề cấp bách',
      exampleEn: 'Poverty and disease are urgent problems on Earth.',
      highlightText: 'urgent problems',
    },
    {
      id: 'sp-v-improve-living-standards',
      tier: 1,
      term: 'improve living standards',
      pos: '(v)',
      meaningVi: 'cải thiện mức sống',
      exampleEn: 'Funds should be used to improve living standards.',
      highlightText: 'improve living standards',
    },
    {
      id: 'sp-v-everyday-technologies',
      tier: 1,
      term: 'everyday technologies',
      pos: '(n)',
      meaningVi: 'công nghệ đời sống hàng ngày',
      exampleEn: 'GPS is one of the everyday technologies from space.',
      highlightText: 'everyday technologies',
    },
    {
      id: 'sp-v-scientific-discovery',
      tier: 1,
      term: 'scientific discovery',
      pos: '(n)',
      meaningVi: 'khám phá khoa học',
      exampleEn: 'Finding life on Mars would be a great scientific discovery.',
      highlightText: 'scientific discovery',
    },
    {
      id: 'sp-v-long-term-benefits',
      tier: 1,
      term: 'long-term benefits',
      pos: '(n)',
      meaningVi: 'lợi ích dài hạn',
      exampleEn: 'Space research offers important long-term benefits.',
      highlightText: 'long-term benefits',
    },
    {
      id: 'sp-v-survival-of-humans',
      tier: 1,
      term: 'the survival of humans',
      pos: '(n)',
      meaningVi: 'sự sinh tồn của con người',
      exampleEn: 'A new planet could ensure the survival of humans.',
      highlightText: 'the survival of humans',
    },
    {
      id: 'sp-v-friendly-or-hostile',
      tier: 1,
      term: 'friendly or hostile',
      pos: '(adj)',
      meaningVi: 'thân thiện hay thù địch',
      exampleEn: 'We do not know if aliens are friendly or hostile.',
      highlightText: 'friendly or hostile',
    },

    // Tầng 2 — 10 Cụm từ GHI ĐIỂM BAND 6.5
    {
      id: 'sp-v-allocate-funds-to',
      tier: 2,
      term: 'allocate funds to',
      pos: '(v)',
      meaningVi: 'phân bổ ngân sách cho',
      exampleEn: 'The government should allocate funds to healthcare.',
      highlightText: 'allocate funds to',
    },
    {
      id: 'sp-v-taxpayers-money',
      tier: 2,
      term: "taxpayers' money",
      pos: '(n)',
      meaningVi: 'tiền thuế của người dân',
      exampleEn: "Taxpayers' money should solve domestic needs first.",
      highlightText: "Taxpayers' money",
    },
    {
      id: 'sp-v-push-boundaries',
      tier: 2,
      term: 'push the boundaries of science',
      pos: '(v)',
      meaningVi: 'mở rộng giới hạn khoa học',
      exampleEn: 'Space missions push the boundaries of science.',
      highlightText: 'push the boundaries of science',
    },
    {
      id: 'sp-v-scientific-breakthrough',
      tier: 2,
      term: 'scientific breakthrough',
      pos: '(n)',
      meaningVi: 'bước đột phá khoa học',
      exampleEn: 'This discovery would be a major scientific breakthrough.',
      highlightText: 'scientific breakthrough',
    },
    {
      id: 'sp-v-pose-serious-threat',
      tier: 2,
      term: 'pose a serious threat to',
      pos: '(v)',
      meaningVi: 'gây mối đe dọa nghiêm trọng',
      exampleEn: 'Hostile aliens could pose a serious threat to Earth.',
      highlightText: 'pose a serious threat to',
    },
    {
      id: 'sp-v-balanced-approach',
      tier: 2,
      term: 'a balanced approach',
      pos: '(n)',
      meaningVi: 'cách tiếp cận cân bằng',
      exampleEn: 'A balanced approach to the budget is the best solution.',
      highlightText: 'A balanced approach',
    },
    {
      id: 'sp-v-short-sighted',
      tier: 2,
      term: 'short-sighted',
      pos: '(adj)',
      meaningVi: 'thiển cận, thiếu tầm nhìn',
      exampleEn: 'Stopping all space research would be short-sighted.',
      highlightText: 'short-sighted',
    },
    {
      id: 'sp-v-incurable-diseases',
      tier: 2,
      term: 'incurable diseases',
      pos: '(n)',
      meaningVi: 'các căn bệnh nan y',
      exampleEn: 'Money is needed to find cures for incurable diseases.',
      highlightText: 'incurable diseases',
    },
    {
      id: 'sp-v-natural-resources',
      tier: 2,
      term: 'natural resources',
      pos: '(n)',
      meaningVi: 'tài nguyên thiên nhiên',
      exampleEn: "Aliens might want to take Earth's natural resources.",
      highlightText: 'natural resources',
    },
    {
      id: 'sp-v-passively-listen',
      tier: 2,
      term: 'passively listen for signals',
      pos: '(v)',
      meaningVi: 'lắng nghe tín hiệu thụ động',
      exampleEn: 'Scientists should passively listen for signals instead.',
      highlightText: 'passively listen for signals',
    },
  ],

  paragraphEvolution: [
    {
      id: 'band-50',
      bandLabel: 'BẢN BAND 5.0',
      badge: 'Nhiều lỗi ngữ pháp cơ bản, liệt kê cụt, lặp từ',
      textEn:
        'On the one hand, search for aliens is waste money. Because Earth have many problems like poor people, sick people, pollution. Government spend money for rockets very expensive, it is not good for citizen. We should use money for hospital and school.',
      analysisTitle: 'Lỗi bị trừ điểm',
      analysisText:
        "search -> searching; waste money -> a waste of money; Earth have -> Earth has; spend money for -> spend money on; thiếu 'is' trước 'very expensive'; nối câu bằng dấu phẩy; ý liệt kê không có giải thích.",
      tone: 'danger',
    },
    {
      id: 'band-60',
      bandLabel: 'BẢN NÂNG CẤP BAND 6.0',
      badge: 'Sửa sạch lỗi cơ bản, câu rõ ràng, có giải thích',
      textEn:
        'On the one hand, many people think that searching for alien life is a waste of public money. This is because Earth still has many urgent problems, such as poverty, poor healthcare, and climate change. Space missions cost billions of dollars, which is very expensive for any country. Therefore, governments should spend this money on building hospitals, improving schools, and helping poor people first.',
      analysisTitle: 'Điểm tiến bộ',
      analysisText:
        "Hết lỗi ngữ pháp căn bản; câu rõ nghĩa; biết dùng 'This is because...', 'such as...', ', which is...', 'Therefore,'.",
      tone: 'warning',
    },
    {
      id: 'band-65',
      bandLabel: 'BẢN NÂNG CẤP BAND 6.5',
      badge: 'Thêm Collocations chủ đề + Ý chặt chẽ hơn',
      textEn:
        "On the one hand, it is understandable why critics view the search for extraterrestrial life as a waste of public money. Around the world, millions of people still suffer from pressing issues such as hunger, lack of clean water, and incurable diseases. From this perspective, spending billions of dollars on space missions seems irresponsible when taxpayers' money could be allocated to improving healthcare, education, and living standards on Earth.",
      analysisTitle: 'Điểm ăn Band 6.5',
      analysisText:
        "Từ vựng tự nhiên (critics, pressing issues, taxpayers' money, allocated to, living standards), câu phức mượt mà (when..., why...) mà không hề khó hiểu.",
      tone: 'success',
    },
  ],

  templateParagraphs: [
    {
      id: 'tpl-intro',
      sectionTitle: 'MỞ BÀI',
      lengthHint: '2 câu ~ 40 từ',
      templateDisplay:
        'Whether [chủ đề đề bài] has become a popular topic of debate. While some people believe that [quan điểm 1], I argue that [quan điểm của bạn].',
      templateRaw:
        'Whether {topic} has become a popular topic of debate. While some people believe that {view1}, I argue that {myView}.',
      noteOrExample:
        'Whether governments should spend money on searching for alien life has become a popular topic of debate. While some people believe that this is a waste of public money, I argue that a small budget for space research is still necessary.',
      slots: [
        {
          id: 'topic',
          label: 'Chủ đề đề bài',
          placeholder: 'governments should spend money on searching for alien life',
          suggestions: [
            'governments should spend money on searching for alien life',
            'scientists should send messages into outer space',
          ],
        },
        {
          id: 'view1',
          label: 'Quan điểm 1',
          placeholder: 'this is a waste of public money',
          suggestions: [
            'this is a waste of public money',
            'making contact with aliens is exciting',
          ],
        },
        {
          id: 'myView',
          label: 'Quan điểm của bạn',
          placeholder: 'a small budget for space research is still necessary',
          suggestions: [
            'a small budget for space research is still necessary',
            'a balanced approach is the best solution',
            'actively sending signals is too risky',
          ],
        },
      ],
    },
    {
      id: 'tpl-body1',
      sectionTitle: 'THÂN BÀI 1',
      lengthHint: '4 câu ~ 90 từ',
      templateDisplay:
        'On the one hand, there are clear reasons why some people think [quan điểm 1]. Firstly, [Ý 1]. For example, [Ví dụ 1]. Secondly, [Ý 2]. Therefore, [Chốt ý đoạn 1].',
      templateRaw:
        'On the one hand, there are clear reasons why some people think {view1}. Firstly, {idea1}. For example, {example1}. Secondly, {idea2}. Therefore, {wrap1}.',
      noteOrExample:
        'Dùng cho đoạn phản đối (chi phí cao, vấn đề Trái Đất) hoặc đoạn ủng hộ (tùy cấu trúc đề).',
      slots: [
        {
          id: 'view1',
          label: 'Quan điểm 1',
          placeholder: 'space exploration is a waste of public money',
          suggestions: [
            'space exploration is a waste of public money',
            'we should prioritize domestic needs first',
          ],
        },
        {
          id: 'idea1',
          label: 'Ý 1 (What?)',
          placeholder:
            'millions of people still face urgent problems such as hunger and poor healthcare',
          suggestions: [
            'millions of people still face urgent problems such as hunger and poor healthcare',
            'many developing nations lack clean water and modern hospitals',
          ],
        },
        {
          id: 'example1',
          label: 'Ví dụ 1 (Why / Example?)',
          placeholder: 'many developing countries do not have enough hospitals or schools',
          suggestions: [
            'many developing countries do not have enough hospitals or schools',
            'millions still suffer from incurable diseases on Earth',
          ],
        },
        {
          id: 'idea2',
          label: 'Ý 2',
          placeholder:
            'space missions cost billions of dollars with no concrete evidence of alien life',
          suggestions: [
            'space missions cost billions of dollars with no concrete evidence of alien life',
            "taxpayers' money could solve pressing issues immediately",
          ],
        },
        {
          id: 'wrap1',
          label: 'Chốt ý đoạn 1 (So what?)',
          placeholder: 'governments should allocate funds to improve living standards first',
          suggestions: [
            'governments should allocate funds to improve living standards first',
            'public money should be used for domestic needs first',
          ],
        },
      ],
    },
    {
      id: 'tpl-body2',
      sectionTitle: 'THÂN BÀI 2',
      lengthHint: '4 câu ~ 95 từ',
      templateDisplay:
        'On the other hand, I believe that [quan điểm 2 / quan điểm của bạn]. The main reason is that [Ý 1 + Giải thích]. For instance, [Ví dụ 1]. Moreover, [Ý 2 + Kết quả].',
      templateRaw:
        'On the other hand, I believe that {view2}. The main reason is that {idea1}. For instance, {example1}. Moreover, {idea2}.',
      noteOrExample: 'Đặt quan điểm bạn ủng hộ ở Thân bài 2 để mạch bài dẫn tự nhiên sang Kết bài.',
      slots: [
        {
          id: 'view2',
          label: 'Quan điểm 2 / Quan điểm của bạn',
          placeholder: 'searching for life on other planets brings important long-term benefits',
          suggestions: [
            'searching for life on other planets brings important long-term benefits',
            'funding space research is a wise investment for humanity',
          ],
        },
        {
          id: 'idea1',
          label: 'Ý 1 + Giải thích',
          placeholder:
            'space programs push the boundaries of science and create everyday technologies',
          suggestions: [
            'space programs push the boundaries of science and create everyday technologies',
            'space research helps scientists invent practical tools',
          ],
        },
        {
          id: 'example1',
          label: 'Ví dụ 1',
          placeholder:
            'GPS, weather satellites, and solar panels were originally created for space travel',
          suggestions: [
            'GPS, weather satellites, and solar panels were originally created for space travel',
            'medical sensors and solar panels came from space missions',
          ],
        },
        {
          id: 'idea2',
          label: 'Ý 2 + Kết quả',
          placeholder:
            'discovering a habitable planet could ensure the survival of humans if Earth becomes too polluted',
          suggestions: [
            'discovering a habitable planet could ensure the survival of humans if Earth becomes too polluted',
            'studying other planets helps us understand Earth’s climate better',
          ],
        },
      ],
    },
    {
      id: 'tpl-conclusion',
      sectionTitle: 'KẾT BÀI',
      lengthHint: '2 câu ~ 35 từ',
      templateDisplay:
        'In conclusion, although [nhắc lại vế kia ngắn gọn], I believe that [khẳng định lại quan điểm của bạn]. [1 câu đề xuất giải pháp ngắn nếu cần].',
      templateRaw: 'In conclusion, although {concession}, I believe that {finalView}. {suggestion}',
      noteOrExample:
        'In conclusion, although solving urgent problems on Earth must come first, continuing the search for alien life is still valuable. Governments should balance the budget wisely.',
      slots: [
        {
          id: 'concession',
          label: 'Nhắc lại vế kia ngắn gọn',
          placeholder: 'solving urgent problems on Earth must come first',
          suggestions: [
            'solving urgent problems on Earth must come first',
            'space missions are very costly',
          ],
        },
        {
          id: 'finalView',
          label: 'Khẳng định lại quan điểm',
          placeholder: 'continuing the search for alien life is still valuable',
          suggestions: [
            'continuing the search for alien life is still valuable',
            'stopping space research completely would be short-sighted',
          ],
        },
        {
          id: 'suggestion',
          label: 'Câu đề xuất giải pháp ngắn',
          placeholder: 'Governments should balance the budget wisely.',
          suggestions: [
            'Governments should balance the budget wisely.',
            'A balanced approach is the best way forward.',
          ],
        },
      ],
    },
  ],

  mainPrompt: {
    id: 'space-main',
    title: 'Đề chính (Discuss Both Views & Give Opinion)',
    essayTypeLabel: 'Dạng Discuss Both Views & Give Opinion — Phổ biến nhất',
    promptEn:
      'Some people think that governments should spend money on searching for life on other planets. Others believe that this is a waste of public money because there are many problems on Earth. Discuss both views and give your own opinion.',
  },

  essayA: {
    id: 'essay-a',
    title: 'Bài mẫu A — Mức Band 6.0',
    bandLabel: 'Band 6.0',
    approxWords: '~255 từ',
    introNote: 'Câu ngắn gọn, cực dễ học cho người từ Band 5.0.',
    paragraphs: [
      {
        id: 'ea-intro',
        label: 'Mở bài (Intro)',
        en: 'Whether governments should spend money on searching for alien life is a common topic of debate. While some people think that this is a waste of public money, I believe that governments should still spend a small part of their budget on space exploration.',
        vi: 'Liệu chính phủ có nên chi tiền tìm sự sống ngoài hành tinh hay không là chủ đề tranh luận phổ biến. Trong khi một số người cho rằng đây là lãng phí tiền công quỹ, tôi tin chính phủ vẫn nên chi một phần nhỏ ngân sách cho thám hiểm không gian.',
      },
      {
        id: 'ea-body1',
        label: 'Thân bài 1 (Phản đối)',
        en: 'On the one hand, there are clear reasons why many people oppose this spending. Firstly, millions of people around the world are still facing urgent problems, such as hunger, lack of clean water, and poor healthcare. For example, many developing countries do not have enough hospitals or schools for their citizens. Secondly, space missions cost billions of dollars, and there is still no clear evidence that aliens exist. Therefore, critics believe that public money should be used to improve living standards on Earth first.',
        vi: 'Một mặt, có những lý do rõ ràng khiến nhiều người phản đối khoản chi này. Thứ nhất, hàng triệu người trên thế giới vẫn đối mặt với các vấn đề cấp bách như nạn đói, thiếu nước sạch và y tế kém. Ví dụ, nhiều nước đang phát triển không có đủ bệnh viện hay trường học. Thứ hai, các sứ mệnh không gian tốn hàng tỷ đô la mà vẫn chưa có bằng chứng rõ ràng về người ngoài hành tinh. Do đó, họ tin tiền công quỹ nên dùng để cải thiện mức sống trên Trái Đất trước.',
      },
      {
        id: 'ea-body2',
        label: 'Thân bài 2 (Ủng hộ)',
        en: "On the other hand, searching for life on other planets brings important long-term benefits. The main reason is that space research helps scientists create useful everyday technologies. For instance, GPS, weather satellites, and solar panels were originally developed for space programs, and now they help people every day. Moreover, studying other planets helps us understand Earth's climate better. In the future, finding a habitable planet could even save the human race if Earth becomes too polluted.",
        vi: 'Mặt khác, tìm kiếm sự sống trên hành tinh khác mang lại lợi ích dài hạn quan trọng. Lý do chính là nghiên cứu không gian giúp các nhà khoa học tạo ra công nghệ đời sống hữu ích. Ví dụ, GPS, vệ tinh thời tiết và pin mặt trời vốn được phát triển cho chương trình không gian, nay giúp ích cho con người hàng ngày. Hơn nữa, nghiên cứu hành tinh khác giúp ta hiểu khí hậu Trái Đất tốt hơn. Tương lai, tìm thấy hành tinh sống được thậm chí có thể cứu nhân loại nếu Trái Đất quá ô nhiễm.',
      },
      {
        id: 'ea-conclusion',
        label: 'Kết bài (Conclusion)',
        en: 'In conclusion, although solving problems on Earth must be the top priority, stopping space research completely is not a good idea. Governments should spend most of their money on domestic needs while keeping a small budget for searching for life in space.',
        vi: 'Tóm lại, dù giải quyết vấn đề trên Trái Đất phải là ưu tiên hàng đầu, dừng hẳn nghiên cứu không gian không phải ý hay. Chính phủ nên chi phần lớn tiền cho nhu cầu trong nước nhưng vẫn giữ một phần ngân sách nhỏ cho việc tìm kiếm sự sống ngoài không gian.',
      },
    ],
  },

  essayB: {
    id: 'essay-b',
    title: 'Bài mẫu B — Mức Band 6.5',
    bandLabel: 'Band 6.5',
    approxWords: '~265 từ',
    introNote:
      'Hãy chú ý cách bài 6.5 giữ nguyên ý tưởng của bài 6.0, chỉ nâng cấp từ vựng (Tầng 2) và gộp câu mượt hơn.',
    paragraphs: [
      {
        id: 'eb-intro',
        label: 'Mở bài (Intro)',
        en: 'The question of whether governments should fund the search for extraterrestrial life has sparked considerable debate. While many argue that public money should be spent exclusively on solving issues on Earth, I believe that a balanced amount of funding for space research is still necessary.',
        vi: 'Câu hỏi liệu chính phủ có nên tài trợ cho việc tìm kiếm sự sống ngoài Trái Đất đã gây ra nhiều tranh luận. Dù nhiều người cho rằng công quỹ chỉ nên dùng giải quyết vấn đề trên Trái Đất, tôi tin một mức tài trợ cân bằng cho nghiên cứu không gian vẫn cần thiết.',
      },
      {
        id: 'eb-body1',
        label: 'Thân bài 1 (Phản đối)',
        en: "On the one hand, it is understandable why some people view space exploration as a waste of resources. Around the world, millions of people still suffer from pressing issues such as hunger, lack of clean water, and incurable diseases. Additionally, climate change is threatening the future of our planet. From this perspective, spending billions of dollars on space missions seems irresponsible when taxpayers' money could directly save lives and improve education or infrastructure on Earth.",
        vi: 'Một mặt, dễ hiểu vì sao một số người coi thám hiểm không gian là lãng phí tài nguyên. Trên thế giới, hàng triệu người vẫn chịu đựng các vấn đề cấp bách như nạn đói, thiếu nước sạch và bệnh nan y. Thêm nữa, biến đổi khí hậu đang đe dọa tương lai hành tinh. Từ góc độ này, chi hàng tỷ đô cho các sứ mệnh không gian có vẻ thiếu trách nhiệm khi tiền thuế có thể trực tiếp cứu người và cải thiện giáo dục hay hạ tầng.',
      },
      {
        id: 'eb-body2',
        label: 'Thân bài 2 (Ủng hộ)',
        en: "On the other hand, searching for life on other planets offers significant long-term benefits. First of all, space programs push the boundaries of science and engineering, resulting in everyday technologies like GPS, weather forecasting, and solar panels. Moreover, studying distant worlds helps scientists better understand Earth's own environment. In the distant future, discovering a habitable planet might even be essential for the survival of the human race if Earth becomes overcrowded or severely damaged by pollution.",
        vi: 'Mặt khác, tìm sự sống ngoài hành tinh mang lại lợi ích dài hạn đáng kể. Trước hết, các chương trình không gian mở rộng giới hạn khoa học và kỹ thuật, tạo ra các công nghệ đời sống như GPS, dự báo thời tiết và pin mặt trời. Hơn nữa, nghiên cứu các thế giới xa xôi giúp hiểu rõ hơn môi trường Trái Đất. Trong tương lai xa, phát hiện một hành tinh có thể sống được thậm chí có thể thiết yếu cho sự sinh tồn của nhân loại nếu Trái Đất quá tải hoặc ô nhiễm nặng.',
      },
      {
        id: 'eb-conclusion',
        label: 'Kết bài (Conclusion)',
        en: 'In conclusion, although governments must prioritize urgent social and environmental problems on Earth, completely stopping the search for alien life would be short-sighted. A sensible approach is to allocate the majority of the budget to domestic needs while still reserving a small portion for space exploration.',
        vi: 'Tóm lại, dù chính phủ phải ưu tiên các vấn đề xã hội và môi trường cấp bách trên Trái Đất, dừng hẳn việc tìm kiếm sự sống ngoài hành tinh sẽ là thiển cận. Cách tiếp cận hợp lý là phân bổ phần lớn ngân sách cho nhu cầu trong nước nhưng vẫn dành một phần nhỏ cho thám hiểm không gian.',
      },
    ],
  },

  essayC: {
    id: 'essay-c',
    title: 'Bài mẫu C — Đề phụ hay gặp',
    essayTypeLabel: 'Dạng Agree or Disagree — Mức Band 6.0 – 6.5 dễ học | ~255 từ',
    promptEn:
      'Some scientists think it is a good idea to send messages into space to contact intelligent life forms. Others think this is very dangerous. Do you agree or disagree?',
    paragraphs: [
      'Nowadays, modern technology allows scientists to send radio signals into outer space to contact intelligent life forms. While some experts believe this is an exciting step for humanity, I strongly agree that actively sending messages into space is very dangerous.',
      'On the one hand, contacting an advanced alien civilization could bring some benefits. If extraterrestrial beings have better technology than humans, they might share useful knowledge in medicine, clean energy, and engineering. Furthermore, finding out that humans are not alone in the universe would be the biggest scientific discovery in history.',
      "On the other hand, the risks of revealing our location are much greater than these benefits. Firstly, we do not know whether an alien species would be friendly or hostile. In human history, when a stronger civilization met a weaker one, the weaker group was often conquered or destroyed. Secondly, aliens who can travel across space might want to take Earth's natural resources, which would pose a serious threat to the survival of humans. Because we cannot protect ourselves against a much stronger force, sending signals is too risky.",
      'In conclusion, although contacting intelligent beings could help human science develop faster, the dangers are too serious to ignore. Instead of sending messages to announce our location, scientists should only passively listen for signals from outer space.',
    ],
    summaryVi:
      'Mở bài: Đồng ý mạnh mẽ rằng chủ động phát tín hiệu vào vũ trụ rất nguy hiểm. Thân bài 1: Thừa nhận lợi ích (có thể học hỏi y học, năng lượng sạch, kỹ thuật và tạo ra khám phá lịch sử). Thân bài 2: Chỉ ra 2 rủi ro vượt trội (không biết họ thân thiện hay thù địch — liên hệ lịch sử nhân loại; nguy cơ họ chiếm tài nguyên Trái Đất trong khi ta không thể tự vệ). Kết bài: Khuyên các nhà khoa học chỉ nên lắng nghe thụ động (passively listen) thay vì chủ động phát tín hiệu.',
  },

  examPrompts: [
    {
      id: 'space-main',
      title: 'Đề chính: Tài trợ tìm kiếm sự sống ngoài hành tinh',
      essayTypeLabel: 'Discuss Both Views & Give Opinion',
      promptEn:
        'Some people think that governments should spend money on searching for life on other planets. Others believe that this is a waste of public money because there are many problems on Earth. Discuss both views and give your own opinion.',
    },
    {
      id: 'space-bonus',
      title: 'Đề phụ: Gửi tín hiệu liên lạc với sinh vật thông minh',
      essayTypeLabel: 'Agree or Disagree',
      promptEn:
        'Some scientists think it is a good idea to send messages into space to contact intelligent life forms. Others think this is very dangerous. Do you agree or disagree?',
    },
  ],

  fiveDayPlan: [
    {
      day: 1,
      label: 'Ngày 1',
      inputTask: 'Đọc Phần 1 & 2. Thuộc 6 lỗi Band 5.0 cần tránh và 16 từ vựng Tầng 1.',
      outputTask: 'Làm Bài tập 1 (Sửa lỗi sai).',
      targetModule: 'space-practice',
      targetSubTab: 'ex1',
    },
    {
      day: 2,
      label: 'Ngày 2',
      inputTask: 'Học 5 công thức câu lắp ghép (Mục 2.2) và 10 cụm từ Tầng 2.',
      outputTask: 'Làm Bài tập 2 (Dịch Việt → Anh) & Bài tập 3 (Nối câu).',
      targetModule: 'space-grammar',
      targetSubTab: 'formulas',
    },
    {
      day: 3,
      label: 'Ngày 3',
      inputTask:
        'Đọc kỹ Bài mẫu A (Band 6.0) + Bản dịch. Che tiếng Anh, nhìn tiếng Việt tập nói/viết lại.',
      outputTask: 'Làm Bài tập 4 (Điền từ hoàn thiện đoạn văn).',
      targetModule: 'space-essays',
      targetSubTab: 'essays',
    },
    {
      day: 4,
      label: 'Ngày 4',
      inputTask: 'So sánh Bài mẫu A (6.0) với Bài mẫu B (6.5). Gạch chân 8 cụm từ bạn thích nhất.',
      outputTask: 'Tự viết nháp 1 bài hoàn chỉnh (~250 từ) không giới hạn thời gian.',
      targetModule: 'space-essays',
      targetSubTab: 'essays',
    },
    {
      day: 5,
      label: 'Ngày 5',
      inputTask:
        'Đọc Bài mẫu C (đề phụ). Tự kiểm tra lại bài viết Ngày 4 bằng Bảng Checklist cuối tài liệu.',
      outputTask: 'Viết lại 1 bài hoàn chỉnh trong đúng 40 phút.',
      targetModule: 'space-essays',
      targetSubTab: 'exam',
    },
  ],

  exercise1ErrorFix: [
    {
      id: 'ex1-1',
      number: 1,
      wrongSentence: 'There are many scientists believe that alien life exists on other planets.',
      correctAnswer:
        'Many scientists believe that alien life exists on other planets. (Hoặc: There are many scientists who believe that alien life exists on other planets.)',
      acceptedKeyPhrases: ['many scientists believe', 'scientists who believe'],
      explanationVi: 'Bỏ lỗi 2 động từ chính.',
    },
    {
      id: 'ex1-2',
      number: 2,
      wrongSentence: 'Space exploration very expensive for developing countries.',
      correctAnswer: 'Space exploration is very expensive for developing countries.',
      acceptedKeyPhrases: ['exploration is very expensive'],
      explanationVi: "Thêm động từ 'to be' trước tính từ.",
    },
    {
      id: 'ex1-3',
      number: 3,
      wrongSentence: 'Some people think spending money for space is waste money.',
      correctAnswer: 'Some people think spending money on space is a waste of money.',
      acceptedKeyPhrases: ['money on space', 'a waste of money'],
      explanationVi: "Sửa giới từ 'on' và cụm 'a waste of'.",
    },
    {
      id: 'ex1-4',
      number: 4,
      wrongSentence: 'Although finding aliens is interesting, but we have more urgent problems.',
      correctAnswer: 'Although finding aliens is interesting, we have more urgent problems.',
      acceptedKeyPhrases: ['interesting, we have'],
      explanationVi: "Bỏ 'but'.",
    },
    {
      id: 'ex1-5',
      number: 5,
      wrongSentence: 'There are many serious problems on the Earth and in the outer space.',
      correctAnswer: 'There are many serious problems on Earth and in outer space.',
      acceptedKeyPhrases: ['on earth', 'in outer space'],
      explanationVi: "Bỏ 'the' trước Earth và outer space.",
    },
    {
      id: 'ex1-6',
      number: 6,
      wrongSentence: 'Space missions create new technology, it helps our daily lives.',
      correctAnswer:
        "Space missions create new technology, which helps our daily lives. (Hoặc dùng '...technology, and it helps...')",
      acceptedKeyPhrases: ['which helps', 'and it helps'],
      explanationVi: 'Sửa lỗi nối bằng dấu phẩy.',
    },
    {
      id: 'ex1-7',
      number: 7,
      wrongSentence: 'Governments should spend public money to build more hospital and school.',
      correctAnswer: 'Governments should spend public money to build more hospitals and schools.',
      acceptedKeyPhrases: ['more hospitals and schools'],
      explanationVi: "Sau 'more' với danh từ đếm được phải chia số nhiều.",
    },
    {
      id: 'ex1-8',
      number: 8,
      wrongSentence: 'If scientists find aliens, it would change human history completely.',
      correctAnswer: 'If scientists found aliens, it would change human history completely.',
      acceptedKeyPhrases: ['if scientists found'],
      explanationVi: 'Điều kiện loại 2 phải dùng V quá khứ (found).',
    },
  ],

  exercise2Translate: [
    {
      id: 'ex2-1',
      number: 1,
      vietnamese: 'Nhiều người tin rằng con người không cô đơn trong vũ trụ bao la.',
      hints: ['widely believed', 'alone', 'vast universe'],
      sampleAnswer: 'It is widely believed that humans are not alone in the vast universe.',
      requiredKeywords: ['widely believed', 'alone', 'vast universe'],
    },
    {
      id: 'ex2-2',
      number: 2,
      vietnamese: 'Chính phủ nên phân bổ nhiều ngân sách hơn cho y tế và giáo dục.',
      hints: ['allocate funds to', 'healthcare'],
      sampleAnswer: 'Governments should allocate more funds to healthcare and education.',
      requiredKeywords: ['allocate', 'funds', 'healthcare'],
    },
    {
      id: 'ex2-3',
      number: 3,
      vietnamese: 'Mặc dù nghiên cứu không gian rất tốn kém, nó mang lại nhiều lợi ích dài hạn.',
      hints: ['Although', 'costly', 'long-term benefits'],
      sampleAnswer: 'Although space research is very costly, it brings many long-term benefits.',
      requiredKeywords: ['although', 'costly', 'long-term benefits'],
    },
    {
      id: 'ex2-4',
      number: 4,
      vietnamese:
        'Hiện nay, các nhà khoa học vẫn chưa có bằng chứng cụ thể về sự sống ngoài hành tinh.',
      hints: ['concrete evidence', 'extraterrestrial life'],
      sampleAnswer:
        'Currently, scientists still have no concrete evidence of extraterrestrial life.',
      requiredKeywords: ['concrete evidence', 'extraterrestrial life'],
    },
    {
      id: 'ex2-5',
      number: 5,
      vietnamese:
        'Việc liên lạc với một nền văn minh thù địch có thể gây ra mối đe dọa nghiêm trọng cho Trái Đất.',
      hints: ['Contacting', 'hostile civilization', 'pose a serious threat'],
      sampleAnswer: 'Contacting a hostile civilization could pose a serious threat to Earth.',
      requiredKeywords: ['hostile civilization', 'pose a serious threat'],
    },
    {
      id: 'ex2-6',
      number: 6,
      vietnamese: 'Dừng hoàn toàn việc thám hiểm không gian sẽ là một quyết định thiển cận.',
      hints: ['Stopping', 'space exploration', 'short-sighted'],
      sampleAnswer: 'Completely stopping space exploration would be a short-sighted decision.',
      requiredKeywords: ['stopping', 'space exploration', 'short-sighted'],
    },
  ],

  exercise3Combine: [
    {
      id: 'ex3-1',
      number: 1,
      sentences: 'Space research is expensive. It still creates useful everyday technologies.',
      connectorHint: 'Dùng: Although...',
      sampleAnswer:
        'Although space research is expensive, it still creates useful everyday technologies.',
      requiredKeywords: ['although', 'expensive', 'everyday technologies'],
    },
    {
      id: 'ex3-2',
      number: 2,
      sentences: 'Space programs develop new technologies. This helps improve medical care.',
      connectorHint: 'Dùng: ..., which...',
      sampleAnswer: 'Space programs develop new technologies, which helps improve medical care.',
      requiredKeywords: ['which helps', 'medical care'],
    },
    {
      id: 'ex3-3',
      number: 3,
      sentences:
        'Millions of people suffer from hunger. Public money should be used to help them first.',
      connectorHint: 'Dùng: Because...',
      sampleAnswer:
        'Because millions of people suffer from hunger, public money should be used to help them first.',
      requiredKeywords: ['because', 'hunger', 'public money'],
    },
    {
      id: 'ex3-4',
      number: 4,
      sentences:
        'We might discover a habitable planet. That could save the human race in the future.',
      connectorHint: 'Dùng câu điều kiện loại 2: If we...',
      sampleAnswer:
        'If we discovered a habitable planet, it could save the human race in the future.',
      requiredKeywords: ['if we discovered', 'could save'],
    },
  ],

  exercise4Cloze: {
    wordBank: [
      'everyday technologies',
      'long-term benefits',
      'habitable planet',
      'push the boundaries',
      'survival',
    ],
    segments: [
      'On the other hand, searching for life on other planets offers important (1) ',
      '. Firstly, space programs (2) ',
      ' of science and engineering, which creates useful (3) ',
      ' such as GPS and solar panels. Moreover, finding another (4) ',
      ' might be essential for the (5) ',
      ' of the human race if Earth becomes too polluted in the future.',
    ],
    blanks: [
      { number: 1, answer: 'long-term benefits' },
      { number: 2, answer: 'push the boundaries' },
      { number: 3, answer: 'everyday technologies' },
      { number: 4, answer: 'habitable planet' },
      { number: 5, answer: 'survival' },
    ],
  },

  selfCheckList: [
    {
      id: 'sp-chk-1',
      category: 'Độ dài & Bố cục',
      question: 'Bài viết đủ 250–290 từ và chia rõ 4 đoạn (Mở – Thân 1 – Thân 2 – Kết) chưa?',
    },
    {
      id: 'sp-chk-2',
      category: 'Trả lời đủ đề',
      question: 'Đã nêu rõ quan điểm cá nhân ở Mở bài và nhắc lại ở Kết bài chưa?',
    },
    {
      id: 'sp-chk-3',
      category: "Động từ 'to be' & Chia động từ",
      question:
        "Có câu nào thiếu 'is/are' trước tính từ, hoặc quên thêm 's/es' cho chủ ngữ số ít không?",
    },
    {
      id: 'sp-chk-4',
      category: "Lỗi dấu phẩy & 'Although... but'",
      question:
        "Có câu nào nối 2 mệnh đề chỉ bằng dấu phẩy, hoặc dùng cả 'Although' lẫn 'but' không?",
    },
    {
      id: 'sp-chk-5',
      category: 'Giới từ & Mạo từ',
      question:
        "Đã viết đúng 'spend money ON', 'a waste OF money', 'on Earth', 'in outer space' chưa?",
    },
    {
      id: 'sp-chk-6',
      category: 'Từ vựng lặp',
      question:
        "Đã thay thế luân phiên 'aliens / money / problems' bằng ít nhất 4–5 cụm trong Tầng 1 & Tầng 2 chưa?",
    },
  ],
};

export const spaceVocabById = new Map(
  intelligentLifeTopic.vocabItems.map((item) => [item.id, item])
);
