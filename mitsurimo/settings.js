/**
 * ============================================================
 *  見積もりシミュレーター - 設定ファイル
 *
 *  【初回セットアップ】
 *  admin.html を開いて設定し、「ユーザー設定を保存」でJSONファイルを
 *  ダウンロードしてください。次回以降は「ユーザー設定を読込」で
 *  そのJSONファイルを読み込むだけで設定が反映されます。
 *
 *  【テンプレートの切り替え】
 *  admin.html の「テンプレートを読込」から templates/ フォルダ内の
 *  JSONファイルを読み込むと、見積もりの種類を切り替えられます。
 *  ・flex-estimate.json: 汎用版（フリーStep形式）
 *  ・web-estimate.json:  Web制作版（4ステップ固定＋フリーStep）
 * ============================================================
 */

/* ============================================================
   ① 会社・ブランド情報
   （コピーテキスト・PDF見積書のフッターに使用されます）
============================================================ */
const SETTINGS = {
    /* 社名 */
    companyName: "Kodou",
    /* 担当者名 */
    personName:  "山田 太郎",
    /* メールアドレス */
    email:       "info@example.com",
    /* WebサイトURL */
    url:         "https://example.com/",
    /* 担当部署 */
    department:  "",
    /* 郵便番号 */
    postalCode:  "",
    /* 住所 */
    address:     "",
    /* 電話番号 */
    tel:         "",
    /* FAX番号 */
    fax:         "",
    /* 問い合わせページURL（「この内容で相談する」ボタンの遷移先） */
    contactUrl:  "https://kodouirasto.wixsite.com/my-site-1/blank-1",

    /* SNS（任意：不要な行は削除、追加も可能）
       { label: '表示名', url: 'https://...' } の形式で配列に追加 */
    sns: [
        { label: 'Twitter', url: 'https://x.com/kodou_irast' },
        { label: 'ポートフォリオ', url: 'https://www.foriio.com/kodouillustrator' },
    ],

    /* ロゴ画像（Base64形式）
       ・admin.html のロゴアップロード機能で自動設定されます
       ・未設定（空文字）の場合は、社名テキストを表示します */
    logoBase64: '',

    /* PDF見積書タイトル */
    pdfTitle:     "概算お見積書",
    /* PDF注記（見積書下部に表示される注意書き） */
    pdfNote:      '・本お見積りはシミュレーターによる概算です。実際の費用は要件確認後に正式なお見積りをご提示いたします。\n・掲載金額はすべて税込み表記です。',

    /* 結果ページ 注意書き（見積もり結果ページ下部に表示） */
    disclaimer:   '※本ツールの見積もりは概算です。実際の金額はヒアリング内容やクオリティ感・要件定義により変動します。正式なお見積りはお問い合わせください。',

    /* ツールタイトル（ブラウザタブ・ヘッダーに表示） */
    toolTitle:    "Estimate & Request｜お見積りシミュレーター",
    /* ツールサブタイトル */
    toolSubtitle: "選択するだけでオプションを含めたお見積りが簡単に出せるシュミレーターです。",

    /* localStorage キー（複数インストール時の衝突防止。基本変更不要） */
    storageKey:   "mitsurimo_v1",

    /* テンプレートタイプ（'flex': 汎用版 / 'web': Web制作版） */
    templateType: "flex",
    /* テンプレート名（表示用） */
    templateName: "SNS運用・コンテンツ制作",

    /* ディレクション費設定 */
    directionFeeType:  "none",   /* 'percent' | 'fixed' | 'none' */
    directionFeeValue: 10,          /* percent の場合は %、fixed の場合は円 */

    /* 消費税率（%） */
    taxRate: 0,

    /* ------------------------------------------------------------------
       カラー設定
    ------------------------------------------------------------------ */
    colorPrimary:       "#f78d9d",
    colorSecondary:     "#6fccce",
    colorBg:            "#f8f8fc",
    colorAccentBg:      "#eef2ff",
    colorAccentBorder:  "#fdaaaa",
    colorWarningBg:     "#fffbeb",
    colorWarningText:   "#b45309",
    colorWarningBorder: "#fde68a",
    colorPanelHeadBg:   "#ffffff",
    colorPanelHeadText: "#c70000",
    colorCardSubText:   "#6b7280",
};


/* ============================================================
   ② Web制作版 固定Step 価格定数
   （templateType が 'web' の場合のみ使用）
============================================================ */
const S2_TOP_PRICE_LP  = 70000;   // LPのトップページ価格
const S2_TOP_PRICE_STD = 65000;   // 通常サイトのトップページ価格
const LP_SECTION_PRICE = 15000;   // LP追加セクション1つあたりの価格


/* ============================================================
   ③ Web制作版 STEP1：サイトタイプ
   （templateType が 'web' の場合のみ使用）
============================================================ */
const STEP1_ITEMS = [
    { id: 's1_lp', label: 'ランディングページ (LP)', sub: '1ページ・5セクション', isLP: true },
    { id: 's1_web', label: 'ウェブサイト（複数ページ）', isLP: false },
    { id: 's1_recruit', label: '採用サイト', isLP: false },
    { id: 's1_ec', label: 'ECサイト', isLP: false },
    { id: 's1_media', label: 'メディア・ブログサイト', isLP: false },
];


/* ============================================================
   ④ Web制作版 STEP2：ページ構成
   （templateType が 'web' の場合のみ使用）
============================================================ */
const STEP2_CATS = [
    { label: '必須', items: [
        { id: 's2_top', label: 'トップページ', price: 65000, pages: 1, required: true, maxQty: 1 },
    ]},
    { label: '基本情報', items: [
        { id: 's2_concept', label: '私たちについて', price: 20000, pages: 1 },
        { id: 's2_service', label: 'サービス紹介', price: 20000, pages: 1 },
        { id: 's2_company', label: '会社概要', price: 15000, pages: 1 },
        { id: 's2_message', label: '代表からのメッセージ', price: 15000, pages: 1 },
        { id: 's2_profile', label: 'プロフィール', price: 15000, pages: 1 },
        { id: 's2_access', label: 'アクセス・地図', price: 15000, pages: 1 },
    ]},
    { label: '実績・商品', items: [
        { id: 's2_works', label: '実績紹介（一覧・詳細）', price: 30000, pages: 2 },
        { id: 's2_product', label: '商品紹介（一覧・詳細）', price: 30000, pages: 2 },
        { id: 's2_staff', label: 'スタッフ・社員紹介（一覧・詳細）', price: 30000, pages: 2 },
        { id: 's2_blog', label: 'ブログ・お知らせ（一覧・詳細）', price: 30000, pages: 2 },
        { id: 's2_voice', label: 'お客様の声（一覧）', price: 24000, pages: 1 },
        { id: 's2_faq', label: 'よくある質問（一覧）', price: 24000, pages: 1 },
    ]},
    { label: '法的・規約', items: [
        { id: 's2_privacy', label: 'プライバシーポリシー', price: 12000, pages: 1 },
        { id: 's2_terms', label: '利用規約', price: 12000, pages: 1 },
        { id: 's2_tokusho', label: '特定商取引法に基づく表記', price: 10000, pages: 1 },
    ]},
    { label: 'その他', items: [
        { id: 's2_contact', label: 'お問い合わせページ', price: 12000, pages: 1 },
        { id: 's2_recruit', label: '採用募集要項一覧（簡易一覧）', price: 24000, pages: 1 },
        { id: 's2_recruitlp', label: '採用情報LP（5セクション）', price: 70000, pages: 1 },
        { id: 's2_gallery', label: 'ギャラリー・フォト', price: 24000, pages: 1 },
        { id: 's2_404', label: '404エラーページ', price: 15000, pages: 1 },
    ]},
];


/* ============================================================
   ⑤ Web制作版 STEP3：機能・演出
   （templateType が 'web' の場合のみ使用）
============================================================ */
const STEP3_ITEMS = [
    { id: 's3_form', label: 'お問い合わせフォーム機能実装', price: 25000 },
    { id: 's3_slider', label: 'スライダー・カルーセル実装', price: 25000 },
    { id: 's3_anime', label: 'アニメーション演出（フェードイン等）', price: 25000 },
    { id: 's3_gsap', label: '高度なアニメーション（GSAP等）', price: 50000 },
    { id: 's3_gmap', label: 'Googleマップ埋め込み', price: 6000 },
    { id: 's3_sns', label: 'SNS連携（フィード表示）', price: 18000 },
    { id: 's3_search', label: 'サイト内検索機能', price: 30000 },
    { id: 's3_multilang', label: '多言語対応切り替え機能', price: 100000 },
];


/* ============================================================
   ⑥ Web制作版 STEP4：システム・設定
   （templateType が 'web' の場合のみ使用）
============================================================ */
/* ページ数×単価（LP時は calcTotals() で別途処理） */
const STEP4_VAR = [
    { id: 's4_resp', label: 'レスポンシブ対応', unitPrice: 5000, lpPrice: 20000, lpSecPrice: 1000 },
    { id: 's4_seo', label: '基本的なSEO設定', unitPrice: 3000, lpPrice: 3000, lpSecPrice: 0 },
];

/* 固定価格 */
const STEP4_FIX = [
    { id: 's4_wp', label: 'WordPress構築', price: 50000 },
    { id: 's4_ec', label: 'EC機能実装（決済機能等）', price: 100000 },
    { id: 's4_ga4', label: 'アクセス解析タグ設置 (GA4)', price: 10000 },
    { id: 's4_server', label: 'サーバー・ドメイン設定代行', price: 15000 },
    { id: 's4_security', label: 'WordPressセキュリティ対策', price: 35000 },
];


/* ============================================================
   ⑦ フリーStep（汎用版では Step1以降、Web制作版では Step5以降）
   チェックボックス型で複数選択・価格加算方式です。
============================================================ */
const FREE_STEPS = [
    {
        id: 'fs_001',
        title: 'ご依頼内容をお選びください',
        items: [
        { id: 'fs_001_a', label: '一枚絵', price: 10000, sub: 'キービジュアル・MVイラスト・記念イラスト'  },
        { id: 'fs_001_b', label: '立ち絵', price: 7500, sub: 'ポージング付き'  },
        { id: 'fs_001_c', label: 'Live2D用パーツ分けイラスト', price: 45000, sub: 'ゼロからのキャラクターデザイン込み'  },
        { id: 'fs_001_1796497911007', label: 'その他', price: 0, sub: '三面図・トレーラーなど'  },
        ]
    },
    {
        id: 'fs_002',
        title: ' イラスト（一枚絵・立ち絵）のオプションで該当する可能性がある場合は選択ください',
        items: [
        { id: 'fs_002_1796498131089', label: '該当なし', price: 0, sub: 'Live2D系やその他をご選択の場合'  },
        { id: 'fs_002_a', label: '背景（建物や自然背景があるもの）', price: 8000 },
        { id: 'fs_002_b', label: '背景（イメージ背景などの簡単なもの）', price: 4000 },
        { id: 'fs_002_c', label: '表情差分', price: 2000, sub: '1点購入で2つの表情が追加されます（デフォルト表情を含めて3つの計算）'  },
        { id: 'fs_002_d', label: 'キャラクターデザイン', price: 2000, sub: '衣装やキャラクターのデザインが決まっていない場合(お任せも含む)'  },
        { id: 'fs_002_e', label: '複雑なポーズ', price: 2000, sub: 'アオリ構図や俯瞰・寝そべり/ポーズの指定がある'  },
        { id: 'fs_002_f', label: '装飾/持ち物（ぬいぐるみやケーキなど）', price: 1000, sub: '小物一点からの計算'  },
        ]
    },
    {
        id: 'fs_003',
        title: 'パーツ分けイラストで該当する可能性がある場合は選択ください',
        items: [
        { id: 'fs_003_a', label: '該当なし', price: 0, sub: 'イラスト系の場合'  },
        { id: 'fs_003_b', label: 'キャラクターデザイン', price: 15000, sub: '衣装やキャラクターのデザインが決まっていない場合(お任せも含む)'  },
        { id: 'fs_003_c', label: 'アシンメトリーデザイン', price: 3000 },
        { id: 'fs_003_d', label: '高可動域専用パーツ分け', price: 25000, sub: '背面法やモデラ―様指定のパーツ分けがある場合'  },
        { id: 'fs_003_1796498598392', label: '獣耳', price: 2500 },
        { id: 'fs_003_1796498608899', label: '装飾', price: 3000, sub: '帽子やネックレス、リボン系など(該当点数分追加ください)'  },
        { id: 'fs_003_1796498663675', label: '武器', price: 2000 },
        { id: 'fs_003_1796498674651', label: '特殊なポーズ', price: 15000, sub: 'ASMR用モデルなど'  },
        { id: 'fs_003_1796498707222', label: '表情差分3個セット', price: 25000, sub: '表情差分はお問い合わせで内容指定可'  },
        { id: 'fs_003_1796498753061', label: '衣装着脱', price: 30000 },
        { id: 'fs_003_1796498786466', label: 'Kodouモデリング', price: 100000, sub: 'イラストデザイン～モデリングまで'  },
        { id: 'fs_003_1796498920041', label: '髪型追加', price: 25000, sub: '切り替えモーション付き'  },
        ]
    },
    {
        id: 'fs_004',
        title: 'その他追加するオプションがありましたらお選びください',
        items: [
        { id: 'fs_004_a', label: '三面図', price: 7000 },
        { id: 'fs_004_b', label: 'Vtuber向けキービジュアルイラスト', price: 8000 },
        { id: 'fs_004_c', label: 'TRPGトレーラー', price: 4000 },
        { id: 'fs_004_d', label: 'TRPGディスプレイ', price: 3000 },
        ]
    },
];
