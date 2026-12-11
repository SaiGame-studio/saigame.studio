import type { Lang } from "@/lib/lang";

type ReviewCopy = {
  introduction: string;
  insight: string;
  prototypeTitle: string;
  prototype: string[];
  bowTitle: string;
  bow: string[];
  handoffTitle: string;
  handoff: string[];
  limitationsSource: string;
  valueTitle: string;
  value: string[];
};

export const COPY: Record<Lang, ReviewCopy> = {
  en: {
    introduction: "Unity Spark made us a playable 3D archery game. Then it put the bow in the wrong hand. The character held the bow in its right hand and the arrow in its left, even after we asked for a left-hand bow and a right-hand draw. It took roughly five or six prompts to get the grip right.",
    insight: "Our verdict after trying the Unity Spark closed beta: it’s excellent for finding out whether a game idea is fun. We’d hold off paying for it as a production tool until we have a way to carry a working prototype into Unity Editor.",
    prototypeTitle: "Where Unity Spark earns its keep",
    prototype: [
      "Unity Spark is Unity’s browser-based creation tool with a built-in AI assistant. In our archery experiment, the first prompt produced a rough version of the core gameplay in about 20 minutes. After two hours and three or four prompts, there was enough there to play and judge the idea.",
      "On a separate game idea, about six hours of brainstorming and iteration were enough to see that it was playable and fun. We estimated about two days to reach a comparable first pass in our desktop Unity workflow, where we’d spend more time setting things up so we could keep building on them. That’s our experience with those projects, and the biggest reason we’d open Spark again.",
    ],
    bowTitle: "The backwards bow was the first warning",
    bow: [
      "The draw animation looked plausible on its own. The mistake was how the bow and arrow were attached to the hands. We asked Spark to switch hands and rotate the bow. It eventually corrected the grip after several attempts.",
      "A second problem remained. When the character ran, the running animation pulled the upper body out of its aiming pose. The legs should be able to keep moving while the torso and arms hold the bow steady. Repeated prompts failed to get that result in our trial. In Unity Editor, we’d adjust the animation layers directly and verify the result by running and aiming at the same time.",
      "The generated animals were usable as placeholders. For a polished PC game, we’d want more control over how the assets look and how our purchased assets fit into the project. The bow mattered more to us than the scenery because aiming is the mechanic the player feels every time they act.",
    ],
    handoffTitle: "The bigger issue is taking the prototype into Unity Editor",
    handoff: [
      "Our usual workflow is to keep the parts of a prototype that work and develop them further. In the beta we tried, we had no workable way to take the whole Spark project into desktop Unity Editor. Proving the game loop in a few hours still helped. Rebuilding it to carry on in Unity would eat into that time saving.",
      "Publishing is a separate consideration. Unity documents Unity Play and Google Playground as the publishing destinations, with Playground available only in selected countries. The documented workflow produces browser games. If your goal is a native PC or mobile release, factor in the work of moving beyond the prototype before you spend much time polishing it.",
    ],
    limitationsSource: "Unity Spark’s documented platform and publishing limits",
    valueTitle: "Is Unity Spark worth paying for?",
    value: [
      "For a studio that needs to show a playable pitch in a day or two, the time saved can justify paying even if the prototype is disposable. For our own game development, we want the work we pay for to survive the prototype. The roughly $10 figure we considered was a hypothetical price with an allowance comparable to our beta experience.",
      "We’d use Spark for brainstorming and for testing whether the core loop feels good. Once the project depends on precise animation or shipping a commercial build, our decision comes down to whether we can keep developing the same project in Unity Editor.",
    ],
  },
  vi: {
    introduction: "Unity Spark dựng được game bắn cung 3D chơi được. Rồi AI cho nhân vật cầm ngược cung. Tay phải cầm cung, tay trái giữ tên, trong khi mình yêu cầu tay trái cầm cung và tay phải kéo dây. Mình phải nhắc khoảng 5–6 lượt prompt mới sửa được cách cầm.",
    insight: "Sau khi thử bản closed beta, mình đánh giá Unity Spark rất đáng dùng để xem một ý tưởng game có vui hay không. Còn để trả tiền dùng cho dự án thật, mình cần một đường đưa bản mẫu sang Unity Editor để làm tiếp.",
    prototypeTitle: "Điểm mạnh nhất của Unity Spark là dựng prototype nhanh",
    prototype: [
      "Unity Spark là công cụ làm game trên trình duyệt của Unity, có trợ lý AI tích hợp. Với game bắn cung, prompt đầu tiên chạy khoảng 20 phút là đã có phần gameplay cốt lõi ở dạng thô. Sau khoảng hai tiếng và 3–4 lượt prompt, mình có một bản đủ để chơi và đánh giá ý tưởng.",
      "Với một ý tưởng khác, mình dành khoảng sáu tiếng để brainstorm và chỉnh đi chỉnh lại. Cuối buổi đã có bản cho thấy ý tưởng khả thi và chơi vui. Theo cách mình thường làm trong Unity Editor, một bản mẫu tương đương có thể mất khoảng hai ngày, vì mình dành thêm thời gian để những phần đã làm có thể dùng tiếp. Đây là ước tính từ quy trình của mình, và cũng là lý do lớn nhất khiến mình muốn dùng Spark tiếp.",
    ],
    bowTitle: "Cầm ngược cung chỉ là lỗi đầu tiên",
    bow: [
      "Hoạt ảnh kéo cung khi nhìn riêng trông hợp lý. Vấn đề nằm ở cách gắn cung và tên vào hai tay. Mình đã yêu cầu đổi tay và xoay lại hướng cung. Spark sửa được sau nhiều lượt nhắc.",
      "Sau đó vẫn còn lỗi khi vừa chạy vừa ngắm. Đáng lẽ phần chân tiếp tục chạy, còn thân trên và hai tay giữ ổn định tư thế ngắm. Trong bản mình thử, hoạt ảnh chạy vẫn kéo lệch tư thế cầm cung. Mình thử thêm prompt mà chưa sửa được như ý. Với Unity Editor, mình sẽ chỉnh trực tiếp các lớp animation rồi kiểm tra lại bằng thao tác vừa chạy vừa ngắm.",
      "Các mẫu thú AI tạo ra đủ dùng để thử game. Với một bản PC cần đồ họa chỉn chu hơn, mình muốn kiểm soát hình ảnh và cách dùng lại asset đã mua. Trong game bắn cung, lỗi tư thế ngắm đáng ưu tiên hơn cảnh vật vì người chơi gặp nó ở mỗi lần kéo cung.",
    ],
    handoffTitle: "Vướng mắc lớn hơn là mang dự án sang Unity Editor",
    handoff: [
      "Mình thường giữ lại những phần đã chạy ổn trong prototype để phát triển tiếp. Trong bản beta đã thử, mình chưa có cách mang cả dự án từ Spark sang Unity Editor trên máy. Dựng nhanh vẫn giúp xác nhận ý tưởng, nhưng phải làm lại từ đầu thì lợi thế thời gian giảm đi đáng kể.",
      "Khâu phát hành cũng ảnh hưởng đến quyết định. Unity công bố hai đích đăng game là Unity Play và Google Playground, trong đó Playground chỉ khả dụng ở một số quốc gia. Quy trình hiện được tài liệu mô tả là cho game chạy trên trình duyệt. Nếu đích đến của bạn là bản cài PC hoặc mobile, hãy tính phần việc sau prototype trước khi đầu tư chỉnh cho bản mẫu thật đẹp.",
    ],
    limitationsSource: "Giới hạn nền tảng và phát hành theo tài liệu Unity",
    valueTitle: "Unity Spark có đáng tiền không?",
    value: [
      "Nếu studio cần một bản chơi được để trình bày ý tưởng trong một hoặc hai ngày, tiền mua thời gian có thể đáng, kể cả khi prototype chỉ dùng một lần. Với cách mình làm game, phần đã bỏ tiền và thời gian vào phải có đường phát triển tiếp. Mốc khoảng 10 USD mình cân nhắc là giả định, với điều kiện mức sử dụng tương đương lúc thử beta.",
      "Mình sẽ dùng Spark để brainstorm và thử xem vòng chơi cốt lõi có vui không. Còn với dự án cần kiểm soát animation chặt hoặc phát hành thương mại, quyết định của mình phụ thuộc vào việc có thể tiếp tục phát triển chính dự án đó trong Unity Editor hay không.",
    ],
  },
  ja: {
    introduction: "Unity Sparkで遊べる3D弓ゲームができました。ところが、AIは弓を反対の手に持たせました。左手で弓を持ち、右手で弦を引くよう頼んだのに、キャラクターは右手に弓、左手に矢を持っていました。持ち方を直すまでに、だいたい5〜6回の指示が必要でした。",
    insight: "クローズドベータを試した結論です。ゲームのアイデアが面白いかを試す用途では優秀です。本制作のために費用を払うかは、試作品をUnity Editorに移して開発を続けられるかで判断します。",
    prototypeTitle: "Unity Sparkの強みは試作の速さ",
    prototype: [
      "Unity Sparkは、AIアシスタントを備えたUnityのブラウザ向け制作ツールです。弓ゲームでは最初の指示から約20分で、粗いながらも遊びの核ができました。約2時間、3〜4回の指示で、遊んでアイデアを評価できる段階に達しました。",
      "別のアイデアでは、約6時間のブレインストーミングと試行で、遊べて面白いと判断できる試作ができました。普段のデスクトップ版Unityの進め方では、同程度の試作に約2日かかると見積もりました。その分、制作を続けられるよう下地も整えます。これは私たちの制作手順での比較で、Sparkをまた使いたい一番の理由です。",
    ],
    bowTitle: "逆向きの弓は最初のサインだった",
    bow: [
      "弓を引くアニメーションだけを見ると自然でした。問題は、どちらの手に弓と矢が取り付けられているかです。手を入れ替え、弓の向きも直すよう頼むと、数回の試行を経て修正できました。",
      "次に残った問題は、走りながら狙うときの姿勢です。脚は走り続け、上半身は弓を安定させたいところですが、走行アニメーションが上半身の構えを崩しました。指示を重ねても、今回の試行では満足のいく結果になりませんでした。Unity Editorなら、アニメーションのレイヤーを直接調整し、走りながら狙って確認します。",
      "生成した動物のモデルは試作に使えました。仕上がりを重視するPCゲームでは、見た目や購入済み素材の再利用をもっと細かく管理したいです。弓ゲームでは、背景よりも射撃姿勢が重要です。プレイヤーが弓を引くたびに触れる動作だからです。",
    ],
    handoffTitle: "最大の課題はUnity Editorへの引き継ぎ",
    handoff: [
      "普段は試作で動くようになった部分を残し、そのまま開発を続けます。今回試したベータでは、Sparkのプロジェクト全体をデスクトップのUnity Editorに移す実用的な方法が見つかりませんでした。短時間でアイデアを検証できても、作り直しが必要なら時間の節約は小さくなります。",
      "公開先も判断に影響します。Unityの資料にはUnity PlayとGoogle Playgroundが挙げられ、後者は一部の国で利用できます。資料で案内されているのはブラウザ向けゲームの公開です。PCやモバイル向けのネイティブ版が目標なら、試作品を磨く前に、その後に必要な工数を見積もっておきたいところです。",
    ],
    limitationsSource: "Unity公式の対応プラットフォームと公開の制約",
    valueTitle: "Unity Sparkにお金を払う価値はある？",
    value: [
      "1〜2日で遊べる企画案を見せたいスタジオなら、試作品を作り捨てる前提でも、時間を買う価値があるでしょう。私たちの制作では、費用と時間をかけた部分を後の開発に残したいと考えます。約10ドルという金額は、ベータ試用時と同程度の利用枠を前提とした仮定です。",
      "Sparkは、アイデア出しや遊びの核の検証に使いたいです。正確なアニメーションや商用リリースが必要になった段階では、同じプロジェクトをUnity Editorで育てられるかが判断の分かれ目です。",
    ],
  },
};
