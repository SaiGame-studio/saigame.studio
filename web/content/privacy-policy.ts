// Privacy Policy content (EN / VI / JA; the Japanese text lives in privacy-policy-ja.ts). Rendered by components/pages/privacy-policy/PrivacyPolicy.tsx.
// One policy for every SaiGame service: saigame.studio, Sai Server (server.saigame.studio), Sai Play (play.saigame.studio), the SDKs and APIs.
// Inline links use the form [label](url); **text** is bold (one bold lead-in per paragraph).
//
import type { Lang } from "@/lib/lang";
import { ja } from "./privacy-policy-ja";

export const LAST_UPDATED: Record<Lang, string> = { en: "December 11, 2026", vi: "11/12/2026", ja: "2026年12月11日" };
export const CONTACT_EMAIL = "simon@saigame.studio"; // section 13 links it directly
export const DISCORD_URL = "https://discord.gg/UU3YarmVde";

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

const en: Block[] = [
  { type: "p", text: "This Privacy Policy explains how SAI GAME COMPANY LIMITED (\"SaiGame\", \"we\", \"us\") collects, uses, shares and protects personal data when you use any of our services:" },
  { type: "ul", items: [
    "the website saigame.studio, our games, courses and community channels;",
    "Sai Server (server.saigame.studio), the game backend platform that studios and developers use to build and run their games, together with its SDKs and APIs;",
    "Sai Play (play.saigame.studio), the portal where players sign in, play, manage their account and sGem, and buy items in games built on Sai Server.",
  ] },
  { type: "p", text: "We process personal data in accordance with the personal data protection laws of Vietnam and the data protection laws of the other countries and regions where our services are available, such as the EU General Data Protection Regulation (GDPR)." },

  { type: "h2", text: "1. Who we are" },
  { type: "p", text: "SaiGame is SAI GAME COMPANY LIMITED (CÔNG TY TNHH SAI GAME), a company registered in Vietnam with enterprise code 2301424976. We develop and publish games, operate Sai Server and Sai Play, and create game-development learning content. You can reach us through the contact details in section 13." },
  { type: "p", text: "For our own websites, accounts, payments and games, SaiGame is the data controller. For player data in games that other studios build on Sai Server, our role is described in section 3." },

  { type: "h2", text: "2. Information we collect" },
  { type: "p", text: "**Websites.** When you visit saigame.studio, server.saigame.studio or play.saigame.studio, our servers automatically record technical data needed to deliver and secure them, such as IP address, browser and device type, pages requested, date and time, and referring page." },
  { type: "p", text: "**Sai accounts.** One Sai account is used on Sai Server, Sai Play and in games built on Sai Server. When you create or use an account, we process:" },
  { type: "ul", items: [
    "Account data: email address, username, display name, time zone, email verification status and last sign-in time. Your password is stored only as a one-way hash, never in readable form.",
    "Sign-in with Google: your Google account identifier, email address and name, as shared by Google.",
    "Linked Steam account (optional): your Steam ID and, when you claim Steam rewards, whether you own the games involved.",
    "Two-factor authentication (optional): the settings and recovery codes needed to verify you, stored in protected form.",
  ] },
  { type: "p", text: "**Sai Server (studios and developers).** When you use Sai Server, we also process the data of your studios and games: studio and team membership and roles, game configuration and content, files you upload, API keys, notification settings, messages you send to our support, and the content you send to AI features (see below)." },
  { type: "p", text: "**Players and gameplay.** When you play a game built on Sai Server or use Sai Play, we process the game data of your account: gamer profiles and progress, cloud saves, inventory and virtual items, in-game currencies, quests, leaderboards, mailbox messages, shop and gacha purchase history, and any custom data the game sends to Sai Server. For some actions, such as shop and gacha purchases, we also record the IP address and device information used." },
  { type: "p", text: "**Payments and sGem.** When you buy sGem packages, subscriptions or AI token packages, we record the package, amount, currency, payment method, the payment provider's transaction ID, the payment status and time. We also keep your sGem wallet balance and sGem transaction history (top-ups, purchases, refunds). Card and bank account details are entered on the payment provider's pages and processed by that provider; we do not receive or store your card number." },
  { type: "p", text: "**AI features.** When a studio member uses the AI features of Sai Server, the prompts and game content you submit are sent to the AI provider that produces the answer, and we keep the conversation and token usage so that you can view your history and so that usage can be billed." },
  { type: "p", text: "**Community, courses and recruitment.** When you interact with us on community platforms or watch our courses, we see the information those platforms make available, such as your username and the messages you send us. If you apply for a job, we process the information you choose to send, such as your CV, portfolio and contact details." },
  { type: "p", text: "**Contacting us.** If you contact us, we process your message and the contact details you provide in order to reply." },

  { type: "h2", text: "3. Player data in games built by other studios" },
  { type: "p", text: "Many games on Sai Server are built and published by independent studios, not by SaiGame. For player data in those games, the studio decides why and how the data is used and is the data controller. SaiGame stores and processes that data on the studio's behalf, as a data processor, only to provide Sai Server to the studio, and does not use it for its own purposes except for security, fraud prevention, billing and legal obligations." },
  { type: "p", text: "Each studio is responsible for its own privacy notice and, where required, for obtaining players' consent. If you have a request about your data in such a game, please contact the studio that publishes it; we will help the studio answer your request. Your Sai account data, payments and sGem wallet remain under SaiGame's responsibility as described in this policy." },

  { type: "h2", text: "4. How we use your information" },
  { type: "ul", items: [
    "To create and secure your account, sign you in, verify your email address and protect you with two-factor authentication if you enable it.",
    "To provide Sai Server, Sai Play, our games and websites, including storing game data and running the features you choose to use.",
    "To process payments, credit sGem and packages to your account, handle refunds, and keep accounting and tax records.",
    "To send service emails, such as email verification, password resets and notices about your linked accounts.",
    "To keep our services secure and fair, including preventing fraud, cheating, payment abuse and spam accounts, and fixing bugs and crashes.",
    "To improve our services using aggregated statistics.",
    "To answer your requests, provide support and review job applications.",
    "To comply with our legal obligations and to establish, exercise or defend legal claims.",
  ] },
  { type: "p", text: "We rely on the performance of our agreement with you, our legitimate interests (such as security, anti-fraud and service improvement), your consent where it is required, and our legal obligations. We do not sell your personal data and we do not use it for automated decisions that significantly affect you." },

  { type: "h2", text: "5. Cookies and local storage" },
  { type: "ul", items: [
    "Sign-in: Sai Server and Sai Play use secure cookies, shared across saigame.studio subdomains, and browser storage to keep you signed in. These are strictly necessary for the service you request.",
    "Preferences: we store your language, theme and similar choices in your browser.",
    "Analytics: we use Google Analytics on saigame.studio and server.saigame.studio to understand page visits, traffic sources and actions such as following a product link, signing up or creating a studio or game. Google Analytics uses cookies to recognize browsers across these sites. Our custom analytics events do not include email addresses, passwords, studio or game names, or API keys.",
  ] },
  { type: "p", text: "Embedded content from other websites, such as videos or store widgets, may set its own cookies when it loads. Its use is governed by the privacy policy of the provider." },

  { type: "h2", text: "6. Sharing your information" },
  { type: "p", text: "We share personal data only when needed, and only the data each party needs:" },
  { type: "ul", items: [
    "Hosting and infrastructure providers that run our servers, network protection and file storage (such as Cloudflare), on our behalf.",
    "Payment providers receive the information needed to process and reconcile your transaction and send us its status. Our current payment providers are Tebex and SePay. Available providers may change over time. You can check the provider for your transaction on the [Sai Server payment page](https://server.saigame.studio/payment) or the [Sai Play sGem purchase page](https://play.saigame.studio/sgem) before paying.",
    "AI providers (Anthropic, Google and OpenAI), only for the content you submit to AI features.",
    "Email service providers that deliver our service emails, and an email validation service used at sign-up to block invalid and disposable addresses.",
    "Google and Valve (Steam), when you choose to sign in with Google or link your Steam account, and Google Analytics as described in section 5.",
    "The studio that publishes a game, for your player data in that game, as described in section 3.",
    "Competent authorities when required by law, or to protect the rights, safety and security of our users, our company or others.",
    "A successor organization in case of a merger, acquisition or transfer of our business, which will remain bound by this policy.",
  ] },
  { type: "p", text: "Our service providers may use the data only to provide their service to us and must protect it." },

  { type: "h2", text: "7. International transfers" },
  { type: "p", text: "Our main servers are located in Singapore, and our service providers and partner platforms may process data in other countries. When we transfer personal data abroad, we do so in accordance with applicable law, including the procedures required by Vietnamese law, and with appropriate safeguards." },

  { type: "h2", text: "8. How long we keep data" },
  { type: "ul", items: [
    "Account data and game data: while your account is active, or until you or, for its games, the studio ask us to delete it.",
    "Game data of a studio: while the studio uses Sai Server. A deleted studio can be restored for a period; the studio owner can ask us to permanently delete its data.",
    "Payment records and sGem transactions: for the period required by accounting and tax law, even after the account is deleted.",
    "Technical and security logs: for a limited period, unless needed to investigate a security issue or abuse.",
    "Support messages, contact messages and job applications: for as long as needed to handle them.",
  ] },
  { type: "p", text: "We may keep data longer where the law requires it or to resolve disputes." },

  { type: "h2", text: "9. Security" },
  { type: "p", text: "We use technical and organizational measures appropriate to the risk, such as encrypted connections (HTTPS), hashed passwords, optional two-factor authentication, encryption of sensitive configuration, access control and limited staff access to personal data. No system is completely secure; if a data breach affects your rights, we will notify you and the competent authority as required by law." },

  { type: "h2", text: "10. Children" },
  { type: "p", text: "If you are under 16 (or the age of digital consent in your country), please use our services, and buy sGem, only with the consent and supervision of a parent or guardian. Where the law requires parental consent to process a child's data, we process it only with that consent. If you believe a child has given us personal data without the required consent, contact us and we will delete it." },

  { type: "h2", text: "11. Your rights" },
  { type: "p", text: "Subject to applicable law, you have the right to:" },
  { type: "ul", items: [
    "be informed about and access the personal data we hold about you;",
    "have inaccurate data corrected, and request deletion of your data or of your account;",
    "withdraw your consent at any time, without affecting processing carried out before the withdrawal;",
    "restrict or object to certain processing, and receive your data in a portable format;",
    "lodge a complaint with the competent data protection authority.",
  ] },
  { type: "p", text: "Sign in and open your [Sai Server profile](https://server.saigame.studio/profile) to view your account details and edit your display name and time zone. To access or correct other data, get a copy, withdraw consent, ask us to delete or securely destroy data, limit or object to processing, or delete your account, follow section 13." },
  { type: "p", text: "Deleting an account also removes its sGem balance. Any refund is handled under our payment policy and applicable law." },

  { type: "h2", text: "12. Changes to this policy" },
  { type: "p", text: "We may update this policy as our services evolve or when the law changes. The \"last updated\" date shows when it was last revised; for significant changes we will provide a more visible notice, such as an email or a notice on Sai Server and Sai Play." },

  { type: "h2", text: "13. Privacy requests, reports and complaints" },
  { type: "p", text: "**1. Submit.** Email SAI GAME COMPANY LIMITED at [simon@saigame.studio](mailto:simon@saigame.studio), preferably from the email linked to your account. Tell us which service and data are involved, what happened, and what you want us to do. For a privacy complaint or suspected incident, include the time and any relevant evidence with sensitive details redacted. Keep passwords and verification or recovery codes private." },
  { type: "p", text: "**2. Acknowledge and verify.** We confirm receipt and explain the next steps. We may ask for the minimum information needed to verify your identity, authority to act for someone else, or the facts of the case." },
  { type: "p", text: "**3. Review and respond.** We review the data or incident, take the appropriate action, and reply by email with the outcome, including the reasons for any action we cannot take. For requests submitted under Vietnam’s applicable data protection procedure, we send the initial response within two business days and process the request within the time required by law. If the law permits an extension and we need one, we notify you of the reason and revised deadline. You can reply in the same email thread for a review or contact the competent authority." },
];

const vi: Block[] = [
  { type: "p", text: "Chính sách bảo mật này giải thích cách CÔNG TY TNHH SAI GAME (\"SaiGame\", \"chúng tôi\") thu thập, sử dụng, chia sẻ và bảo vệ dữ liệu cá nhân khi bạn sử dụng các dịch vụ của chúng tôi:" },
  { type: "ul", items: [
    "website saigame.studio, các game, khóa học và kênh cộng đồng của chúng tôi;",
    "Sai Server (server.saigame.studio), nền tảng backend game mà các studio và nhà phát triển dùng để xây dựng và vận hành game, cùng các SDK và API đi kèm;",
    "Sai Play (play.saigame.studio), cổng dành cho người chơi để đăng nhập, chơi game, quản lý tài khoản và sGem, và mua vật phẩm trong các game xây dựng trên Sai Server.",
  ] },
  { type: "p", text: "Chúng tôi xử lý dữ liệu cá nhân theo pháp luật Việt Nam về bảo vệ dữ liệu cá nhân và theo luật bảo vệ dữ liệu của các quốc gia, khu vực khác nơi dịch vụ được cung cấp, chẳng hạn Quy định chung về bảo vệ dữ liệu của EU (GDPR)." },

  { type: "h2", text: "1. Chúng tôi là ai" },
  { type: "p", text: "SaiGame là CÔNG TY TNHH SAI GAME, doanh nghiệp đăng ký tại Việt Nam, mã số doanh nghiệp 2301424976. Chúng tôi phát triển và phát hành game, vận hành Sai Server và Sai Play, và sản xuất nội dung học lập trình game. Bạn có thể liên hệ với chúng tôi theo thông tin ở mục 13." },
  { type: "p", text: "Đối với website, tài khoản, thanh toán và game của chính chúng tôi, SaiGame là bên kiểm soát dữ liệu. Đối với dữ liệu người chơi trong game do studio khác xây dựng trên Sai Server, vai trò của chúng tôi được mô tả ở mục 3." },

  { type: "h2", text: "2. Thông tin chúng tôi thu thập" },
  { type: "p", text: "**Website.** Khi bạn truy cập saigame.studio, server.saigame.studio hoặc play.saigame.studio, máy chủ của chúng tôi tự động ghi lại các dữ liệu kỹ thuật cần thiết để phục vụ và bảo vệ website, như địa chỉ IP, loại trình duyệt và thiết bị, trang được truy cập, ngày giờ và trang dẫn tới." },
  { type: "p", text: "**Tài khoản Sai.** Một tài khoản Sai được dùng chung cho Sai Server, Sai Play và các game xây dựng trên Sai Server. Khi bạn tạo hoặc sử dụng tài khoản, chúng tôi xử lý:" },
  { type: "ul", items: [
    "Dữ liệu tài khoản: địa chỉ email, tên người dùng, tên hiển thị, múi giờ, trạng thái xác minh email và thời điểm đăng nhập gần nhất. Mật khẩu chỉ được lưu dưới dạng băm một chiều, không bao giờ lưu ở dạng đọc được.",
    "Đăng nhập bằng Google: mã định danh tài khoản Google, địa chỉ email và tên do Google chia sẻ.",
    "Liên kết tài khoản Steam (không bắt buộc): Steam ID của bạn và, khi bạn nhận phần thưởng Steam, thông tin bạn có sở hữu game liên quan hay không.",
    "Xác thực hai lớp (không bắt buộc): các thiết lập và mã khôi phục cần thiết để xác minh bạn, được lưu ở dạng bảo vệ.",
  ] },
  { type: "p", text: "**Sai Server (studio và nhà phát triển).** Khi bạn dùng Sai Server, chúng tôi còn xử lý dữ liệu của studio và game của bạn: studio, thành viên nhóm và vai trò, cấu hình và nội dung game, tệp bạn tải lên, API key, thiết lập thông báo, tin nhắn bạn gửi bộ phận hỗ trợ, và nội dung bạn gửi tới các tính năng AI (xem bên dưới)." },
  { type: "p", text: "**Người chơi và dữ liệu chơi game.** Khi bạn chơi game xây dựng trên Sai Server hoặc dùng Sai Play, chúng tôi xử lý dữ liệu game của tài khoản: hồ sơ người chơi và tiến trình, dữ liệu lưu game, túi đồ và vật phẩm ảo, tiền tệ trong game, nhiệm vụ, bảng xếp hạng, hộp thư, lịch sử mua trong shop và gacha, và dữ liệu tùy chỉnh mà game gửi lên Sai Server. Với một số thao tác như mua trong shop và gacha, chúng tôi ghi lại địa chỉ IP và thông tin thiết bị đã dùng." },
  { type: "p", text: "**Thanh toán và sGem.** Khi bạn mua gói sGem, gói thuê bao hoặc gói token AI, chúng tôi ghi lại gói đã mua, số tiền, loại tiền, phương thức thanh toán, mã giao dịch của nhà cung cấp thanh toán, trạng thái và thời gian thanh toán. Chúng tôi cũng lưu số dư ví sGem và lịch sử giao dịch sGem (nạp, chi tiêu, hoàn trả). Thông tin thẻ và tài khoản ngân hàng được nhập trên trang của nhà cung cấp thanh toán và do nhà cung cấp đó xử lý; chúng tôi không nhận và không lưu số thẻ của bạn." },
  { type: "p", text: "**Tính năng AI.** Khi thành viên studio dùng các tính năng AI của Sai Server, nội dung yêu cầu và nội dung game bạn gửi sẽ được chuyển tới nhà cung cấp AI tạo câu trả lời; chúng tôi lưu cuộc hội thoại và lượng token đã dùng để bạn xem lại lịch sử và để tính phí sử dụng." },
  { type: "p", text: "**Cộng đồng, khóa học và tuyển dụng.** Khi bạn tương tác với chúng tôi trên các nền tảng cộng đồng hoặc theo dõi khóa học, chúng tôi thấy những thông tin mà các nền tảng đó cung cấp, như tên người dùng và tin nhắn bạn gửi cho chúng tôi. Nếu bạn ứng tuyển, chúng tôi xử lý những thông tin bạn chọn gửi, như CV, portfolio và thông tin liên hệ." },
  { type: "p", text: "**Liên hệ với chúng tôi.** Khi bạn liên hệ, chúng tôi xử lý nội dung tin nhắn và thông tin liên hệ bạn cung cấp để phản hồi." },

  { type: "h2", text: "3. Dữ liệu người chơi trong game của studio khác" },
  { type: "p", text: "Nhiều game trên Sai Server do các studio độc lập xây dựng và phát hành, không phải SaiGame. Với dữ liệu người chơi trong các game đó, studio là bên quyết định mục đích và cách thức sử dụng dữ liệu, tức là bên kiểm soát dữ liệu. SaiGame lưu trữ và xử lý dữ liệu đó thay mặt studio, với vai trò bên xử lý dữ liệu, chỉ để cung cấp Sai Server cho studio, và không dùng dữ liệu cho mục đích riêng ngoài bảo mật, chống gian lận, tính phí và nghĩa vụ pháp lý." },
  { type: "p", text: "Mỗi studio tự chịu trách nhiệm về chính sách bảo mật của mình và, khi pháp luật yêu cầu, về việc xin sự đồng ý của người chơi. Nếu bạn có yêu cầu về dữ liệu của mình trong một game như vậy, vui lòng liên hệ studio phát hành game; chúng tôi sẽ hỗ trợ studio trả lời yêu cầu của bạn. Dữ liệu tài khoản Sai, thanh toán và ví sGem của bạn vẫn thuộc trách nhiệm của SaiGame như mô tả trong chính sách này." },

  { type: "h2", text: "4. Chúng tôi sử dụng thông tin như thế nào" },
  { type: "ul", items: [
    "Để tạo và bảo vệ tài khoản, đăng nhập, xác minh email và bảo vệ bạn bằng xác thực hai lớp nếu bạn bật.",
    "Để cung cấp Sai Server, Sai Play, game và website, bao gồm lưu trữ dữ liệu game và vận hành các tính năng bạn chọn sử dụng.",
    "Để xử lý thanh toán, cộng sGem và gói dịch vụ vào tài khoản, xử lý hoàn tiền, và lưu hồ sơ kế toán, thuế.",
    "Để gửi email dịch vụ, như xác minh email, đặt lại mật khẩu và thông báo về tài khoản đã liên kết.",
    "Để giữ dịch vụ an toàn và công bằng, bao gồm ngăn chặn gian lận, hack/cheat, lạm dụng thanh toán và tài khoản rác, khắc phục lỗi và crash.",
    "Để cải thiện dịch vụ dựa trên số liệu thống kê tổng hợp.",
    "Để trả lời yêu cầu của bạn, hỗ trợ và xem xét hồ sơ ứng tuyển.",
    "Để tuân thủ nghĩa vụ pháp lý và để xác lập, thực hiện hoặc bảo vệ các quyền hợp pháp.",
  ] },
  { type: "p", text: "Chúng tôi xử lý dữ liệu dựa trên việc thực hiện thỏa thuận với bạn, lợi ích hợp pháp của chúng tôi (như bảo mật, chống gian lận và cải thiện dịch vụ), sự đồng ý của bạn khi pháp luật yêu cầu, và nghĩa vụ pháp lý. Chúng tôi không bán dữ liệu cá nhân của bạn và không dùng dữ liệu để ra quyết định tự động gây ảnh hưởng đáng kể đến bạn." },

  { type: "h2", text: "5. Cookie và bộ nhớ trình duyệt" },
  { type: "ul", items: [
    "Đăng nhập: Sai Server và Sai Play dùng cookie bảo mật, dùng chung giữa các tên miền con của saigame.studio, và bộ nhớ trình duyệt để giữ trạng thái đăng nhập. Đây là dữ liệu thực sự cần thiết cho dịch vụ bạn yêu cầu.",
    "Tùy chọn: chúng tôi lưu ngôn ngữ, giao diện và các lựa chọn tương tự trong trình duyệt của bạn.",
    "Phân tích: chúng tôi dùng Google Analytics trên saigame.studio và server.saigame.studio để tìm hiểu lượt truy cập, nguồn truy cập và các hành động như bấm liên kết sản phẩm, đăng ký hoặc tạo studio hay game. Google Analytics dùng cookie để nhận diện trình duyệt giữa các website này. Các sự kiện phân tích tùy chỉnh của chúng tôi không chứa email, mật khẩu, tên studio hay game, hoặc API key.",
  ] },
  { type: "p", text: "Nội dung nhúng từ website khác, như video hoặc widget cửa hàng, có thể đặt cookie riêng khi tải. Việc này tuân theo chính sách quyền riêng tư của nhà cung cấp." },

  { type: "h2", text: "6. Chia sẻ thông tin" },
  { type: "p", text: "Chúng tôi chỉ chia sẻ dữ liệu cá nhân khi cần thiết, và chỉ phần dữ liệu mà mỗi bên cần:" },
  { type: "ul", items: [
    "Nhà cung cấp hạ tầng và lưu trữ vận hành máy chủ, bảo vệ mạng và lưu trữ tệp (như Cloudflare) thay mặt chúng tôi.",
    "Nhà cung cấp dịch vụ thanh toán nhận thông tin cần thiết để xử lý, đối soát giao dịch và thông báo trạng thái giao dịch cho chúng tôi. Hiện chúng tôi sử dụng Tebex và SePay. Nhà cung cấp có thể thay đổi theo thời gian. Bạn có thể kiểm tra đơn vị xử lý giao dịch của mình tại [trang Thanh toán của Sai Server](https://server.saigame.studio/payment) hoặc [trang Mua sGem của Sai Play](https://play.saigame.studio/sgem) trước khi thanh toán.",
    "Nhà cung cấp AI (Anthropic, Google và OpenAI), chỉ với nội dung bạn gửi tới các tính năng AI.",
    "Nhà cung cấp dịch vụ gửi email dịch vụ của chúng tôi, và dịch vụ kiểm tra email dùng khi đăng ký để chặn địa chỉ không hợp lệ hoặc dùng một lần.",
    "Google và Valve (Steam), khi bạn chọn đăng nhập bằng Google hoặc liên kết tài khoản Steam, và Google Analytics như mô tả ở mục 5.",
    "Studio phát hành game, với dữ liệu người chơi của bạn trong game đó, như mô tả ở mục 3.",
    "Cơ quan có thẩm quyền khi pháp luật yêu cầu, hoặc để bảo vệ quyền, sự an toàn và an ninh của người dùng, công ty hoặc người khác.",
    "Tổ chức kế thừa trong trường hợp sáp nhập, mua lại hoặc chuyển nhượng hoạt động kinh doanh; tổ chức này vẫn phải tuân theo chính sách này.",
  ] },
  { type: "p", text: "Các nhà cung cấp dịch vụ chỉ được dùng dữ liệu để cung cấp dịch vụ cho chúng tôi và phải bảo vệ dữ liệu đó." },

  { type: "h2", text: "7. Chuyển dữ liệu ra nước ngoài" },
  { type: "p", text: "Máy chủ chính của chúng tôi đặt tại Singapore, và các nhà cung cấp dịch vụ, nền tảng đối tác có thể xử lý dữ liệu tại các quốc gia khác. Khi chuyển dữ liệu cá nhân ra nước ngoài, chúng tôi thực hiện theo quy định của pháp luật, bao gồm các thủ tục mà pháp luật Việt Nam yêu cầu, và áp dụng các biện pháp bảo vệ phù hợp." },

  { type: "h2", text: "8. Thời gian lưu trữ" },
  { type: "ul", items: [
    "Dữ liệu tài khoản và dữ liệu game: trong thời gian tài khoản còn hoạt động, hoặc cho đến khi bạn (hoặc studio, với game của họ) yêu cầu xóa.",
    "Dữ liệu game của studio: trong thời gian studio sử dụng Sai Server. Studio đã xóa vẫn có thể được khôi phục trong một thời gian; chủ studio có thể yêu cầu chúng tôi xóa vĩnh viễn dữ liệu.",
    "Hồ sơ thanh toán và giao dịch sGem: trong thời hạn pháp luật về kế toán và thuế yêu cầu, kể cả sau khi tài khoản bị xóa.",
    "Nhật ký kỹ thuật và bảo mật: trong một thời gian giới hạn, trừ khi cần để điều tra sự cố bảo mật hoặc hành vi lạm dụng.",
    "Tin nhắn hỗ trợ, tin nhắn liên hệ và hồ sơ ứng tuyển: trong thời gian cần thiết để xử lý.",
  ] },
  { type: "p", text: "Chúng tôi có thể lưu lâu hơn khi pháp luật yêu cầu hoặc để giải quyết tranh chấp." },

  { type: "h2", text: "9. Bảo mật" },
  { type: "p", text: "Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức phù hợp với mức độ rủi ro, như kết nối mã hóa (HTTPS), mật khẩu được băm, xác thực hai lớp tùy chọn, mã hóa các cấu hình nhạy cảm, kiểm soát truy cập và giới hạn nhân sự được tiếp cận dữ liệu cá nhân. Không hệ thống nào an toàn tuyệt đối; nếu xảy ra sự cố lộ lọt dữ liệu ảnh hưởng đến quyền của bạn, chúng tôi sẽ thông báo cho bạn và cơ quan có thẩm quyền theo quy định của pháp luật." },

  { type: "h2", text: "10. Trẻ em" },
  { type: "p", text: "Nếu bạn dưới 16 tuổi (hoặc dưới độ tuổi được tự đồng ý theo quy định nơi bạn sống), vui lòng chỉ sử dụng dịch vụ và mua sGem khi có sự đồng ý và giám sát của cha mẹ hoặc người giám hộ. Khi pháp luật yêu cầu sự đồng ý của cha mẹ để xử lý dữ liệu của trẻ em, chúng tôi chỉ xử lý khi có sự đồng ý đó. Nếu bạn cho rằng một trẻ em đã cung cấp dữ liệu cá nhân cho chúng tôi mà chưa có sự đồng ý cần thiết, hãy liên hệ để chúng tôi xóa dữ liệu." },

  { type: "h2", text: "11. Quyền của bạn" },
  { type: "p", text: "Theo quy định của pháp luật, bạn có quyền:" },
  { type: "ul", items: [
    "được biết và truy cập dữ liệu cá nhân của bạn mà chúng tôi đang lưu giữ;",
    "yêu cầu chỉnh sửa dữ liệu không chính xác, yêu cầu xóa dữ liệu hoặc xóa tài khoản;",
    "rút lại sự đồng ý bất cứ lúc nào, không ảnh hưởng đến việc xử lý đã thực hiện trước đó;",
    "hạn chế hoặc phản đối một số hoạt động xử lý, và nhận dữ liệu của bạn ở định dạng có thể chuyển giao;",
    "khiếu nại tới cơ quan có thẩm quyền về bảo vệ dữ liệu cá nhân.",
  ] },
  { type: "p", text: "Đăng nhập và mở [Hồ sơ Sai Server](https://server.saigame.studio/profile) để xem thông tin tài khoản, chỉnh sửa tên hiển thị và múi giờ. Để xem hoặc yêu cầu chỉnh sửa dữ liệu khác, nhận bản sao, rút lại sự đồng ý, yêu cầu xóa hoặc hủy dữ liệu, hạn chế hoặc phản đối việc xử lý, hay xóa tài khoản, hãy làm theo mục 13." },
  { type: "p", text: "Khi xóa tài khoản, số dư sGem trong tài khoản cũng bị xóa. Việc hoàn tiền được giải quyết theo chính sách thanh toán và quy định pháp luật áp dụng." },

  { type: "h2", text: "12. Thay đổi chính sách" },
  { type: "p", text: "Chúng tôi có thể cập nhật chính sách này khi dịch vụ hoặc quy định pháp luật thay đổi. Ngày \"cập nhật lần cuối\" cho biết thời điểm sửa đổi gần nhất; với các thay đổi quan trọng, chúng tôi sẽ thông báo rõ ràng hơn, như gửi email hoặc thông báo trên Sai Server và Sai Play." },

  { type: "h2", text: "13. Yêu cầu, phản ánh và khiếu nại về bảo mật" },
  { type: "p", text: "**1. Gửi yêu cầu.** Gửi email cho CÔNG TY TNHH SAI GAME tại [simon@saigame.studio](mailto:simon@saigame.studio), ưu tiên dùng email gắn với tài khoản. Nêu dịch vụ, dữ liệu liên quan, sự việc và kết quả mong muốn. Nếu phản ánh hoặc khiếu nại về sự cố bảo mật, hãy nêu thời điểm và đính kèm tài liệu liên quan đã che thông tin nhạy cảm. Hãy giữ kín mật khẩu, mã xác thực và mã khôi phục." },
  { type: "p", text: "**2. Xác nhận và xác minh.** Chúng tôi xác nhận đã nhận và hướng dẫn bước tiếp theo. Khi cần, chúng tôi chỉ yêu cầu thông tin cần thiết để xác minh danh tính, quyền đại diện hoặc tình tiết của sự việc." },
  { type: "p", text: "**3. Xử lý và trả lời.** Chúng tôi kiểm tra dữ liệu hoặc sự cố, thực hiện biện pháp phù hợp và gửi kết quả qua email, kèm lý do nếu có nội dung không thể thực hiện. Với yêu cầu gửi đúng thủ tục theo pháp luật Việt Nam về bảo vệ dữ liệu cá nhân, chúng tôi phản hồi ban đầu trong 02 ngày làm việc và xử lý trong thời hạn pháp luật quy định. Nếu cần gia hạn trong trường hợp pháp luật cho phép, chúng tôi thông báo lý do và thời hạn mới. Bạn có thể trả lời trong cùng chuỗi email để đề nghị xem xét lại hoặc liên hệ cơ quan có thẩm quyền." },
];

export const PRIVACY_POLICY: Record<Lang, Block[]> = { en, vi, ja };
export const LABELS = {
  en: { lastUpdated: "Last updated", email: " or by email at " },
  vi: { lastUpdated: "Cập nhật lần cuối", email: " hoặc qua email " },
  ja: { lastUpdated: "最終更新日", email: "、またはメール " },
};
