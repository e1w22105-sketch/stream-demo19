// --------------------
// state
// --------------------
const state = {
  page: "cover",
  menuOpen: false,
  input: {
    who: "",
    when: "",
    where: "",
    what: "",
    particle: "で",
    level: 1
  },
  diary: JSON.parse(localStorage.getItem("diary") || "[]"),
  favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
  batch: []
};

// --------------------
// vocabulary (The Infinite Shift Edition)
// --------------------
const WHEN_LIST = [
    // --- 愛嬌とリズムのあるタイミング ---
    "誰かのクシャミが止まったあと", "時計の針が重なる直前", "ふと視線が泳いだとき",
    "低気圧が静かに居座る午後", "一呼吸おいてから", "知らないうちに",
    "ちょうど区切りがついたとき", "昨日見た夢を忘れた瞬間", "誰とも目が合わなかったとき",
    "風向きがわずかに変わった瞬間", "思い出したくないことを思い出したとき", "空気が少しだけ濁ったとき",
    "瞬きをした隙に", "よそ見をした瞬間", "低気圧が半端ないとき", "喉が鳴った瞬間",
    "ちょうど信号が赤になったとき", "スマホの充電が1%減ったとき", "あくびを噛み殺したとき",
    "二年後、今日を思い出したとき", "コーヒーを一口飲んだ後", "握力が5%増したとき",
    "立ち止まった瞬間", "歩き出した瞬間", "ぼーっとしてたとき", "急いでいないとき",
    "曲がる前", "通りかかったとき", "時計を見たとき", "見なかったとき"
];

const WHERE_LIST = [
    // --- 具体的で絵になる場所 ---
    "コンビニのレジ横", "駅のホーム", "自動販売機の前", "玄関のたたき",
    "Wi-Fiの弱い場所", "改札のちょうど真ん中", "本屋の棚の間",
    "ドラッグストアの洗剤コーナー", "エレベーターの中", "交差点の隅",
    "洗濯機の横", "エスカレーターの下り口", "誰かの足跡の上", "鏡の前",
    "道路脇", "図書館", "バス停", "スーパーの袋詰めコーナー",
    "Wi-Fiルーターのすぐ横", "一番端っこの席", "誰も座っていないベンチの前",
    "街灯の真下", "郵便ポストの横", "エスカレーターの隙間", "名前のない曲がり角",
    "階段の三段目", "鏡の反射の中", "スマホの画面の中", "昨日の夜いた場所", "窓ガラスの反射の中"
];

const WHO_LIST = [
    // --- L: 生物・擬人化（自発的なドジをする） ---
    { text: "昨日の自分", tag: "L" }, { text: "おとといの自分", tag: "L" }, { text: "鳩", tag: "L" }, 
    { text: "偶然通りかかった猫", tag: "L" }, { text: "昨日見た夢の脇役", tag: "L" }, { text: "利き手じゃない方の指先", tag: "L" },
    // --- O: 物質・物体（物理的なバグが起きる） ---
    { text: "シフォンケーキ", tag: "O" }, { text: "昨日出し忘れたゴミ", tag: "O" }, { text: "ポケットの中の糸くず", tag: "O" },
    { text: "昨日飲み残したペットボトル", tag: "O" }, { text: "信号", tag: "O" }, { text: "自動ドア", tag: "O" }, 
    { text: "エレベーター", tag: "O" }, { text: "表示板", tag: "O" }, { text: "コピー機", tag: "O" }, 
    { text: "すれ違った台車", tag: "O" }, { text: "昨日からある空き缶", tag: "O" }, { text: "使いかけの回数券", tag: "O" },
    { text: "充電器の先端", tag: "O" }, { text: "名前も知らない観葉植物", tag: "O" }, { text: "半分開いたままのノート", tag: "O" },
    { text: "使い古したスニーカー", tag: "O" }, { text: "焼きたてのトースト", tag: "O" }, { text: "半分だけ凍ったペットボトル", tag: "O" },
    { text: "使い古したポイントカード", tag: "O" }, { text: "半分だけ開いたままの窓", tag: "O" }, { text: "キーホルダーの鈴", tag: "O" },
    { text: "昨日の夜に冷やした麦茶", tag: "O" }, { text: "誰かが落とした片方の手袋", tag: "O" }, { text: "使い切る直前のボールペン", tag: "O" },
    { text: "使い道のない鍵", tag: "O" }, { text: "三年前の夏休みの宿題", tag: "O" }, { text: "ちょうどいい温度の白湯", tag: "O" },
    // --- C: 概念・現象（状態が変化する） ---
    { text: "誰かのクシャミの余波", tag: "C" }, { text: "宇宙の微調整", tag: "C" }, { text: "今日の運気", tag: "C" },
    { text: "磁場のゆらぎ", tag: "C" }, { text: "誰かのため息", tag: "C" }, { text: "世界に隠されたバグ", tag: "C" },
    { text: "名前のない感情", tag: "C" }, { text: "低気圧の塊", tag: "C" }, { text: "画面の通知", tag: "C" },
    { text: "昨日の雨の残り香", tag: "C" }, { text: "街の微振動", tag: "C" }, { text: "知らない誰かの独り言", tag: "C" },
    { text: "Wi-Fiの電波", tag: "C" }, { text: "あつあつのアスファルト", tag: "C" }, { text: "一年前の忘れ物", tag: "C" },
    { text: "昨日の予報", tag: "C" }, { text: "誰かの鼻歌", tag: "C" }, { text: "三年前の決断", tag: "C" },
    { text: "誰かのあくびの伝染", tag: "C" }, { text: "昨日の夜の湿気", tag: "C" }, { text: "地球の裏側の誰かのくしゃみ", tag: "C" },
    { text: "昨日の自分からの伝言", tag: "C" }, { text: "空気中の静電気", tag: "C" }, { text: "誰かの鼻歌の残り香", tag: "C" },
    { text: "昨日諦めた買い物", tag: "C" }, { text: "宇宙の気まぐれな隙間", tag: "C" }, { text: "誰かがこぼしたコーヒーのシミ", tag: "C" },
    { text: "誰かのあくびの余韻", tag: "C" }, { text: "三キロ先の踏切の音", tag: "C" }, { text: "昨日の予報のハズレ分", tag: "C" },
    { text: "誰かの視線のピンボケ", tag: "C" }, { text: "部屋の隅に溜まった光", tag: "C" }, { text: "誰かの靴音のこだま", tag: "C" },
    { text: "太陽フレアのいたずら", tag: "C" }, { text: "昨日の湿気の残り", tag: "C" }, { text: "世界に数ミリ生じたズレ", tag: "C" },
    { text: "誰かのクシャミの反動", tag: "C" }, { text: "ちょうど重なった足跡", tag: "C" }, { text: "誰かの記憶のピント", tag: "C" },
    { text: "空気の薄い層", tag: "C" }, { text: "昨日食べたものの余韻", tag: "C" }, { text: "三秒だけ忘れていた名前", tag: "C" }
];

const WHAT_LIST = [
    // --- L: 生物的なドジ（主語がLの時に優先） ---
    { text: "ボタンを一つ掛け違えたまま過ごしていた", tag: "L", p: "で" },
    { text: "名前を呼ぼうとして噛んでしまった", tag: "L", p: "で" },
    { text: "スマホを持ったままスマホを探していた", tag: "L", p: "で" },
    { text: "全然知らない人の会話のオチで吹きそうになった", tag: "L", p: "で" },
    { text: "内カメに映った自分の顔に驚いた", tag: "L", p: "で" },
    { text: "傘をスマートに開こうとして失敗した", tag: "L", p: "で" },
    { text: "意味のない独り言を小声で漏らした", tag: "L", p: "で" },
    { text: "イヤホンの左右を逆につけて違和感に悩んでいた", tag: "L", p: "で" },
    { text: "階段があると思って足を出したら平地で空を切った", tag: "L", p: "で" },
    { text: "あくびを噛み殺して変な顔になった", tag: "L", p: "で" },
    { text: "コーヒーを一口飲んでから砂糖の入れ忘れに気づいた", tag: "L", p: "で" },
    { text: "鏡の中の自分と一瞬だけ呼吸が合わなかった", tag: "L", p: "に" },

    // --- O: 物理的なドジ（主語がOの時に優先、Lでも可） ---
    { text: "改札で一回引っかかった", tag: "O", p: "の" },
    { text: "そこにあるのを忘れて放置されていた", tag: "O", p: "に" },
    { text: "お菓子の袋が予想外の方向に破けた", tag: "O", p: "で" },
    { text: "カバンの中でイヤホンが知恵の輪になってた", tag: "O", p: "で" },
    { text: "お辞儀をした勢いで中身が少し出た", tag: "O", p: "で" },
    { text: "改札のバーに少しだけ弾かれた", tag: "O", p: "で" },
    { text: "ちょうどいい高さの椅子だと思ったら沈んだ", tag: "O", p: "で" },
    { text: "お辞儀をした勢いでカバンから何かが転がり出た", tag: "O", p: "で" },

    // --- C: 概念・共通のドジ（主語がCの時に優先、ALLでも可） ---
    { text: "一瞬だけフリーズしていた", tag: "C", p: "で" },
    { text: "タイミングを完全に見失っていた", tag: "C", p: "で" },
    { text: "あさっての方向を向いていた", tag: "C", p: "を" },
    { text: "ちょっとだけ計算が狂っていた", tag: "C", p: "で" },
    { text: "別のことに気を取られていた", tag: "C", p: "に" },
    { text: "自分でも意図しない方向に流された", tag: "C", p: "に" },
    { text: "右足だけ重力が強くなった気がした", tag: "C", p: "で" },
    { text: "全然関係ない歌が頭の中でループしていた", tag: "C", p: "で" },
    { text: "意味を失いかけていた", tag: "C", p: "で" },
    { text: "真ん中だけ抜けていた", tag: "C", p: "が" },
    { text: "準備万端で違う場所に行っていた", tag: "C", p: "に" },
    { text: "自分でも驚くほど中途半端な場所で立ち止まった", tag: "C", p: "で" }
];

const ENDINGS = [
    "少し軽くなったなら、それで十分。","言葉にした時点で、もう半分外に出てる。","今日はここまででいいよ。","また溜まったら、置きに来て。",
    "今日は、空気がちょっとだけ濁ってただけだよ。","たぶん世界が少し寝ぼけてただけだから、あなたのせいじゃないよ。","今日の運勢、三年前に使った消しゴムが決めたらしいから気にしなくてOK。",
    "道があなたに優しくない日って、たまにあるよね。","小さなズレは、明日のおもしろポイントらしいよ。","今日のあなた、ちょっと風に振り回されてただけだと思う。",
    "無理に元気出さなくて大丈夫。靴だって迷う日があるしね。","気配がざわつく日は、早く帰ってお茶して正解だよ。","今日すれ違った人たち、みんなボタンを掛け違えてたらしいよ。",
    "世界がほんの少し揺れてただけ。あなたはいつもどおり。","ドリンクのフタすらうまくいかない日は、何しても可愛いよ。","今日はページのめくり方があなたに厳しかっただけ。",
    "思ったより大変だったね。イスもたぶん応援してたよ。","風の機嫌が悪くて、あなたの髪だけ狙われてたらしい。","今日の疲れは、明日のあなたに返してあげるって世界が言ってた。",
    "あなたの今日の不調、たぶん天気が勝手に決めたんだと思う。","うまくいかない日は、ドアもだいたい固いんだよね。","少しズレてたのは世界のほう。あなたはよくやったよ。",
    "今日のあなた、静かにがんばってて好きだよ。","ちょっとだけ、気持ちが追いつかない時間だったね。","無理しないでいいよ。ペンですら休みたがってた日だし。",
    "今日のモヤは、世界があなたに“ゆっくりしていいよ”って言ってる合図。","あれこれ考えなくても大丈夫。歩幅が戻れば全部うまくいくよ。",
    "大丈夫、今日のあなた柔らかくてすごく良かったよ。","今日は、空がちょっとだけあなたを見守り損ねてただけ。","変な日だったね。でもそれ、あなたのせいじゃないよ。",
    "疲れたら、景色に頼っていいんだよ。たぶん助けてくれるから。","今日のモヤ、明日の光に変換される予定だよ。","お疲れさま。まあそんな日もあるよね。",
    "それ、たぶん昨日すれ違った黒猫が運気を吸い取ったせいだわ。","今のあなたの不機嫌、たぶん誰かのラッキーと交換されたんだよ。ドンマイ。",
    "あー、それは世界がちょっとアプデ中だったからだよ。","今日のモヤモヤ、昨日の夜に誰かが置いていった忘れ物だよ。","星の並びが少しだけ意地悪だっただけ。次はいい位置にくるよ。",
    "今日の不運は、来週のあなたが笑うための前振りらしいよ。","大丈夫。そのうち風がどっかに運んでくれるから、忘れていいよ。","今日のあなた、十分すぎるくらい頑張った。あとは寝るだけ。",
    "世界があなたに甘えたがってる日なんだよ。","たぶん今のモヤモヤ、昨日座っていた椅子のせいだよ。知らんけど。","あなたのせいじゃない。太陽がちょっと乱れてただけ。",
    "今日は重力の調子が悪かったね。明日は軽くなるよ。","そんな日もある。明日のあなたは今のあなたを笑い飛ばしてるよ。","大丈夫、世界はあなたの味方をするのを一瞬忘れただけ。",
    "よし。今日はもう、自分を甘やかして終わろうね。"

];

const rand = arr => arr[Math.floor(Math.random() * arr.length)];

// --------------------
// helpers
// --------------------

// 使用済みを記録する（1回のセッションで被らないように一応保持）
let usedInSession = { when: [], where: [], who: [], what: [] };

function getRandElement(array) {
    if (!array || array.length === 0) return "";
    return array[Math.floor(Math.random() * array.length)];
}

function generateSentence() {
    const level = parseInt(state.input.level) || 1;
    const myWordProb = level === 1 ? 0.8 : (level === 2 ? 0.4 : 0.1);
    const myWhatProb = level === 1 ? 0.3 : myWordProb;

    const getText = (i) => (typeof i === 'string' ? i : (i ? i.text : ""));
    const getP = (i) => (typeof i === 'string' ? (state.input.particle || "で") : (i.p || "で"));

    const randUnique = (list, category) => {
        let available = list.filter(item => !usedInSession[category].includes(getText(item)));
        if (available.length === 0) available = list;
        const selected = getRandElement(available);
        usedInSession[category].push(getText(selected));
        return selected;
    };

    // --- 各パーツの判定とタグ付け ---

    // WHEN
    const isMyWhen = state.input.when && Math.random() < myWordProb;
    const whenT = isMyWhen ? state.input.when : getText(randUnique(WHEN_LIST, 'when'));
    const finalWhen = isMyWhen ? whenT : `<span class="marker">${whenT}</span>`;

    // WHERE
    const isMyWhere = state.input.where && Math.random() < myWordProb;
    const whereT = isMyWhere ? state.input.where : getText(randUnique(WHERE_LIST, 'where'));
    const finalWhere = isMyWhere ? whereT : `<span class="marker">${whereT}</span>`;

    // WHO
    const isMyWho = state.input.who && Math.random() < myWordProb;
    const rawWho = isMyWho ? { text: state.input.who, tag: "L" } : randUnique(WHO_LIST, 'who');
    const whoT = getText(rawWho);
    const finalWho = isMyWho ? whoT : `<span class="marker">${whoT}</span>`;

    // WHAT
    let possibleWhats = WHAT_LIST.filter(w => (typeof rawWho === 'object' ? rawWho.tag : "C") === (w.tag || "C") || w.tag === "C");
    const useMyWhat = state.input.what && Math.random() < myWhatProb;
    let finalWhatObj = useMyWhat ? { text: state.input.what, p: state.input.particle } : randUnique(possibleWhats, 'what');

    // 原文ゼロ・チェック（すべてが元のままなら強制的にWHATを変える）
    if (isMyWhen && isMyWhere && isMyWho && getText(finalWhatObj) === state.input.what) {
        const diffs = possibleWhats.filter(w => getText(w) !== state.input.what);
        finalWhatObj = randUnique(diffs.length > 0 ? diffs : possibleWhats, 'what');
    }

    const whatT = getText(finalWhatObj);
    const isMyWhatFinal = (whatT === state.input.what);
    const finalWhat = isMyWhatFinal ? whatT : `<span class="marker">${whatT}</span>`;
    
    // 助詞の選択
    const p = isMyWhatFinal ? state.input.particle : getP(finalWhatObj);

    // 組み立て（助詞「が」「に/で」「。、」にはタグを入れない）
    return `${finalWhen}、${finalWho}が${finalWhere}${p}${finalWhat}。`;
}

function saveDiary(text) {
    state.diary.unshift({ text, time: new Date().toLocaleString() });
    localStorage.setItem("diary", JSON.stringify(state.diary));
}

// --------------------
// render
// --------------------
function render() {
    const app = document.getElementById("app");

    // 1. カバーページ（アイコンを表示しない特別なレイアウト）
    if (state.page === "cover") {
        app.innerHTML = `
        <div class="cover">
            <img src="assets/logo.png" alt="モヤほどきロゴ" class="cover-logo">
            <button id="startBtn">start</button>
            <div class="char-container-bottom">
                <div id="coverSpeech" class="speech-bubble-ref"></div>
                <div class="char-visual-large">
                    <img src="assets/moyataro3.svg" alt="character" class="floating">
                </div>
            </div>
        </div>
        `;
        document.getElementById("startBtn").addEventListener("click", () => go("input"));
        setTimeout(() => {
            const cs = document.getElementById("coverSpeech");
            if(cs) {
                cs.textContent = "モヤモヤしたこと、ここでばからしくしてこ";
                cs.classList.add("show");
            }
        }, 500);
        return; 
    }

    // 2. ノートページ共通のベース構造（ヘッダーとナビを固定）
    app.innerHTML = `
    <header class="folder-header">
        <img src="assets/logo.png" class="mini-logo-top">
        <nav class="notebook-nav">
            <div class="stamp-btn ${state.page === 'input' ? 'active' : ''}" onclick="go('input')">
                <span class="stamp-emoji">🖋️</span>
                <span class="stamp-label">ほどく</span>
            </div>
            <div class="stamp-btn ${state.page === 'diary' ? 'active' : ''}" onclick="go('diary')">
                <span class="stamp-emoji">📖</span>
                <span class="stamp-label">日記</span>
            </div>
            <div class="stamp-btn ${state.page === 'about' ? 'active' : ''}" onclick="go('about')">
                <span class="stamp-emoji">💡</span>
                <span class="stamp-label">紹介</span>
            </div>
        </nav>
    </header>
    <div id="page-container" class="notebook-content">
        </div>
    `;

    const container = document.getElementById("page-container");

    // --- 各ページの個別ロジック（元のコードを維持） ---

    // Input Page
    if (state.page === "input") {
        container.classList.add("page-input");
        container.innerHTML = `
        <div class="char-container">
            <div id="speech" class="speech-bubble"></div>
            <div class="char-visual">
                <img src="assets/moyataro.svg" alt="character" class="floating">
            </div>
        </div>
        
        <div class="thought-bubble-wrapper">
            <img src="assets/fuki_back.svg" class="bubble-bg">
            <div class="form-content">
                <div class="input-row inline-row">
                    <img src="assets/who_icon.svg" class="input-icon-img" alt="who">
                    <input placeholder="なに？" value="${state.input.who || ''}" oninput="state.input.who=this.value">
                    <span class="moya-particle">が</span>
                </div>
                <div class="input-row inline-row">
                    <img src="assets/where_icon.svg" class="input-icon-img" alt="where">
                    <input placeholder="どこ" class="moya-input-main" value="${state.input.where || ''}" oninput="state.input.where=this.value">
                    <select class="particle-select" onchange="state.input.particle=this.value">
                        <option value="で" ${state.input.particle === 'で' ? 'selected' : ''}>で</option>
                        <option value="に" ${state.input.particle === 'に' ? 'selected' : ''}>に</option>
                    </select>
                </div>
                <div class="input-row">
                    <img src="assets/what_icon.svg" class="input-icon-img" alt="what">
                    <input placeholder="どうした" value="${state.input.what || ''}" oninput="state.input.what=this.value">
                </div>
                <div class="moya-suffix">からモヤっとした！</div>
            </div>
        </div>

        <div class="controls-area">
            <div class="small-note">ほどきレベル</div>
            <div class="range-wrapper">
                <output id="level-bubble" class="range-bubble">ちょっと</output> 
                <input type="range" min="1" max="3" step="1" 
                    value="${state.input.level}" 
                    oninput="updateSlider(this)">
            </div>
            <div class="level-labels">
                <span>ちょっと</span><span>なかなか</span><span>めっちゃ</span>
            </div>
            <div class="button-group">
                <button onclick="transform()">ほどく</button>
            </div>
        </div>
        `;

        // Inputページ専用の初期化
        window.updateSlider = function(el) {
            state.input.level = el.value;
            const bubble = document.getElementById('level-bubble');
            const labels = ["", "ちょっと", "なかなか", "めっちゃ"]; 
            const percent = ((el.value - 1) / (3 - 1)) * 100;
            el.style.backgroundSize = percent + '% 100%';
            if (bubble) {
                bubble.innerHTML = labels[el.value];
                bubble.style.left = `calc(${percent}% + (${10 - percent * 0.2}px))`;
            }
        };
        updateSlider(container.querySelector('input[type="range"]'));
        initSpeech();
    }

    // Result Page
    else if (state.page === "result") {
        const plainText = state.batch[0].replace(/<[^>]*>/g, '');
        container.innerHTML = `
        <div id="loading" class="loading-area">
            <div class="small-note">モヤをほどいています…</div>
        </div>
        <div id="resultContent" class="result-container" style="display:none;">
            <div class="char-container result-char">
                <div id="resultSpeech" class="speech-bubble"></div>
                <div class="char-visual">
                    <img src="assets/moyataro2.svg" alt="character" class="floating">
                </div>
            </div>
            <div class="thought-bubble-result" style="position: relative;">
                <div class="bubble-content">${state.batch[0]}</div>
                <button class="fav-btn-stamp" onclick='toggleFav("${plainText}")' 
                    style="position: absolute; right: 10px; bottom: 10px; background: none; border: none; font-size: 1.5rem; cursor: pointer;">
                    ${state.favorites.includes(plainText) ? "★" : "☆"}
                </button>
            </div>
            <div class="result-actions">
                <div class="button-group">
                    <button onclick="go('input')">まだほどけない</button>
                    <button onclick="go('letter')">ほどけた</button>
                </div>
            </div>
        </div>
        `;
        setTimeout(() => {
            const loading = document.getElementById("loading");
            const content = document.getElementById("resultContent");
            if (loading) loading.style.display = "none";
            if (content) content.style.display = "block";
            const rs = document.getElementById("resultSpeech");
            if(rs) {
                rs.textContent = "モヤモヤをほどいて編み直してみたよ！どう？";
                setTimeout(() => rs.classList.add("show"), 100);
            }
            const bubble = document.querySelector(".thought-bubble-result");
            if (bubble) setTimeout(() => bubble.classList.add("show"), 300);
        }, 1200);
    }

    // Diary Page
    else if (state.page === "diary") {
        container.innerHTML = `
            <h1>ほどきログ</h1>
            ${state.diary.map(d => `<div class="card"><b>${d.time}</b><br>${d.text}</div>`).join("")}
            <button onclick="go('input')">戻る</button>
        `;
    }

    // About Page
    else if (state.page === "about") {
        container.innerHTML = `
            <h1>モヤほどきについて</h1>
            <div class="info-box">ここはあなたのモヤモヤを世界のどこかに混ぜてしまう場所です。</div>
            <button onclick="go('input')">戻る</button>
        `;
    }

    // Letter Page
    else if (state.page === "letter") {
        container.innerHTML = `
            <h1>ほどけた</h1>
            <div class="info-box">${getRandElement(ENDINGS)}</div>
            <button onclick="go('input')">ホーム</button>
        `;
    }
}

// --------------------
// UI Logic
// --------------------
function transform() {
    usedInSession = { when: [], where: [], who: [], what: [] }; // リセット
    const s = generateSentence();
    state.batch = [s];
    saveDiary(s);
    go("result");
}

function initThoughtDemo() {
    const layer = document.getElementById("thoughtDemo");
    if(!layer) return;
    const positions = [{x:15,y:33},{x:80,y:25},{x:15,y:55},{x:85,y:60},{x:30,y:80},{x:70,y:85}];
    for (let i = 1; i <= 6; i++) {
        const wrap = document.createElement("div");
        wrap.className = "thought-set";
        const pos = positions[i-1];
        wrap.style.left = pos.x + "%"; wrap.style.top = pos.y + "%";
        wrap.innerHTML = `<img src="assets/moya${i}.svg" class="before"><img src="assets/fuki${i}.svg" class="after">`;
        wrap.onclick = () => wrap.classList.toggle("flipped");
        layer.appendChild(wrap);
    }
}

// --------------------
// speech
// --------------------
function initSpeech() {
  const speech = document.getElementById("speech");
  if (!speech) return;

  const guideMessages = [
    "あ、いらっしゃい",
    "何にモヤモヤしたか書いていってよ",
    "👤なに 📍どこ 💥なにあったか、って感じでね",
    "全部埋めなくても大丈夫。適当でいいよ",
    "原型を忘れたいなら、ほどきレベルを最大にするのがおすすめ",
    "準備ができたら、そこの「変換」を押してみて",
    "適当に混ぜておくから、あとは忘れていいよ",
  ];

  function getContextualMessages() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) {
      return [
        "まだ頭が起きてないから、適当に聞いておくね",
        "朝の空気、まだちょっと冷たいね",
        "コーヒーでも飲みながら、ゆっくり書いて",
        "朝からモヤモヤするの、損な感じするよね"
      ];
    } else if (hour >= 23 || hour < 5) {
      return [
        "……まだ起きてるの。お疲れさま",
        "こんな時間まで、大変だったね",
        "深夜のモヤモヤは、毒になりやすいからね",
        "ここに置いていけば、少しは軽くなるかもよ",
        "もう寝なよ、と言いたいけど。書くなら付き合うよ"
      ];
    } else {
      return [
        "正論とか今はいらないでしょ",
        "それ、意外と溜まるやつだよね",
        "モヤモヤ、こっちで預からせてね",
        "役に立つことは言わないよ。期待しないでね",
        "今の、ちょっと文学的だったかも。気のせい？"
      ];
    }
  }

  let guideIndex = 0;
  let contextIndex = 0;
  let isGuideFinished = false;

  function showMessage() {
    let currentMessage = "";

    if (!isGuideFinished) {
      currentMessage = guideMessages[guideIndex];
      guideIndex++;
      if (guideIndex >= guideMessages.length) {
        isGuideFinished = true;
      }
    } else {
      const contextMessages = getContextualMessages();
      currentMessage = contextMessages[contextIndex];
      contextIndex = (contextIndex + 1) % contextMessages.length;
    }

    speech.textContent = currentMessage;
    speech.classList.add("show");

    // セリフを表示している時間
    const displayTime = 4500;
    // 消えてから次が出るまでの「余白」の時間
    const waitTime = isGuideFinished ? 4000 : 2000; // ガイド後はゆったり、ガイド中は少しテンポよく

    setTimeout(() => {
      speech.classList.remove("show");

      // セリフが完全に消えた後、一定時間待ってから次のセリフを予約する
      setTimeout(() => {
        // ガイド中、または80%の確率で次を喋る
        if (!isGuideFinished || Math.random() < 0.8) {
          showMessage();
        } else {
          // 20%の確率で喋らない場合でも、また数秒後に「喋るかどうかの判定」に戻す
          setTimeout(showMessage, 3000);
        }
      }, waitTime);

    }, displayTime);
  }

  // 初回表示（800ms後）
  setTimeout(showMessage, 800);
}

function toggleFav(text) {
    if (state.favorites.includes(text)) {
        state.favorites = state.favorites.filter(f => f !== text);
    } else {
        state.favorites.push(text);
    }
    localStorage.setItem("favorites", JSON.stringify(state.favorites));
    render();
}

function go(page) {
    state.page = page;
    render();
}

render();