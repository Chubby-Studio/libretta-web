---
key: transcribir-en-el-dispositivo
title: "Chép lời trên thiết bị nghĩa là gì"
description: "Khi âm thanh thành văn bản ngay trong điện thoại, không máy chủ nào nhận được nó. Điều gì thay đổi với bạn, giới hạn là gì và khi nào nên dùng đám mây."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Nhìn từ trên xuống một chiếc bàn có hai tách cà phê, những bàn tay và một cuốn sổ; ở giữa là một chiếc iPhone màu cam."
category: "Quyền riêng tư"
tags: ["AI trên thiết bị", "Chép lời", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Chép lời trên thiết bị nghĩa là mô hình chuyển giọng nói thành văn bản chạy trên iPhone, iPad hoặc Mac của bạn, và âm thanh không được gửi đến máy chủ nào để chép lời."
  - "Thứ duy nhất cần tải về là mô hình của từng ngôn ngữ, một lần. Sau đó mọi thứ chạy không cần kết nối."
  - "Giọng nói là dữ liệu cá nhân. Nếu nó không rời khỏi thiết bị, bạn không phải băn khoăn ai lưu giữ nó, ở đâu và bao lâu."
  - "Đám mây vẫn hợp lý cho những tác vụ cần nhiều sức mạnh hơn, miễn là bạn biết khi nào nó được dùng và nó đưa ra bảo đảm gì."
faq:
  - q: "Chép lời trên thiết bị có hoạt động khi không có internet không?"
    a: "Có, sau khi đã tải mô hình ngôn ngữ. Việc tải về chỉ làm một lần và hệ thống tự cập nhật; sau đó bạn có thể chép lời ở chế độ máy bay."
  - q: "Nó có kém hơn chép lời trên đám mây không?"
    a: "Không còn nhất thiết như vậy. Mô hình giọng nói Apple giới thiệu năm 2025 được thiết kế cho âm thanh dài và ở xa, như bài giảng và cuộc họp. Tên riêng và thuật ngữ chuyên ngành vẫn là thứ chép lời kém nhất, trên thiết bị lẫn trên đám mây."
  - q: "Có tốn nhiều pin không?"
    a: "Chép lời dùng bộ xử lý trong lúc ghi âm hoặc ngay sau đó, nên có tốn một ít. Với cuộc họp một giờ, nên bắt đầu khi pin đầy hoặc ngồi gần ổ cắm."
  - q: "Bản ghi của tôi có được dùng để huấn luyện mô hình không?"
    a: "Nếu âm thanh không rời khỏi thiết bị, nó không thể được dùng để huấn luyện bất cứ thứ gì trên máy chủ. Với dịch vụ đám mây, nên đọc chính sách của họ, vì một số nơi dùng lại âm thanh để cải thiện mô hình."
sources:
  - title: "Apple, WWDC25: Bring advanced speech-to-text to your app with SpeechAnalyzer"
    url: https://developer.apple.com/videos/play/wwdc2025/277/
  - title: "Apple Developer: SpeechAnalyzer"
    url: https://developer.apple.com/documentation/speech/speechanalyzer
  - title: "AEPD, Spanish Data Protection Agency: AI voice transcription and data protection (January 2026)"
    url: https://www.aepd.es/prensa-y-comunicacion/blog/transcripcion-de-voz-con-ai
  - title: "Apple Security Research: Private Cloud Compute (June 2024)"
    url: https://security.apple.com/blog/private-cloud-compute/
draft: false
# focusKeyword: chép lời trên thiết bị
# scope: global
---

Chép lời trên thiết bị nghĩa là **mô hình chuyển giọng nói của bạn thành văn bản chạy ngay trên chính iPhone, iPad hoặc Mac của bạn**. Âm thanh không được tải lên máy chủ nào để chép lời: nó đi vào qua micro, trở thành văn bản và ở nguyên chỗ cũ.

## Điều gì xảy ra với âm thanh của bạn khi được chép lời trên đám mây?

Khi chép lời trên đám mây, bản ghi được gửi đến máy chủ của một nhà cung cấp, xử lý ở đó rồi trả lại văn bản cho bạn. Cách này chạy tốt, nhưng đặt ra những câu hỏi không phải lúc nào cũng có câu trả lời rõ ràng: âm thanh được lưu ở đâu, bao lâu, ai có thể nghe và nó có được dùng để huấn luyện mô hình hay không.

Đây không phải câu hỏi lý thuyết. Tháng 1 năm 2026, cơ quan bảo vệ dữ liệu Tây Ban Nha (AEPD) nhắc lại rằng **giọng nói của một người, theo nguyên tắc chung, phải được coi là dữ liệu cá nhân**, và cảnh báo rằng nhà cung cấp nào dùng lại âm thanh để huấn luyện lại mô hình của mình là đang xử lý dữ liệu đó cho một mục đích khác. Trong quá trình huấn luyện lại có giám sát, còn có thể có người nghe các bản ghi và đọc bản chép lời.

## Điều gì thay đổi nếu chép lời ngay trên điện thoại?

Những câu hỏi đó biến mất. Nếu âm thanh không rời khỏi thiết bị, sẽ không có bản sao nào trên máy chủ cần bảo vệ, xóa hay đòi lại.

Cho đến gần đây, chép lời cục bộ đồng nghĩa với chép lời kém hơn. Năm 2025, Apple giới thiệu cho các hệ điều hành của mình một mô hình giọng nói mới chạy hoàn toàn trên thiết bị. Trong bài trình bày, họ nói thẳng: "việc chép lời diễn ra hoàn toàn trên thiết bị, nhưng cần tải các mô hình về." Và họ thiết kế nó đúng cho phần khó: **âm thanh dài, với người ở xa micro**, như một bài giảng, một cuộc họp hay một cuộc trò chuyện.

> Nếu âm thanh không rời khỏi thiết bị, bạn không phải băn khoăn ai lưu giữ nó.

## Nó có những giới hạn gì?

Chép lời cục bộ có những điều kiện nên biết:

1. **Phải tải mô hình của từng ngôn ngữ.** Chỉ làm một lần, chiếm dung lượng trong hệ thống chứ không phải trong từng ứng dụng, rồi tự cập nhật. Sau đó chạy không cần kết nối.
2. **Phụ thuộc vào thiết bị.** Những mô hình mạnh nhất cần bộ xử lý đời mới; với thiết bị cũ có những lựa chọn đơn giản hơn.
3. **Tên riêng vẫn khó.** Từ viết tắt, họ hiếm gặp và thuật ngữ trong ngành của bạn là những thứ chép lời kém nhất, ở đây lẫn trên đám mây. Ghi tay chúng trong lúc nói chuyện vẫn là ý hay, như chúng tôi kể trong [cách ghi âm cuộc họp mà không bỏ lỡ cuộc trò chuyện](/vi/blog/cach-ghi-am-cuoc-hop-ma-khong-bo-lo-cuoc-tro-chuyen/).
4. **Tốn pin.** Bộ xử lý của bạn làm việc, không phải máy chủ.

## Khi nào nên dùng đám mây?

Có những tác vụ cần nhiều sức mạnh hơn mức một chiếc điện thoại có thể chứa, như tóm tắt một văn bản rất dài hay suy luận trên nhiều ghi chú cùng lúc. Khi đó câu hỏi không phải là có dùng đám mây hay không, mà là đám mây nào và với bảo đảm gì.

Chẳng hạn, Apple thiết kế Private Cloud Compute để dữ liệu **chỉ được dùng để trả lời yêu cầu và không được lưu giữ dưới bất kỳ hình thức nào sau đó**, kể cả nhân viên của họ cũng không truy cập được, và công bố mọi phiên bản phần mềm máy chủ để các nhà nghiên cứu độc lập có thể kiểm tra. Đó là một cam kết kiểm chứng được, không phải lời hứa trong chính sách quyền riêng tư.

Điều hợp lý là sự phân chia phải rõ ràng: việc gì làm trên thiết bị của bạn và cái gì rời khỏi nó, và bạn có thể lựa chọn.

## Làm sao biết một ứng dụng có chép lời cục bộ hay không?

Bật chế độ máy bay trên điện thoại và ghi âm một phút. Nếu bản chép lời vẫn xuất hiện, nó được thực hiện trên thiết bị. Nếu nó chờ kết nối, nó được thực hiện ở nơi khác. Đây là phép thử tốt trước khi [ghi âm cuộc họp trên iPhone](/vi/blog/cach-ghi-am-cuoc-hop-tren-iphone/).

Libretta chép lời trên iPhone của bạn và lưu mỗi ghi chú thành một tệp trong thư mục của chính bạn, nên âm thanh các cuộc họp của bạn không phải rời khỏi đó để trở thành văn bản.
