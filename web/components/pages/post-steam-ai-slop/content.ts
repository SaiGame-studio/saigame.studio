import type { Lang } from "@/lib/lang";

type OpinionCopy = {
  /** the opening sentence is split around the game name, which links to its page */
  opening: [string, string];
  introduction: string[];
  surveyAlt: string;
  argument: string[];
  effortTitle: string;
  effort: string[];
};

export const COPY: Record<Lang, OpinionCopy> = {
  en: {
    opening: [
      "I just finished putting ",
      ", my brainchild, up on Steam. This should have been the happiest moment after all those days of grinding on the game. But honestly, as I ticked the boxes on the release declaration, what I felt was a hurt and frustration I can’t quite put into words.",
    ],
    introduction: [
      "Not because the process is strict, but because of how Steam currently places AI technology alongside harmful content. Sitting in front of the declaration screen for Infinite Bookshelf, I couldn’t stop thinking about it…",
    ],
    surveyAlt: "The Steamworks content survey for Infinite Bookshelf: Generative AI sits in the same list as Mature Content, Violence, Drugs and Nudity and Sex",
    argument: [
      "I have always had great respect for Valve and what they’ve built with Steam. Even as I write this, I support how Steam is trying to keep the market’s quality in check in the middle of the AI content storm.",
      "But there is a quiet unfairness here: AI content sits in the same survey as violence, drugs and adult content. Without meaning to, it plants a bias that anything touching AI is harmful, is “AI Slop”, is lazy.",
      "If you’ve seen X-Men, you’ll understand how genuine game makers feel right now. Say 90 out of 100 mutants are bad. Locking up all 100 is cruelly unfair to the 10 good ones, who might even use the same powers to save people.",
    ],
    effortTitle: "Don’t judge the dedication by the tool",
    effort: [
      "One person uses AI but spends 5 years polishing every mechanic, story and experience. Another uses no AI but rushes a game out to the market in 1 month. Who has put in more work?",
      "An AI-drawn image may lack depth, but it’s the game maker’s hands, eye for aesthetics and editing that breathe life into the work.",
      "I fully support clearly labelling games that use AI, to stay transparent with players during this transition. I only hope the community and the platforms put us in a separate box that matches what AI really is, a technological tool, instead of labelling it like harmful content.",
    ],
  },
  vi: {
    opening: [
      "Vừa hoàn tất khâu đăng tải đứa con tinh thần ",
      " lên Steam. Đáng lẽ đây phải là lúc vui nhất sau bao ngày tháng cặm cụi làm game, nhưng thú thật, cảm giác của tôi lúc tích vào bảng khai báo phát hành lại là một sự chạnh lòng và bức xúc khó tả.",
    ],
    introduction: [
      "Không phải vì quy trình khắt khe, mà vì cách Steam đang đặt công nghệ AI ngang hàng với những nội dung độc hại. Ngồi nhìn màn hình khai báo cho Infinite Bookshelf mà tôi cứ nghĩ mãi…",
    ],
    surveyAlt: "Bảng khảo sát nội dung trên Steamworks của Infinite Bookshelf: mục Generative AI nằm chung danh sách với Mature Content, Violence, Drugs và Nudity and Sex",
    argument: [
      "Tôi luôn dành sự tôn trọng lớn cho Valve và những gì họ đã xây dựng với Steam. Ngay cả khi viết những dòng này, tôi vẫn ủng hộ cách Steam đang nỗ lực kiểm soát chất lượng thị trường giữa cơn bão nội dung AI.",
      "Nhưng có một sự bất công ngầm đang diễn ra: việc xếp nhãn nội dung AI nằm chung nhóm khảo sát với bạo lực, chất kích thích hay nội dung người lớn (Adult Content). Vô hình trung, nó tạo ra một định kiến tâm lý rằng: cứ dính đến AI là độc hại, là “AI Slop” (rác AI), là lười biếng.",
      "Nếu từng xem X-Men, bạn sẽ hiểu cảm giác của những nhà làm game chân chính lúc này. Giả sử trong 100 dị nhân có 90 kẻ xấu, việc giam cầm cả 100 người là sự bất công tàn nhẫn với 10 người lương thiện còn lại, những người thậm chí có thể dùng năng lực đó để cứu người.",
    ],
    effortTitle: "Đừng dùng công cụ để phán xét tâm huyết",
    effort: [
      "Nếu một người dùng AI nhưng dành 5 năm để trau chuốt từng cơ chế, cốt truyện, trải nghiệm; so với một người không dùng AI nhưng làm cẩu thả trong 1 tháng để tung ra thị trường — ai mới là người bỏ nhiều công sức hơn?",
      "Một bức ảnh do AI vẽ có thể thiếu chiều sâu, nhưng chính bàn tay, tư duy thẩm mỹ và sự biên tập của người làm game mới là thứ thổi hồn vào tác phẩm.",
      "Tôi hoàn toàn ủng hộ việc phân loại rõ ràng game có sử dụng AI để minh bạch với người chơi trong giai đoạn giao thời này. Chỉ mong cộng đồng và các nền tảng hãy đặt chúng tôi ở một ngăn riêng đúng với bản chất của một công cụ công nghệ, thay vì dán nhãn như một nội dung độc hại.",
    ],
  },
  ja: {
    opening: [
      "心血を注いだ『",
      "』をSteamに登録し終えました。何日もこつこつ作ってきた後の、一番うれしい瞬間のはずでした。でも正直に言うと、リリース申告の欄にチェックを入れたとき、言葉にしがたい悔しさと憤りを感じました。",
    ],
    introduction: [
      "手続きが厳しいからではありません。SteamがAI技術を有害なコンテンツと同列に扱っているように見えるからです。Infinite Bookshelfの申告画面を前に、ずっと考え込んでしまいました…",
    ],
    surveyAlt: "Infinite BookshelfのSteamworksコンテンツ調査。生成AIの項目がMature Content、Violence、Drugs、Nudity and Sexと同じ一覧に並んでいる",
    argument: [
      "私はValveと、彼らがSteamで築いてきたものを心から尊敬しています。これを書いている今も、AIコンテンツの嵐の中で市場の質を保とうとするSteamの取り組みを支持しています。",
      "それでも、目立たない不公平があります。AIコンテンツの申告が、暴力、薬物、アダルトコンテンツと同じアンケートに並んでいることです。その結果、「AIが関わるものは有害で、『AI Slop』（AIのゴミ）で、手抜きだ」という先入観が知らず知らずのうちに生まれてしまいます。",
      "『X-MEN』を観たことがあれば、今の真剣なゲーム制作者の気持ちがわかるはずです。100人のミュータントのうち90人が悪人だとしても、100人全員を閉じ込めるのは、残りの善良な10人に対してあまりに残酷で不公平です。彼らはその力で人を救えるかもしれないのに。",
    ],
    effortTitle: "道具で情熱を裁かないでほしい",
    effort: [
      "AIを使いながら5年かけて仕組み、物語、体験を一つひとつ磨き上げた人と、AIを使わずに1か月で雑に作って市場に出した人。より多くの労力を注いだのはどちらでしょうか？",
      "AIが描いた絵には深みが足りないかもしれません。それでも作品に魂を吹き込むのは、ゲーム制作者の手と美的センス、そして編集の力です。",
      "AIを使ったゲームをはっきり分類し、この過渡期にプレイヤーへの透明性を保つことには全面的に賛成です。ただ、コミュニティとプラットフォームには、有害なコンテンツのようなラベルを貼るのではなく、技術的な道具という本質に合った別の枠に私たちを置いてほしいと願っています。",
    ],
  },
};
