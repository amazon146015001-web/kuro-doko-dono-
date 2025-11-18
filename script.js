// 雑学クイズデータ
const triviaQuestions = [
    {
        question: "世界で最も小さい国はどこでしょう？",
        options: ["モナコ", "バチカン市国", "サンマリノ", "リヒテンシュタイン"],
        correct: 1,
        explanation: "バチカン市国は面積約0.44平方キロメートルで、世界最小の独立国家です。"
    },
    {
        question: "人間の体で最も硬い部分はどこでしょう？",
        options: ["骨", "歯のエナメル質", "爪", "頭蓋骨"],
        correct: 1,
        explanation: "歯のエナメル質は人体で最も硬い組織です。"
    },
    {
        question: "タコの心臓はいくつあるでしょう？",
        options: ["1つ", "2つ", "3つ", "4つ"],
        correct: 2,
        explanation: "タコには心臓が3つあり、1つは全身に血液を送り、残り2つは各えらに血液を送ります。"
    },
    {
        question: "世界で最も深い海溝はどこでしょう？",
        options: ["日本海溝", "マリアナ海溝", "トンガ海溝", "ペルー・チリ海溝"],
        correct: 1,
        explanation: "マリアナ海溝の最深部は約11,000メートルで、世界で最も深い場所です。"
    },
    {
        question: "ハチドリは1秒間に何回羽ばたくでしょう？",
        options: ["約20回", "約40回", "約80回", "約200回"],
        correct: 2,
        explanation: "ハチドリは1秒間に約80回も羽ばたきます。種類によっては200回以上の場合もあります。"
    },
    {
        question: "世界で最も長い川はどれでしょう？",
        options: ["アマゾン川", "ナイル川", "長江", "ミシシッピ川"],
        correct: 1,
        explanation: "ナイル川は全長約6,650キロメートルで、世界最長の川とされています。"
    },
    {
        question: "人間の体には骨が何本あるでしょう？",
        options: ["約180本", "約206本", "約250本", "約300本"],
        correct: 1,
        explanation: "成人の人間には約206本の骨があります。赤ちゃんの時はもっと多く、成長とともに融合します。"
    },
    {
        question: "地球上で最も速い動物はどれでしょう？",
        options: ["チーター", "ハヤブサ", "カジキマグロ", "ダチョウ"],
        correct: 1,
        explanation: "ハヤブサは急降下時に時速390キロメートル以上に達し、地球上で最も速い動物です。"
    },
    {
        question: "富士山の高さは約何メートルでしょう？",
        options: ["約2,776メートル", "約3,376メートル", "約3,776メートル", "約4,176メートル"],
        correct: 2,
        explanation: "富士山の標高は3,776メートルで、日本で最も高い山です。"
    },
    {
        question: "コアラの主食であるユーカリの葉は何を含んでいるでしょう？",
        options: ["糖分", "毒", "カフェイン", "塩分"],
        correct: 1,
        explanation: "ユーカリの葉には毒が含まれていますが、コアラはそれを分解できる特殊な消化器官を持っています。"
    },
    {
        question: "世界で最も高い山はどれでしょう？",
        options: ["K2", "エベレスト", "キリマンジャロ", "マッキンリー"],
        correct: 1,
        explanation: "エベレストは標高8,849メートルで、世界最高峰の山です。"
    },
    {
        question: "月が地球の周りを一周するのにかかる時間は？",
        options: ["約7日", "約14日", "約27日", "約30日"],
        correct: 2,
        explanation: "月は約27.3日かけて地球の周りを一周します。"
    },
    {
        question: "世界で最も多く話されている言語は？",
        options: ["英語", "スペイン語", "中国語", "ヒンディー語"],
        correct: 2,
        explanation: "中国語（マンダリン）は母語話者数が世界最多で、約10億人以上が話しています。"
    },
    {
        question: "人間の脳は体重の約何パーセントを占めるでしょう？",
        options: ["約2%", "約10%", "約20%", "約30%"],
        correct: 0,
        explanation: "脳は体重の約2%を占めますが、エネルギー消費は全体の約20%にもなります。"
    },
    {
        question: "光が太陽から地球に届くまでの時間は？",
        options: ["約8秒", "約8分", "約8時間", "約8日"],
        correct: 1,
        explanation: "太陽からの光は約8分20秒で地球に到達します。"
    }
];

// ゲーム状態
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];
const TOTAL_QUESTIONS = 10;

// DOM要素
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const resultMessage = document.getElementById('result-message');
const nextButton = document.getElementById('next-button');
const scoreElement = document.getElementById('score');
const questionNumberElement = document.getElementById('question-number');
const totalQuestionsElement = document.getElementById('total-questions');
const quizContainer = document.getElementById('quiz-container');
const finalScreen = document.getElementById('final-screen');
const finalScoreElement = document.getElementById('final-score');
const finalTotalElement = document.getElementById('final-total');
const resultComment = document.getElementById('result-comment');
const restartButton = document.getElementById('restart-button');

// ゲーム初期化
function initGame() {
    currentQuestionIndex = 0;
    score = 0;
    selectedQuestions = getRandomQuestions(TOTAL_QUESTIONS);

    scoreElement.textContent = score;
    totalQuestionsElement.textContent = TOTAL_QUESTIONS;

    quizContainer.classList.remove('hidden');
    finalScreen.classList.add('hidden');

    loadQuestion();
}

// ランダムに問題を選択
function getRandomQuestions(count) {
    const shuffled = [...triviaQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// 問題を読み込む
function loadQuestion() {
    const question = selectedQuestions[currentQuestionIndex];

    questionNumberElement.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;

    optionsContainer.innerHTML = '';
    resultMessage.classList.add('hidden');
    nextButton.classList.add('hidden');

    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
}

// 選択肢を選択
function selectOption(selectedIndex) {
    const question = selectedQuestions[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option');

    // すでに回答済みの場合は何もしない
    if (options[0].classList.contains('disabled')) {
        return;
    }

    // すべての選択肢を無効化
    options.forEach(option => {
        option.classList.add('disabled');
    });

    // 正解/不正解の処理
    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
        score++;
        scoreElement.textContent = score;
        options[selectedIndex].classList.add('correct');
        resultMessage.textContent = `🎉 正解！ ${question.explanation}`;
        resultMessage.classList.add('correct');
        resultMessage.classList.remove('incorrect');
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        resultMessage.textContent = `❌ 不正解。正解は「${question.options[question.correct]}」です。${question.explanation}`;
        resultMessage.classList.add('incorrect');
        resultMessage.classList.remove('correct');
    }

    resultMessage.classList.remove('hidden');
    nextButton.classList.remove('hidden');
}

// 次の問題へ
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < selectedQuestions.length) {
        loadQuestion();
    } else {
        showFinalScreen();
    }
}

// 最終結果画面を表示
function showFinalScreen() {
    quizContainer.classList.add('hidden');
    finalScreen.classList.remove('hidden');

    finalScoreElement.textContent = score;
    finalTotalElement.textContent = TOTAL_QUESTIONS;

    const percentage = (score / TOTAL_QUESTIONS) * 100;

    if (percentage === 100) {
        resultComment.textContent = "完璧です！素晴らしい雑学王ですね！🏆";
    } else if (percentage >= 80) {
        resultComment.textContent = "素晴らしい！かなりの雑学通ですね！👏";
    } else if (percentage >= 60) {
        resultComment.textContent = "良くできました！まずまずの成績です！😊";
    } else if (percentage >= 40) {
        resultComment.textContent = "まあまあですね。もう少し頑張りましょう！💪";
    } else {
        resultComment.textContent = "もう一度チャレンジしてみましょう！📚";
    }
}

// イベントリスナー
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', initGame);

// ゲーム開始
initGame();
