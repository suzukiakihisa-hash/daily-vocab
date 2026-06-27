// =====================================================
// イベント質問トレーニング - フレーズデータ
// 展示会・ミートアップで「自分から質問する」ための英語フレーズ集。
// en(英文) / jp(和訳)。フレーズの追加・編集はこのファイルだけでOK。
// =====================================================
const QUESTION_DATA = [
    {
        id: "opening",
        label: "🤝 きっかけ・名乗り",
        chip: "bg-emerald-100 text-emerald-700",
        accent: "border-l-emerald-400",
        items: [
            { en: "What brings you to this event?", jp: "今日はどんなきっかけでこのイベントに来られたのですか？" },
            { en: "Is this your first time at this event?", jp: "このイベントは初めてですか？" },
            { en: "What does your company do?", jp: "御社はどんな事業をされているのですか？" },
            { en: "What do you do at your company?", jp: "会社ではどんなお仕事をされていますか？" },
            { en: "How did you get into this industry?", jp: "どういう経緯でこの業界に入られたのですか？" },
            { en: "Where are you based?", jp: "拠点はどちらですか？" },
            { en: "Which sessions are you planning to attend?", jp: "どのセッションに参加する予定ですか？" },
            { en: "Have you seen anything interesting so far?", jp: "ここまでで何か面白いものはありましたか？" },
            { en: "Do you mind if I join you?", jp: "ご一緒してもいいですか？" },
            { en: "May I ask what your role is?", jp: "どんな役割を担当されているか伺ってもいいですか？" }
        ]
    },
    {
        id: "product",
        label: "🔍 プロダクト深掘り",
        chip: "bg-blue-100 text-blue-700",
        accent: "border-l-blue-400",
        items: [
            { en: "Could you walk me through how it works?", jp: "どういう仕組みか、順を追って説明してもらえますか？" },
            { en: "What problem are you solving?", jp: "どんな課題を解決しているのですか？" },
            { en: "Who are your target customers?", jp: "ターゲット顧客はどんな人たちですか？" },
            { en: "How is this different from existing solutions?", jp: "既存のソリューションと何が違うのですか？" },
            { en: "What's your pricing model?", jp: "料金体系はどうなっていますか？" },
            { en: "Do you have an API or any integrations?", jp: "APIや外部サービスとの連携はありますか？" },
            { en: "Can I try a quick demo?", jp: "ちょっとデモを試させてもらえますか？" },
            { en: "What's on your product roadmap?", jp: "今後のプロダクトロードマップには何がありますか？" },
            { en: "How do you handle data privacy?", jp: "データプライバシーはどのように扱っていますか？" },
            { en: "What tech stack are you using?", jp: "技術スタックは何を使っていますか？" },
            { en: "Does it support Japanese?", jp: "日本語には対応していますか？" },
            { en: "How long did it take to build this?", jp: "これを作るのにどのくらいかかりましたか？" }
        ]
    },
    {
        id: "business",
        label: "📈 ビジネス・トラクション",
        chip: "bg-violet-100 text-violet-700",
        accent: "border-l-violet-400",
        items: [
            { en: "What inspired you to start the company?", jp: "起業のきっかけは何だったのですか？" },
            { en: "How did you find product-market fit?", jp: "どうやってPMF（プロダクトマーケットフィット）を見つけたのですか？" },
            { en: "What traction do you have so far?", jp: "現時点でどんなトラクション（実績・勢い）がありますか？" },
            { en: "What's your business model?", jp: "ビジネスモデルはどうなっていますか？" },
            { en: "How big is your team?", jp: "チームの規模はどのくらいですか？" },
            { en: "Are you currently raising funds?", jp: "いま資金調達はされていますか？" },
            { en: "What's your biggest challenge right now?", jp: "いま一番の課題は何ですか？" },
            { en: "Are you looking for partners in Japan?", jp: "日本でパートナーを探していますか？" },
            { en: "Which markets are you focusing on?", jp: "どの市場に注力していますか？" },
            { en: "Where do you see the company in three years?", jp: "3年後、会社はどうなっていると思いますか？" }
        ]
    },
    {
        id: "clarify",
        label: "💬 聞き返し・会話術",
        chip: "bg-amber-100 text-amber-700",
        accent: "border-l-amber-400",
        items: [
            { en: "Sorry, could you say that again?", jp: "すみません、もう一度言ってもらえますか？" },
            { en: "Could you speak a little more slowly?", jp: "もう少しゆっくり話してもらえますか？" },
            { en: "What do you mean by that?", jp: "それはどういう意味ですか？" },
            { en: "Could you elaborate on that?", jp: "その点をもう少し詳しく教えてもらえますか？" },
            { en: "Can you give me an example?", jp: "例を挙げてもらえますか？" },
            { en: "So, if I understand correctly, you connect startups with investors?", jp: "つまり、私の理解が正しければ、スタートアップと投資家をつなぐサービスということですか？" },
            { en: "That's interesting. Tell me more.", jp: "面白いですね。もっと聞かせてください。" },
            { en: "How do you spell that?", jp: "それはどう綴りますか？" }
        ]
    },
    {
        id: "closing",
        label: "🔗 つながる・締め",
        chip: "bg-rose-100 text-rose-700",
        accent: "border-l-rose-400",
        items: [
            { en: "Can I get your business card?", jp: "名刺をいただけますか？" },
            { en: "Could we connect on LinkedIn?", jp: "LinkedInでつながってもいいですか？" },
            { en: "Would you be open to a quick call next week?", jp: "来週、少しオンラインでお話しできませんか？" },
            { en: "Who should I talk to about partnerships?", jp: "提携の件は、どなたにお話しすればいいですか？" },
            { en: "Can I introduce you to my colleague?", jp: "同僚を紹介してもいいですか？" },
            { en: "I'd love to follow up by email.", jp: "ぜひメールでフォローアップさせてください。" },
            { en: "Thanks for your time. It was great talking with you.", jp: "お時間ありがとうございました。お話しできてよかったです。" },
            { en: "Good luck with your launch!", jp: "ローンチ、頑張ってください！" }
        ]
    }
];
