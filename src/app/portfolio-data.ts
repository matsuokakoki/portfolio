const nigeyoInnovatorUrl = "https://jphacks.com/2026/result/innovator/#:~:text=nigeyo%20(ng_2610%3AWoS)";

export const profile = {
  name: "松岡功樹(Koki Matsuoka)",
  university: "Nagoya University",
  github: "https://github.com/matsuokakoki",
  linkedin: "https://www.linkedin.com/in/koki-matsuoka-nagoya-japan/",
};

export const content = {
  ja: {
    nav: [
      "About",
      "Education",
      "Experience",
      "Projects",
      "International",
      "Activities",
      "Skills",
      "Awards",
      "Contact",
    ],
    badge: "Computer Science Student / Software Developer",
    heroTitle: "幅広い好奇心、学習意欲、国際性",
    heroLead:
      "名古屋大学で情報学を学びながら、Web開発、インフラ、AI、国際交流など幅広い分野に取り組んでいます。新しいことを学び、実用性のあるシステムを作り、改善し続けることを大切にしています。",
    primaryCta: "Experienceを見る",
    secondaryCta: "Contact",
    location: "Japan / Aichi",
    status: "Open to internships and global opportunities",

    aboutTitle: "About",
    aboutText:
      "幅広い分野への好奇心を大切にし、Web開発、バックエンド、インフラ、AI、英語でのコミュニケーションを実践を通して学んでいます。現在は、AIエージェントや大規模言語モデルの評価に加え、コンピュータサイエンスと経済・社会の接点にも関心を持っています。技術的な専門性を軸に、国際的な視野と多様な分野への理解を深め、異なる背景を持つ人々と協働しながら価値を生み出せる人材を目指しています。",
educationTitle: "Education",
education: {
  school: "名古屋大学",
  period: "2024年4月 – 2028年3月卒業予定",
  degree: "情報学部 コンピュータ科学科 学士課程",
  location: "愛知県名古屋市",
},

    features: [
      {
        num: "01",
        title: "Broad Curiosity",
        body: "分野を限定せず、興味を持ったことを深く知ろうとする",
      },
      {
        num: "02",
        title: "Love of Learning",
        body: "新しい知識や技術を学び続け、成長につなげる",
      },
      {
        num: "03",
        title: "Global Perspective",
        body: "英語と異文化交流を通して視野を広げる",
      },
      {
        num: "04",
        title: "Drive to Act",
        body: "関心を持ったことにまず挑戦し、経験から学ぶ",
      },
    ],

    experienceTitle: "Technical Experience",
    experiences: [
      {
    role: "NUOCW Web運用スタッフ",
    org: "名古屋大学 / サーバーサイド班",
        siteUrl: "https://ocw.nagoya-u.jp/",
        photo: "nuocw-homepage.png",
        period: "2025年 – 現在",
        points: [
          "約8名のサーバーサイド班で継続運用中のOpenCourseWareのバックエンド・インフラを保守・改善し、コードレビューやチーム全体のタスク管理を担当",
          "後輩の進捗支援や新人向け技術研修を実施し、既存システムの技術的負債の整理・改善にも取り組む",
          "Go・Gin・Dockerを活用したアップロードシステムの開発や、開発環境へのAIコーディングツールの導入など、開発・運用環境の継続的な改善にも取り組んでいます。",
        ],
        tags: ["Backend", "Infrastructure", "Go", "Gin", "Docker"],
      },
      {
    role: "出席管理システム開発",
    org: "個人塾",
    period: "2024年 – 現在",
        points: [
          "勤務先の学習塾で既存の出席管理方法に課題を感じ、業務のデジタル化を自ら提案。講師や関係者への説明・調整から、システムの設計、開発、導入までを一貫して担当し、紙による出席管理からWebシステムを用いた運用へ移行しました。",
          "Webベースの出席・生徒管理システムをゼロから一人で設計・開発し、1年以上継続運用",
          "出席管理と事務作業のデジタル化により業務効率を改善",
          "データベース設計、フロントエンド、バックエンドロジックを含むフルスタック実装を担当",
          "現在、60人以上の生徒・講師が毎日利用",
        ],
        tags: ["Full Stack", "JavaScript", "Firebase", "Firestore", "Production"],
        slideDeck: "attendance" as const,
      },
      {
        role: "Software Engineer Intern / インフラ",
        photo: "line-yahoo.jpg",
        org: "LINEヤフー株式会社",
        period: "2026年8月 – 2026年9月",
        points: [
          "大規模サービスの運用を支えるObservability・ログ基盤チームに所属。",
          "Splunkを活用した監査ログ分析ダッシュボードを設計・実装し、検索・集計処理の改善に取り組みました。",
          "SPLによる検索処理の最適化、AIを活用した運用支援の技術検証、インフラ構成の改善案の比較・評価を実施しました。",
          "GitHubを用いたコードレビューやScrumによるチーム開発を経験しました。",
        ],
        tags: ["Observability", "Splunk", "SPL", "Infrastructure", "Scrum"],
      },
      {
        role: "AI開発インターン",
        org: "OneStruction株式会社",
        period: "2026年〜現在",
        links: [{"url": "https://zenn.dev/onestruction/articles/70daae53d48f02", "label": "Zenn技術記事 — IFC/BIM向けGemma 3の追加学習"}, {"url": "https://ai.onestruction.com/leaderboard/ja/", "label": "Construction AI Leaderboard"}],
        points: [
          "建築・建設分野の複数のベンチマークを用いたLLM評価基盤とリーダーボードの開発に従事。",
          "GPU計算環境を活用し、商用モデルとオープンウェイトモデルの性能比較・評価を実施しました。",
          "推論設定、量子化形式、評価コスト、モデルごとの評価結果を分析し、モデル自体の能力と評価システム側の問題の切り分けに取り組んでいます。",
          "Gemma 3 1BのLoRAファインチューニングを実施し、評価結果や失敗例を整理・公開しました。",
        ],
        tags: ["Python", "LLM Evaluation", "Leaderboard", "LoRA", "Hugging Face"],
      },
      {
        role: "nigeyo",
        org: "JPHACKS 2026 / Team WoS",
        period: "2026年",
        points: [
          "日本の地震や避難に慣れていない外国人留学生に着目し、言語や文化の違いがあっても、地震直後に取るべき行動を伝えられる方法をチームで考えました。",
          "課題の発見から、ユーザー視点での解決策の立案、開発、発表まで一貫して取り組みました。",
          "全国決勝進出および株式会社TKC賞受賞を経て、2026年12月にTKCシステム開発研究所を訪問し、副賞インターンシップでプロダクトの発表や技術交流を行いました。",
        ],
        links: [{ url: nigeyoInnovatorUrl, label: "JPHACKS公式のInnovator認定結果" }],
        achievements: ["JPHACKS 2026 Innovator認定", "名古屋会場26チーム中、オーディエンス投票2位", "株式会社TKC企業賞受賞", "全国決勝進出（全国17作品の一つ）", "TKCシステム開発研究所での技術交流・副賞インターンシップ参加"],
        photos: ["nigeyo-award.jpg", "nigeyo-stage.jpg"],
        tags: ["Swift", "SwiftUI", "Live Activities", "Hackathon"],
      },
      {
        role: "Hayo",
        org: "THE HACK 2026",
        period: "2026年",
        points: [
          "グループでの待ち合わせで、メンバーの現在地や到着の見通しが分かりにくいという課題に4人チームで取り組みました。",
          "技術選定を主導し、移動中も楽しめる待ち合わせ体験を目指して企画とUX方針の検討に参加しました。",
        ],
        achievements: ["THE HACK 2026 東海ブロック予選4位", "全国大会進出（全国15チームの一つ）", "全国大会での開発・発表"],
        photos: ["hayo-team.jpg", "hayo-award.jpg"],
        tags: ["iOS", "Hackathon", "Location Sharing", "Team Development"],
      },
    ],

    internationalTitle: "International Experience",
    international: [
      {
        title: "Loop2Life",
        org: "ラオスにおける国際社会課題解決プロジェクト",
        period: "2026年7月〜12月｜シンガポール・ラオス",
        metrics: [["SGD 7,500", "チーム活動資金"], ["約60名", "環境教育活動の対象生徒"], ["Top 3", "AUS最終発表選出"], ["TV放映", "ラオス現地メディア"]],
        learningUrl: "https://matsuokakoki.github.io/looptolife/eco-activities/",
        points: [
          "シンガポール国立大学（NUS）が主催するAsian Undergraduate Symposium 2026をきっかけに、多国籍チームでラオスの廃棄物問題に取り組む環境教育プロジェクトを立ち上げました。",
          "約280名が参加する国際プログラムで最終発表の3プロジェクトに選出され、その後の助成金選考で採択10チームの一つとなり、7,500シンガポールドルの活動資金を獲得しました。",
          "2026年12月15日〜19日にラオスのビエンチャンを訪問し、Neerada Secondary School Sibounhueang Campusで約60名の生徒を対象に、廃棄物分別クイズ、グループディスカッション、環境教育の体験活動を実施しました。活動は現地のテレビでも紹介されました。",
          "企画・準備・現地活動に加え、公式Webサイトとラオス語・英語のオンライン教材サイトの開発・運用を担当しました。教材サイトでは、8種類の活動、動画教材、制作チェックリスト、QRコード、印刷用教材を提供しています。",
        ],
        photos: [
          "loop2life-classroom.jpg",
          "loop2life-waste-sorting-talk.jpg",
          "loop2life-audience.jpg",
          "loop2life-workshop.jpg",
          "loop2life-kit.jpg",
          "loop2life-ecobrick-guide.jpg",
        ],
        siteUrl: "https://matsuokakoki.github.io/looptolife/",
        repoUrl: "https://github.com/matsuokakoki/looptolife",
      },
      {
        title: "Asian Undergraduate Symposium",
        photos: ["aus-event.jpg", "aus-presentation.jpg"],
        org: "National University of Singapore",
        period: "2026",
        points: [
          "多国籍チームのプロジェクトが、最終発表に進んだ3プロジェクトの1つに選出",
        ],
      },
      {
        title: "University of Oregon Short-term Study",
        org: "United States",
        period: "Feb 2025 – Mar 2025",
        points: [
          "5週間の短期研修に参加",
          "ディスカッション型授業や研究室訪問を経験",
          "教員と英語で交流し、アメリカの学術環境について理解を深めた",
        ],
      },
      {
        title: "NUS Student Support Staff",
        photos: ["nus-welcome-2025.jpg", "nus-welcome-2026.jpg"],
        org: "Nagoya University",
        period: "2025, 2026",
        points: [
          "2025年と2026年に、名古屋大学でシンガポール国立大学（NUS）の学生の受け入れをサポート",
          "2025年は2週間の名古屋滞在をサポートし、終日のワークショップにも参加",
        ],
      },
      {
        title: "International Exchange Circle ACE",
        org: "Nagoya University",
        period: "2024 – Present",
        role: "イベント企画・運営リーダー",
        metrics: [["約30人", "改善前"], ["100人超", "改善後"]],
        points: [
          "1年間、4名の毎週のミーティング運営・イベント企画チームの一員として、国際交流イベントの企画、交流設計、司会進行、運営改善を主導しました。",
          "初参加者や留学生が交流しやすい環境を作るため、日英両言語での進行、英語スライドの作成、グループ編成や交流企画の改善を行いました。",
          "イベント参加者数を約30名から100名以上へ拡大し、留学生の割合も約半数まで増加。その規模を約半年間維持しました。",
          "参加者の増加に伴う2教室での同時運営や、大規模交流イベントの企画・運営にも取り組みました。",
        ],
      },
    ],

    activitiesTitle: "Activities",
activities: [
  {
    title: "大阪・関西万博 ボランティア",
    photo: "expo-volunteer.jpg",
    period: "2025年9月",
    body: "大規模な国際イベントの運営を通して、多様な来場者とのコミュニケーションを経験しました。",
  },
  {
    title: "SusHi Tech Tokyo 2026 ボランティア",
    period: "2026年4月",
    body: "東京で開催された国際的なイノベーションイベントの運営を支援し、スタートアップやグローバルIT企業への関心を深めました。",
  },
],

    skillsTitle: "Skills",
skillGroups: [
  {
    name: "プログラミング言語",
    skills: ["Python", "Go", "C++", "C", "JavaScript", "TypeScript"],
  },
  {
    name: "Web開発",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    name: "インフラ / バックエンド",
    skills: ["Linux", "Docker", "Git / GitHub", "Ansible", "REST API", "Firebase / Firestore", "PostgreSQL / PostGIS", "SQLite"],
  },
  {
    name: "AI / ML",
    skills: ["Hugging Face", "vLLM", "LoRA / PEFT", "RAG", "Embeddings"],
  },
  {
    name: "コミュニケーション",
    skills: ["日本語", "英語", "異文化コミュニケーション"],
  },
],

    awardsTitle: "Awards & Qualifications",
    awards: [
      { title: "Loop2Life — プロジェクト助成金", period: "2026年", body: "助成金採択10チームの一つに選出され、SGD 7,500の活動資金を獲得。" },
      { title: "Asian Undergraduate Symposium — 最終発表選出", period: "2026年", body: "最終発表に進んだ3プロジェクトの一つに選出。" },
      { title: "JPHACKS 2026 — nigeyo（Team WoS）", period: "2026年", body: "全国決勝進出、Innovator認定、株式会社TKC賞。名古屋会場26チーム中、オーディエンス投票2位。", url: nigeyoInnovatorUrl },
      { title: "THE HACK 2026 — Hayo", period: "2026年", body: "東海ブロック予選4位。全国15チームの一つとして本選に進出し、開発・発表。" },
      { title: "第4回IIBC大学生英語スピーチコンテスト", period: "2026年1月", body: "予選で119作品中、上位30作品に選出。" },
      { title: "大学生 空き家活用アイデアコンテスト", period: "2024年11月", body: "閉店予定のコンビニを宿泊施設として活用する地域活性化案で上位5作品に入賞。賞金1万円。" },
      { title: "応用情報技術者試験 合格", period: "2025年", body: "セキュリティ、ネットワーク、データベース、ソフトウェア開発などの実践的なIT知識を証明する国家試験に合格しました。" },
      { title: "TOEFL iBT", period: "2026年", body: "スコア: 93" },
      { title: "TOEIC Listening & Reading", period: "2026年", body: "スコア: 935" },
      { title: "英検準1級", period: "", body: "実用英語技能検定 準1級に合格。" },
    ],

    contactTitle: "Contact",
    contactLead:
      "Contact me here",
    emailLabel: "Email",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },

  en: {
    nav: [
      "About",
      "Education",
      "Experience",
      "Projects",
      "International",
      "Activities",
      "Skills",
      "Awards",
      "Contact",
    ],
    badge: "Computer Science Student / Software Developer",
    heroTitle: "Broad Curiosity, Eagerness to Learn, Global Mindset",
    heroLead:
      "I study informatics at Nagoya University and explore a wide range of fields, including web development, infrastructure, AI, and international exchange. I value learning new things, building useful systems, and improving them continuously.",
    primaryCta: "View Experience",
    secondaryCta: "Contact",
    location: "Japan / Aichi",
    status: "Open to internships and global opportunities",

    aboutTitle: "About",
    aboutText:
      "I learn web development, backend systems, infrastructure, AI, and English communication through hands-on work and curiosity across fields. I am interested in AI agents, large language model evaluation, and how computer science connects with economics and society. I aim to build technical expertise, broaden my international perspective, and work with people from different backgrounds to create value.",

    educationTitle: "Education",
    education: {
      school: "Nagoya University",
      period: "Apr 2024 – Expected Mar 2028",
      degree: "B.S. in Computer Science, School of Informatics",
      location: "Nagoya, Japan",
    },

    features: [
      {
        num: "01",
        title: "Broad Curiosity",
        body: "Exploring new subjects deeply without limiting myself to a single field",
      },
      {
        num: "02",
        title: "Love of Learning",
        body: "Continuously learning new knowledge and technologies to grow",
      },
      {
        num: "03",
        title: "Global Perspective",
        body: "Broadening my perspective through English and cross-cultural exchange",
      },
      {
        num: "04",
        title: "Drive to Act",
        body: "Taking on new challenges and learning through experience",
      },
    ],

    experienceTitle: "Technical Experience",
    experiences: [
      {
        role: "NUOCW Web Operations Staff",
        org: "Nagoya University / Server-side Team",
        siteUrl: "https://ocw.nagoya-u.jp/",
        photo: "nuocw-homepage.png",
        period: "2025 – Present",
        points: [
          "Maintain the OpenCourseWare backend and infrastructure in an approximately eight-member server-side team, contributing to code reviews and team-wide task management",
          "Mentor junior members, track their progress, conduct technical onboarding sessions, and address technical debt in existing systems",
          "I also develop an upload system using Go, Gin, and Docker and introduce AI coding tools to improve our development and operations workflows.",
        ],
        tags: ["Backend", "Infrastructure", "Go", "Gin", "Docker"],
      },
      {
        role: "Student Attendance Management System Development",
        org: "Private Tutoring School",
        period: "2024 – Present",
        points: [
          "I identified problems with paper attendance tracking at the tutoring school where I worked and proposed moving it online. I coordinated with instructors and other stakeholders, then designed, built, and introduced the web system that replaced paper attendance.",
          "Solely designed and developed a web-based attendance and student-management system from scratch, and have maintained it for more than one year",
          "Improved operational efficiency by digitizing attendance tracking and administrative workflows",
          "Managed the full-stack implementation, including database design, frontend development, and backend logic",
          "The system is now used daily by more than 60 students and instructors",
        ],
        tags: ["Full Stack", "JavaScript", "Firebase", "Firestore", "Production"],
        slideDeck: "attendance" as const,
      },
      {
        role: "Software Engineer Intern, Infrastructure",
        photo: "line-yahoo.jpg",
        org: "LINE Yahoo Corporation",
        period: "Aug 2026 – Sep 2026",
        points: [
          "Joined the observability and logging platform team supporting large-scale services.",
          "Designed and implemented a Splunk dashboard for audit log analysis and improved search and aggregation workflows.",
          "Optimized queries in SPL, evaluated AI for operations support, and compared infrastructure improvement options.",
          "Participated in GitHub code reviews and worked in a Scrum team.",
        ],
        tags: ["Observability", "Splunk", "SPL", "Infrastructure", "Scrum"],
      },
      {
        role: "AI Development Intern",
        org: "OneStruction Inc.",
        period: "2026 – Present",
        links: [{"url": "https://zenn.dev/onestruction/articles/70daae53d48f02", "label": "Zenn article on fine-tuning Gemma 3 for IFC/BIM"}, {"url": "https://ai.onestruction.com/leaderboard/ja/", "label": "Construction AI Leaderboard"}],
        points: [
          "Develop an LLM evaluation platform and leaderboard using benchmarks for architecture and construction.",
          "Use GPU computing environments to evaluate and compare commercial and open-weight models.",
          "Analyze inference settings, quantization formats, evaluation costs, and results to distinguish model limitations from evaluation system issues.",
          "Fine-tuned Gemma 3 1B with LoRA and published evaluation results and failure cases.",
        ],
        tags: ["Python", "LLM Evaluation", "Leaderboard", "LoRA", "Hugging Face"],
      },
      {
        role: "nigeyo",
        org: "JPHACKS 2026 / Team WoS",
        period: "2026",
        points: [
          "Our team focused on international students unfamiliar with earthquake evacuation in Japan and explored how to communicate what to do immediately after an earthquake across language and cultural barriers.",
          "I contributed throughout the project, from identifying the problem and designing around users’ needs to development and presentation.",
          "After reaching the national finals and receiving the TKC Corporation Award, I visited the TKC Systems Development Research Institute in December 2026 to present nigeyo and exchange technical ideas as part of the prize internship.",
        ],
        links: [{ url: nigeyoInnovatorUrl, label: "Official JPHACKS Innovator results" }],
        achievements: ["JPHACKS 2026 Innovator recognition", "Second in the audience vote among 26 teams at the Nagoya venue", "TKC Corporation Sponsor Award", "National finalist (one of 17 projects)", "Technical exchange and prize internship at the TKC Systems Development Research Institute"],
        photos: ["nigeyo-award.jpg", "nigeyo-stage.jpg"],
        tags: ["Swift", "SwiftUI", "Live Activities", "Hackathon"],
      },
      {
        role: "Hayo",
        org: "THE HACK 2026",
        period: "2026",
        points: [
          "Our four-person team tackled a common meetup problem: knowing where everyone is and when they might arrive.",
          "I led technology selection and helped shape the product and UX so that taking part would be enjoyable even on the way to the meetup.",
        ],
        achievements: ["Fourth place in the Tokai regional qualifier at THE HACK 2026", "One of 15 teams to advance to the national competition", "Developed and presented at the national competition"],
        photos: ["hayo-team.jpg", "hayo-award.jpg"],
        tags: ["iOS", "Hackathon", "Location Sharing", "Team Development"],
      },
    ],

    internationalTitle: "International Experience",
    international: [
      {
        title: "Loop2Life",
        org: "A cross-cultural project addressing waste in Laos",
        period: "Jul–Dec 2026 | Singapore and Laos",
        metrics: [["SGD 7,500", "Team grant funding"], ["About 60", "Students reached"], ["Top 3", "AUS final presentation"], ["TV coverage", "Local media in Laos"]],
        learningUrl: "https://matsuokakoki.github.io/looptolife/eco-activities/",
        points: [
          "Our multinational team launched an environmental education project on waste in Laos through the Asian Undergraduate Symposium 2026, hosted by the National University of Singapore.",
          "We were one of three projects selected for the final presentation in a program with about 280 participants. We were also one of ten teams selected for a grant, receiving SGD 7,500.",
          "From December 15 to 19, 2026, we visited Vientiane and ran a waste sorting quiz, group discussions, and hands-on environmental activities for about 60 students at Neerada Secondary School Sibounhueang Campus. Local television covered the activities.",
          "Alongside planning, preparation, and fieldwork, I developed and maintained the official website and the Lao and English learning site. It offers eight activities, videos, build checklists, QR codes, and printable materials.",
        ],
        photos: [
          "loop2life-classroom.jpg",
          "loop2life-waste-sorting-talk.jpg",
          "loop2life-audience.jpg",
          "loop2life-workshop.jpg",
          "loop2life-kit.jpg",
          "loop2life-ecobrick-guide.jpg",
        ],
        siteUrl: "https://matsuokakoki.github.io/looptolife/",
        repoUrl: "https://github.com/matsuokakoki/looptolife",
      },
      {
        title: "Asian Undergraduate Symposium",
        photos: ["aus-event.jpg", "aus-presentation.jpg"],
        org: "National University of Singapore",
        period: "2026",
        points: [
          "Our multinational team's project was selected as one of three projects presented at the final stage",
        ],
      },
      {
        title: "University of Oregon Short-term Study",
        org: "United States",
        period: "Feb 2025 – Mar 2025",
        points: [
          "Participated in a five-week study program",
          "Joined discussion-based classes and laboratory visits",
          "Communicated with faculty members and explored academic environments in the U.S.",
        ],
      },
      {
        title: "NUS Student Support Staff",
        photos: ["nus-welcome-2025.jpg", "nus-welcome-2026.jpg"],
        org: "Nagoya University",
        period: "2025, 2026",
        points: [
          "Supported visiting students from the National University of Singapore at Nagoya University in 2025 and 2026",
          "In 2025, supported their two-week stay in Nagoya and joined a full-day workshop",
        ],
      },
      {
        title: "International Exchange Circle ACE",
        org: "Nagoya University",
        period: "2024 – Present",
        role: "Event Planning and Operations Lead",
        metrics: [["About 30", "Attendees before changes"], ["Over 100", "Attendees after changes"]],
        points: [
          "For a year, I served on a four-person team that ran weekly meetings and planned events. I led the planning of international exchange events, designed activities to help participants connect, hosted events, and improved how we ran them.",
          "To help first-time attendees and international students take part, I hosted events in Japanese and English, prepared English slides, and improved how we formed groups and designed activities.",
          "Attendance grew from about 30 to over 100, with international students making up about half of attendees. We sustained that scale for about six months.",
          "As attendance grew, I helped run sessions in two classrooms at once and organize larger exchange events.",
        ],
      },
    ],

    activitiesTitle: "Activities",
    activities: [
      {
        title: "Expo 2025 Osaka Volunteer",
    photo: "expo-volunteer.jpg",
        period: "sep 2025",
        body: "Experienced communication with diverse people through supporting a large international event.",
      },
      {
        title: "SusHi Tech Tokyo 2026 Volunteer",
        period: "Apr 2026",
        body: "Supported the operation of a global innovation conference and gained insights into international IT companies.",
      }
    ],

    skillsTitle: "Skills",
    skillGroups: [
      {
        name: "Programming Languages",
        skills: ["Python", "Go", "C++", "C", "JavaScript", "TypeScript"],
      },
      {
        name: "Web Development",
        skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
      },
      {
        name: "Infrastructure / Backend",
        skills: ["Linux", "Docker", "Git / GitHub", "Ansible", "REST APIs", "Firebase / Firestore", "PostgreSQL / PostGIS", "SQLite"],
      },
      {
        name: "AI / ML",
        skills: ["Hugging Face", "vLLM", "LoRA / PEFT", "RAG", "Embeddings"],
      },
      {
        name: "Communication",
        skills: ["Japanese", "English", "Cross-cultural Communication"],
      },
    ],

    awardsTitle: "Awards & Qualifications",
    awards: [
      { title: "Loop2Life — Project Grant", period: "2026", body: "One of ten funded teams. Awarded SGD 7,500." },
      { title: "Asian Undergraduate Symposium — Final Presentation", period: "2026", body: "One of three projects selected for the final presentation." },
      { title: "JPHACKS 2026 — nigeyo (Team WoS)", period: "2026", body: "National finalist, Innovator recognition, and TKC Corporation Award. Second in the audience vote among 26 teams at the Nagoya venue.", url: nigeyoInnovatorUrl },
      { title: "THE HACK 2026 — Hayo", period: "2026", body: "Fourth in the Tokai qualifier. One of 15 teams at the national round, where we developed and presented." },
      { title: "4th IIBC English Speech Contest for University Students", period: "Jan 2026", body: "Selected among the top 30 of 119 preliminary entries." },
      { title: "University Student Vacant Property Reuse Idea Contest", period: "Nov 2024", body: "Named one of the top five entries for proposing to turn a closing convenience store into lodging to support the local community. Awarded JPY 10,000." },
      { title: "Applied Information Technology Engineer Examination", period: "2025", body: "Passed a national exam that validates practical IT knowledge in security, networks, databases, and software. Japanese name: 応用情報技術者試験." },
      { title: "TOEFL iBT", period: "2026", body: "Score: 93" },
      { title: "TOEIC Listening & Reading", period: "2026", body: "Score: 935" },
      { title: "EIKEN Grade Pre-1", period: "", body: "Passed the EIKEN Grade Pre-1 English proficiency examination." },
    ],

    contactTitle: "Contact",
    contactLead: "Contact me here",
    emailLabel: "Email",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
};


export const projects = [
  {
    name: "Mean-Field MPC for Serverless Workloads",
    photos: ["mpc-results.png"],
    url: "https://github.com/matsuokakoki/mean-field-mpc",
    ja: [
      "需要予測・mean-fieldモデル・有限サーバーのキューシミュレーションを統合し、バースト性のあるサーバーレスワークロード向けキャパシティ制御を評価。Docker Composeで再現可能な実装を公開",
      "高負荷シナリオでは、リソース使用量が同程度の条件で、EWMAベースのMF-MPCが反応型制御よりシミュレーション上のp95待ち時間を56.7%削減。実サービスでの性能を示す結果ではないことも明記",
    ],
    en: [
      "Combined demand forecasting, a mean-field model, and finite-server queue simulation to study capacity control for bursty serverless workloads; published a reproducible Docker Compose setup",
      "In a high-load simulation with comparable resource use, EWMA-based MF-MPC reduced p95 wait time by 56.7% versus reactive control. This does not establish performance on a live Azure service",
    ],
    tags: ["Python", "Gaussian Process", "Queueing", "Docker"],
  },
  {
    name: "Career Form Autofill",
    url: "https://github.com/matsuokakoki/career-form-autofill",
    ja: [
      "応募フォームのHTML属性・ラベル・周辺テキストから入力欄を推定し、保存済みプロフィールの候補を提示するChrome拡張機能を開発",
      "推定の確度をプレビューし、利用者が選んだ項目だけを入力。自動送信は行わず、LLMによる補助判定でもプロフィール値は送信しない設計",
    ],
    en: [
      "Built a Chrome extension that infers application form fields from HTML attributes, labels, and nearby text, then suggests values from a saved profile",
      "Shows confidence-scored suggestions and fills only user-selected fields. It never auto-submits forms or sends profile values to an optional LLM classifier",
    ],
    tags: ["Chrome Extension", "JavaScript", "UX", "Privacy"],
  },
  {
    name: "Extreme Hanafuda",
    url: "https://github.com/matsuokakoki/hanahuda",
    ja: [
      "2人で対戦できる花札Webゲームを開発し、ブラウザで遊べる形で公開",
      "ゲームのルールをFirebaseから独立したTypeScriptの処理に分け、ゲーム進行とFirestoreを使った状態同期を実装",
    ],
    en: [
      "Built and published a playable two-player Hanafuda web game",
      "Separated game rules into a Firebase-independent TypeScript engine and implemented game progression with Firestore-backed state synchronization",
    ],
    tags: ["TypeScript", "React", "Firebase", "Game Development"],
  },
  {
    name: "IFC/BIM LoRA Experiment",
    publicUrl: "https://zenn.dev/onestruction/articles/70daae53d48f02",
    publicLabel: { ja: "技術記事を読む", en: "Read the technical article" },
    url: "https://github.com/matsuokakoki/ifc-bim-llm-finetuning",
    ja: [
      "IFC/BIMに関する質問応答を対象にGemma 3 1BをLoRAで追加学習。学習・評価の手順、測定結果、出力例と失敗ケースを公開",
      "独立した900件で回答損失を評価し、別の50件の生成比較ではROUGE-Lが0.0973から0.1636、BLEUが0.0174から0.0502に変化。これらの指標だけでは事実の正確さを保証できないことも記載",
    ],
    en: [
      "Fine-tuned Gemma 3 1B with LoRA for IFC/BIM question answering and published the training/evaluation workflow, measurements, output examples, and failure cases",
      "Measured answer loss on 900 separate examples; on a separate 50-generation comparison, ROUGE-L changed from 0.0973 to 0.1636 and BLEU from 0.0174 to 0.0502. These metrics alone do not establish factual accuracy",
    ],
    tags: ["Python", "Gemma 3", "LoRA", "LLM Evaluation"],
  },
  {
    name: "nigeyo",
    slideDeck: "nigeyo",
    slidesPdf: "/nigeyo-slides.pdf",
    video: true,
    url: "https://github.com/wos-team/nigeyo",
    ja: [
      "外国人留学生など、日本での地震や避難に不慣れな人が、地震発生時の行動を学べるiPhone向けの防災・避難訓練アプリです。",
      "ピクトグラムと日本語・英語・韓国語の案内を使い、Live Activityで地震・津波時の初動をロック画面に表示します。",
      "チームでAWSを活用した災害情報の監視・通知配信や、端末内に保持した避難場所データを使ったオフライン検索を実装しました。",
    ],
    en: [
      "An iPhone app that helps international students and others unfamiliar with earthquakes in Japan practice how to respond and evacuate.",
      "It uses pictograms and guidance in Japanese, English, and Korean, with Live Activities that show what to do in an earthquake or tsunami on the lock screen.",
      "The team implemented disaster monitoring and notification delivery using AWS, along with offline shelter search using data stored on the device.",
    ],
    tags: ["Swift", "SwiftUI", "Live Activities"],
  },
  {
    name: "Hayo",
    slideDeck: "hayo",
    url: "https://github.com/wos-team/hayo",
    ja: [
      "グループの待ち合わせを支援するiOSアプリです。集合場所まで移動するメンバーの位置を、グループ内の地図で共有できます。",
      "移動中はフォトミッションに参加でき、写真をグループ内で共有したり、集合後に到着ランキングを見たりできます。",
    ],
    en: [
      "An iOS app for coordinating group meetups. Members can share their locations on a group map as they head to the meeting point.",
      "On the way, members can complete photo missions and share photos. After meeting up, they can view the arrival rankings.",
    ],
    tags: ["iOS", "SwiftUI", "Firebase"],
  },
  {
    name: "Construction AI Leaderboard",
    photos: ["construction-ai-leaderboard.png"],
    publicUrl: "https://ai.onestruction.com/leaderboard/ja/",
    publicLabel: { ja: "リーダーボードを見る", en: "Open the leaderboard" },
    ja: [
      "5つのベンチマークを用いたLLM評価基盤を設計し、GPUクラスタでオープンウェイトモデルを評価",
      "APIモデルとオープンモデルの評価フローや結果管理を設計。1,000件超のタスクについてトークン使用量と評価コストを試算",
      "建築・建設分野の実務者を対象に公開記念ウェビナーを開催し、リーダーボードを開発した経緯やモデルの評価方法を説明しました。",
    ],
    en: [
      "Designed an LLM evaluation framework using five benchmarks and evaluated open-weight models on a GPU cluster",
      "Designed evaluation and result-management workflows for API and open models, and estimated token usage and cost across more than 1,000 tasks",
      "Hosted a launch webinar for architecture and construction professionals, explaining why we developed the leaderboard and how we evaluated the models.",
    ],
    tags: ["Python", "vLLM", "Hugging Face", "LLM Evaluation"],
  },
] as const;
