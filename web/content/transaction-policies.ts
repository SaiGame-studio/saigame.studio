import type { Lang } from "@/lib/lang";

export const TRANSACTION_POLICIES_PATH = "/transaction-policies/";

type PolicyCopy = {
  description: string;
  draft: string;
  date: string;
  intro: string;
  contact: string;
  tebexSupport: string;
  sections: {
    id: string;
    title: string;
    paragraphs: [label: string, text: string][];
  }[];
};

export const TRANSACTION_POLICIES: Record<Lang, PolicyCopy> = {
  vi: {
    description: "Chính sách về giá, thanh toán, hỗ trợ và cung cấp dịch vụ số của SaiGame.",
    draft: "Bản dự thảo",
    date: "11/12/2026",
    intro: "Các chính sách dưới đây áp dụng cho dịch vụ số trên Sai Server và Sai Play, do Công ty TNHH Sai Game vận hành (mã số doanh nghiệp 2301424976).",
    contact: "Liên hệ SaiGame",
    tebexSupport: "Hỗ trợ người mua của Tebex",
    sections: [
      {
        id: "complaints",
        title: "Tiếp nhận và giải quyết phản ánh, yêu cầu, khiếu nại",
        paragraphs: [
          ["Gửi yêu cầu", "Gửi email cho SaiGame, ghi tên hoặc mã tài khoản, dịch vụ liên quan, thời điểm, nội dung và kết quả mong muốn. Với giao dịch, kèm mã đơn, số tiền và chứng từ đã che dữ liệu nhạy cảm. Giữ kín mật khẩu, OTP và thông tin thẻ đầy đủ."],
          ["Tiếp nhận", "SaiGame xác nhận qua email trong 03 ngày làm việc, hướng dẫn bổ sung thông tin nếu cần và thông báo thời hạn dự kiến. Vụ việc có dấu hiệu chiếm đoạt tài khoản, giao dịch trái phép hoặc ảnh hưởng đến người tiêu dùng dễ bị tổn thương được ưu tiên."],
          ["Xác minh và trả kết quả", "SaiGame đối chiếu hồ sơ tài khoản, đơn hàng, trạng thái thanh toán, giao dịch sGem hoặc nhật ký dịch vụ và phối hợp với đối tác thanh toán hoặc studio phát hành khi cần. Kết quả, lý do và biện pháp xử lý được gửi qua email. Người gửi có thể trả lời cùng chuỗi email để bổ sung, hỏi tiến độ hoặc đề nghị xem xét lại, và có quyền liên hệ cơ quan có thẩm quyền."],
          ["Thời gian giải quyết dự kiến", "05 ngày làm việc với vấn đề truy cập tài khoản, 07 ngày với thanh toán, nạp sGem hoặc yêu cầu hoàn tiền, và 10 ngày với gói dịch vụ, vật phẩm số hoặc tranh chấp cần phối hợp. Thời gian tính từ khi có đủ thông tin xác minh. Nếu cần thêm thời gian, SaiGame thông báo lý do, tiến độ và mốc phản hồi mới trong giới hạn pháp luật cho phép. Yêu cầu về dữ liệu cá nhân và yêu cầu thương lượng của người tiêu dùng áp dụng thời hạn riêng theo quy định."],
        ],
      },
      {
        id: "pricing",
        title: "Chính sách giá",
        paragraphs: [
          ["Gói nạp và vật phẩm số", "Danh mục gói đang mở bán ghi số sCoin hoặc sGem được ghi có và giá gói. Giá xem trước có thể đổi theo ngôn ngữ hiển thị và phương thức đã chọn. Đơn hoặc trang thanh toán cuối xác định số tiền và đơn vị tiền tệ. Giá vật phẩm bằng đơn giá nhân số lượng, theo sGem hoặc số dư của game. Gói token AI ghi số token và giá bằng sGem."],
          ["Hạn mức game và studio", "Mỗi game có hạn mức cơ bản miễn phí. Materia có giá mỗi lượt mỗi tháng lần lượt là 100, 7.000, 15.000 và 150.000 sCoin cho Uncommon, Rare, Epic và Legendary. Tạo studio miễn phí khi chưa sở hữu studio nào còn tồn tại. Tạo thêm studio thu một lần 50 sCoin. Chỗ cho game, nhóm và chỉ dẫn hệ thống AI lần lượt giá 5, 10 và 10 sCoin. Mua trước 50 chỗ thành viên giá 50 sCoin. Khi thêm thành viên lúc đã hết chỗ, một chỗ phát sinh có thể giá 50 sCoin."],
          ["Sao chép game có trả phí", "Tổng giá gồm giá do chủ game nguồn đặt và phí nền tảng 7% trên giá đó, làm tròn xuống theo đơn vị nguyên, tối thiểu 1 sGem hoặc 1 sCoin theo đơn vị giao dịch. Người mua xem tổng giá trước khi xác nhận. Chủ studio nguồn được ghi có phần giá do chủ game đặt khi giao dịch được xử lý."],
          ["Thuế, phí và thay đổi giá", "Dịch vụ số không có phí vận chuyển. Với cổng bên thứ ba, thuế có thể đã nằm trong giá hoặc được cộng ở bước thanh toán tùy khu vực. Kiểm tra tổng tiền trước khi xác nhận. Ngân hàng hoặc tổ chức phát hành thẻ có thể tính phí đổi ngoại tệ. Ưu đãi áp dụng theo điều kiện được công bố trước khi xác nhận. Với thay đổi phí dịch vụ áp dụng cho bên bán, SaiGame công bố trước ít nhất 20 ngày khi pháp luật yêu cầu."],
        ],
      },
      {
        id: "payment",
        title: "Chính sách về thanh toán",
        paragraphs: [
          ["Tebex Checkout", "Mở trang thanh toán từ đơn hàng, kiểm tra số tiền và đơn vị tiền tệ, chọn phương thức Tebex hiển thị và lưu mã giao dịch hoặc biên nhận."],
          ["SePay", "Quét QR bằng ứng dụng ngân hàng, chuyển đúng số tiền và nội dung ghi trên đơn trước khi hết hạn. SaiGame dùng thông báo giao dịch của SePay để đối soát."],
          ["Ghi có và sử dụng số dư", "Hệ thống ghi có sau khi nhận xác nhận từ Tebex hoặc đối soát thành công khoản chuyển qua SePay. Nếu đã trả tiền nhưng số dư chưa tăng, kiểm tra trạng thái và liên hệ SaiGame với mã đơn trước khi thanh toán lại. sCoin và sGem dùng cho dịch vụ niêm yết theo từng loại số dư và không quy đổi để rút tiền mặt. Mỗi mã quà tặng hợp lệ cấp lượng sCoin đã định và được đổi một lần trên mỗi tài khoản theo thời gian hiệu lực và giới hạn của mã."],
        ],
      },
      {
        id: "service-conditions",
        title: "Điều kiện và hạn chế cung cấp dịch vụ",
        paragraphs: [
          ["Tài khoản và độ tuổi", "Đăng nhập để đặt mua và nhận dịch vụ vào đúng tài khoản, studio hoặc game. Thao tác quản trị yêu cầu quyền tương ứng. Người dưới 16 tuổi hoặc dưới độ tuổi được tự đồng ý theo quy định nơi cư trú chỉ sử dụng dịch vụ và mua sGem với sự đồng ý và giám sát của cha mẹ hoặc người giám hộ."],
          ["Phạm vi sử dụng", "Với đơn tại Việt Nam, SePay dùng chuyển khoản VND theo QR. Với Tebex, khả năng thanh toán phụ thuộc khu vực và phương thức hiện trên trang thanh toán. Thiết bị và khu vực được hỗ trợ của từng game còn phụ thuộc đơn vị phát hành."],
          ["Thời gian và số lượng", "Mỗi đơn nạp chọn một gói đang mở bán. Đơn QR SePay có thời hạn 30 phút. Mỗi game có tối đa 7 lượt Uncommon và 3 lượt mỗi hạng Rare, Epic và Legendary theo bảng giá Materia. Sai Play cho chọn từ 1 đến 99 đơn vị mỗi lần mua vật phẩm nếu còn đủ số lượng. Vật phẩm có thể chịu giới hạn theo người chơi hoặc tổng số lượng trong kỳ."],
          ["Gián đoạn", "Dịch vụ có thể gián đoạn khi bảo trì, có lỗi kỹ thuật, mất kết nối với bên cung cấp hạ tầng hoặc thanh toán, hoặc xảy ra bất khả kháng. Giữ mã đơn và chứng từ nếu giao dịch đã thanh toán bị ảnh hưởng."],
        ],
      },
      {
        id: "service-and-refunds",
        title: "Cung cấp dịch vụ, chấm dứt và hoàn tiền",
        paragraphs: [
          ["Nhận và sử dụng dịch vụ", "Dùng trình duyệt có kết nối Internet trên máy tính hoặc điện thoại. Thiết bị, phiên bản game và giới hạn dùng đồng thời nếu có áp dụng theo dịch vụ hoặc game. Gói nạp được ghi có vào tài khoản. Materia cấp hạn mức cho game theo kỳ 30 ngày. Token AI cấp vào số dư của game đã chọn. Vật phẩm được cấp vào túi đồ hoặc hộp thư theo cấu hình của game."],
          ["Chấm dứt dịch vụ", "Hủy lượt Materia trong phần Materia của game để dừng kỳ gia hạn tiếp theo. Hạn mức và phí đã trả áp dụng đến hết kỳ hiện tại. Nếu không trừ được sCoin khi tới hạn, hạn mức của lượt đó bị thu hồi. Với yêu cầu chấm dứt khác, gửi email kèm tài khoản, dịch vụ, mã đơn và ngày muốn dừng. SaiGame dự kiến xác nhận trong 03 ngày làm việc và thông báo thời điểm chấm dứt, phần đã sử dụng và khoản hoàn nếu có. Khi chưa công bố rõ thời điểm chấm dứt theo yêu cầu của người mua, áp dụng thời điểm gửi thông báo theo Điều 16 Nghị định 248/2026/NĐ-CP."],
          ["Xóa tài khoản", "Gửi yêu cầu theo mục 13 của Chính sách bảo mật. Việc xóa tài khoản chấm dứt quyền truy cập và số dư sGem gắn với tài khoản. SaiGame xem xét yêu cầu hoàn tiền theo điều kiện giao dịch và pháp luật áp dụng."],
          ["Hoàn tiền và đối soát", "Với đơn thu trùng, dịch vụ chưa được cấp hoặc yêu cầu hoàn khi chấm dứt, gửi SaiGame mã đơn, số tiền, thời điểm và chứng từ đã che dữ liệu nhạy cảm. Với đơn Tebex, liên hệ hỗ trợ người mua của Tebex để xác nhận điều kiện và phương thức hoàn. Với đơn SePay đủ điều kiện, phương thức dự kiến là SaiGame chuyển khoản lại sau khi xác minh người nhận. Khoản hoàn đủ điều kiện với giao dịch bằng sCoin hoặc sGem dùng cùng loại số dư. Token AI đã cấp không tự hoàn sGem. SaiGame tiếp nhận lỗi giao dịch và yêu cầu theo quyền của người mua được pháp luật bảo vệ."],
        ],
      },
    ],
  },
  en: {
    description: "SaiGame’s policies on pricing, payment, support and digital service delivery.",
    draft: "Draft",
    date: "December 11, 2026",
    intro: "These policies cover digital services on Sai Server and Sai Play, operated by Sai Game Company Limited (enterprise registration number 2301424976).",
    contact: "Contact SaiGame",
    tebexSupport: "Tebex Buyer Support",
    sections: [
      {
        id: "complaints",
        title: "Reports, requests and complaints",
        paragraphs: [
          ["Submit a request", "Email SaiGame with your account name or ID, the service, when the issue occurred, what happened and the outcome you want. For a payment, include the order reference, amount and proof with sensitive details redacted. Keep passwords, one-time codes and full card details private."],
          ["Acknowledgement", "SaiGame acknowledges receipt by email within three business days, asks for missing information if necessary and gives an estimated response date. We prioritize suspected account takeovers, unauthorized payments and cases affecting vulnerable consumers."],
          ["Review and outcome", "SaiGame checks the account, order, payment status, sGem transactions or service logs and works with payment partners or the game publisher when needed. We send the outcome, reasons and proposed remedy by email. You may reply in the same thread to add information, check progress or ask for a review, and you may contact the competent authority."],
          ["Estimated resolution", "Allow five business days for account access issues, seven for payment, sGem top-up or refund requests, and ten for service packages, digital items or disputes requiring coordination. The estimate starts when there is enough information to verify the issue. If more time is needed, SaiGame explains the reason and gives a revised date within the limits set by law. Separate statutory deadlines apply to personal data requests and requests for consumer negotiation."],
        ],
      },
      {
        id: "pricing",
        title: "Pricing policy",
        paragraphs: [
          ["Top-ups and digital items", "The current catalog shows the sCoin or sGem amount and package price. The preview can vary by display language and payment method. The order or final checkout shows the amount and currency payable. The price of a game item is the unit price times the quantity in sGem or the game’s currency. AI token packages show the token quantity and price in sGem."],
          ["Game and studio capacity", "Each game starts with free capacity. Materia costs 100, 7,000, 15,000 and 150,000 sCoin per slot per month for Uncommon, Rare, Epic and Legendary respectively. Creating a studio is free if you own no existing studio. Each additional studio costs 50 sCoin once. Extra game, team and AI system prompt slots cost 5, 10 and 10 sCoin respectively. Fifty member slots bought in advance cost 50 sCoin. Adding a member when no slots remain can cost 50 sCoin for one slot."],
          ["Paid game cloning", "The buyer pays the price set by the source game owner plus a 7% platform fee rounded down to a whole unit, with a minimum of 1 sGem or 1 sCoin in the transaction currency. The total is shown before confirmation. The amount set by the game owner is credited to the source studio owner after processing."],
          ["Taxes, fees and price changes", "Digital services carry no shipping fees. Third-party checkout may show taxes included or add them at checkout depending on location. Check the final total before confirming. Banks or card issuers may charge currency conversion fees. Offers follow the terms shown before confirmation. SaiGame gives at least 20 days’ notice of changes to seller service fees where required by law."],
        ],
      },
      {
        id: "payment",
        title: "Payment policy",
        paragraphs: [
          ["Tebex Checkout", "Open checkout from your order, check the amount and currency, choose an option shown by Tebex and keep the transaction reference or receipt."],
          ["SePay", "Scan the QR code in your banking app and transfer the specified amount with the exact payment reference before expiry. SaiGame uses SePay’s transaction notification to reconcile the transfer."],
          ["Credit and use of balances", "The account is credited after Tebex confirms payment or the SePay transfer is reconciled. If you have paid and your balance has not increased, check the status and contact SaiGame with the order reference before paying again. sCoin and sGem are used for purchases priced in those balances and cannot be cashed out. Each valid gift code grants its specified amount of sCoin once per account, subject to the code’s availability period and redemption limit."],
        ],
      },
      {
        id: "service-conditions",
        title: "Service conditions and limitations",
        paragraphs: [
          ["Accounts and age", "Sign in to purchase and receive the service in the correct account, studio or game. Administrative actions require the corresponding role. Anyone under 16 or under their local age of digital consent may use the services and buy sGem only with the consent and supervision of a parent or guardian."],
          ["Availability by location", "For orders in Vietnam, SePay accepts VND bank transfers via QR. Tebex payment availability depends on the location and methods shown at checkout. Supported devices and territories for individual games also depend on the publisher."],
          ["Time and quantity", "Each top-up order is for one available package. SePay QR orders expire after 30 minutes. The Materia pricing catalog allows up to seven Uncommon slots and three each of Rare, Epic and Legendary per game. Sai Play accepts quantities from one to 99 for a single item purchase when enough stock is available. Items may have per-player or global limits within a sales period."],
          ["Interruptions", "Maintenance, technical failures, outages affecting infrastructure or payment providers, or force majeure may interrupt the service. Keep your order reference and proof if an order already paid for is affected."],
        ],
      },
      {
        id: "service-and-refunds",
        title: "Service delivery, termination and refunds",
        paragraphs: [
          ["Receiving and using services", "Use an internet-connected browser on a computer or phone. Device, game version and any concurrent-device limits depend on the service or game. Top-ups are credited to your account. Materia adds capacity to the game for a 30-day period. AI tokens are credited to the selected game. Digital items are delivered to inventory or the mailbox according to the game’s settings."],
          ["Ending a service", "Cancel a Materia slot from the game’s Materia page to stop its next renewal. The paid capacity and charge cover the current period. If sCoin cannot be debited at renewal, capacity from that slot is removed. For other termination requests, email your account, service, order reference and requested end date. SaiGame’s proposed acknowledgement window is three business days. We explain the end date, service already used and any refund. Where an end date for buyer-initiated termination has not been published, Article 16 of Decree 248/2026/ND-CP applies to the time the buyer sends notice."],
          ["Deleting an account", "Follow section 13 of the Privacy Policy. Account deletion ends access and removes the associated sGem balance. Refund requests are handled under the transaction terms and applicable law."],
          ["Refund and reconciliation", "For duplicate charges, services not delivered or termination refunds, send SaiGame the order reference, amount, time and redacted proof. For Tebex orders, contact Tebex Buyer Support about eligibility and method. For eligible SePay orders, the proposed process is a bank transfer from SaiGame after verifying the recipient. Eligible refunds of sCoin or sGem purchases use the same balance type. Issued AI tokens carry no automatic sGem refund. SaiGame reviews transaction errors and requests protected by consumer law."],
        ],
      },
    ],
  },
  ja: {
    description: "SaiGame の料金、決済、サポート、デジタルサービス提供に関するポリシーです。",
    draft: "草案",
    date: "2026年12月11日",
    intro: "本ポリシーは、SAI GAME COMPANY LIMITED（企業登録番号 2301424976）が運営する Sai Server と Sai Play のデジタルサービスに適用されます。",
    contact: "SaiGame へのお問い合わせ",
    tebexSupport: "Tebex 購入者サポート",
    sections: [
      {
        id: "complaints",
        title: "報告・要望・苦情の受付と対応",
        paragraphs: [
          ["連絡方法", "アカウント名または ID、対象サービス、発生日時、内容、希望する対応をメールでお知らせください。決済の件では注文番号、金額、機密情報を伏せた証憑を添えてください。パスワード、認証コード、カード番号全体は送信しないでください。"],
          ["受付", "SaiGame は受領から3営業日以内にメールで受付を確認し、必要な追加情報と回答予定を案内します。アカウント乗っ取りの疑い、不正な決済、保護を要する消費者に影響する事案を優先します。"],
          ["確認と回答", "アカウント、注文、決済状況、sGem の取引記録またはサービスのログを確認し、必要に応じて決済事業者やゲームの配信元と連携します。結果、理由、対処方法はメールでお知らせします。同じメールに返信して情報追加、進捗確認、再検討の依頼ができます。所轄機関に連絡することもできます。"],
          ["対応の目安", "アカウントへのアクセスは5営業日、決済・sGem のチャージ・返金の依頼は7営業日、サービスパッケージ・デジタルアイテム・関係者との調整が必要な事案は10営業日です。確認に必要な情報が揃った時点から数えます。追加の時間が必要な場合は、法令の範囲内で理由と新しい予定をお知らせします。個人データの請求や消費者による交渉の申出には、別途法定の期限が適用されます。"],
        ],
      },
      {
        id: "pricing",
        title: "料金ポリシー",
        paragraphs: [
          ["チャージとデジタルアイテム", "販売中のパッケージには付与される sCoin または sGem の数量と価格が表示されます。表示価格は言語や選択した決済手段によって変わる場合があります。注文または最終決済画面で支払額と通貨を確認してください。アイテムの合計は sGem またはゲーム内通貨での単価に購入数を掛けた額です。AI トークンのパッケージには数量と sGem での価格が表示されます。"],
          ["ゲームとスタジオの上限", "各ゲームには無料の基本枠があります。Materia は1枠・1か月当たり Uncommon が100、Rare が7,000、Epic が15,000、Legendary が150,000 sCoin です。既存のスタジオを所有していない場合、スタジオの作成は無料です。追加スタジオは1件50 sCoin、ゲーム・チーム・AI システムプロンプトの追加枠は1枠当たりそれぞれ5、10、10 sCoin です。メンバー枠50枠の事前購入は50 sCoin です。空きがない状態でメンバーを追加すると、1枠に50 sCoin かかる場合があります。"],
          ["有料ゲーム複製", "購入者の支払額は元ゲームの所有者が設定した価格と、その7%の手数料の合計です。手数料は小数点以下を切り捨て、取引通貨で最低1 sGem または1 sCoin です。確定前に合計額を表示し、処理後に設定価格分が元のスタジオ所有者に付与されます。"],
          ["税・手数料・料金変更", "デジタルサービスに配送料はかかりません。外部決済では地域に応じて税込表示になる場合と決済時に税が加算される場合があります。確定前に合計額をご確認ください。銀行やカード発行会社が換算手数料を請求する場合があります。優待は確定前に案内された条件に従います。法令で求められる場合、販売者向けサービス料金の変更は適用の20日以上前に公表します。"],
        ],
      },
      {
        id: "payment",
        title: "決済ポリシー",
        paragraphs: [
          ["Tebex Checkout", "注文から決済画面を開き、金額と通貨を確認して Tebex が提示する方法を選びます。取引番号または領収書を保存してください。"],
          ["SePay", "銀行アプリで QR コードを読み取り、有効期間内に指定額と指定の振込内容で送金します。SaiGame は SePay の取引通知で入金を照合します。"],
          ["残高の反映と利用", "Tebex の支払確認または SePay の入金照合後に残高が反映されます。支払済みで残高が増えない場合は、再支払いの前に状況を確認し、注文番号を添えて SaiGame にご連絡ください。sCoin と sGem は各残高で表示されたサービスに利用でき、現金として引き出すことはできません。有効なギフトコードは、期間と利用上限の範囲内でアカウントごとに1回、所定の sCoin に交換できます。"],
        ],
      },
      {
        id: "service-conditions",
        title: "サービスの利用条件と制限",
        paragraphs: [
          ["アカウントと年齢", "ログインして対象のアカウント、スタジオまたはゲームを選んでください。管理操作には対応する権限が必要です。16歳未満または居住地のデジタル同意年齢に達していない方は、保護者の同意と監督の下でサービスを利用し、sGem を購入してください。"],
          ["地域による提供範囲", "ベトナム国内の注文では、SePay で QR コードによる VND の銀行振込が利用できます。Tebex の決済可否は地域と決済画面に表示される方法によります。各ゲームの対応機器と提供地域は配信元の条件にも従います。"],
          ["期間と数量", "1件のチャージ注文で販売中のパッケージを1つ選択できます。SePay の QR 注文は30分で期限切れになります。Materia の料金表では1ゲームにつき Uncommon が最大7枠、Rare、Epic、Legendary は各3枠です。Sai Play のアイテムは在庫の範囲内で1回に1〜99個を選択できます。販売期間ごとにプレイヤー別または全体の購入上限が設けられる場合があります。"],
          ["利用の中断", "メンテナンス、技術障害、インフラや決済サービスの障害、不可抗力により利用が中断される場合があります。支払済みの注文に影響があった場合は、注文番号と証憑を保管してください。"],
        ],
      },
      {
        id: "service-and-refunds",
        title: "サービス提供・終了・返金",
        paragraphs: [
          ["提供方法と利用期間", "インターネットに接続したパソコンやスマートフォンのブラウザーをご利用ください。対応機器、ゲームのバージョン、同時利用台数の制限がある場合は各サービスまたはゲームの条件に従います。チャージはアカウント、Materia は30日間の利用枠として対象ゲーム、AI トークンは選択したゲームに付与されます。アイテムはゲームの設定に従い、所持品またはメールボックスに届きます。"],
          ["サービスの終了", "ゲームの Materia 画面で対象枠を解約すると次回の更新が停止します。支払済みの枠と料金は当期末まで適用されます。更新時に sCoin を引き落とせない場合は対象枠が取り消されます。その他の終了依頼はアカウント、サービス、注文番号、希望日をメールでお知らせください。受付確認の案は3営業日以内です。終了日、利用済みの部分、対象となる返金をご案内します。購入者からの終了について終了時点が公表されていない場合は、政令248/2026/ND-CP第16条に従い購入者が通知を送信した時点が適用されます。"],
          ["アカウントの削除", "プライバシーポリシーの第13項に従って申請してください。削除するとアクセス権と当該アカウントの sGem 残高が失われます。返金の依頼は取引条件と適用法令に従って確認します。"],
          ["照合と返金", "二重請求、未提供のサービス、終了に伴う返金の依頼については、注文番号、金額、日時、機密情報を伏せた証憑を SaiGame にお送りください。Tebex の注文は購入者サポートに返金の条件と方法をご確認ください。返金対象の SePay 注文については、受取人を確認した後に SaiGame が銀行振込で返金する方法を予定しています。sCoin または sGem で支払った取引の返金には同じ残高を使用します。付与済み AI トークンの sGem は自動返金されません。取引エラーや法令で認められた消費者からの依頼は SaiGame が確認します。"],
        ],
      },
    ],
  },
};
