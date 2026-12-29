import type { TopicData } from '../../types/study';

export const cleanWaterTopic: TopicData = {
  id: 'access-to-clean-water',
  badge: 'IELTS WRITING TASK 2 • BAND 6.5 • BẢN v2',
  title: 'Access to Clean Water',
  subtitle: 'Từ vựng trọng tâm • Cấu trúc câu • Khung Idea PEEL • Bài mẫu 268 từ & 8 Đề dạng Cam',
  specs: [
    { label: 'Mục tiêu', value: 'Band 6.5 (Rõ ý, ít lỗi)' },
    { label: 'Độ dài chuẩn', value: '260 – 290 từ' },
    { label: 'Thời gian', value: '40 phút / bài' },
    { label: 'Nội dung', value: '8 trang (+8 đề dạng Cam)' },
  ],
  coreCriteria:
    'Giám khảo không đòi hỏi từ vựng quá học thuật hay câu 3–4 dòng phức tạp. Điểm quyết định nằm ở: (1) collocations tự nhiên & đúng ngữ cảnh, (2) lập luận mạch lạc có giải thích – kết quả và (3) cấu trúc câu an toàn, hạn chế tối đa lỗi ngữ pháp.',
  quickVocabTip:
    'Chọn sẵn 5–7 cụm dễ nhớ nhất ở mỗi nhóm để đưa vào bài tối nay, không cố nhồi toàn bộ khiến câu văn mất tự nhiên.',

  vocabGroups: [
    {
      id: 'A',
      shortLabel: 'Nhóm A',
      title: 'Nước sạch & Tình trạng thiếu nước',
      subtitle: 'Dùng để Paraphrase đề bài',
      count: 8,
    },
    {
      id: 'B',
      shortLabel: 'Nhóm B',
      title: 'Nguyên nhân & Ô nhiễm nguồn nước',
      subtitle: 'Causes & Pollution',
      count: 8,
    },
    {
      id: 'C',
      shortLabel: 'Nhóm C',
      title: 'Hệ quả',
      subtitle: 'Effects & Consequences',
      count: 7,
    },
    {
      id: 'D',
      shortLabel: 'Nhóm D',
      title: 'Giải pháp & Quản lý nguồn nước',
      subtitle: 'Solutions & Management',
      count: 11,
    },
  ],

  vocabItems: [
    // Nhóm A (8 cụm)
    {
      id: 'safe-drinking-water',
      group: 'A',
      term: 'Safe drinking water',
      meaningVi: 'nước uống an toàn',
      exampleEn: 'Millions of people still lack access to safe drinking water.',
      highlightText: 'safe drinking water',
    },
    {
      id: 'potable-water',
      group: 'A',
      term: 'Potable water',
      meaningVi: 'nước đạt chuẩn uống được',
      exampleEn: 'Factories should not waste potable water on cleaning machines.',
      highlightText: 'potable water',
    },
    {
      id: 'adequate-water-supply',
      group: 'A',
      term: 'Adequate water supply',
      meaningVi: 'nguồn cung nước đầy đủ',
      exampleEn: 'Every citizen deserves an adequate water supply for daily life.',
      highlightText: 'adequate water supply',
    },
    {
      id: 'water-shortage-scarcity',
      group: 'A',
      term: 'Water shortage / Water scarcity',
      meaningVi: 'thiếu hụt / khan hiếm nước',
      exampleEn: 'Severe water shortages are becoming common in dry regions.',
      highlightText: 'water shortages',
      aliases: ['water shortage', 'water scarcity', 'water shortages'],
    },
    {
      id: 'limited-access-clean-water',
      group: 'A',
      term: 'Limited access to clean water',
      meaningVi: 'khó tiếp cận nước sạch',
      exampleEn: 'People in remote areas often have limited access to clean water.',
      highlightText: 'limited access to clean water',
    },
    {
      id: 'basic-human-right',
      group: 'A',
      term: 'A basic human right',
      meaningVi: 'quyền cơ bản của con người',
      exampleEn: 'Many argue that clean water is a basic human right, not a luxury.',
      highlightText: 'a basic human right',
    },
    {
      id: 'developing-countries',
      group: 'A',
      term: 'Developing countries',
      meaningVi: 'các nước đang phát triển',
      exampleEn: 'This problem is especially serious in developing countries.',
      highlightText: 'developing countries',
    },
    {
      id: 'rural-remote-areas',
      group: 'A',
      term: 'Rural and remote areas',
      meaningVi: 'vùng nông thôn & vùng sâu vùng xa',
      exampleEn: 'Building pipes in rural and remote areas costs a lot of money.',
      highlightText: 'rural and remote areas',
    },

    // Nhóm B (8 cụm)
    {
      id: 'industrial-waste',
      group: 'B',
      term: 'Industrial waste',
      meaningVi: 'chất thải công nghiệp',
      exampleEn: 'Some factories dump industrial waste directly into nearby rivers.',
      highlightText: 'industrial waste',
    },
    {
      id: 'untreated-sewage',
      group: 'B',
      term: 'Untreated sewage',
      meaningVi: 'nước thải sinh hoạt chưa xử lý',
      exampleEn: 'Untreated sewage easily pollutes local lakes and underground water.',
      highlightText: 'Untreated sewage',
    },
    {
      id: 'contaminate-pollute-water-sources',
      group: 'B',
      term: 'Contaminate / Pollute water sources',
      meaningVi: 'làm ô nhiễm nguồn nước',
      exampleEn: 'Farm chemicals can contaminate natural water sources over time.',
      highlightText: 'contaminate natural water sources',
      aliases: [
        'contaminate water sources',
        'pollute water sources',
        'contaminate natural water sources',
      ],
    },
    {
      id: 'chemical-fertilizers-pesticides',
      group: 'B',
      term: 'Chemical fertilizers & pesticides',
      meaningVi: 'phân bón hóa học & thuốc trừ sâu',
      exampleEn: 'Overuse of chemical fertilizers and pesticides harms groundwater.',
      highlightText: 'chemical fertilizers and pesticides',
    },
    {
      id: 'outdated-poor-infrastructure',
      group: 'B',
      term: 'Outdated / Poor infrastructure',
      meaningVi: 'hạ tầng cũ kỹ / yếu kém',
      exampleEn: 'Outdated pipe systems cause a huge amount of water to leak away.',
      highlightText: 'Outdated pipe systems',
      aliases: ['outdated infrastructure', 'poor infrastructure', 'outdated pipe systems'],
    },
    {
      id: 'prolonged-droughts',
      group: 'B',
      term: 'Prolonged droughts',
      meaningVi: 'hạn hán kéo dài',
      exampleEn: 'Climate change leads to prolonged droughts in many regions.',
      highlightText: 'prolonged droughts',
    },
    {
      id: 'rapid-population-growth',
      group: 'B',
      term: 'Rapid population growth',
      meaningVi: 'dân số tăng nhanh',
      exampleEn: 'Rapid population growth increases the daily demand for fresh water.',
      highlightText: 'Rapid population growth',
    },
    {
      id: 'take-water-for-granted',
      group: 'B',
      term: 'Take water for granted',
      meaningVi: 'coi là điều hiển nhiên, dùng lãng phí',
      exampleEn: 'When water is free, people tend to take it for granted and waste it.',
      highlightText: 'take it for granted',
      aliases: ['take water for granted', 'take it for granted'],
    },

    // Nhóm C (7 cụm)
    {
      id: 'waterborne-diseases',
      group: 'C',
      term: 'Waterborne diseases',
      meaningVi: 'bệnh lây qua đường nước',
      exampleEn: 'Drinking dirty water causes dangerous waterborne diseases like diarrhea.',
      highlightText: 'waterborne diseases',
    },
    {
      id: 'pose-threat-public-health',
      group: 'C',
      term: 'Pose a threat to public health',
      meaningVi: 'đe dọa sức khỏe cộng đồng',
      exampleEn: 'Contaminated water poses a serious threat to public health.',
      highlightText: 'poses a serious threat to public health',
      aliases: ['pose a threat to public health', 'poses a threat to public health'],
    },
    {
      id: 'reduce-crop-yields',
      group: 'C',
      term: 'Reduce crop yields',
      meaningVi: 'làm giảm năng suất cây trồng',
      exampleEn: 'A lack of water for farming can sharply reduce crop yields.',
      highlightText: 'reduce crop yields',
    },
    {
      id: 'cause-food-shortages',
      group: 'C',
      term: 'Cause food shortages',
      meaningVi: 'gây thiếu hụt lương thực',
      exampleEn: 'Bad harvests often cause food shortages and higher food prices.',
      highlightText: 'cause food shortages',
      aliases: ['food shortages'],
    },
    {
      id: 'hold-back-economic-development',
      group: 'C',
      term: 'Hold back economic development',
      meaningVi: 'kìm hãm phát triển kinh tế',
      exampleEn: 'Without enough water, factories stop, holding back economic development.',
      highlightText: 'holding back economic development',
      aliases: ['hold back economic development', 'holds back economic development'],
    },
    {
      id: 'spend-hours-collecting-water',
      group: 'C',
      term: 'Spend hours collecting water',
      meaningVi: 'tốn nhiều giờ đi lấy nước',
      exampleEn: 'Many children miss school because they spend hours collecting water.',
      highlightText: 'spend hours collecting water',
    },
    {
      id: 'lower-quality-of-life',
      group: 'C',
      term: 'Lower the quality of life',
      meaningVi: 'làm giảm chất lượng cuộc sống',
      exampleEn: 'Water scarcity directly lowers the quality of life for poor families.',
      highlightText: 'lowers the quality of life',
      aliases: ['lower the quality of life'],
    },

    // Nhóm D (11 cụm)
    {
      id: 'water-treatment-plants',
      group: 'D',
      term: 'Water treatment plants',
      meaningVi: 'nhà máy xử lý nước',
      exampleEn: 'Governments should invest in building modern water treatment plants.',
      highlightText: 'water treatment plants',
    },
    {
      id: 'upgrade-water-supply-systems',
      group: 'D',
      term: 'Upgrade water supply systems',
      meaningVi: 'nâng cấp hệ thống cấp nước',
      exampleEn: 'Authorities need to upgrade water supply systems to stop leaks.',
      highlightText: 'upgrade water supply systems',
    },
    {
      id: 'enforce-strict-laws',
      group: 'D',
      term: 'Enforce strict laws',
      meaningVi: 'thực thi luật nghiêm ngặt',
      exampleEn: 'The government must enforce strict laws to stop illegal dumping.',
      highlightText: 'enforce strict laws',
    },
    {
      id: 'impose-heavy-fines-on',
      group: 'D',
      term: 'Impose heavy fines on [sb]',
      meaningVi: 'phạt tiền nặng ai đó',
      exampleEn: 'Regulators should impose heavy fines on companies that pollute rivers.',
      highlightText: 'impose heavy fines on',
    },
    {
      id: 'raise-public-awareness',
      group: 'D',
      term: 'Raise public awareness',
      meaningVi: 'nâng cao nhận thức cộng đồng',
      exampleEn: 'Schools can raise public awareness about saving water every day.',
      highlightText: 'raise public awareness',
    },
    {
      id: 'save-conserve-water',
      group: 'D',
      term: 'Save / Conserve water',
      meaningVi: 'tiết kiệm / bảo tồn nước',
      exampleEn: 'Simple habits like shorter showers help conserve water.',
      highlightText: 'conserve water',
      aliases: ['save water', 'conserve water'],
    },
    {
      id: 'collect-rainwater',
      group: 'D',
      term: 'Collect rainwater',
      meaningVi: 'thu gom / hứng nước mưa',
      exampleEn: 'Families can collect rainwater for gardening and cleaning.',
      highlightText: 'collect rainwater',
    },
    {
      id: 'recycle-wastewater',
      group: 'D',
      term: 'Recycle wastewater',
      meaningVi: 'tái chế nước thải',
      exampleEn: 'Factories should be required to recycle wastewater before releasing it.',
      highlightText: 'recycle wastewater',
    },
    {
      id: 'charge-reasonable-fee',
      group: 'D',
      term: 'Charge a reasonable fee',
      meaningVi: 'thu một mức phí hợp lý',
      exampleEn: 'Charging a reasonable fee helps pay for water cleaning costs.',
      highlightText: 'Charging a reasonable fee',
      aliases: ['charge a reasonable fee'],
    },
    {
      id: 'provide-free-water-basic-needs',
      group: 'D',
      term: 'Provide free water for basic needs',
      meaningVi: 'miễn phí mức sinh hoạt tối thiểu',
      exampleEn: 'The state can provide free water for basic needs and charge extra for overuse.',
      highlightText: 'provide free water for basic needs',
    },
    {
      id: 'offer-financial-aid-tech-support',
      group: 'D',
      term: 'Offer financial aid / tech support',
      meaningVi: 'viện trợ tài chính / hỗ trợ kỹ thuật',
      exampleEn: 'Wealthier nations could offer financial aid to build clean wells abroad.',
      highlightText: 'offer financial aid',
      aliases: ['offer financial aid', 'tech support'],
    },
  ],

  paraphraseMatrix: [
    {
      id: 'para-clean-water',
      basePhrase: 'clean water',
      alternatives: [
        'safe drinking water',
        'potable water',
        'fresh water',
        'an adequate water supply',
      ],
      demoTemplate: 'Every citizen deserves {{phrase}} for daily life and good health.',
    },
    {
      id: 'para-lack-clean-water',
      basePhrase: 'lack clean water',
      alternatives: [
        'have limited access to clean water',
        'face severe water shortages',
        'suffer from water scarcity',
      ],
      demoTemplate: 'In many dry regions, rural communities still {{phrase}}.',
    },
    {
      id: 'para-pollute-water',
      basePhrase: 'pollute water',
      alternatives: [
        'contaminate water sources',
        'release untreated sewage',
        'dump toxic industrial waste',
      ],
      demoTemplate: 'Unregulated factories often {{phrase}} and threaten local communities.',
    },
    {
      id: 'para-solve-problem',
      basePhrase: 'solve the problem',
      alternatives: [
        'tackle this issue',
        'address water shortages',
        'take practical measures',
        'improve access',
      ],
      demoTemplate: 'Governments and citizens must work together to {{phrase}}.',
    },
  ],

  grammarTraps: [
    {
      id: 'trap-access-to',
      title: 'access + to (Danh từ vs. Động từ)',
      rule: 'Khi là danh từ (noun), bắt buộc đi với giới từ to: access to clean water. Khi là động từ (verb), KHÔNG có to.',
      correctExample:
        'People have limited access to clean water. / Many cannot access clean water.',
      wrongExample: 'People cannot access to clean water.',
      miniQuiz: {
        sentence: 'Families in remote villages still struggle to ___ clean water.',
        options: ['access', 'access to'],
        answer: 'access',
        explanation:
          'Sau "to" ở đây là động từ nguyên mẫu (struggle to + V), nên KHÔNG thêm "to" sau "access".',
      },
    },
    {
      id: 'trap-lack',
      title: 'lack (v) vs. a lack of (n)',
      rule: 'Động từ lack đi thẳng với tân ngữ (không có of). Danh từ lack bắt buộc có of: a lack of clean water.',
      correctExample: 'Millions lack clean water. / A lack of clean water causes diseases.',
      wrongExample: 'Millions of people still lack of clean water.',
      miniQuiz: {
        sentence: 'In many developing countries, poor households still ___ safe drinking water.',
        options: ['lack', 'lack of'],
        answer: 'lack',
        explanation:
          'Cần động từ chính sau chủ ngữ "poor households", nên dùng "lack" không có "of".',
      },
    },
    {
      id: 'trap-impose-fines',
      title: 'impose fines on [sb]',
      rule: 'Cấu trúc phạt tiền nặng ai đó luôn dùng giới từ on trước đối tượng bị phạt (KHÔNG dùng for ngay trước tên công ty).',
      correctExample: 'Authorities should impose heavy fines on companies that pollute rivers.',
      wrongExample: 'Authorities should impose heavy fines for companies that pollute rivers.',
      miniQuiz: {
        sentence: 'Regulators must impose heavy fines ___ factories that dump waste.',
        options: ['on', 'for'],
        answer: 'on',
        explanation: 'Collocation chuẩn Band 6.5 là "impose heavy fines on [sb]".',
      },
    },
    {
      id: 'trap-threat-amount',
      title: 'pose a threat to | a large amount of water',
      rule: 'Dùng "pose a threat to public health". Vì "water" là danh từ không đếm được, dùng "a large amount of water" (KHÔNG dùng "a large number of" hay "many waters").',
      correctExample: 'Old pipes waste a large amount of water and pose a threat to public health.',
      wrongExample: 'Old pipes waste a large number of water and pose a threat for public health.',
      miniQuiz: {
        sentence: 'Leaking pipes waste ___ potable water every single day.',
        options: ['a large amount of', 'a large number of'],
        answer: 'a large amount of',
        explanation: '"Water" là danh từ không đếm được nên phải đi với "amount of".',
      },
    },
  ],

  quickExercises: [
    {
      id: 'ex-1',
      number: 1,
      segments: ['Factories dumping ', ' into rivers can ', ' natural water sources.'],
      blanks: [
        { accepted: ['industrial waste'], displayAnswer: 'industrial waste' },
        {
          accepted: ['contaminate', 'pollute'],
          displayAnswer: 'contaminate / pollute',
        },
      ],
      hintVi: 'chất thải công nghiệp / làm ô nhiễm',
      explanationVi:
        'Dùng industrial waste (Nhóm B) và động từ nguyên mẫu contaminate hoặc pollute sau "can".',
    },
    {
      id: 'ex-2',
      number: 2,
      segments: ['Drinking dirty water causes dangerous ', ' and poses a threat to public health.'],
      blanks: [{ accepted: ['waterborne diseases'], displayAnswer: 'waterborne diseases' }],
      hintVi: 'bệnh lây qua đường nước',
      explanationVi:
        'Cụm danh từ số nhiều waterborne diseases (Nhóm C) chỉ các bệnh như tiêu chảy do nước bẩn.',
    },
    {
      id: 'ex-3',
      number: 3,
      segments: ['Governments should ', ' and ', ' companies that pollute rivers.'],
      blanks: [
        { accepted: ['enforce strict laws'], displayAnswer: 'enforce strict laws' },
        { accepted: ['impose heavy fines on'], displayAnswer: 'impose heavy fines on' },
      ],
      hintVi: 'thực thi luật nghiêm / phạt tiền nặng',
      explanationVi:
        'Chú ý giới từ "on" trong "impose heavy fines on companies" (không dùng "for").',
    },
    {
      id: 'ex-4',
      number: 4,
      segments: ['If water is completely free, many people may ', ' and waste it every day.'],
      blanks: [
        {
          accepted: ['take it for granted', 'take water for granted'],
          displayAnswer: 'take it for granted',
        },
      ],
      hintVi: 'coi là điều hiển nhiên',
      explanationVi:
        'Trong câu đã có "water" ở vế đầu nên dùng "take it for granted" (hoặc "take water for granted" đều đúng).',
    },
    {
      id: 'ex-5',
      number: 5,
      segments: ['Simple habits such as fixing leaking taps and ', ' help ', '.'],
      blanks: [
        { accepted: ['collecting rainwater'], displayAnswer: 'collecting rainwater' },
        {
          accepted: ['conserve water', 'save water'],
          displayAnswer: 'conserve water / save water',
        },
      ],
      hintVi: 'hứng nước mưa / tiết kiệm nước',
      explanationVi:
        'Sau "fixing leaking taps and" cần dạng V-ing song song: collecting rainwater. Sau "help" dùng động từ nguyên mẫu conserve/save water.',
    },
  ],

  sentenceStructures: [
    {
      id: 'str-1',
      number: 1,
      category: 'Mở bài',
      role: 'Mở bài – Câu 1 (Paraphrase)',
      pattern: 'In many parts of the world, [chủ đề] has become a serious concern.',
      example:
        'In many parts of the world, limited access to clean water has become a serious concern.',
      template: 'In many parts of the world, {topic} has become a serious concern.',
      slots: [
        {
          id: 'topic',
          label: 'Chủ đề (Noun phrase)',
          placeholder: 'limited access to clean water',
          suggestions: [
            'limited access to clean water',
            'water scarcity',
            'the lack of safe drinking water',
          ],
        },
      ],
    },
    {
      id: 'str-2',
      number: 2,
      category: 'Mở bài',
      role: 'Mở bài – Câu 2 (Problem–Sol.)',
      pattern: 'This essay will discuss [mặt 1] and [mặt 2] (and suggest practical solutions).',
      example:
        'This essay will discuss the main causes of this problem and suggest practical solutions.',
      template: 'This essay will discuss {part1} and {part2}.',
      slots: [
        {
          id: 'part1',
          label: 'Mặt 1',
          placeholder: 'the main causes of this problem',
          suggestions: [
            'the main causes of this problem',
            'the major problems caused by water scarcity',
            'why water is wasted in rich nations',
          ],
        },
        {
          id: 'part2',
          label: 'Mặt 2',
          placeholder: 'suggest practical solutions',
          suggestions: [
            'suggest practical solutions',
            'propose effective measures both governments and individuals can take',
            'explore how we can reduce water waste',
          ],
        },
      ],
    },
    {
      id: 'str-3',
      number: 3,
      category: 'Mở bài',
      role: 'Mở bài – Opinion / Debate',
      pattern: 'While some people believe that [A], I firmly agree that [B].',
      example:
        'While some people believe water should be completely free, I agree people should pay a fair fee.',
      template: 'While some people believe that {sideA}, I firmly agree that {sideB}.',
      slots: [
        {
          id: 'sideA',
          label: 'Quan điểm A',
          placeholder: 'clean water should be completely free',
          suggestions: [
            'clean water should be completely free',
            'only governments are responsible for clean water',
            'modern technology alone can solve water shortages',
          ],
        },
        {
          id: 'sideB',
          label: 'Quan điểm B của bạn',
          placeholder: 'people should pay a reasonable fee',
          suggestions: [
            'people should pay a reasonable fee for overuse',
            'both governments and individuals must work together',
            'changing daily habits is equally important',
          ],
        },
      ],
    },
    {
      id: 'str-4',
      number: 4,
      category: 'Topic Sentence',
      role: 'Topic Sentence (Nguyên nhân)',
      pattern: 'There are several major reasons why [S + V].',
      example: 'There are several major reasons why millions of people lack safe drinking water.',
      template: 'There are several major reasons why {clause}.',
      slots: [
        {
          id: 'clause',
          label: 'Mệnh đề [S + V]',
          placeholder: 'millions of people lack safe drinking water',
          suggestions: [
            'millions of people lack safe drinking water',
            'many communities suffer from water scarcity',
            'people take water for granted in wealthy nations',
          ],
        },
      ],
    },
    {
      id: 'str-5',
      number: 5,
      category: 'Topic Sentence',
      role: 'Topic Sentence (Giải pháp)',
      pattern: 'One effective way to tackle this problem is to [V].',
      example: 'One effective way to tackle this problem is to improve water infrastructure.',
      template: 'One effective way to tackle this problem is to {action}.',
      slots: [
        {
          id: 'action',
          label: 'Hành động [V nguyên mẫu]',
          placeholder: 'upgrade water supply systems',
          suggestions: [
            'upgrade water supply systems',
            'invest in modern water treatment plants',
            'enforce strict laws against illegal dumping',
            'raise public awareness about saving water',
          ],
        },
      ],
    },
    {
      id: 'str-6',
      number: 6,
      category: 'Phát triển ý',
      role: 'Nêu hệ quả (Mệnh đề which)',
      pattern: '[S + V], which leads to [N / V-ing].',
      example: 'Factories dump toxic waste into rivers, which leads to serious health problems.',
      template: '{cause}, which leads to {effect}.',
      slots: [
        {
          id: 'cause',
          label: 'Nguyên nhân [S + V]',
          placeholder: 'Factories dump industrial waste into rivers',
          suggestions: [
            'Factories dump industrial waste into rivers',
            'Climate change causes prolonged droughts',
            'Outdated pipes leak every day',
          ],
        },
        {
          id: 'effect',
          label: 'Hệ quả [N / V-ing]',
          placeholder: 'dangerous waterborne diseases',
          suggestions: [
            'dangerous waterborne diseases',
            'severe food shortages',
            'holding back economic development',
          ],
        },
      ],
    },
    {
      id: 'str-7',
      number: 7,
      category: 'Phát triển ý',
      role: 'Điều kiện loại 1 (Tác dụng)',
      pattern: 'If [S + V (hiện tại đơn)], [S + will / can + V].',
      example: 'If governments enforce strict laws, fewer companies will pollute local rivers.',
      template: 'If {condition}, {result}.',
      slots: [
        {
          id: 'condition',
          label: 'Điều kiện [hiện tại đơn]',
          placeholder: 'governments enforce strict laws',
          suggestions: [
            'governments enforce strict laws',
            'water is completely free',
            'families collect rainwater for gardening',
          ],
        },
        {
          id: 'result',
          label: 'Kết quả [S + will/can + V]',
          placeholder: 'fewer companies will pollute local rivers',
          suggestions: [
            'fewer companies will pollute local rivers',
            'people may take it for granted and waste it',
            'cities can save a large amount of potable water',
          ],
        },
      ],
    },
    {
      id: 'str-8',
      number: 8,
      category: 'Phát triển ý',
      role: 'Cách thực hiện (By + V-ing)',
      pattern: 'By [V-ing], [chủ thể] can [kết quả].',
      example: 'By fixing leaking pipes, cities can save a large amount of clean water.',
      template: 'By {method}, {subject} can {outcome}.',
      slots: [
        {
          id: 'method',
          label: 'Cách làm [V-ing]',
          placeholder: 'fixing leaking pipes',
          suggestions: [
            'fixing leaking pipes',
            'charging a reasonable fee',
            'building modern water treatment plants',
            'recycling wastewater before release',
          ],
        },
        {
          id: 'subject',
          label: 'Chủ thể',
          placeholder: 'cities',
          suggestions: ['cities', 'governments', 'families', 'factories'],
        },
        {
          id: 'outcome',
          label: 'Kết quả [V nguyên mẫu]',
          placeholder: 'save a large amount of clean water',
          suggestions: [
            'save a large amount of clean water',
            'protect public health in the long term',
            'ensure an adequate water supply',
          ],
        },
      ],
    },
    {
      id: 'str-9',
      number: 9,
      category: 'Lập luận nâng cao',
      role: 'Câu nhượng bộ (Although)',
      pattern: 'Although [S + V], [S + V].',
      example:
        'Although building treatment plants is expensive, it brings long-term health benefits.',
      template: 'Although {concession}, {main}.',
      slots: [
        {
          id: 'concession',
          label: 'Vế nhượng bộ',
          placeholder: 'building treatment plants is expensive',
          suggestions: [
            'building treatment plants is expensive',
            'clean water is a basic human right',
            'technology plays a major role',
          ],
        },
        {
          id: 'main',
          label: 'Vế chính',
          placeholder: 'it brings long-term health benefits',
          suggestions: [
            'it brings long-term health benefits',
            'charging a reasonable fee prevents waste',
            'daily conservation habits are still essential',
          ],
        },
      ],
    },
    {
      id: 'str-10',
      number: 10,
      category: 'Lập luận nâng cao',
      role: 'Giải thích rõ (In other words)',
      pattern: 'In other words, [diễn giải dễ hiểu hơn].',
      example: 'In other words, poor families often have no choice but to drink unsafe water.',
      template: 'In other words, {rephrase}.',
      slots: [
        {
          id: 'rephrase',
          label: 'Diễn giải dễ hiểu hơn',
          placeholder: 'poor families often have no choice but to drink unsafe water',
          suggestions: [
            'poor families often have no choice but to drink unsafe water',
            'clean water directly determines their quality of life',
            'individual habits can reduce pressure on city pipes',
          ],
        },
      ],
    },
    {
      id: 'str-11',
      number: 11,
      category: 'Lập luận nâng cao',
      role: 'Đưa ví dụ (For example)',
      pattern: 'For example, in many developing countries, [ví dụ cụ thể].',
      example:
        'For example, in many developing countries, old pipes break easily and waste fresh water.',
      template: 'For example, in many developing countries, {example}.',
      slots: [
        {
          id: 'example',
          label: 'Ví dụ cụ thể',
          placeholder: 'old pipes break easily and waste fresh water',
          suggestions: [
            'old pipes break easily and waste fresh water',
            'children spend hours collecting water instead of going to school',
            'rural and remote areas still lack water treatment plants',
          ],
        },
      ],
    },
    {
      id: 'str-12',
      number: 12,
      category: 'Kết bài',
      role: 'Kết bài (Conclusion)',
      pattern: 'In conclusion, [tóm tắt ý chính] because [lý do] / so [kết luận].',
      example:
        'In conclusion, water shortages stem from pollution and poor planning, so both sides must act.',
      template: 'In conclusion, {summary}, so {closing}.',
      slots: [
        {
          id: 'summary',
          label: 'Tóm tắt ý chính',
          placeholder: 'water shortages stem from pollution and outdated infrastructure',
          suggestions: [
            'water shortages stem from pollution and outdated infrastructure',
            'clean water scarcity affects both health and the economy',
            'free basic water paired with overuse fees is the fairest policy',
          ],
        },
        {
          id: 'closing',
          label: 'Kết luận / Kiến nghị',
          placeholder: 'both governments and citizens must act together',
          suggestions: [
            'both governments and citizens must act together',
            'strong laws and daily saving habits are essential',
            'long-term investment in clean water must remain a top priority',
          ],
        },
      ],
    },
  ],

  peelCauses: [
    {
      id: 'cause-1',
      number: 1,
      title: 'Ô nhiễm công nghiệp & nông nghiệp',
      point: 'Hoạt động sản xuất làm bẩn nguồn nước tự nhiên.',
      explain:
        'Nhà máy xả thẳng industrial waste ra sông; nông dân lạm dụng chemical fertilizers and pesticides ngấm xuống nước ngầm.',
      result: 'Nước sông hồ không còn dùng được dù không thiếu mưa.',
      vocabIds: [
        'industrial-waste',
        'chemical-fertilizers-pesticides',
        'contaminate-pollute-water-sources',
      ],
    },
    {
      id: 'cause-2',
      number: 2,
      title: 'Hạ tầng yếu kém & thiếu kinh phí',
      point: 'Ở developing countries, thiếu tiền xây và bảo trì hệ thống.',
      explain:
        'Đường ống cũ (outdated pipe systems) dễ rò rỉ; thiếu water treatment plants lọc đạt chuẩn.',
      result: 'Dân vùng sâu (rural and remote areas) bị limited access to clean water.',
      vocabIds: [
        'developing-countries',
        'outdated-poor-infrastructure',
        'water-treatment-plants',
        'rural-remote-areas',
        'limited-access-clean-water',
      ],
    },
    {
      id: 'cause-3',
      number: 3,
      title: 'Biến đổi khí hậu & dân số tăng nhanh',
      point: 'Nguồn nước tự nhiên giảm trong khi nhu cầu tăng mạnh.',
      explain: 'Prolonged droughts làm cạn sông hồ; rapid population growth kéo tiêu thụ tăng vọt.',
      result: 'Cung không đủ cầu (demand exceeds supply), gây thiếu nước nghiêm trọng.',
      vocabIds: ['prolonged-droughts', 'rapid-population-growth', 'water-shortage-scarcity'],
    },
  ],

  effectPillars: [
    {
      id: 'effect-1',
      number: 1,
      title: 'Sức khỏe cộng đồng',
      content:
        'Dùng nước bẩn gây waterborne diseases (tiêu chảy, bệnh da), đe dọa trẻ em & người già → gánh nặng cho bệnh viện công.',
      vocabIds: ['waterborne-diseases', 'pose-threat-public-health'],
    },
    {
      id: 'effect-2',
      number: 2,
      title: 'Học tập & Bất bình đẳng',
      content:
        'Phụ nữ và trẻ em vùng nghèo phải spend hours collecting water mỗi ngày → mất cơ hội đi học & kiếm thu nhập.',
      vocabIds: ['spend-hours-collecting-water', 'lower-quality-of-life'],
    },
    {
      id: 'effect-3',
      number: 3,
      title: 'Nông nghiệp & Kinh tế',
      content:
        'Thiếu nước tưới reduces crop yields → gây food shortages and holds back economic development.',
      vocabIds: ['reduce-crop-yields', 'cause-food-shortages', 'hold-back-economic-development'],
    },
  ],

  solutionSides: [
    {
      id: 'sol-gov',
      title: 'PHÍA CHÍNH PHỦ (Government)',
      subtitle: 'Hạ tầng, luật pháp & chính sách giá',
      items: [
        {
          heading: 'Đầu tư hạ tầng',
          detail:
            'Xây water treatment plants, nâng cấp ống chống rò rỉ; nước giàu offer financial aid cho nước nghèo.',
          vocabIds: [
            'water-treatment-plants',
            'upgrade-water-supply-systems',
            'offer-financial-aid-tech-support',
          ],
        },
        {
          heading: 'Siết chặt luật',
          detail:
            'Enforce strict laws & impose heavy fines on nhà máy xả thải; bắt buộc recycle wastewater.',
          vocabIds: ['enforce-strict-laws', 'impose-heavy-fines-on', 'recycle-wastewater'],
        },
        {
          heading: 'Quản lý giá',
          detail:
            'Miễn phí/giá rẻ cho định mức tối thiểu, thu phí cao nếu dùng lãng phí hoặc trong công nghiệp.',
          vocabIds: ['provide-free-water-basic-needs', 'charge-reasonable-fee'],
        },
      ],
    },
    {
      id: 'sol-ind',
      title: 'PHÍA CÁ NHÂN & CỘNG ĐỒNG (Individuals)',
      subtitle: 'Thói quen tiết kiệm & nâng cao nhận thức',
      items: [
        {
          heading: 'Thói quen hàng ngày',
          detail:
            'Chủ động conserve water (tắt vòi khi đánh răng, sửa vòi rò rỉ, lắp thiết bị tiết kiệm).',
          vocabIds: ['save-conserve-water'],
        },
        {
          heading: 'Tận dụng nước mưa',
          detail: 'Collect rainwater để tưới cây, rửa sân nhằm giảm tải cho nguồn nước máy.',
          vocabIds: ['collect-rainwater'],
        },
        {
          heading: 'Nâng cao nhận thức',
          detail:
            'Không xả rác xuống sông hồ & giúp raise public awareness ở trường học, cộng đồng.',
          vocabIds: ['raise-public-awareness'],
        },
      ],
    },
  ],

  debateComparisons: [
    {
      id: 'debate-free-fee',
      title: 'Dạng 1: Miễn phí (Free of charge) vs. Thu phí (Charged a reasonable fee)',
      leftTitle: 'Ủng hộ MIỄN PHÍ (Free of charge)',
      leftPoints: [
        'Nước là a basic human right cần để sinh tồn.',
        'Thu phí cao khiến hộ nghèo dùng nước bẩn → tốn thêm chi phí y tế công.',
      ],
      rightTitle: 'Ủng hộ THU PHÍ (Charged a reasonable fee)',
      rightPoints: [
        'Nếu miễn phí, con người dễ take water for granted và dùng lãng phí.',
        'Cần tiền thu phí để duy trì water treatment plants & bảo trì ống nước.',
      ],
      guidanceTitle: 'Hướng cân bằng (Band 6.5+)',
      balancedGuidance:
        'Miễn phí/trợ giá định mức tối thiểu (provide free water for basic needs); thu phí lũy tiến nếu vượt mức hoặc dùng trong công nghiệp.',
      vocabIds: [
        'basic-human-right',
        'take-water-for-granted',
        'water-treatment-plants',
        'provide-free-water-basic-needs',
        'charge-reasonable-fee',
      ],
    },
    {
      id: 'debate-gov-ind',
      title: 'Dạng 2: Vai trò Chính phủ vs. Cá nhân',
      leftTitle: 'Dạng 2: Chính phủ',
      leftPoints: ['Có luật pháp & ngân sách để xây hạ tầng lớn và xử phạt nhà máy ô nhiễm.'],
      rightTitle: 'Dạng 2: Cá nhân',
      rightPoints: ['Quyết định trực tiếp lượng nước tiêu thụ qua thói quen tiết kiệm mỗi ngày.'],
      guidanceTitle: 'Hướng trả lời an toàn',
      balancedGuidance:
        'Chính phủ giữ vai trò chính (main role), kết hợp sự hợp tác bền vững từ cá nhân.',
      vocabIds: ['enforce-strict-laws', 'save-conserve-water', 'raise-public-awareness'],
    },
  ],

  examTimingSteps: [
    {
      step: 0,
      title: 'Lập dàn ý nháp',
      minutes: 5,
      durationLabel: '5 phút',
      targetLength: 'Keyword',
      tasks: 'Gạch chân từ khóa đề; chốt 2 ý cho Body 1, 2 ý cho Body 2 kèm cụm từ ăn điểm.',
    },
    {
      step: 1,
      title: 'Introduction',
      minutes: 5,
      durationLabel: '5 phút',
      targetLength: '2 câu (~40 từ)',
      tasks: 'Paraphrase đề bài + Thesis Statement nêu rõ hướng trả lời / quan điểm.',
    },
    {
      step: 2,
      title: 'Body Paragraph 1',
      minutes: 12,
      durationLabel: '12–13 phút',
      targetLength: '5 câu (~100 từ)',
      tasks: 'Topic sentence → Ý 1 (Point + Explain + Result) → Ý 2 (Point + Explain + Example).',
    },
    {
      step: 3,
      title: 'Body Paragraph 2',
      minutes: 12,
      durationLabel: '12 phút',
      targetLength: '5 câu (~100 từ)',
      tasks: 'Topic sentence → Ý 1 (Point + Explain + Result) → Ý 2 (Point + Explain + Example).',
    },
    {
      step: 4,
      title: 'Conclusion & Rà lỗi',
      minutes: 6,
      durationLabel: '5–6 phút',
      targetLength: '1–2 câu (~30 từ)',
      tasks: 'Tóm tắt 2 ý chính bằng từ khác (KHÔNG thêm ý mới). Dành 3 phút cuối soát lỗi.',
    },
  ],

  last3MinChecks: [
    {
      id: 'chk-uncountable',
      title: 'Danh từ không đếm được',
      detail:
        'water là uncountable → KHÔNG viết "a clean water", "many waters" (dùng clean water, a large amount of water, water sources).',
    },
    {
      id: 'chk-comma-splice',
      title: 'Câu cụt & dấu phẩy',
      detail:
        'Không ghép 2 mệnh đề độc lập chỉ bằng dấu phẩy. Nối bằng which, so, because hoặc tách thành 2 câu.',
    },
    {
      id: 'chk-task-response',
      title: 'Đủ yêu cầu đề',
      detail:
        'Đề hỏi Causes AND Solutions phải trả lời cả 2; đề hỏi Your Opinion phải nêu rõ quan điểm ở Mở bài và Kết bài.',
    },
  ],

  modelEssayPrompt:
    'In many parts of the world, millions of people still do not have access to clean water. What are the main causes of this problem, and what measures can be taken to solve it?',
  modelEssayTargetWords: 268,
  modelEssayParagraphs: [
    {
      id: 'p-intro',
      label: 'Introduction',
      tokens: [
        { text: 'In many parts of the world,', type: 'structure', structureId: 'str-1' },
        { text: ' ', type: 'plain' },
        {
          text: 'limited access to clean water',
          type: 'vocab',
          vocabId: 'limited-access-clean-water',
          clozeId: 'cz-1',
        },
        { text: ' has become a serious concern. ', type: 'plain' },
        { text: 'This essay will discuss', type: 'structure', structureId: 'str-2' },
        {
          text: ' the main causes of this growing problem and suggest practical solutions that both governments and individuals can take.',
          type: 'plain',
        },
      ],
    },
    {
      id: 'p-body1',
      label: 'Body 1 (Causes)',
      tokens: [
        { text: 'There are several major reasons why', type: 'structure', structureId: 'str-4' },
        { text: ' millions of people still lack ', type: 'plain' },
        {
          text: 'safe drinking water',
          type: 'vocab',
          vocabId: 'safe-drinking-water',
          clozeId: 'cz-2',
        },
        { text: '. ', type: 'plain' },
        { text: 'First,', type: 'structure' },
        { text: ' human activities heavily ', type: 'plain' },
        {
          text: 'contaminate natural water sources',
          type: 'vocab',
          vocabId: 'contaminate-pollute-water-sources',
          clozeId: 'cz-3',
        },
        { text: '. Many factories dump ', type: 'plain' },
        {
          text: 'industrial waste',
          type: 'vocab',
          vocabId: 'industrial-waste',
          clozeId: 'cz-4',
        },
        { text: ' directly into nearby rivers to cut treatment costs, ', type: 'plain' },
        { text: 'while', type: 'structure' },
        { text: ' farmers overuse ', type: 'plain' },
        {
          text: 'chemical fertilizers and pesticides',
          type: 'vocab',
          vocabId: 'chemical-fertilizers-pesticides',
          clozeId: 'cz-5',
        },
        { text: ' that slowly pollute underground water. ', type: 'plain' },
        { text: 'Second,', type: 'structure' },
        { text: ' ', type: 'plain' },
        {
          text: 'outdated infrastructure',
          type: 'vocab',
          vocabId: 'outdated-poor-infrastructure',
          clozeId: 'cz-6',
        },
        { text: ' is a serious issue in many ', type: 'plain' },
        {
          text: 'developing countries',
          type: 'vocab',
          vocabId: 'developing-countries',
        },
        { text: '. ', type: 'plain' },
        { text: 'For example,', type: 'structure', structureId: 'str-11' },
        { text: ' old pipes break and leak easily, and numerous ', type: 'plain' },
        {
          text: 'rural and remote areas',
          type: 'vocab',
          vocabId: 'rural-remote-areas',
        },
        { text: ' still lack modern facilities to filter water before daily use, ', type: 'plain' },
        { text: 'which leads to', type: 'structure', structureId: 'str-6' },
        { text: ' dangerous ', type: 'plain' },
        {
          text: 'waterborne diseases',
          type: 'vocab',
          vocabId: 'waterborne-diseases',
          clozeId: 'cz-7',
        },
        { text: ' and ', type: 'plain' },
        {
          text: 'lowers the quality of life',
          type: 'vocab',
          vocabId: 'lower-quality-of-life',
        },
        { text: '.', type: 'plain' },
      ],
    },
    {
      id: 'p-body2',
      label: 'Body 2 (Solutions)',
      tokens: [
        { text: 'To tackle this issue effectively,', type: 'structure', structureId: 'str-5' },
        {
          text: ' both authorities and citizens need to work together. One practical way is for governments to ',
          type: 'plain',
        },
        {
          text: 'upgrade water supply systems',
          type: 'vocab',
          vocabId: 'upgrade-water-supply-systems',
          clozeId: 'cz-8',
        },
        { text: ' and invest in ', type: 'plain' },
        {
          text: 'water treatment plants',
          type: 'vocab',
          vocabId: 'water-treatment-plants',
        },
        { text: '. ', type: 'plain' },
        { text: 'Although', type: 'structure', structureId: 'str-9' },
        {
          text: ' building these facilities is expensive, it protects public health in the long term. ',
          type: 'plain',
        },
        { text: 'In addition,', type: 'structure' },
        { text: ' authorities must ', type: 'plain' },
        {
          text: 'enforce strict laws',
          type: 'vocab',
          vocabId: 'enforce-strict-laws',
          clozeId: 'cz-9',
        },
        { text: ' and ', type: 'plain' },
        {
          text: 'impose heavy fines on',
          type: 'vocab',
          vocabId: 'impose-heavy-fines-on',
        },
        { text: ' companies that release ', type: 'plain' },
        {
          text: 'untreated sewage',
          type: 'vocab',
          vocabId: 'untreated-sewage',
          clozeId: 'cz-10',
        },
        { text: ' or chemical waste. ', type: 'plain' },
        { text: 'On an individual level,', type: 'structure' },
        { text: ' people can help ', type: 'plain' },
        {
          text: 'conserve water',
          type: 'vocab',
          vocabId: 'save-conserve-water',
        },
        { text: ' through simple daily habits, such as fixing leaking taps and ', type: 'plain' },
        {
          text: 'collecting rainwater',
          type: 'vocab',
          vocabId: 'collect-rainwater',
        },
        { text: ' for gardening. Schools should also ', type: 'plain' },
        {
          text: 'raise public awareness',
          type: 'vocab',
          vocabId: 'raise-public-awareness',
        },
        { text: ' so that future generations do not ', type: 'plain' },
        {
          text: 'take water for granted',
          type: 'vocab',
          vocabId: 'take-water-for-granted',
          clozeId: 'cz-11',
        },
        { text: '.', type: 'plain' },
      ],
    },
    {
      id: 'p-conclusion',
      label: 'Conclusion',
      tokens: [
        { text: 'In conclusion,', type: 'structure', structureId: 'str-12' },
        {
          text: ' clean water shortages are caused mainly by severe pollution and poor infrastructure. ',
          type: 'plain',
        },
        { text: 'Therefore,', type: 'structure' },
        {
          text: ' strong government action combined with daily conservation habits is essential to ensure an ',
          type: 'plain',
        },
        {
          text: 'adequate water supply',
          type: 'vocab',
          vocabId: 'adequate-water-supply',
          clozeId: 'cz-12',
        },
        { text: ' for everyone.', type: 'plain' },
      ],
    },
  ],

  cambridgeNote:
    'Các tập đề Cambridge IELTS Academic chính thức (đặc biệt giai đoạn gần đây) hầu như không đặt trực tiếp tiêu đề "Access to clean water" mà chỉ chạm tới mảng rộng hơn như nông nghiệp, lương thực hay ô nhiễm. Vì vậy, 8 đề bên dưới tổng hợp các đề chuẩn format Cambridge & dạng đề thi thật (Actual Tests) hay được các trung tâm dùng nhất cho chủ đề nước sạch — phủ đủ mọi dạng câu hỏi, không gán số sách/Test Cambridge chưa xác minh.',

  essayTypeSummaries: [
    {
      id: 'agree-disagree',
      name: 'Agree / Disagree',
      shortGuide: 'Nêu rõ quan điểm ngay từ Mở bài (nên chọn Partly agree hoặc rõ 1 phía).',
    },
    {
      id: 'causes-solutions',
      name: 'Causes & Solutions',
      shortGuide: 'Body 1: 2 nguyên nhân. Body 2: 2 giải pháp tương ứng.',
    },
    {
      id: 'discuss-both',
      name: 'Discuss Both Views',
      shortGuide: 'Body 1: quan điểm A. Body 2: quan điểm B + nêu rõ ý mình.',
    },
    {
      id: 'problems-solutions',
      name: 'Problems & Solutions',
      shortGuide: 'Body 1: 2 hệ quả xấu. Body 2: 2 giải pháp xử lý thực tế.',
    },
    {
      id: 'two-part',
      name: 'Two-Part Question',
      shortGuide: 'Trả lời đủ cả 2 câu hỏi trực tiếp (Body 1 = câu 1, Body 2 = câu 2).',
    },
  ],

  examPrompts: [
    {
      id: 'prompt-1',
      number: 1,
      essayType: 'agree-disagree',
      essayTypeLabel: 'AGREE / DISAGREE (Miễn phí hay thu phí)',
      shortTitle: 'Miễn phí hay thu phí',
      priorityLabel: 'ƯU TIÊN SỐ 1 • RẤT DỄ RA',
      priorityTier: 'top',
      promptEn:
        'Access to clean water is a basic human right. Therefore, every home should have a water supply that is provided free of charge. Do you agree or disagree?',
      strategy:
        'Nên chọn Partly agree — Trong Mở bài nói rõ: miễn phí phần sinh hoạt cơ bản, nhưng thu phí nếu dùng vượt mức.',
      body1:
        'Lý do cần miễn phí định mức cơ bản — (1) Nước là nhu cầu sống còn; (2) Nếu thu phí cao, hộ nghèo dùng nước bẩn → bùng phát bệnh lây qua nước, tốn tiền y tế công.',
      body2:
        'Lý do vẫn cần thu phí hợp lý phần vượt mức — (1) Tránh tâm lý ỷ lại, lãng phí nước; (2) Tạo ngân sách xây nhà máy xử lý và sửa đường ống cũ.',
      recommendedVocab: [
        'a basic human right',
        'adequate water supply',
        'take water for granted',
        'water treatment plants',
        'provide free water for basic needs',
      ],
      vocabIds: [
        'basic-human-right',
        'adequate-water-supply',
        'take-water-for-granted',
        'water-treatment-plants',
        'provide-free-water-basic-needs',
      ],
    },
    {
      id: 'prompt-2',
      number: 2,
      essayType: 'causes-solutions',
      essayTypeLabel: 'CAUSES & SOLUTIONS (Nguyên nhân & Giải pháp)',
      shortTitle: 'Nguyên nhân & Giải pháp',
      priorityLabel: 'ƯU TIÊN SỐ 1 • XEM BÀI MẪU',
      priorityTier: 'top',
      promptEn:
        'In many parts of the world, millions of people still lack access to safe drinking water. What are the main causes of this problem, and what solutions can be suggested?',
      strategy:
        'Trả lời thẳng 2 vế — Bài mẫu hoàn chỉnh 268 từ ở tab Bài mẫu khớp trực tiếp dạng đề này — học thuộc khung câu!',
      body1:
        '2 nguyên nhân — (1) Ô nhiễm từ chất thải công nghiệp & hóa chất nông nghiệp; (2) Hạ tầng ống nước cũ rò rỉ và thiếu nhà máy lọc ở nước đang phát triển.',
      body2:
        '2 giải pháp — Chính phủ nâng cấp hạ tầng + siết luật phạt nặng xả thải; Cá nhân tiết kiệm nước hàng ngày, hứng nước mưa & nâng cao nhận thức.',
      recommendedVocab: [
        'contaminate water sources',
        'industrial waste',
        'outdated infrastructure',
        'enforce strict laws',
        'impose heavy fines on',
      ],
      vocabIds: [
        'contaminate-pollute-water-sources',
        'industrial-waste',
        'outdated-poor-infrastructure',
        'enforce-strict-laws',
        'impose-heavy-fines-on',
      ],
    },
    {
      id: 'prompt-3',
      number: 3,
      essayType: 'discuss-both',
      essayTypeLabel: 'DISCUSS BOTH VIEWS + OPINION (Miễn phí vs. Trả phí)',
      shortTitle: 'Miễn phí vs. Trả phí',
      priorityLabel: 'RẤT PHỔ BIẾN',
      priorityTier: 'high',
      promptEn:
        'Some people believe that clean water should be free for everyone, while others argue that people should pay for the water they use to prevent waste. Discuss both views and give your own opinion.',
      strategy:
        'Nên chọn hướng cân bằng — Trình bày khách quan cả 2 phía ở Body 1 & Body 2; chốt quan điểm mô hình giá bậc thang ở Mở & Kết bài.',
      body1:
        'Quan điểm miễn phí — Nước là quyền cơ bản; giúp gia đình thu nhập thấp và vùng nông thôn không phải dùng nguồn nước ô nhiễm, bảo vệ sức khỏe cộng đồng.',
      body2:
        'Quan điểm trả tiền (+ ý kiến bản thân) — Miễn phí dễ gây lãng phí và thiếu kinh phí bảo trì hệ thống → Tốt nhất là miễn phí mức tối thiểu, thu phí lũy tiến nếu dùng nhiều.',
      recommendedVocab: [
        'a basic human right',
        'safe drinking water',
        'charge a reasonable fee',
        'conserve water',
        'upgrade water supply systems',
      ],
      vocabIds: [
        'basic-human-right',
        'safe-drinking-water',
        'charge-reasonable-fee',
        'save-conserve-water',
        'upgrade-water-supply-systems',
      ],
    },
    {
      id: 'prompt-4',
      number: 4,
      essayType: 'problems-solutions',
      essayTypeLabel: 'PROBLEMS & SOLUTIONS (Hệ quả & Giải pháp)',
      shortTitle: 'Hệ quả & Giải pháp',
      priorityLabel: 'RẤT PHỔ BIẾN',
      priorityTier: 'high',
      promptEn:
        'Limited access to clean water and poor sanitation remain serious problems in many developing countries. What problems does this cause for individuals and society, and what measures can be taken to solve them?',
      strategy:
        'Chia rõ cá nhân & xã hội — Body 1 nêu 2 hậu quả (sức khỏe + học tập/kinh tế); Body 2 đưa 2 giải pháp thực tế.',
      body1:
        'Hậu quả — (1) Bệnh đường nước đe dọa trẻ em, gây quá tải bệnh viện; (2) Trẻ em/phụ nữ mất nhiều giờ đi lấy nước → bỏ học; thiếu nước tưới làm giảm năng suất, chậm phát triển kinh tế.',
      body2:
        'Giải pháp — (1) Chính phủ xây nhà máy lọc & mở rộng ống dẫn tới vùng xa; (2) Nước giàu viện trợ tài chính/kỹ thuật và giáo dục cộng đồng giữ vệ sinh nguồn nước.',
      recommendedVocab: [
        'waterborne diseases',
        'pose a threat to public health',
        'spend hours collecting water',
        'reduce crop yields',
        'offer financial aid',
      ],
      vocabIds: [
        'waterborne-diseases',
        'pose-threat-public-health',
        'spend-hours-collecting-water',
        'reduce-crop-yields',
        'offer-financial-aid-tech-support',
      ],
    },
    {
      id: 'prompt-5',
      number: 5,
      essayType: 'discuss-both',
      essayTypeLabel: 'DISCUSS BOTH VIEWS (Chính phủ vs. Quốc tế)',
      shortTitle: 'Chính phủ vs. Quốc tế',
      priorityLabel: 'PHỔ BIẾN • GÓC NHÌN RỘNG',
      priorityTier: 'medium',
      promptEn:
        'Some people think that providing clean water is mainly the responsibility of national governments, while others believe international organizations and wealthy nations should do more to help. Discuss both views and give your own opinion.',
      strategy:
        'Chính phủ chính + Quốc tế phụ — Mở bài khẳng định: chính phủ trong nước chịu trách nhiệm chính, nhưng viện trợ quốc tế rất cần cho nước nghèo.',
      body1:
        'Trách nhiệm chính phủ nội địa — Quản lý trực tiếp hệ thống đường ống, nắm luật pháp để xử phạt nhà máy xả thải bẩn và quy hoạch ngân sách công bền vững lâu dài.',
      body2:
        'Vai trò quốc tế & nước giàu — Nước đang phát triển thiếu vốn và công nghệ lọc; tổ chức quốc tế/nước giàu có thể viện trợ tài chính, xây giếng sạch và chuyển giao kỹ thuật.',
      recommendedVocab: [
        'developing countries',
        'enforce strict laws',
        'offer financial aid',
        'water treatment plants',
        'rural and remote areas',
      ],
      vocabIds: [
        'developing-countries',
        'enforce-strict-laws',
        'offer-financial-aid-tech-support',
        'water-treatment-plants',
        'rural-remote-areas',
      ],
    },
    {
      id: 'prompt-6',
      number: 6,
      essayType: 'two-part',
      essayTypeLabel: 'TWO-PART QUESTION (Lãng phí vs. Thiếu hụt)',
      shortTitle: 'Lãng phí vs. Thiếu hụt',
      priorityLabel: 'CÂU HỎI KÉP • DỄ BỊ LẠC ĐỀ',
      priorityTier: 'high',
      promptEn:
        'In some countries, people waste large amounts of clean water, while in other regions millions still have no safe drinking water. Why does this happen? How can individuals and governments reduce water waste?',
      strategy:
        'Tách rạch ròi 2 câu hỏi — Chú ý: câu hỏi 2 hỏi về "reduce water waste" (giảm lãng phí) — KHÔNG chỉ nói chung về xây nhà máy lọc!',
      body1:
        'Tại sao có sự đối lập (Why) — (1) Ở nước giàu/đô thị: giá nước rẻ, hạ tầng tốt khiến người dân coi nước là hiển nhiên; (2) Ở vùng khô hạn/nước nghèo: hạn hán kéo dài, hạ tầng kém, ô nhiễm nặng.',
      body2:
        'Cách giảm lãng phí (How) — Cá nhân: tắm nhanh, khóa vòi, sửa rò rỉ, hứng nước mưa tưới cây. Chính phủ: tăng giá nước bậc thang, thay đường ống cũ rò rỉ, tuyên truyền ở trường học.',
      recommendedVocab: [
        'take water for granted',
        'prolonged droughts',
        'outdated pipe systems',
        'collect rainwater',
        'raise public awareness',
      ],
      vocabIds: [
        'take-water-for-granted',
        'prolonged-droughts',
        'outdated-poor-infrastructure',
        'collect-rainwater',
        'raise-public-awareness',
      ],
    },
    {
      id: 'prompt-7',
      number: 7,
      essayType: 'discuss-both',
      essayTypeLabel: 'DISCUSS BOTH VIEWS (Công nghệ vs. Thói quen)',
      shortTitle: 'Công nghệ vs. Thói quen',
      priorityLabel: 'PHỔ BIẾN • DẠNG SO SÁNH',
      priorityTier: 'medium',
      promptEn:
        'Some people believe that modern technology such as water treatment and recycling plants is the best way to solve water shortages, while others think changing people’s daily habits is more effective. Discuss both views and give your own opinion.',
      strategy:
        'Kết hợp cả 2 mới bền vững — Nên chọn: công nghệ giải quyết quy mô lớn, còn thói quen hàng ngày giảm áp lực từ gốc.',
      body1:
        'Vai trò công nghệ — Nhà máy xử lý nước và tái chế nước thải giúp lọc sạch nguồn ô nhiễm nhanh, phục vụ hàng triệu người và đảm bảo nguồn cung ổn định cho đô thị/nhà máy.',
      body2:
        'Vai trò thay đổi thói quen (+ ý kiến) — Công nghệ tốn kém và không đủ nếu ai cũng xả nước bừa bãi → Cần kết hợp thói quen tiết kiệm nước và giáo dục cộng đồng.',
      recommendedVocab: [
        'water treatment plants',
        'recycle wastewater',
        'water shortage',
        'conserve water',
        'raise public awareness',
      ],
      vocabIds: [
        'water-treatment-plants',
        'recycle-wastewater',
        'water-shortage-scarcity',
        'save-conserve-water',
        'raise-public-awareness',
      ],
    },
    {
      id: 'prompt-8',
      number: 8,
      essayType: 'agree-disagree',
      essayTypeLabel: 'AGREE / DISAGREE (Ngân sách: Nhu cầu cơ bản vs. Lĩnh vực khác)',
      shortTitle: 'Ngân sách: Nước vs. Vũ trụ',
      priorityLabel: 'DẠNG GHÉP CHỦ ĐỀ',
      priorityTier: 'medium',
      promptEn:
        'While governments spend large amounts of money on areas such as space exploration, millions of people still lack basic necessities like clean water. To what extent do you agree or disagree that governments should spend money on basic needs first?',
      strategy:
        'Đồng ý phần lớn (Largely agree) — Khẳng định nhu cầu cơ bản phải ưu tiên trước, nhưng vẫn có thể giữ một phần ngân sách nhỏ cho nghiên cứu khoa học.',
      body1:
        'Vì sao ưu tiên nước sạch trước — Nước sạch là quyền cơ bản; thiếu nước gây bệnh tật, giảm năng suất cây trồng và kìm hãm kinh tế. Đầu tư vào hạ tầng nước mang lại lợi ích trực tiếp ngay lập tức.',
      body2:
        'Nhượng bộ nhẹ (cân bằng Band 6.5+) — Các dự án như không gian vẫn có ích về lâu dài (dự báo thời tiết, hạn hán) nhưng chỉ nên trích phần ngân sách vừa phải sau khi đảm bảo nhu cầu thiết yếu.',
      recommendedVocab: [
        'a basic human right',
        'safe drinking water',
        'lower the quality of life',
        'hold back economic development',
        'prolonged droughts',
      ],
      vocabIds: [
        'basic-human-right',
        'safe-drinking-water',
        'lower-quality-of-life',
        'hold-back-economic-development',
        'prolonged-droughts',
      ],
    },
  ],

  quickPickRows: [
    {
      id: 'qp-1',
      keywords: 'free of charge / pay for water',
      essayType: 'Agree–Disagree / Discuss',
      targetSummary: 'Phần 3D (Bảng miễn phí vs. thu phí) + Đề 1 & Đề 3',
      actionTab: 'ideas',
      subTab: 'debate',
      essayTypeFilter: 'agree-disagree',
    },
    {
      id: 'qp-2',
      keywords: 'why / causes / reasons + solve',
      essayType: 'Causes & Solutions',
      targetSummary: 'Phần 3A + 3C + Bài mẫu hoàn chỉnh 268 từ (Đề 2)',
      actionTab: 'essay',
      subTab: 'model',
      essayTypeFilter: 'causes-solutions',
    },
    {
      id: 'qp-3',
      keywords: 'problems / effects + measures',
      essayType: 'Problems & Solutions',
      targetSummary: 'Phần 3B (3 hệ quả) + 3C (Giải pháp) + Đề 4',
      actionTab: 'ideas',
      subTab: 'effects',
      essayTypeFilter: 'problems-solutions',
    },
    {
      id: 'qp-4',
      keywords: 'government vs. individual / waste',
      essayType: 'Discuss / Two-Part Question',
      targetSummary: 'Phần 3C + 3D (Dạng 2) + Đề 5, 6 & 7',
      actionTab: 'practice',
      subTab: 'prompts',
      essayTypeFilter: 'two-part',
    },
  ],

  warmupTasks: [
    {
      id: 'warmup-1',
      promptId: 'prompt-1',
      title: 'Khởi động nhanh Đề 1 (Miễn phí vs. Thu phí)',
      instruction:
        'Viết nhanh 2 câu Mở bài (1 câu Paraphrase + 1 câu Thesis Statement) theo hướng Partly agree dựa vào khung Mở bài số 1 & số 3.',
      targetStructureIds: ['str-1', 'str-3'],
    },
    {
      id: 'warmup-6',
      promptId: 'prompt-6',
      title: 'Khởi động nhanh Đề 6 (Lãng phí vs. Thiếu nước)',
      instruction:
        'Viết nhanh 2 câu Mở bài (1 câu Paraphrase + 1 câu Thesis Statement) trả lời tách bạch câu hỏi Why và How giảm lãng phí nước.',
      targetStructureIds: ['str-1', 'str-2'],
    },
  ],
};

export const vocabById = new Map(cleanWaterTopic.vocabItems.map((item) => [item.id, item]));

export const structureById = new Map(
  cleanWaterTopic.sentenceStructures.map((item) => [item.id, item])
);
