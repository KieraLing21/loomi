window.DATA = {
 "opening": {
  "title": "Mở đầu buổi Demo",
  "group": "Mở đầu",
  "action": "",
  "en": [
   "Hi everyone, **thank you for joining** today. I will **demo** **5 main modules** we recently **updated** in our veterinary system: **Consultation**, **Billing**, **Boarding**, **Inventory**, and **Tasks and Reminders**. **Can everyone see my screen clearly?**"
  ],
  "quickRead": "`joining` [DJOI-ning] · `modules` [MO-djulz] · `recently` [RI-sần-li] · `updated` [ặp-ĐÂY-tịđ] · `veterinary` [VE-tơ-rơ-ne-ri] · `clearly` [KLIA-li]",
  "vi": [
   "Chào mọi người, cảm ơn mọi người đã tham gia hôm nay. Tôi sẽ demo 5 phân hệ chính chúng tôi vừa cập nhật trong hệ thống thú y: Khám bệnh, Thanh toán, Lưu trú, Kho, và Task & Nhắc lịch. Mọi người có thấy rõ màn hình của tôi không?"
  ]
 },
 "demos": [
  {
   "id": "c1",
   "order": 1,
   "title": "Schedule & Consultation",
   "minutes": 6,
   "steps": [
    {
     "title": "1. Mở đầu buổi Demo (Opening — 30 giây)",
     "group": "1. Mở đầu buổi Demo (Opening — 30 giây)",
     "action": "Bật chia sẻ màn hình (Share screen), mở sẵn màn hình `Schedule`.",
     "en": [
      "Hi everyone. **Can everyone see my screen clearly?**",
      "Great. Today, I will demo the latest updates on our system based on your feedback from the last meeting. **Let's start with the Schedule screen.**"
     ],
     "quickRead": "",
     "vi": [
      "*Chào mọi người. **Mọi người có thấy rõ màn hình của tôi không?***",
      "*Tuyệt vời. Hôm nay tôi sẽ demo các cập nhật mới nhất trên hệ thống dựa trên phản hồi của các bạn từ buổi họp trước. **Hãy bắt đầu với màn hình Lịch hẹn.***"
     ]
    },
    {
     "title": "1.1. Nhãn trạng thái bằng chữ trên thẻ lịch (Status Chips)",
     "group": "2. Bước 1: Lịch hẹn & Phòng chờ (Schedule & Waiting Room)",
     "action": "Mở màn hình `Schedule`, chỉ chuột vào các thẻ lịch có chữ `Arrived`, `Ready to pay`, `Cancelled`.",
     "en": [
      "**First, let's look at the appointment cards on the calendar.**",
      "**Before**, the card only changed color, so it was hard to read the status.",
      "**Now**, every card shows clear text like **Arrived**, **In consult**, **Ready to pay**, or **Cancelled**. It matches the **Waiting room** 100%."
     ],
     "quickRead": "",
     "vi": [
      "***Đầu tiên, hãy nhìn vào các thẻ lịch hẹn trên lịch.** Trước đây, thẻ chỉ đổi màu nên rất khó đọc trạng thái. Bây giờ, mỗi thẻ đều hiện chữ rõ ràng như Arrived, In consult, Ready to pay, hoặc Cancelled. Nó khớp 100% với Phòng chờ.*"
     ]
    },
    {
     "title": "1.2. Menu thẻ lịch, nút Reschedule & Giữ tính năng Move sang tháng khác (Hover Card, Reschedule & Move — Đã chốt với khách)",
     "group": "2. Bước 1: Lịch hẹn & Phòng chờ (Schedule & Waiting Room)",
     "action": " 1. Rê chuột vào 1 lịch hẹn `Confirmed`, chỉ vào thanh nút luôn ghim ở đáy thẻ. 2. Chỉ vào nút `Move` (✂️) và `Reschedule`.",
     "en": [
      "**Now, let me hover over an appointment card. Please look at the bottom of this card.**",
      "**First**, the action buttons now always stay pinned at the bottom, even when the details are long.",
      "**Second**, **as we confirmed with you earlier**, we **keep the Move button** here for moving appointments from **one month to another month**: **when I click Move**, I can switch to the next month and drop it into the new slot.",
      "For the same day or week on screen, you can **drag and drop** directly, or click **Reschedule** to open the edit form.",
      "Also, **Finalized** visits are now locked — staff cannot drag or move them anymore."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, để tôi rê chuột vào một thẻ lịch hẹn. Vui lòng nhìn xuống đáy thẻ này.***",
      "*Thứ nhất, các nút thao tác giờ luôn ghim cố định ở dưới đáy, kể cả khi nội dung dài.*",
      "*Thứ hai, **như chúng ta đã thống nhất trước đó**, chúng tôi **giữ lại nút Move** ở đây để dời lịch hẹn từ **tháng này sang tháng khác**: **khi tôi bấm Move**, tôi có thể chuyển sang tháng tiếp theo và thả vào ô giờ mới.*",
      "*Còn trong cùng ngày hoặc tuần trên màn hình, bạn có thể kéo-thả trực tiếp, hoặc bấm Reschedule để mở form chỉnh sửa.*",
      "*Ngoài ra, các ca đã Finalized giờ sẽ bị khóa — nhân viên không thể kéo hoặc dời chúng nữa.*"
     ]
    },
    {
     "title": "1.3. Kiểm tra lịch trực của Bác sĩ (Vet Roster Check)",
     "group": "2. Bước 1: Lịch hẹn & Phòng chờ (Schedule & Waiting Room)",
     "action": "Bấm `+ New appointment` (hoặc kéo lịch) chọn một bác sĩ đang nghỉ (`Day off`) trong Roster hôm đó → Chỉ vào cảnh báo và ô `Override reason`.",
     "en": [
      "**Now, let's move to the next feature: booking a vet based on the Roster.**",
      "**Before**, the system did not check the daily roster, so staff could book a vet on their day off without any warning.",
      "**Now**, the system checks the roster first. **Let me pick a vet who is off today — please look at this warning box:** the system shows that this vet is off, and staff **must enter a reason** to save the booking."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, hãy chuyển sang tính năng tiếp theo: đặt lịch cho bác sĩ theo lịch phân ca (Roster).** Trước đây hệ thống không kiểm tra roster theo ngày, nên nhân viên có thể đặt lịch cho bác sĩ vào ngày nghỉ mà không có cảnh báo. Bây giờ hệ thống kiểm tra roster trước. **Để tôi chọn một bác sĩ hôm nay nghỉ — vui lòng nhìn vào hộp cảnh báo này:** hệ thống báo bác sĩ này đang nghỉ và nhân viên bắt buộc phải nhập lý do mới lưu được lịch.*"
     ]
    },
    {
     "title": "1.4. Chuông thông báo & Phòng chờ (Notifications & Waiting Room)",
     "group": "2. Bước 1: Lịch hẹn & Phòng chờ (Schedule & Waiting Room)",
     "action": "Bấm vào chuông thông báo ở góc trên bên phải → mở lịch hẹn; sau đó bấm chuyển qua màn `Waiting Room`.",
     "en": [
      "**Please look at the notification bell at the top right.** When I click an appointment notification here, it jumps directly to that date and appointment.",
      "**Now, let me switch to the Waiting room.** **Here**, we now show **one row per patient**, with all open visits listed neatly underneath."
     ],
     "quickRead": "",
     "vi": [
      "***Vui lòng nhìn vào chuông thông báo ở góc trên bên phải.** Khi tôi bấm vào thông báo lịch hẹn ở đây, nó sẽ nhảy thẳng tới đúng ngày và lịch hẹn đó. **Bây giờ, để tôi chuyển sang màn Phòng chờ. Ở đây,** chúng tôi hiển thị một dòng cho mỗi bệnh nhân, với tất cả các lượt khám đang mở nằm gọn bên dưới.*"
     ]
    },
    {
     "title": "2.1 & 2.2. Bố cục Header mới & 5 Thẻ tóm tắt (Header & 5 Summary Cards)",
     "group": "3. Bước 2: Đầu trang Khám bệnh, Sinh hiệu & Bảng chi tiết (Consultation Header, Vitals & Detail Panel)",
     "action": "Mở 1 ca khám (`Consultation`). Bấm vào tên/ảnh thú cưng để mở pop-up, rồi đóng pop-up. Sau đó chỉ vào 5 thẻ bên phải (`History`, `Recent labs`, `Prescriptions`, `Problems`, `Reminders`).",
     "en": [
      "**Next, let's open a Consultation screen. Give me one second to open this visit.**",
      "As you can see, we made the header much cleaner and more compact. **When I click the pet's name or photo here**, it opens the patient record in a pop-up.",
      "**Now, please look at the right side of the header.** We have **5 summary cards**: **History, Recent labs, Prescriptions, Problems, and Reminders**.",
      "**Before**, there was no **Prescriptions** card, and cards showed multiple lines.",
      "**Now**, we added **Prescriptions**, and each card shows **only one line for the latest item**. If a card has no data—like Labs, Rx, or Reminders—it hides automatically to save space."
     ],
     "quickRead": "",
     "vi": [
      "***Tiếp theo, hãy mở màn hình Khám bệnh. Đợi tôi 1 giây để mở ca khám này.***",
      "*Như bạn thấy, chúng tôi đã làm phần đầu trang gọn và sạch hơn nhiều. **Khi tôi bấm vào tên hoặc ảnh thú cưng ở đây**, nó mở hồ sơ bệnh nhân trong cửa sổ pop-up.*",
      "***Bây giờ, vui lòng nhìn sang bên phải của phần đầu trang.** Chúng ta có 5 thẻ tóm tắt: History, Recent labs, Prescriptions, Problems và Reminders. Trước đây chưa có thẻ Prescriptions và các thẻ hiện nhiều dòng. Bây giờ chúng tôi đã thêm Prescriptions, và mỗi thẻ chỉ hiện 1 dòng cho mục mới nhất. Nếu thẻ nào không có dữ liệu—như Labs, Rx, hay Reminders—nó sẽ tự ẩn đi để tiết kiệm diện tích.*"
     ]
    },
    {
     "title": "2.3. Thẻ Chỉ số Sinh hiệu (Collapsible Vitals Card)",
     "group": "3. Bước 2: Đầu trang Khám bệnh, Sinh hiệu & Bảng chi tiết (Consultation Header, Vitals & Detail Panel)",
     "action": "Bấm đóng/mở thẻ `Vitals`, chỉ vào chỉ số lần trước bên dưới từng ô, và mở lịch sử Vitals chỉ cột `Pain`.",
     "en": [
      "**Right below the header is the Vitals card.** It is now a separate card, and **when I click here**, you can collapse or expand it.",
      "**Please look under each input box:** you can see the **value from the last visit** for quick comparison. And **when I open the vitals history**, we also added the **Pain** column."
     ],
     "quickRead": "",
     "vi": [
      "***Ngay bên dưới phần đầu trang là thẻ Vitals (Sinh hiệu).** Giờ nó là một thẻ riêng, và **khi tôi bấm vào đây**, bạn có thể thu gọn hoặc mở rộng. **Vui lòng nhìn xuống dưới mỗi ô nhập:** bạn có thể thấy giá trị của lần khám trước để so sánh nhanh. Và **khi tôi mở lịch sử sinh hiệu**, chúng tôi cũng đã thêm cột Đau (Pain).*"
     ]
    },
    {
     "title": "3.1. Tab History & Results (Bỏ cột Source, bấm cả dòng)",
     "group": "3. Bước 2: Đầu trang Khám bệnh, Sinh hiệu & Bảng chi tiết (Consultation Header, Vitals & Detail Panel)",
     "action": "Bấm vào thẻ `History` để mở Panel chi tiết. Rê chuột lên 1 dòng và bấm vào giữa dòng.",
     "en": [
      "**Now, let me click the History card to open the detail panel.**",
      "In **History** and **Results**, **before**, there was a **Source** column, and you had to click a small code link.",
      "**Now**, we removed the **Source** column. **Look here: when I hover over a row**, the whole row highlights. **And when I click anywhere on the row**, it opens the record in a new tab."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, để tôi bấm vào thẻ History để mở bảng chi tiết.** Ở tab History và Results, trước đây có cột Source và bạn phải bấm vào một đường link mã nhỏ xíu. Bây giờ chúng tôi đã bỏ cột Source. **Nhìn ở đây: khi tôi rê chuột lên một dòng**, cả dòng sáng lên. **Và khi tôi bấm bất kỳ đâu trên dòng**, nó mở hồ sơ đó ở một tab mới.*"
     ]
    },
    {
     "title": "3.2. Tab Rx — Kê lại đơn thuốc 1 chạm (1-Click Prescribe)",
     "group": "3. Bước 2: Đầu trang Khám bệnh, Sinh hiệu & Bảng chi tiết (Consultation Header, Vitals & Detail Panel)",
     "action": "Chuyển sang tab `Rx` trong panel. Chỉ vào dòng `Complete`, `Expired`, và bấm nút `Prescribe` ở dòng còn lượt (`3 left`), rồi kéo xuống bảng `Draft charges`.",
     "en": [
      "**Next, let's switch to the Rx tab.**",
      "**Before**, this table showed **Source** and **Status**.",
      "**Now**, we replaced them with the **Refills** column. **Please look at the last column here:**",
      "— If a prescription has no refills left, it shows **Complete**.",
      "— If it is older than 12 months, it shows **Expired**.",
      "— If it still has refills—like **3 left** on this row—the vet sees the **Prescribe** button.",
      "**Watch what happens when I click Prescribe once:** it updates to **2 left**, and **when I scroll down to Draft charges**, the drug, dose, and quantity are already added here automatically."
     ],
     "quickRead": "",
     "vi": [
      "***Tiếp theo, hãy chuyển sang tab Rx.** Trước đây bảng này hiện cột Source và Status. Bây giờ chúng tôi đã thay bằng cột Refills. **Vui lòng nhìn vào cột cuối cùng ở đây:** Nếu đơn thuốc hết lượt cấp lại, nó hiện Complete. Nếu quá 12 tháng, nó hiện Expired. Nếu vẫn còn lượt—như 3 left ở dòng này—bác sĩ sẽ thấy nút Prescribe. **Hãy xem điều gì xảy ra khi tôi bấm Prescribe 1 lần:** nó cập nhật còn 2 left, và **khi tôi cuộn xuống bảng Draft charges**, thuốc, liều và số lượng đã tự động được thêm vào đây.*"
     ]
    },
    {
     "title": "3.3. Tab Reminders — Cột Status, Xem ngày gửi & Xóa kèm lý do",
     "group": "3. Bước 2: Đầu trang Khám bệnh, Sinh hiệu & Bảng chi tiết (Consultation Header, Vitals & Detail Panel)",
     "action": "Chuyển sang tab `Reminders`. Chỉ cột `Status` & `Due date`. Bấm vào dòng để mở tab mới. Quay lại bấm `Delete` trên 1 dòng và nhập lý do.",
     "en": [
      "**Now, let's click the Reminders tab.**",
      "We removed the **Type** column. **Now** it shows **Status** (like Sent via Email or WhatsApp) and **Due date**.",
      "**When I click anywhere on a row**, it opens the patient's Reminders tab in a new tab, so staff can check the exact **Sent date** if a client says they did not receive it.",
      "Also, we replaced **Don't send** with **Delete**. **Let me click Delete here:** as you can see, staff **must enter a reason**—for example, *'done elsewhere'*—before confirming."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, hãy bấm sang tab Reminders.** Chúng tôi đã bỏ cột Type. Bây giờ nó hiện Status (như Đã gửi qua Email/WhatsApp) và Due date (Ngày đến hạn). **Khi tôi bấm bất kỳ đâu trên một dòng**, nó mở tab Reminders của bệnh nhân ở tab mới, giúp nhân viên kiểm tra chính xác Ngày đã gửi nếu khách bảo chưa nhận được. Ngoài ra, chúng tôi đã thay nút Don't send bằng Delete. **Để tôi bấm Delete ở đây:** như bạn thấy, nhân viên bắt buộc phải nhập lý do—ví dụ 'đã làm ở nơi khác'—trước khi xác nhận.*"
     ]
    },
    {
     "title": "4. Bước 3: Ghi chú khám bệnh & AI (Note & AI Scribe)",
     "group": "4. Bước 3: Ghi chú khám bệnh & AI (Note & AI Scribe)",
     "action": "Cuộn xuống khung `Note`. Chỉ vào 2 tab `Note` và `Client summary`, bấm nút `⋯`. Sau đó gõ 1 câu ngắn vào `Note` và bấm nút `✦ Tidy`.",
     "en": [
      "**Now, let's scroll down to the Note and AI section.**",
      "**Before**, there were 5 tabs here, including a separate **AI draft** tab.",
      "**Now, please look at this tab bar:** the vet only sees **Note** and **Client summary**. **When I click the More (`⋯`) button**, **Transcript** and **Activities** are tucked inside here for management.",
      "We removed the **AI draft** tab because **AI now works directly inside the Note**.",
      "**Give me one second, let me type a quick example here...** Now **when I click Tidy (✦)**, AI formats my rough note into a structured note right here.",
      "If the vet uses voice recording, the generated note also lands right here. **And please look at this badge:** **'AI draft — review before signing'** — it stays visible until the vet signs the note."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, hãy cuộn xuống phần Ghi chú và AI.** Trước đây có tới 5 tab ở đây, bao gồm cả tab AI draft riêng. **Bây giờ, vui lòng nhìn vào thanh tab này:** bác sĩ chỉ thấy Note và Client summary. **Khi tôi bấm nút More (`⋯`)**, Transcript và Activities được cất gọn bên trong này dành cho quản lý. Chúng tôi đã bỏ tab AI draft vì AI giờ hoạt động trực tiếp bên trong Note. **Đợi tôi 1 giây, để tôi gõ nhanh một ví dụ vào đây...** Bây giờ **khi tôi bấm Tidy (✦)**, AI sẽ chỉnh lại ghi chú nháp của tôi thành bệnh án có cấu trúc ngay tại đây. Nếu bác sĩ dùng ghi âm giọng nói, bệnh án tạo ra cũng đổ thẳng vào đây. **Và vui lòng nhìn vào nhãn này:** 'AI draft — review before signing' — nó sẽ hiển thị rõ cho tới khi bác sĩ ký bệnh án.*"
     ]
    },
    {
     "title": "5. Bước 4: Tồn kho (`ⓘ`), Xét nghiệm (Lab), An toàn thuốc & Sơ đồ răng (Dental)",
     "group": "5. Bước 4: Tồn kho (`ⓘ`), Xét nghiệm (Lab), An toàn thuốc & Sơ đồ răng (Dental)",
     "action": " 1. Bấm icon `ⓘ` ở dòng thuốc trong `Draft charges`. 2. Cuộn tới bảng `Lab`, bấm `+` / `-` ở ô số lượng. 3. Mở tab `Prescription`, chỉ thanh `Check drug safety`. 4. Mở `Dental chart`, bấm chọn vài răng, chỉ xuống tổng hóa đơn không đổi.",
     "en": [
      "**Next, let me show you four quick updates on items, Lab, Rx, and Dental:**",
      "1. **First, item stock info (`ⓘ`):** **When I click the info icon (`ⓘ`) on a charge line**, the popup now shows **On hand** stock only. We removed Minimum and Optimal.",
      "2. **Second, let's look at the Lab table:** We removed the **Requested** and **Sample · TAT** columns, and each test shows once. **Look at the quantity box:** it now uses the exact same **minus / plus (`− / +`) control** as the bill. **When I change the quantity here**, the bill updates automatically.",
      "3. **Third, in the Prescription tab:** We removed the text *'Drug safety not checked yet'*. **Now, please look at the top of this tab:** it is a clean **Check drug safety** button bar. AI check only runs when the vet clicks it, while allergy alerts still run automatically.",
      "4. **Fourth, let me open the Dental chart:** **Before**, marking teeth added charges to the bill. **Now, when I mark a tooth as Missing or Extraction here**, there are **no prices** on the chart, and **if we look at the bill below**, the total does not change. It is for clinical observations only."
     ],
     "quickRead": "",
     "vi": [
      "***Tiếp theo, để tôi cho bạn xem 4 cập nhật nhanh ở phần vật tư, Lab, Đơn thuốc và Sơ đồ răng:***",
      "*1. Thứ nhất, thông tin tồn kho (`ⓘ`): **Khi tôi bấm icon thông tin (`ⓘ`) trên dòng chi phí**, popup giờ chỉ hiện tồn kho On hand. Chúng tôi đã bỏ Minimum và Optimal.*",
      "*2. Thứ hai, **hãy nhìn vào bảng Lab:** Chúng tôi đã bỏ cột Requested và Sample · TAT, và mỗi xét nghiệm chỉ hiện 1 lần. **Nhìn vào ô số lượng:** giờ nó dùng chung nút cộng/trừ giống hệt bảng hóa đơn. **Khi tôi đổi số lượng ở đây**, hóa đơn tự động cập nhật theo.*",
      "*3. Thứ ba, ở tab Prescription: Chúng tôi đã bỏ dòng chữ 'Drug safety not checked yet'. **Bây giờ, vui lòng nhìn lên đầu tab này:** nó là thanh nút Check drug safety gọn gàng. Kiểm tra AI chỉ chạy khi bác sĩ bấm nút, còn cảnh báo dị ứng vẫn tự động chạy.*",
      "*4. Thứ tư, **để tôi mở Sơ đồ răng (Dental chart):** Trước đây đánh dấu răng sẽ cộng tiền vào hóa đơn. **Bây giờ, khi tôi đánh dấu răng Missing hay Extraction ở đây**, không còn giá tiền trên sơ đồ, và **nếu nhìn xuống bảng hóa đơn bên dưới**, tổng tiền không đổi. Nó chỉ dùng để ghi nhận quan sát lâm sàng.*"
     ]
    },
    {
     "title": "6.1 & 6.4. Câu hỏi Tái khám (`Revisit?`) & Chuyển thanh toán TRƯỚC khi Ký Note",
     "group": "6. Bước 5: Kết thúc ca khám — Tái khám, Tách Ký Note & Danh sách việc cần làm",
     "action": "Kéo xuống mục `What happens next`, chọn `Revisit? -> Yes -> 1 week`. Sau đó bấm `Ready to pay` (không bấm `Sign note`).",
     "en": [
      "**Now, let's scroll to the bottom to finish this outpatient visit.**",
      "**Please look at the 'What happens next' section:** we simplified it so it only asks **'Revisit?'**. **Let me select Yes, and pick 1 week.**",
      "**Next is a key workflow change: separating Sign note from Ready to pay.**",
      "**Before**, clicking complete signed the note and closed the visit at the same time.",
      "**Now**, they are completely independent. **Watch when I click Ready to pay without clicking Sign note:** the bill goes to reception immediately so the client can pay first, while **the note stays unsigned** so the vet can finish and sign it later."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, hãy cuộn xuống cuối trang để kết thúc ca khám ngoại trú này.***",
      "***Vui lòng nhìn vào mục 'What happens next':** chúng tôi đã đơn giản hóa để chỉ hỏi 'Revisit?' (Có tái khám không?). **Để tôi chọn Yes và chọn 1 tuần.***",
      "*Tiếp theo là một thay đổi quy trình quan trọng: tách việc Ký bệnh án khỏi việc Chuyển thanh toán. Trước đây, bấm hoàn tất sẽ vừa ký bệnh án vừa đóng ca khám cùng lúc. Bây giờ chúng hoàn toàn độc lập. **Hãy xem khi tôi bấm Ready to pay mà không bấm Sign note:** hóa đơn được chuyển ra quầy lễ tân ngay để khách thanh toán trước, trong khi bệnh án vẫn để chưa ký để bác sĩ hoàn thiện và ký sau.*"
     ]
    },
    {
     "title": "6.3. Danh sách 3 việc của Bác sĩ (Personal Task List trên Dashboard)",
     "group": "6. Bước 5: Kết thúc ca khám — Tái khám, Tách Ký Note & Danh sách việc cần làm",
     "action": "Mở `Dashboard` › `Needs you` › chọn tab `Clinical`.",
     "en": [
      "**Now, let me switch to the vet's Dashboard and look at the 'Needs you' list.**",
      "To make sure the vet doesn't forget unsigned notes, each visit creates **3 tasks** for that vet under **Clinical**:",
      "1. **Ready to pay** (which just closed automatically),",
      "2. **Sign note**, and",
      "3. **Send client summary**.",
      "Each task closes automatically as soon as the vet completes the action."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, để tôi chuyển sang màn Dashboard của bác sĩ và nhìn vào danh sách 'Needs you'.** Để đảm bảo bác sĩ không quên các bệnh án chưa ký, mỗi ca khám sẽ tạo 3 đầu việc cho bác sĩ đó ở mục Clinical: 1. Ready to pay (vừa tự động đóng xong), 2. Sign note, và 3. Send client summary. Mỗi việc sẽ tự động đóng lại ngay khi bác sĩ làm xong.*"
     ]
    },
    {
     "title": "8.1 & 6.4. Lễ tân Thu tiền trên Topbar & Xác nhận lịch Tái khám",
     "group": "6. Bước 5: Kết thúc ca khám — Tái khám, Tách Ký Note & Danh sách việc cần làm",
     "action": "Chỉ vào nút `Collect payment` trên thanh Topbar trên cùng. Mở thu tiền của ca khám vừa rồi, chỉ vào câu hỏi `Revisit <date> — booked?`, chọn `Booked` (hoặc `No`) và thu tiền.",
     "en": [
      "**Next, please look at the top bar of the screen:** the **Collect payment** button is now always visible at the top for every staff member — no need to pin it from the plus menu anymore.",
      "**When reception opens Collect payment for this visit, please look here:** they see the vet's revisit note: **'Revisit — booked?'**.",
      "Reception can mark it **Booked** or **No**. If they select **No**, the system creates a reminder for reception **one day before the due date** to call the client."
     ],
     "quickRead": "",
     "vi": [
      "***Tiếp theo, vui lòng nhìn lên thanh trên cùng của màn hình:** nút Collect payment giờ luôn hiển thị trên cùng cho mọi nhân viên — không cần phải ghim từ menu dấu cộng nữa. **Khi lễ tân mở Collect payment cho ca khám này, vui lòng nhìn vào đây:** họ thấy ghi chú tái khám của bác sĩ: 'Revisit — booked?'. Lễ tân có thể đánh dấu Booked hoặc No. Nếu chọn No, hệ thống sẽ tạo lời nhắc cho lễ tân trước ngày hẹn 1 ngày để gọi cho khách.*"
     ]
    },
    {
     "title": "6.2. Bác sĩ Ký Note sau khi đã thu tiền & Tự sinh Client Summary",
     "group": "6. Bước 5: Kết thúc ca khám — Tái khám, Tách Ký Note & Danh sách việc cần làm",
     "action": "Quay lại ca khám (đang ở trạng thái gập `Completed · sealed`), bấm nút `Sign note` ngay trên thanh gập. Sau đó mở xem `Client summary`.",
     "en": [
      "**Now, let's go back to the Consultation after the client has paid.**",
      "Even when the visit is paid and folded, **please look at this folded bar:** the vet can click **Sign note** right here.",
      "**And watch what happens as soon as I click Sign note:** the system **automatically generates the Client summary** from the signed note. **Let me open the Client summary tab** — here is the draft, so the vet can edit it and click **Send to owner**."
     ],
     "quickRead": "",
     "vi": [
      "***Bây giờ, hãy quay lại ca khám sau khi khách đã thanh toán xong.** Ngay cả khi ca khám đã thu tiền và thu gọn lại, **vui lòng nhìn vào thanh thu gọn này:** bác sĩ có thể bấm Sign note ngay tại đây. **Và hãy xem điều gì xảy ra ngay khi tôi bấm Sign note:** hệ thống tự động tạo bản Tóm tắt cho chủ nuôi (Client summary) từ bệnh án đã ký. **Để tôi mở tab Client summary** — bản nháp đã có sẵn ở đây để bác sĩ chỉnh sửa và bấm Send to owner.*"
     ]
    },
    {
     "title": "7.1. Nhập thông tin Nội trú TRƯỚC khi tạo Báo giá (Inpatient Stay before Estimate)",
     "group": "7. Bước 6: Luồng Nhập viện (Admission — Stay before Estimate, Deposit & IPD)",
     "action": "Mở 1 ca khám, chọn kết quả là `Admission`. Hộp thoại `Add inpatient stay` bật lên trước → Chọn Ward, số ngày → Bấm lưu để ra `Estimate`.",
     "en": [
      "**Finally, let's move to the last flow: Admission, Estimate, and IPD.**",
      "**Before**, the flow was backwards — the system created the Estimate first, and asked for inpatient stay details later.",
      "**Now**, we reversed the order. **Watch when I click Admission here:** the system opens **Add inpatient stay first**, so the vet picks the **ward** and **number of days** right away. **When I save this**, it creates the **Estimate** with the stay charges already included."
     ],
     "quickRead": "",
     "vi": [
      "***Cuối cùng, hãy chuyển sang luồng cuối: Nhập viện, Báo giá và Nội trú (IPD).** Trước đây luồng này bị ngược — hệ thống tạo Báo giá trước rồi mới hỏi thông tin nằm viện sau. Bây giờ chúng tôi đã đảo lại thứ tự. **Hãy xem khi tôi bấm chọn Admission ở đây:** hệ thống mở bảng Add inpatient stay trước, để bác sĩ chọn phòng ward và số ngày ngay lập tức. **Khi tôi bấm lưu**, nó mới tạo Báo giá đã bao gồm sẵn chi phí nằm viện.*"
     ]
    },
    {
     "title": "7.2. Gửi Báo giá, Chặn chữ ký rỗng & Thu tiền cọc (Send, Signature & Prepayment)",
     "group": "7. Bước 6: Luồng Nhập viện (Admission — Stay before Estimate, Deposit & IPD)",
     "action": "Chỉ nút `Send` trên Estimate. Bấm `Sign` (ký tên). Sau đó bấm `Collect payment` trên Estimate để mở form `Collect Prepayment`.",
     "en": [
      "**Please look at the top of the Estimate card:** we added a **Send** button so staff can send the price range to the client.",
      "When the client signs, the system now blocks empty signatures.",
      "**Now, let me click Collect payment right on the Estimate to take a deposit:** it opens **Collect Prepayment** (supporting Cash, VietQR, VNPay, and Airwallex). Once collected, it unlocks the admission gate, and automatically deducts from the final invoice at discharge."
     ],
     "quickRead": "",
     "vi": [
      "***Vui lòng nhìn lên đầu khung Estimate:** chúng tôi đã thêm nút Send để nhân viên gửi khoảng giá cho khách. Khi khách ký tên, hệ thống giờ sẽ chặn chữ ký để trống. **Bây giờ, để tôi bấm Collect payment ngay trên Estimate để thu tiền cọc:** nó sẽ mở form Collect Prepayment (hỗ trợ Tiền mặt, VietQR, VNPay và Airwallex). Ngay khi thu xong, nó mở cổng nhập viện và tự động trừ vào hóa đơn cuối lúc xuất viện.*"
     ]
    },
    {
     "title": "7.3. Thêm điều trị lùi giờ trong Nội trú (IPD Past-Time Treatment)",
     "group": "7. Bước 6: Luồng Nhập viện (Admission — Stay before Estimate, Deposit & IPD)",
     "action": "Mở màn hình nội trú `IPD`, bấm `Add task`, chỉ vào ô `Given at` và chọn một giờ đã qua trong ngày (ví dụ `10:00`).",
     "en": [
      "**And one last thing inside the IPD screen:** **when I click Add task**, **please look at the 'Given at' field here** — staff can now pick a **past time** earlier today, for example, 10:00 AM.",
      "**That covers all the main updates today. Do you have any questions or feedback on these flows?**"
     ],
     "quickRead": "",
     "vi": [
      "***Và một điểm cuối cùng bên trong màn hình nội trú IPD: khi tôi bấm Add task, vui lòng nhìn vào ô 'Given at' ở đây** — nhân viên giờ có thể chọn một mốc giờ đã qua trong ngày hôm nay, ví dụ 10 giờ sáng.*",
      "***Đó là toàn bộ các cập nhật chính hôm nay. Bạn có câu hỏi hay phản hồi nào về các luồng này không?***"
     ]
    }
   ]
  },
  {
   "id": "c2",
   "order": 2,
   "title": "Invoice & Payment Audit",
   "minutes": 7,
   "steps": [
    {
     "title": "1. Mở đầu phần trình bày (Opening — Giới thiệu đợt Audit Invoice & Payment)",
     "group": "1. Mở đầu phần trình bày (Opening — Giới thiệu đợt Audit Invoice & Payment)",
     "action": "Mở màn hình `Billing` / `Collect Payments`.",
     "en": [
      "Next, I want to **walk you through** our **Invoice and Payment audit**.",
      "We **compared** our **billing flow** with **IDEXX Neo** and **fixed** both **number accuracy** and **missing accounting features**.",
      "Our **core rule** now is: **we never edit or delete a recorded payment**. If there is a **mistake**, we **reverse** or **adjust** it with a clear **reason** and full **audit log**."
     ],
     "quickRead": "`walk you through` [wók ju thru] · `audit` [O-địt] · `compared` [cầm-PE-ờđ] · `accuracy` [ÁC-kjơ-rờ-si] · `accounting features` [ờ-KAUN-ting PHI-chờz] · `recorded` [rì-KO-địđ] · `reverse` [rì-VỚS] · `adjust` [ờ-DJỚST] · `reason` [RI-zần]",
     "vi": [
      "*Tiếp theo, tôi muốn trình bày với các bạn về đợt **kiểm toán luồng Hóa đơn và Thanh toán (Invoice & Payment audit)**. Chúng tôi đã đối chiếu luồng thu ngân với **IDEXX Neo** và xử lý cả **độ chính xác của số liệu** lẫn **các tính năng kế toán còn thiếu**. Nguyên tắc cốt lõi hiện tại là: **không bao giờ sửa hay xóa một khoản thu đã ghi nhận**. Nếu có sai sót, chúng ta **đảo (reverse)** hoặc **điều chỉnh (adjust)** kèm **lý do** rõ ràng và lưu nhật ký đầy đủ.*"
     ]
    },
    {
     "title": "2.1. Nhập \"Tiền khách đưa\" & Tính tiền thối (`Cash Tendered & Change`) hoặc Giữ làm Credit (`Keep as Credit`)",
     "group": "2. Nhóm A: Thu tiền, Tiền thối & Tiền cọc (Cash Tendered, Overpayment & Prepayment)",
     "action": "Mở form `Collect Payment` của 1 hóa đơn → chọn `Cash` → chỉ vào ô `Cash tendered` (Khách đưa) và dòng `Change` (Tiền thối), cùng tùy chọn `Keep as credit`.",
     "en": [
      "**First, let's look at collecting cash and handling overpayments.**",
      "**Before**, if a client gave **extra cash**, the system **recorded** the **whole amount** as paid, so `Paid` was **higher** than the `Invoice Total`, and the **change** was not **tracked**.",
      "**Now, please look at the Collect Payment modal when I select Cash:**",
      "— We have a **Cash tendered** box. **When I enter a larger bill here**, it **calculates** the **exact Change** to give back, and the **invoice** only **records** the **exact amount due**.",
      "— Or, if the client wants to **leave** the extra money at the **clinic**, staff can select **Keep as credit**, and it **creates** an **Account credit** line for that client."
     ],
     "quickRead": "`overpayments` [âu-vờ-PAY-mầnz] · `whole amount` [hâu ờ-MAUNT] · `change` [CHEINDJ] · `tracked` [trắkt] · `Cash tendered` [kash TEN-đờđ] · `calculates` [KAO-kju-leits] · `exact amount due` [ig-ZÁKT ờ-MAUNT đju] · `Account credit` [ờ-KAUNT KRE-địt]",
     "vi": [
      "***Đầu tiên, hãy nhìn vào việc thu tiền mặt và xử lý tiền trả dư.** Trước đây, nếu khách đưa dư tiền mặt, hệ thống ghi toàn bộ số tiền đưa là đã thu, khiến số Đã trả lớn hơn Tổng hóa đơn và không theo dõi được tiền thối. **Bây giờ, vui lòng nhìn vào hộp Collect Payment khi tôi chọn Tiền mặt (Cash):***",
      "*— Chúng ta có ô **Cash tendered (Khách đưa)**. **Khi tôi nhập mệnh giá tiền lớn hơn vào đây**, hệ thống tính chính xác **Tiền thối lại (Change)**, và hóa đơn chỉ ghi nhận đúng số tiền nợ.*",
      "*— Hoặc nếu khách muốn gửi lại tiền dư ở phòng khám, nhân viên có thể chọn **Keep as credit (Giữ làm credit)**, hệ thống sẽ tạo một dòng **Account credit** cho khách đó.*"
     ]
    },
    {
     "title": "2.2. Khách vãng lai (`Walk-in Counter Sales`) & Bố cục bán lẻ mới",
     "group": "2. Nhóm A: Thu tiền, Tiền thối & Tiền cọc (Cash Tendered, Overpayment & Prepayment)",
     "action": "Mở màn hình `Counter Sales`, chỉ vào thẻ mặc định `Counter Sales (Walk-in)` và bảng giỏ hàng 2 khung kéo giãn được.",
     "en": [
      "**Second, in Counter Sales:**",
      "**Before**, staff had to pick a **registered client** for every **retail sale**.",
      "**Now**, it **defaults** to a system **Walk-in client (`Counter Sales`)**, just like IDEXX. Walk-in sales can take **cash change**, but cannot keep **credit**.",
      "We also **redesigned** the **Counter Sale table** so staff can add **line notes**, change the **staff member** per line, and **resize the panels**."
     ],
     "quickRead": "`Counter Sales` [KAUN-tờ seilz] · `registered client` [RE-djis-tờđ KLAI-ần] · `retail sale` [RI-teil seil] · `defaults` [đì-PHÔNS] · `Walk-in` [WÓK-in] · `redesigned` [ri-đì-ZAINĐ] · `resize the panels` [ri-SAIZ đờ PA-nồz]",
     "vi": [
      "***Thứ hai, ở màn Bán lẻ tại quầy (Counter Sales):** Trước đây nhân viên bắt buộc phải chọn một khách hàng có hồ sơ cho mọi đơn bán lẻ. Bây giờ hệ thống mặc định chọn **Khách vãng lai (`Counter Sales`)** giống IDEXX. Đơn vãng lai có tính tiền thối nhưng không giữ credit. Chúng tôi cũng thiết kế lại bảng Counter Sale để nhân viên thêm ghi chú dòng, đổi nhân viên từng dòng và kéo giãn khung.*"
     ]
    },
    {
     "title": "2.3. Tiền cọc (`Prepayment`) ghi rõ phương thức & Không làm giảm Doanh thu",
     "group": "2. Nhóm A: Thu tiền, Tiền thối & Tiền cọc (Cash Tendered, Overpayment & Prepayment)",
     "action": "Chỉ vào dòng `Prepayment` trong tab `History` (có badge `Credit` và phương thức `Bank transfer`), và nhắc tới báo cáo `Daily Revenue`.",
     "en": [
      "**Third, let's look at Prepayments and Daily Revenue.**",
      "**Before**, a **prepayment** did not save the **payment method**, showed as **'Unpaid'**, and **reduced** the **daily revenue report** because it was **stored** as a **negative invoice**.",
      "**Now**, every prepayment saves the **exact method** (like Cash or **Bank transfer**), shows a clear **Credit** badge, and **never reduces daily revenue**."
     ],
     "quickRead": "`Prepayments` [pri-PAY-mầnz] · `Daily Revenue` [ĐÂY-li RE-vơ-nju] · `payment method` [PAY-mần ME-thờđ] · `reduced` [rì-ĐJU:ST] · `stored` [sto:đ] · `negative invoice` [NE-gơ-tiv IN-voiz] · `Bank transfer` [băngk TRANZ-phờ]",
     "vi": [
      "***Thứ ba, hãy nhìn vào Khoản trả trước (Prepayment) và Doanh thu ngày.** Trước đây, khoản trả trước không lưu phương thức thanh toán, hiện nhãn 'Unpaid', và làm bị trừ doanh thu ngày vì lưu dưới dạng hóa đơn âm. Bây giờ, mỗi khoản trả trước đều lưu rõ phương thức (như Tiền mặt hay Chuyển khoản), hiện nhãn **Credit** rõ ràng, và **không bao giờ làm giảm doanh thu ngày**.*"
     ]
    },
    {
     "title": "3.1. Đảo thanh toán khi thu nhầm (`Reverse Payment`)",
     "group": "3. Nhóm B1 & B2: Đảo Thanh Toán & Hoàn Tiền Credit (Reverse Payment & Refund Credit)",
     "action": "Mở chi tiết 1 hóa đơn đã thu (`Paid`) hoặc tab `History` → bấm nút `↻ Reverse` trên dòng thanh toán.",
     "en": [
      "**Next, let's move to fixing mistakes: Reverse Payment.**",
      "**Before**, once an **invoice** was **Paid**, staff could not fix a **wrong payment method**, a **duplicate payment**, or a payment on the **wrong invoice**.",
      "**Now, when I click the Reverse (`↻`) button here**, we have **3 clear options**:",
      "1. **Change payment method** (for example, from Cash to Bank transfer),",
      "2. **Reverse only** (if **recorded twice** by mistake — the invoice goes back to **Unpaid**), or",
      "3. **Transfer to another invoice**.",
      "Every **reversal** **requires** a **reason** and keeps both the **original line** and the **negative reversal line** for **auditing**. Also, **reversing** a **past-day payment** requires the `billing:adjust` **permission**."
     ],
     "quickRead": "`Reverse Payment` [rì-VỚS PAY-mần] · `duplicate` [ĐJU-pli-kệt] · `options` [ÓP-shầnz] · `recorded twice` [rì-KO-địđ twais] · `reversal` [rì-VỚ-sồ] · `requires` [rì-QUAI-ờz] · `original line` [ờ-RI-dji-nồ lain] · `permission` [pờ-MÍ-shần]",
     "vi": [
      "***Tiếp theo, hãy chuyển sang phần xử lý sai sót: Đảo thanh toán (Reverse Payment).** Trước đây, một khi hóa đơn đã Paid, nhân viên không thể sửa phương thức thu nhầm, thu trùng, hay thu nhầm hóa đơn. **Bây giờ, khi tôi bấm nút Reverse (`↻`) ở đây**, chúng ta có 3 lựa chọn rõ ràng: 1. Đổi phương thức thanh toán (ví dụ từ Tiền mặt sang Chuyển khoản), 2. Chỉ đảo (nếu ghi trùng — hóa đơn quay về Unpaid), hoặc 3. Chuyển sang hóa đơn khác. Mọi thao tác đảo đều bắt buộc có **lý do** và giữ nguyên cả dòng gốc lẫn dòng đảo âm để kiểm toán. Ngoài ra, đảo thanh toán của **ngày cũ** sẽ cần quyền `billing:adjust`.*"
     ]
    },
    {
     "title": "3.2. Hoàn trả tiền Credit cho khách (`Refund Credit`)",
     "group": "3. Nhóm B1 & B2: Đảo Thanh Toán & Hoàn Tiền Credit (Reverse Payment & Refund Credit)",
     "action": "Mở 1 dòng `Credit` còn số dư → bấm nút `Refund credit`.",
     "en": [
      "**And what if a client has unused credit and wants their money back?**",
      "**Now, staff can click Refund credit** to **return** **either** **part of the credit** or **the full amount**, choose the **refund method**, and enter a **reason**.",
      "If the credit has **already been used or refunded**, the system **blocks voiding** so staff cannot **delete** it by mistake."
     ],
     "quickRead": "`unused credit` [ăn-JU:ZĐ KRE-địt] · `Refund credit` [RI-făn KRE-địt] · `return` [rì-TƠN] · `either` [AI-đờ] · `full amount` [phu ờ-MAUNT] · `refunded` [rì-FĂN-địđ] · `blocks voiding` [blóks VOI-đing]",
     "vi": [
      "***Và nếu khách còn tiền credit chưa dùng hết và muốn nhận lại tiền thì sao?** Bây giờ nhân viên có thể bấm **Refund credit (Hoàn credit)** để trả lại **một phần** hoặc **toàn bộ**, chọn phương thức hoàn tiền và nhập lý do. Nếu credit đã được dùng hoặc đã hoàn một phần, hệ thống sẽ chặn nút hủy (Void) để nhân viên không xóa nhầm.*"
     ]
    },
    {
     "title": "4. Nhóm B4: Điều chỉnh số dư (Adjust Balance & 500k Approval Limit)",
     "group": "4. Nhóm B4: Điều chỉnh số dư (Adjust Balance & 500k Approval Limit)",
     "action": "Trên màn `Collect Payments`, bấm nút `Adjust Balance` trên header.",
     "en": [
      "**Next is Adjust Balance — a feature we added to match IDEXX.**",
      "**Before**, to give a **goodwill discount** on **old debt** or enter an **opening balance** from the old system, staff had to **edit or void invoices**, which **broke accounting**.",
      "**Now, when I click Adjust Balance**, **authorized staff** can **reduce** or **increase** a client's **balance** with a **reason**—like *Goodwill*, *Bad debt write-off*, or *Opening balance*.",
      "It **creates** an `ADJ` **record** that **does not affect sales revenue**. And as **agreed**, **Hospital Admins** can **adjust** up to **500,000 VND**, while anything **above** **500,000 VND** **requires** a **Business Owner**."
     ],
     "quickRead": "`Adjust Balance` [ờ-DJỚST BA-lầnz] · `goodwill discount` [GÚĐ-wiu ĐÍS-kaunt] · `old debt` [âu đét] · `opening balance` [ÂU-pơ-ning BA-lầnz] · `authorized staff` [O-thơ-raizđ stáp] · `reduce` [rì-ĐJU:S] · `increase` [in-KRI:S] · `does not affect` [đơz nót ờ-PHÉKT]",
     "vi": [
      "***Tiếp theo là Điều chỉnh số dư (Adjust Balance) — tính năng chúng tôi bổ sung để khớp với IDEXX.** Trước đây, muốn giảm nợ thiện chí hoặc nhập số dư đầu kỳ từ hệ thống cũ, nhân viên phải sửa hoặc hủy hóa đơn, làm sai lệch sổ sách. **Bây giờ, khi tôi bấm Adjust Balance**, nhân viên có quyền có thể **giảm** hoặc **tăng** số dư của khách kèm lý do—như Thiện chí, Xóa nợ khó đòi, hoặc Số dư đầu kỳ. Nó tạo bản ghi `ADJ` **không làm ảnh hưởng doanh thu bán hàng**. Và như đã chốt, **Hospital Admin** được điều chỉnh tối đa **500.000đ**, còn trên **500.000đ** bắt buộc cần **Business Owner**.*"
     ]
    },
    {
     "title": "5.1. Tab Lịch sử (`History`), Gộp dòng như IDEXX & Popup xem nhanh Client/Pet",
     "group": "5. Nhóm B3 & Mục 5–12: Lịch sử Tài chính, Sao kê (Statement) & Báo cáo Đối soát",
     "action": "Chuyển qua tab `History` ngay trong `Collect Payments`. Chỉ vào dòng thanh toán gộp (`Payment on INV-A, INV-B`), cột `Running balance` (Số dư lũy kế), và bấm vào tên Client/Pet để mở Quick-view popup.",
     "en": [
      "**Now, please look at the History tab right inside Collect Payments.**",
      "1. Staff can check the full **Financial Activity** right here without **leaving** the **billing screen**. **When I click a client's or pet's name**, it opens a **quick-view popup** right on the same screen.",
      "2. We added **period filters**, a **running balance** **column**, the **staff name**, and an **Include voided** **toggle**.",
      "3. Also, **just like IDEXX Neo**, when a client pays **multiple invoices at once** or uses **credit**, the table **groups** them into **one single Payment row** showing all **linked invoices**."
     ],
     "quickRead": "`Financial Activity` [phai-NAN-shồ ắc-TI-vi-ti] · `period filters` [PIA-ri-ờđ PHIU-tờz] · `running balance` [RĂN-ning BA-lầnz] · `Include voided toggle` [in-KLU:Đ VOI-địđ TÓC-gồ] · `multiple invoices at once` [MĂN-ti-pồ IN-voiz-ịz ắt wăns] · `linked invoices` [linkt IN-voiz-ịz]",
     "vi": [
      "***Bây giờ, vui lòng nhìn vào tab Lịch sử (History) ngay bên trong màn Collect Payments:***",
      "*1. Nhân viên có thể kiểm tra toàn bộ **Lịch sử tài chính** ngay tại đây mà không cần rời màn hình thu ngân. **Khi tôi bấm vào tên khách hoặc thú cưng**, hệ thống mở popup xem nhanh ngay trên màn hình hiện tại.*",
      "*2. Chúng tôi đã thêm bộ lọc kỳ, cột **số dư lũy kế (running balance)**, tên người thu, và nút bật/tắt **Hiện hóa đơn đã hủy (Include voided)**.*",
      "*3. Ngoài ra, **giống hệt IDEXX Neo**, khi khách thanh toán gộp nhiều hóa đơn cùng lúc hoặc dùng credit, bảng sẽ gộp thành **1 dòng Thanh toán duy nhất** hiển thị tất cả các hóa đơn liên quan.*"
     ]
    },
    {
     "title": "5.2. Bản Sao kê (`Statement`) theo mẫu IDEXX & Trạng thái \"Đã gửi lần cuối\"",
     "group": "5. Nhóm B3 & Mục 5–12: Lịch sử Tài chính, Sao kê (Statement) & Báo cáo Đối soát",
     "action": "Bấm nút `Statement` → chọn `All activity` hoặc `Unpaid invoices only` → chỉ dòng `Last sent...` → mở bản `Print / PDF`.",
     "en": [
      "**Next, let me click the Statement button at the top.**",
      "We can **generate** a client **Statement** for **All activity** or **Unpaid invoices only**, print it in the **IDEXX PDF layout** (with **aging buckets** **Current** / 30 / 60 / 90+ days), or send it **via Email and Chat**.",
      "The **modal** also shows **'Last sent'** with the **exact date**, **channel**, and **staff member** so we don't send **duplicates**."
     ],
     "quickRead": "`Statement` [STEIT-mần] · `generate` [DJE-nơ-reit] · `layout` [LÂY-aut] · `aging buckets` [ÂY-djing BẮC-kịts] · `Current` [KƠ-rần] · `via` [VAI-ờ] · `channel` [CHA-nồ] · `duplicates` [ĐJU-pli-kệts]",
     "vi": [
      "***Tiếp theo, để tôi bấm nút Statement ở phía trên.** Chúng ta có thể tạo **Bản sao kê** cho **Toàn bộ giao dịch** hoặc **Chỉ hóa đơn còn nợ**, in ra theo **mẫu PDF của IDEXX** (có bảng tuổi nợ Current / 30 / 60 / 90+ ngày), hoặc gửi qua **Email** và **Chat**. Hộp thoại cũng hiện rõ dòng **'Đã gửi lần cuối'** kèm ngày giờ, kênh gửi và người gửi để tránh gửi trùng.*"
     ]
    },
    {
     "title": "5.3. Đối soát Thu chi cuối ngày (`Daily Cash Report`), Nhật ký kiểm toán (`Audit Log`) & Cột Nguồn (`Origin`)",
     "group": "5. Nhóm B3 & Mục 5–12: Lịch sử Tài chính, Sao kê (Statement) & Báo cáo Đối soát",
     "action": "Mở Dashboard chỉ widget `Today's Collections` → mở `Reports` chỉ 2 báo cáo tài chính mới (`Daily Cash / Shift Reconciliation` & `Void, Reverse, Refund & Adjust Log`) → quay lại `Billing` chỉ cột lọc `Origin` và tab `Unmatched`.",
     "en": [
      "**Finally, for daily reconciliation and management control, we updated 4 places:**",
      "1. **Today's Collections widget & Daily Cash Report:** Now shows exact **Cash In, Cash Out (refunds/reversals), and Net Collected** by **payment method** and by **staff member** for **end-of-shift cash counting**.",
      "2. **Audit Log Report:** **Tracks** every **Voided invoice, Reversed payment, Credit refund, and Balance adjustment** in one place with **reasons**.",
      "3. **Unmatched Gateway Payments:** Any **online transfer** that comes in late or with the **wrong reference** goes into the **Unmatched** tab so staff can **assign** it to an invoice — no money is ever lost.",
      "4. **Origin column on Billing & Clean Invoice Print:** Staff can **filter** Billing by **Origin** (**Visit, Counter sale, Prepayment, Adjustment**), and the **printed invoice** now shows clean **net payment results** for clients."
     ],
     "quickRead": "`reconciliation` [re-cần-si-li-ÂY-shần] · `Collections widget` [cờ-LÉK-shầnz WÍ-djịt] · `Net Collected` [nét cờ-LÉK-tịđ] · `Audit Log` [O-địt log] · `Unmatched Gateway` [ăn-MÁTCHT GEIT-wây] · `wrong reference` [rong RE-phơ-rầns] · `assign` [ờ-SAIN] · `Origin` [O-ri-djin]",
     "vi": [
      "***Cuối cùng, để phục vụ đối soát cuối ngày và kiểm soát nội bộ, chúng tôi đã cập nhật 4 điểm:***",
      "*1. **Widget Thu tiền hôm nay & Báo cáo Thu chi theo ngày/ca:** Hiển thị chính xác **Tiền vào, Tiền ra (hoàn/đảo) và Thực thu** theo từng phương thức và từng nhân viên để đếm két cuối ca.*",
      "*2. **Báo cáo Nhật ký hoàn, hủy & điều chỉnh:** Theo dõi mọi **Hóa đơn hủy, Thanh toán đảo, Hoàn credit và Điều chỉnh số dư** tại một nơi kèm lý do.*",
      "*3. **Giao dịch qua cổng chưa khớp (Unmatched):** Mọi khoản chuyển khoản online đến muộn hoặc sai nội dung đều vào tab **Unmatched** để nhân viên gán vào hóa đơn — không bao giờ mất dấu tiền.*",
      "*4. **Cột Nguồn (Origin) trên Billing & Bản in hóa đơn gọn sạch:** Nhân viên có thể lọc danh sách Billing theo **Nguồn** (Lượt khám, Bán lẻ, Trả trước, Điều chỉnh), và bản in hóa đơn giờ chỉ in kết quả thanh toán cuối cùng rất dễ hiểu cho khách.*"
     ]
    }
   ]
  },
  {
   "id": "c3",
   "order": 3,
   "title": "Boarding",
   "minutes": 6,
   "steps": [
    {
     "title": "3.1. Menu con ở Sidebar & Màn Đặt lịch (`Bookings`)",
     "group": "3.1. Menu con ở Sidebar & Màn Đặt lịch (`Bookings`)",
     "action": "Chỉ vào mục `Boarding` ở thanh menu trái (3 mục con `Bookings` · `Stay management` · `Settings`) → màn hình `Bookings` → chỉ vào **1** banner quá hạn và 2 nút `Extend` / `Check out` ở cuối dòng.",
     "en": [
      "**Next, let's move to the Boarding module.**",
      "**Before**, Bookings and Stay Management were tabs inside one page, and the **overdue warning** was very long—2 or 3 lines.",
      "**Now, please look at the left sidebar:** Boarding has **3 clean sub-items**: **Bookings, Stay Management, and Settings**. And **look at this warning banner:** it shows everything in **one clean line** with **Extend** and **Check-out** buttons right here."
     ],
     "quickRead": "`Boarding` [BO-đing] · `module` [MO-dju-ồ] · `overdue` [âu-vờ-ĐJU] · `sidebar` [SAIĐ-ba] · `sub-items` [sắp-AI-tầmz] · `banner` [BA-nờ] · `Extend` [ík-STENĐ]",
     "vi": [
      "Tiếp theo, hãy chuyển sang phân hệ Lưu trú. Trước đây, Đặt lịch và Quản lý lưu trú nằm chung dạng tab trong một trang, và cảnh báo quá hạn rất dài — tới 2–3 dòng. Bây giờ, hãy nhìn vào menu bên trái: Boarding có 3 mục con gọn gàng: Đặt lịch, Quản lý lưu trú và Cài đặt. Và nhìn thanh cảnh báo này: nó hiện mọi thông tin trên một dòng gọn gàng kèm nút Gia hạn và Check-out ngay tại đây."
     ]
    },
    {
     "title": "3.2. Quản lý lưu trú (`Stay Management`): Dải Pet ngang & Chăm sóc",
     "group": "3.2. Quản lý lưu trú (`Stay Management`): Dải Pet ngang & Chăm sóc",
     "action": "Bấm sang `Stay management` → chọn 1 bé trên dải ngang phía trên (dải chia nhóm *Waiting to send · To collect / Leaving today · Arriving*) → chỉ vào header (cân nặng, nhãn tính cách, chuồng, Due out) → bấm tab `Belongings & services` → bấm nút **`Send to owner`** ở góc trên phải (chọn kênh Auto / Zalo / WhatsApp / SMS / Email). *(Không có tab \"Owner updates\". Nhắn riêng 1 chủ thì dùng `More ▾ → Message owner`.)*",
     "en": [
      "**Now, let me click Stay Management.**",
      "**Before**, the pet list was on the left, so the detail area was too **narrow**.",
      "**Now**, we moved the pet list to a **horizontal bar** at the top, and the stay details use the **full screen** below.",
      "**When I click a pet here**, staff see the pet's **weight**, **behaviour**, **cage** and **check-out time** right in the header. They manage **Belongings and services** here. And with **Send to owner**, they send **daily updates** with photos to the owner via **Zalo, WhatsApp, SMS or email**."
     ],
     "quickRead": "`narrow` [NA-râu] · `horizontal bar` [ho-rì-ZON-tồ ba] · `details` [ĐI-teilz] · `weight` [uết] · `behaviour` [bì-HÂY-vi-ờ] · `header` [HE-đờ] · `Belongings` [bì-LONG-ingz] · `daily updates` [ĐÂY-li ắp-ĐÂYTS]",
     "vi": [
      "Bây giờ để tôi bấm sang Quản lý lưu trú. Trước đây danh sách thú cưng nằm bên trái nên phần chi tiết rất chật. Bây giờ chúng tôi đưa danh sách lên dải ngang ở trên cùng, còn phần chi tiết dùng toàn bộ chiều ngang bên dưới. Khi tôi bấm chọn một bé ở đây, nhân viên thấy ngay cân nặng, tính cách, chuồng và giờ check-out trên đầu trang. Họ quản lý đồ chủ mang đến và dịch vụ ở đây. Và với nút Send to owner, họ gửi tin cập nhật hàng ngày kèm ảnh cho chủ qua Zalo, WhatsApp, SMS hoặc email."
     ]
    },
    {
     "title": "3.3. Tiền cọc qua Link/QR & Check-out bằng form Billing chuẩn",
     "group": "3.3. Tiền cọc qua Link/QR & Check-out bằng form Billing chuẩn",
     "action": "Chỉ vào nút `Check-out` trên header của bé → mở hộp thoại `Collect Payment` chuẩn. *(Trên header không có nút `Collect deposit`; header chỉ có `Log urgent task` · `Check-out` · `Extend` · `More ▾`. Phần gửi link/QR cọc và form khi bấm Check-out chưa kiểm tra được trên prod — chạy thử trên local trước khi nói câu này.)*",
     "en": [
      "Finally, for **deposits** and **check-out**: staff can send a **QR payment link** directly in the chat, and at check-out, Boarding uses the **exact same Collect Payment form** as Billing, so **cash change** and **prepayments** work 100% consistently."
     ],
     "quickRead": "`deposits` [đì-PO-zịts] · `directly` [đai-RÉKT-li] · `exact same` [ig-ZÁKT seim] · `consistently` [cần-SÍS-tần-li]",
     "vi": [
      "Cuối cùng, về tiền cọc và trả bé: nhân viên có thể gửi link thanh toán QR thẳng vào khung chat, và lúc check-out thì Boarding dùng chung đúng form Thu tiền của Billing, nên tiền thối và tiền cọc hoạt động đồng nhất 100%."
     ]
    }
   ]
  },
  {
   "id": "c4",
   "order": 4,
   "title": "Inventory & Purchasing",
   "minutes": 6,
   "steps": [
    {
     "title": "4.1. Tồn kho (`Inventory → Stock`) & Đề xuất đặt hàng (`Suggested orders`)",
     "group": "4.1. Tồn kho (`Inventory → Stock`) & Đề xuất đặt hàng (`Suggested orders`)",
     "action": "Mở `Inventory → Stock` (bảng gọn ~7 cột: Item · Product class · On hand · Min · Opt · On order · Status; đã bật thêm cột `Usable` bằng nút **⋯**) → bấm sang `Purchasing → Suggested orders` → chỉ vào `Feliway Spray (60ml)`. *(Không có nút chuyển \"Simple / Full\" — đừng nói \"Simple Mode\". `Canine Parvovirus Test` không nằm trong danh sách vì tồn 7 = Min 7; chỉ hiện khi tick `Show planning`. Cả 97 món được tick sẵn — **tuyệt đối không bấm** `Create orders for … items` trên prod, sẽ tạo PO thật.)*",
     "en": [
      "**Now, let's move to the next module: Inventory and Purchasing.**",
      "**Before**, the Inventory screen had too many columns—11 columns—so it was hard to read, and staff couldn't create **purchase orders** directly from low-stock alerts.",
      "**Now**, the Stock table shows only the key columns: **On hand**, **Min**, **Opt** and **Status**. If staff need more, they **add columns** here—like **Usable** stock, which **excludes expired** lots.",
      "**When I go to Suggested orders**, items below minimum—like this **Feliway Spray**—appear automatically. All items are **pre-selected**, so I can create **Purchase Orders** in one batch."
     ],
     "quickRead": "`Inventory` [IN-vần-tơ-ri] · `Purchasing` [PƠ-chơ-sing] · `columns` [KO-lầmz] · `Usable` [JU-zơ-bồ] · `excludes` [ík-SKLUĐZ] · `expired` [ík-SPAI-ờđ] · `Suggested orders` [sờ-DJÉS-tịđ O-đờz] · `Feliway` [PHI-li-uây] · `pre-selected` [pri sì-LÉK-tịđ] · `batch` [bátch]",
     "vi": [
      "Bây giờ hãy chuyển sang phân hệ tiếp theo: Kho và Mua hàng. Trước đây màn Tồn kho có quá nhiều cột — tới 11 cột — nên rất khó đọc, và nhân viên không tạo đơn mua hàng trực tiếp từ cảnh báo hết hàng được. Bây giờ bảng Tồn kho chỉ hiện các cột chính: Tồn kho, Min, Opt và Trạng thái. Cần thêm thì nhân viên bật thêm cột ở đây — như cột Dùng được, đã trừ lô hết hạn. Khi tôi vào Đề xuất đặt hàng, các mặt hàng dưới mức tối thiểu — như Feliway Spray này — tự động hiện ra. Tất cả đã được chọn sẵn, nên tôi tạo Đơn mua hàng hàng loạt một lần."
     ]
    },
    {
     "title": "4.2. Duyệt PO bằng Task & Nhận hàng có cảnh báo lệch giá",
     "group": "4.2. Duyệt PO bằng Task & Nhận hàng có cảnh báo lệch giá",
     "action": "Chỉ luồng gửi duyệt `Send for approval` → `Tasks` của bác sĩ duyệt → nút `Receive delivery` (nhập Số lô, Hạn dùng, Giá vốn). *(Luồng duyệt PO chưa kiểm chứng được trên prod — chạy thử trọn luồng trên local; nếu không chạy được thì chỉ nói, không bấm.)*",
     "en": [
      "**Next is PO Approval and Receiving:**",
      "When staff submit a **Purchase Order**, the system sends a **Task** and **notification** to the manager (like **Dr. Will**) to approve. **Clicking the notification** opens that exact PO.",
      "When goods arrive, staff **must enter the Lot number, Expiry date, and Unit cost**. If the new cost is **higher** than before, the system shows a **red warning** and creates a task to **review the selling price**."
     ],
     "quickRead": "`Approval` [ờ-PRU-vồ] · `submit` [sắp-MÍT] · `notification` [nâu-ti-phi-KÂY-shần] · `Lot number` [lot NĂM-bờ] · `Expiry date` [ík-SPAI-ờ-ri đeit] · `Unit cost` [JU-nịt kost]",
     "vi": [
      "Tiếp theo là Duyệt đơn và Nhận hàng: Khi nhân viên gửi Đơn mua hàng, hệ thống gửi một Công việc và thông báo cho quản lý (như Dr. Will) duyệt. Bấm vào thông báo sẽ mở thẳng đơn đó. Khi hàng về, nhân viên bắt buộc nhập Số lô, Hạn dùng và Giá vốn. Nếu giá mới cao hơn lần trước, hệ thống hiện cảnh báo đỏ và tạo công việc nhắc xem lại giá bán."
     ]
    },
    {
     "title": "4.3. Trừ kho theo Invoice & Danh sách \"Chưa trừ kho\" (`Not deducted`)",
     "group": "4.3. Trừ kho theo Invoice & Danh sách \"Chưa trừ kho\" (`Not deducted`)",
     "action": "Mở `Inventory → Transfer → Movements` (chỉ vào cột `On hand after`) → rồi `Inventory → Adjustment → Not deducted` (cột `Why`: *\"Sold more than in stock\"*, *\"No stock record for this item\"*, nút `Mark done`).",
     "en": [
      "**Finally, let's look at Movements and the Not deducted list.**",
      "**Before**, if an invoice failed to deduct stock, the system stayed **silent** and nobody knew.",
      "**Now**, there are **no silent errors**: every sale deducts from the **nearest valid lot** (never **expired** lots), and each movement shows **On hand after**. If stock is missing, the sale goes straight to the **Not deducted** list, with the reason, so staff can fix it and **mark it done**."
     ],
     "quickRead": "`Movements` [MUV-mầnz] · `deduct` [đì-ĐẮKT] · `deducted` [đì-ĐẮK-tịđ] · `silent` [SAI-lần] · `valid lot` [VA-lịđ lot] · `On hand after` [on hend ÁP-tờ] · `reason` [RI-zần]",
     "vi": [
      "Cuối cùng, hãy nhìn vào Biến động kho và danh sách Chưa trừ kho. Trước đây, nếu hóa đơn trừ kho bị lỗi, hệ thống im lặng và không ai biết. Bây giờ, không có lỗi im lặng nữa: mỗi lần bán đều trừ vào lô còn hạn gần nhất (không bao giờ trừ lô hết hạn), và mỗi dòng biến động hiện Tồn sau. Nếu thiếu hàng, lần bán đó vào thẳng danh sách Chưa trừ kho kèm lý do, để nhân viên xử lý rồi đánh dấu xong."
     ]
    }
   ]
  },
  {
   "id": "c5",
   "order": 5,
   "title": "Tasks & Reminders Audit",
   "minutes": 6,
   "steps": [
    {
     "title": "5.1. Một menu chung `Tasks & Reminders` & 4 kiểu xem",
     "group": "5.1. Một menu chung `Tasks & Reminders` & 4 kiểu xem",
     "action": "Chỉ vào mục `Tasks & Reminders` ở nhóm **OPERATIONS** trên thanh menu trái → chỉ thanh tìm kiếm có sẵn 2 bộ lọc `Needs me` · `Due` → bấm mũi tên `▾` để mở bảng lọc (`Mine` · `My team` · `Created by me` · `Everyone`, rồi `Reminders` · `Tasks`) → bấm lần lượt 4 nút `List` · `Kanban` · `Calendar` · `Activity` ở góc phải.",
     "en": [
      "**Now, let's move to the last part: the Tasks and Reminders audit.**",
      "**Before**, staff tasks and owner reminders were in **different places**, so it was hard to see **all the work** for today.",
      "**Now**, everything is in **one menu**: **Tasks and Reminders**. By default, it shows what **needs me** and what is **due**.",
      "**When I open the filter**, I can switch to **my team**, things I **created**, or **everyone**, and show **only reminders** or **only tasks**.",
      "And just like **Odoo**, there are **4 views**: **List**, **Kanban**, **Calendar** and **Activity**."
     ],
     "quickRead": "`audit` [O-địt] · `reminders` [rì-MAIN-đờz] · `different places` [ĐÍ-phơ-rần PLÂY-sịz] · `by default` [bai đì-PHÔN] · `needs me` [ni:đz mi] · `due` [đju] · `filter` [PHIU-tờ] · `created` [kri-ÂY-tịđ] · `everyone` [É-vri-wăn] · `Kanban` [KAN-ban] · `Calendar` [KA-lần-đờ] · `Activity` [ắc-TI-vi-ti]",
     "vi": [
      "Bây giờ hãy chuyển sang phần cuối: rà soát Task và Nhắc lịch. Trước đây việc của nhân viên và nhắc lịch gửi chủ nuôi nằm ở các chỗ khác nhau, nên khó thấy hết việc của hôm nay. Bây giờ mọi thứ nằm trong một menu: Tasks & Reminders. Mặc định màn hình hiện việc cần tôi xử lý và việc đến hạn. Khi tôi mở bộ lọc, tôi có thể chuyển sang việc của team tôi, việc tôi tạo, hoặc của mọi người, và chỉ xem nhắc lịch hoặc chỉ xem Task. Và giống Odoo, có 4 kiểu xem: Danh sách, Kanban, Lịch và Hoạt động."
     ]
    },
    {
     "title": "5.2. Một nút `New` cho cả Task và Reminder & Cài đặt mẫu tin (`Setup`)",
     "group": "5.2. Một nút `New` cho cả Task và Reminder & Cài đặt mẫu tin (`Setup`)",
     "action": "Bấm nút `+ New` góc trên phải → chỉ 2 lựa chọn `Task` / `Reminder` ở đầu form → chỉ ô `Patient / client · optional` và mục `Assign to`: `Me` · `A person` · `A team` → chỉ `Due date`, `Mark as urgent`, `Add to-do` → **đóng form (Esc), không lưu** → bấm `Setup ▾` để thấy `Reminder types` và `Message templates`.",
     "en": [
      "**Next, let me click New.**",
      "**Before**, staff needed **different forms** to create a task or a client reminder.",
      "**Now**, there is **one form**. I choose **Task** or **Reminder** at the top, pick the **pet or client**, and **assign** it to **me**, **a person**, or **a whole team**.",
      "**In Setup**, managers can set **Reminder types** and **Message templates**. Each reminder type has its own **message** and **send plan**, and email templates can be **previewed** and **sent as a test**."
     ],
     "quickRead": "`forms` [phomz] · `assign` [ờ-SAIN] · `a whole team` [ờ hâul tim] · `urgent` [Ơ-djần] · `Setup` [SÉT-ắp] · `Reminder types` [rì-MAIN-đờ taips] · `Message templates` [MÉ-sịdj TÉM-plịts] · `send plan` [send plen] · `previewed` [PRI-vju:đ] · `as a test` [ez ờ test]",
     "vi": [
      "Tiếp theo, để tôi bấm New. Trước đây nhân viên phải dùng các form khác nhau để tạo Task hay nhắc khách. Bây giờ chỉ còn một form. Tôi chọn Task hoặc Reminder ở trên cùng, chọn thú cưng hoặc khách, và giao cho tôi, cho một người, hoặc cho cả một team. Trong Setup, người quản lý cài Loại nhắc lịch và Mẫu tin nhắn. Mỗi loại nhắc lịch có sẵn tin nhắn và lịch gửi riêng, và mẫu email xem trước được, gửi thử được."
     ]
    },
    {
     "title": "5.3. Nhắc tái khám giao team CS & Nhắc tự động",
     "group": "5.3. Nhắc tái khám giao team CS & Nhắc tự động",
     "action": "Mở 1 Consultation → bước `Finalize visit` → mục **Revisit** → chỉ ô `Suggested day` (không bắt buộc). Sau đó quay lại `Tasks & Reminders`, lọc `Reminders` để thấy nhắc tái khám vừa tạo, người nhận là team **CS**. *(Cần có team mã `CS` trong Cài đặt → Nhóm nhân sự, nếu không nhắc sẽ quay về bác sĩ.)*",
     "en": [
      "**Now, the most important change: revisit reminders.**",
      "**Before**, every revisit reminder went to the **vet**, but vets are **busy**, so some owners were **not called**.",
      "**Now**, when the vet **finalizes** the visit, they can add a **Suggested day** for the revisit.",
      "**With a day**, the owner gets a reminder **2 days before**, and the **CS team** follows it up. **With no day**, reception gets a task to **ask the owner to book**.",
      "Also, some reminders are now **automatic**: a vaccination with a **next due date** creates a reminder **7 days before**, and if a pet **passes away**, its open reminders are **cancelled**, so we never send a **wrong message**."
     ],
     "quickRead": "`revisit` [ri-VÍ-zịt] · `busy` [BÍ-zi] · `finalizes` [PHAI-nơ-lai-zịz] · `Suggested day` [sờ-DJÉS-tịđ đây] · `follows it up` [PHO-lâuz ịt ắp] · `ask the owner to book` [ásk đi ÂU-nờ tu búk] · `automatic` [o-tơ-MÁ-tik] · `vaccination` [vák-si-NÂY-shần] · `next due date` [nékst đju đeit] · `passes away` [PÁ-sịz ờ-UÂY] · `cancelled` [KAN-sồđ]",
     "vi": [
      "Bây giờ là thay đổi quan trọng nhất: nhắc tái khám. Trước đây mọi nhắc tái khám đều giao cho bác sĩ, nhưng bác sĩ rất bận nên có chủ nuôi không được gọi. Bây giờ khi bác sĩ hoàn tất lượt khám, họ có thể nhập Ngày đề xuất tái khám. Có ngày thì chủ nuôi được nhắc trước 2 ngày, và team CS theo dõi. Không có ngày thì lễ tân nhận việc hỏi chủ nuôi đặt lịch. Ngoài ra, một số nhắc lịch giờ tự động: ghi mũi tiêm có ngày tiêm kế tiếp sẽ tạo nhắc trước 7 ngày, và nếu thú cưng mất thì các nhắc đang chờ của bé bị hủy, để không bao giờ gửi nhầm tin."
     ]
    },
    {
     "title": "5.4. Bảng Kanban, Lịch gửi tin & Khóa việc đã xong",
     "group": "5.4. Bảng Kanban, Lịch gửi tin & Khóa việc đã xong",
     "action": "Bấm `Kanban` → chỉ dòng `Columns by: Due · Stage · Assignee` và các cột `Overdue` · `Today` · `This week` · `Later` · `No date` · `Done · last 7 days` → chỉ ô `+ Quick add` và dòng *\"Drop a card here to mark it done\"* → bấm `Calendar` (chỉ chú thích *\"day a reminder message goes out\"*) → mở 1 Task, chỉ phần lịch sử.",
     "en": [
      "**Finally, let's look at the Kanban board.**",
      "Cards are grouped by **due date**: **Overdue**, **Today**, **This week**, **Later**. I can also group them by **stage** or by **assignee**.",
      "**When I drag a card** to another person, the task is **handed over**, with an **Undo** button. **Dropping** a card here **marks it done**.",
      "The **Calendar** shows the days when a **reminder message goes out**.",
      "And for **safety**: a task or reminder that is **done** or **cancelled** is **locked**. Staff must **reopen** it before **editing**, and the **history** shows **what changed** and **who** it was given to."
     ],
     "quickRead": "`grouped` [grupt] · `Overdue` [âu-vờ-ĐJU] · `stage` [stâydj] · `assignee` [ờ-sai-NI] · `drag` [drág] · `handed over` [HÉN-địđ ÂU-vờ] · `Undo` [ăn-ĐU] · `goes out` [gâuz aut] · `locked` [lókt] · `reopen` [ri-ÂU-pần] · `history` [HÍS-tơ-ri]",
     "vi": [
      "Cuối cùng, hãy xem bảng Kanban. Các thẻ được nhóm theo hạn: Quá hạn, Hôm nay, Tuần này, Sau này. Tôi cũng có thể nhóm theo giai đoạn hoặc theo người được giao. Khi tôi kéo một thẻ sang người khác, việc được giao lại, có nút Hoàn tác. Thả thẻ vào đây là đánh dấu xong. Màn Lịch hiện những ngày tin nhắc được gửi đi. Và để an toàn: Task hoặc nhắc lịch đã Xong hoặc Hủy sẽ bị khóa. Nhân viên phải mở lại mới sửa được, và lịch sử ghi rõ đã sửa gì và giao cho ai."
     ]
    }
   ]
  }
 ],
 "errorGroups": [
  {
   "id": 1,
   "title": "Nuốt âm cuối",
   "example": "đọc `cash` thành \"ca\", `card` thành \"ca\"",
   "fix": "Bật rõ âm cuối `/ʃ/` `/k/` `/t/` `/d/` `/s/`. Âm `/t/` cuối chỉ cần chạm lưỡi, không bật hơi mạnh",
   "words": [
    "cash",
    "track",
    "back",
    "card",
    "note",
    "notes",
    "delete",
    "finish",
    "statement",
    "payment",
    "invoice"
   ]
  },
  {
   "id": 2,
   "title": "Nhấn sai âm",
   "example": "đọc đều các âm như tiếng Việt",
   "fix": "Xem cột **Nhấn**. Âm nhấn đọc dài, to, cao hơn; các âm còn lại đọc nhẹ, lướt nhanh",
   "words": [
    "accuracy",
    "compare",
    "mistake",
    "reverse",
    "recorded",
    "before",
    "calculate",
    "generate",
    "revenue",
    "history",
    "suggested",
    "directly",
    "advance"
   ]
  },
  {
   "id": 3,
   "title": "Âm `th`",
   "example": "đọc thành \"t\" hoặc \"th\" tiếng Việt",
   "fix": "Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi ra",
   "words": [
    "third",
    "method"
   ]
  },
  {
   "id": 4,
   "title": "Cụm phụ âm",
   "example": "chèn thêm \"ơ\": `screen` thành \"xờ-crin\"",
   "fix": "Đọc liền các phụ âm, không chèn nguyên âm vào giữa",
   "words": [
    "screen",
    "track",
    "statement",
    "bank transfer"
   ]
  },
  {
   "id": 5,
   "title": "Đuôi `-ed`",
   "example": "",
   "fix": "Sau `t`/`d` đọc `/ɪd/` (record**ed**, suggest**ed**). Sau âm khác thường chỉ đọc `/d/` hoặc `/t/` (unus**ed**, regist**ered**)",
   "words": [
    "recorded",
    "suggested",
    "unused",
    "registered"
   ]
  }
 ],
 "sessions": [
  {
   "date": "2026-12-12",
   "title": "Luyện demo Invoice, Payment & Inventory",
   "words": [
    {
     "term": "accuracy",
     "easy": "ÁC-kjơ-rờ-si",
     "ipa": "/ˈæk.jə.rə.si/",
     "stress": "âm 1",
     "tip": "Nhấn ngay âm đầu, 3 âm sau đọc lướt",
     "example": "We fixed the number **accuracy**.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "invoice",
     "easy": "IN-vois",
     "ipa": "/ˈɪn.vɔɪs/",
     "stress": "âm 1",
     "tip": "Âm cuối là `/s/` (gió), không phải \"z\"",
     "example": "The **invoice** is paid.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "payment",
     "easy": "PÂY-mầnt",
     "ipa": "/ˈpeɪ.mənt/",
     "stress": "âm 1",
     "tip": "Âm `t` cuối nhẹ nhưng phải có",
     "example": "Reverse a **payment**.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "compare",
     "easy": "cầm-PE-ờ",
     "ipa": "/kəmˈpeər/",
     "stress": "âm 2",
     "tip": "Âm đầu đọc rất nhẹ \"cầm\"",
     "example": "We **compared** our flow with IDEXX.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "missing accounting features",
     "easy": "MÍ-sing ờ-KAUN-ting PHI-chờz",
     "ipa": "/ˈmɪs.ɪŋ əˈkaʊn.tɪŋ ˈfiː.tʃəz/",
     "stress": "MIS · KAUN · FEA",
     "tip": "3 từ, mỗi từ một âm nhấn. `features` có `/tʃ/` như \"ch\"",
     "example": "We fixed **missing accounting features**.",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "delete",
     "easy": "đì-LÍT",
     "ipa": "/dɪˈliːt/",
     "stress": "âm 2",
     "tip": "`LÍT` kéo dài, có `t` cuối",
     "example": "We never **delete** a payment.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "mistake",
     "easy": "mì-STÂYK",
     "ipa": "/mɪˈsteɪk/",
     "stress": "âm 2",
     "tip": "Không nhấn âm đầu; `k` cuối rõ",
     "example": "If there is a **mistake**…",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "reverse",
     "easy": "rì-VỚS",
     "ipa": "/rɪˈvɜːs/",
     "stress": "âm 2",
     "tip": "`VỚS` tròn môi, `s` cuối rõ",
     "example": "Staff **reverse** the payment.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "full audit log",
     "easy": "phul O-địt log",
     "ipa": "/fʊl ˈɔː.dɪt lɒɡ/",
     "stress": "AU",
     "tip": "`audit` nhấn âm đầu \"O\"; `g` cuối của `log`",
     "example": "…with a **full audit log**.",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "recorded",
     "easy": "rì-KO-địđ",
     "ipa": "/rɪˈkɔː.dɪd/",
     "stress": "âm 2",
     "tip": "Động từ nhấn âm 2 (danh từ **REC**-ord nhấn âm 1). Đuôi `-ed` đọc \"địđ\"",
     "example": "a **recorded** payment",
     "errorCount": 1,
     "groups": [
      2,
      5
     ],
     "session": "2026-12-12"
    },
    {
     "term": "finish",
     "easy": "PHÍ-nish",
     "ipa": "/ˈfɪn.ɪʃ/",
     "stress": "âm 1",
     "tip": "Âm cuối `/ʃ/` \"sh\" (đẩy môi ra), không phải \"phi-nít\"",
     "example": "When I **finish** the visit…",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "cash",
     "easy": "kásh",
     "ipa": "/kæʃ/",
     "stress": "—",
     "tip": "Miệng mở rộng như \"e\" kéo sang \"a\"; `sh` cuối rõ",
     "example": "The client pays in **cash**.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "before",
     "easy": "bì-PHO",
     "ipa": "/bɪˈfɔːr/",
     "stress": "âm 2",
     "tip": "Âm đầu \"bì\" nhẹ, nhấn và kéo dài \"PHO\"",
     "example": "Before**, staff could not…",
     "errorCount": 2,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "track",
     "easy": "trák",
     "ipa": "/træk/",
     "stress": "—",
     "tip": "`tr` đọc liền; `k` cuối",
     "example": "The change was not **tracked**.",
     "errorCount": 1,
     "groups": [
      1,
      4
     ],
     "session": "2026-12-12"
    },
    {
     "term": "calculate",
     "easy": "KÁL-kiu-lâyt",
     "ipa": "/ˈkæl.kjə.leɪt/",
     "stress": "âm 1",
     "tip": "Nhấn âm đầu; `t` cuối",
     "example": "It **calculates** the change.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "registered client",
     "easy": "RÉ-dji-stờđ KLAI-ần",
     "ipa": "/ˈredʒ.ɪ.stəd ˈklaɪ.ənt/",
     "stress": "RE · CLI",
     "tip": "`-ed` sau âm \"r\" chỉ đọc `/d/`, không thêm \"địđ\"",
     "example": "For a **registered client**…",
     "errorCount": 1,
     "groups": [
      5
     ],
     "session": "2026-12-12"
    },
    {
     "term": "notes",
     "easy": "nâuts",
     "ipa": "/nəʊts/",
     "stress": "—",
     "tip": "Đuôi `ts` rõ",
     "example": "Staff can add line **notes**.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "unused credit",
     "easy": "ăn-JU:ZĐ KRÉ-địt",
     "ipa": "/ʌnˈjuːzd ˈkred.ɪt/",
     "stress": "USED · CRE",
     "tip": "`unused` chỉ 2 âm, đuôi `-ed` đọc \"zđ\"",
     "example": "The client has **unused credit**.",
     "errorCount": 1,
     "groups": [
      5
     ],
     "session": "2026-12-12"
    },
    {
     "term": "back",
     "easy": "bák",
     "ipa": "/bæk/",
     "stress": "—",
     "tip": "Miệng mở rộng, `k` cuối rõ",
     "example": "Give the change **back**.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "period filters",
     "easy": "PÍA-ri-ờđ PHÍU-tờz",
     "ipa": "/ˈpɪə.ri.əd ˈfɪl.təz/",
     "stress": "PE · FIL",
     "tip": "`period` 3 âm, nhấn âm đầu; `filters` có `l` cuối âm đầu (\"phíu\")",
     "example": "We added **period filters**.",
     "errorCount": 2,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "also",
     "easy": "ÔL-sâu",
     "ipa": "/ˈɔːl.səʊ/",
     "stress": "âm 1",
     "tip": "Nhấn \"ÔL\", không đọc thành \"a-lô\"",
     "example": "We **also** added…",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "note",
     "easy": "nâut",
     "ipa": "/nəʊt/",
     "stress": "—",
     "tip": "\"âu\" tròn môi, `t` cuối",
     "example": "Let me **note** this down.",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "panel",
     "easy": "PÁ-nồ",
     "ipa": "/ˈpæn.əl/",
     "stress": "âm 1",
     "tip": "`l` cuối đọc \"ồ\" nhẹ",
     "example": "Resize the **panels**.",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "third",
     "easy": "thớđ",
     "ipa": "/θɜːd/",
     "stress": "—",
     "tip": "`th` = lưỡi giữa răng thổi hơi; `d` cuối",
     "example": "Third**, in Counter Sales…",
     "errorCount": 1,
     "groups": [
      3
     ],
     "session": "2026-12-12"
    },
    {
     "term": "revenue",
     "easy": "RÉ-vơ-niu",
     "ipa": "/ˈrev.ən.juː/",
     "stress": "âm 1",
     "tip": "Nhấn âm đầu, kết thúc \"niu\"",
     "example": "It never reduces **revenue**.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "method",
     "easy": "MÉ-thờđ",
     "ipa": "/ˈmeθ.əd/",
     "stress": "âm 1",
     "tip": "`th` lưỡi giữa răng; `d` cuối nhẹ",
     "example": "the payment **method",
     "errorCount": 1,
     "groups": [
      3
     ],
     "session": "2026-12-12"
    },
    {
     "term": "daily",
     "easy": "ĐÂY-li",
     "ipa": "/ˈdeɪ.li/",
     "stress": "âm 1",
     "tip": "\"ĐÂY\" kéo dài",
     "example": "the **daily** revenue report",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "bank transfer",
     "easy": "béngk TRÁNS-phờ",
     "ipa": "/bæŋk ˈtræns.fɜːr/",
     "stress": "TRANS",
     "tip": "Danh từ: nhấn âm đầu của `transfer`. `bank` có `ng` + `k`",
     "example": "paid by **bank transfer",
     "errorCount": 1,
     "groups": [
      4
     ],
     "session": "2026-12-12"
    },
    {
     "term": "credit balance",
     "easy": "KRÉ-địt BÁ-lầns",
     "ipa": "/ˈkred.ɪt ˈbæl.əns/",
     "stress": "CRE · BA",
     "tip": "`t` cuối của `credit`; `ns` cuối của `balance`",
     "example": "The client has a **credit balance**.",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "card",
     "easy": "kád",
     "ipa": "/kɑːd/",
     "stress": "—",
     "tip": "Âm \"a\" dài, `d` cuối (khác `cart` /kɑːt/)",
     "example": "paid by **card",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "history",
     "easy": "HÍS-tơ-ri",
     "ipa": "/ˈhɪs.tər.i/",
     "stress": "âm 1",
     "tip": "Nhấn âm đầu, 2 âm sau lướt",
     "example": "the **History** tab",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "screen",
     "easy": "skrin",
     "ipa": "/skriːn/",
     "stress": "—",
     "tip": "`s-k-r` đọc liền, không chèn \"ơ\"",
     "example": "Can you see my **screen**?",
     "errorCount": 1,
     "groups": [
      4
     ],
     "session": "2026-12-12"
    },
    {
     "term": "statement",
     "easy": "STÂYT-mầnt",
     "ipa": "/ˈsteɪt.mənt/",
     "stress": "âm 1",
     "tip": "`st` liền; `t` cuối nhẹ",
     "example": "Generate a client **statement**.",
     "errorCount": 1,
     "groups": [
      1,
      4
     ],
     "session": "2026-12-12"
    },
    {
     "term": "generate",
     "easy": "DJÉ-nơ-râyt",
     "ipa": "/ˈdʒen.ə.reɪt/",
     "stress": "âm 1",
     "tip": "`g` đọc \"dj\"; nhấn âm đầu",
     "example": "Generate** a statement.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "unpaid invoice",
     "easy": "ăn-PÂYĐ IN-vois",
     "ipa": "/ʌnˈpeɪd ˈɪn.vɔɪs/",
     "stress": "PAID · IN",
     "tip": "`unpaid` nhấn âm 2, `d` cuối",
     "example": "only **unpaid invoices",
     "errorCount": 1,
     "groups": [
      1
     ],
     "session": "2026-12-12"
    },
    {
     "term": "directly",
     "easy": "đai-RÉKT-li",
     "ipa": "/daɪˈrekt.li/",
     "stress": "âm 2",
     "tip": "Có thể đọc \"đì-RÉKT-li\"; nhấn \"RÉKT\"",
     "example": "send it **directly** in the chat",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    },
    {
     "term": "usable",
     "easy": "JU-zơ-bồ",
     "ipa": "/ˈjuː.zə.bəl/",
     "stress": "âm 1",
     "tip": "Bắt đầu bằng \"ju\", không phải \"u\"",
     "example": "the **Usable** column",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "open",
     "easy": "ÂU-pần",
     "ipa": "/ˈəʊ.pən/",
     "stress": "âm 1",
     "tip": "\"ÂU\" tròn môi, không đọc \"ô-pen\"",
     "example": "Let me **open** this screen.",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "suggested",
     "easy": "sờ-DJÉS-tịđ",
     "ipa": "/səˈdʒes.tɪd/",
     "stress": "âm 2",
     "tip": "`gg` đọc \"dj\"; đuôi `-ed` sau `t` đọc \"tịđ\"",
     "example": "the **Suggested** day / **Suggested** orders",
     "errorCount": 1,
     "groups": [
      2,
      5
     ],
     "session": "2026-12-12"
    },
    {
     "term": "due date",
     "easy": "đju đâyt",
     "ipa": "/ˈdjuː deɪt/",
     "stress": "DUE",
     "tip": "`due` đọc \"đju\" (Anh-Mỹ có thể \"đu\"); `t` cuối của `date`",
     "example": "The task is past its **due date**.",
     "errorCount": 1,
     "groups": [],
     "session": "2026-12-12"
    },
    {
     "term": "7 days in advance",
     "easy": "SÉ-vần đâyz in ờđ-VÁNS",
     "ipa": "/ˈsev.ən deɪz ɪn ədˈvɑːns/",
     "stress": "SE · VANCE",
     "tip": "`advance` nhấn âm 2; `days` đuôi \"z\"",
     "example": "The owner gets a reminder **7 days in advance**.",
     "errorCount": 1,
     "groups": [
      2
     ],
     "session": "2026-12-12"
    }
   ],
   "fixes": [
    {
     "code": "B1",
     "title": "Lọc các món thiếu hàng",
     "said": "We have a filter that can sort out all of the items in shortage of stock.",
     "better": [
      "We have a filter that shows all the items that are **low on stock**."
     ],
     "alt": [
      "*\"…all the items that are **running low**.\"* / *\"…all the items that are **out of stock**.\"*"
     ],
     "why": [
      "`sort out` nghĩa là \"giải quyết / sắp xếp gọn\", không phải \"lọc ra\". Muốn nói \"lọc / hiện ra\" thì dùng `show` hoặc `filter`.",
      "`in shortage of stock` không tự nhiên. Người bản xứ nói `low on stock` (sắp hết), `out of stock` (hết hẳn) hoặc `running low` (đang cạn dần)."
     ],
     "quickRead": "`filter` [PHÍU-tờ] · `low on stock` [lâu on stók] · `running low` [RĂ-ning lâu] · `out of stock` [aut ờv stók]"
    },
    {
     "code": "B2",
     "title": "Quản lý kho bằng bộ lọc và nhóm",
     "said": "This filter can support you manage stock by both filters and groups.",
     "better": [
      "This screen **helps you manage** stock **with** both **filters** and **groups**."
     ],
     "alt": [],
     "why": [
      "`support you manage` sai cấu trúc. Dùng `help + người + động từ nguyên mẫu`: **help you manage**.",
      "Chủ ngữ là \"màn hình\" (`this screen`) chứ không phải \"bộ lọc\", vì câu này nói về cả bộ lọc lẫn nhóm.",
      "Dùng `with filters and groups` (dùng công cụ gì), không dùng `by`."
     ],
     "quickRead": "`helps you manage` [hélps ju MÁ-nịdj] · `filters` [PHÍU-tờz] · `groups` [grúps]"
    },
    {
     "code": "B3",
     "title": "Kết hợp lọc và nhóm",
     "said": "We can also combine filters and group together.",
     "better": [
      "We can also **use filters and groups together**."
     ],
     "alt": [
      "*\"We can also **combine** filters **with** grouping.\"*"
     ],
     "why": [
      "Thiếu `s`: `group` → **groups** (nhiều nhóm), hoặc dùng danh từ `grouping` (việc nhóm lại).",
      "`combine … together` bị thừa ý, vì `combine` đã có nghĩa \"gộp với nhau\". Chọn một trong hai: `use … together` hoặc `combine … with …`."
     ],
     "quickRead": "`also` [ÔL-sâu] · `combine` [cầm-BAIN] · `grouping` [GRÚ-ping] · `together` [tờ-GÉ-đờ]"
    },
    {
     "code": "B4",
     "title": "Ví dụ: lọc theo nhà cung cấp",
     "said": "For example, I want to check on items that are out of stock / of ABC suppliers. After that, I can check on the number of suppliers. It also depends on your needs.",
     "better": [
      "For example, I can **filter** the items that are **out of stock** from **supplier ABC**.",
      "Then I **group them by supplier** to see **how many suppliers** I need to order from.",
      "**It depends on what you need.**"
     ],
     "alt": [],
     "why": [
      "`check on` nghĩa là \"hỏi thăm / theo dõi tình hình\" (ví dụ *check on the patient*). Với dữ liệu thì dùng `filter`, `check` hoặc `look at`.",
      "`of ABC suppliers` sai. Nói `from supplier ABC` (từ nhà cung cấp ABC), tên riêng đặt sau `supplier`.",
      "Câu thứ 2 cần nói **làm gì** để ra số nhà cung cấp: `group them by supplier`.",
      "`It also depends on your needs` không sai, nhưng `also` ở đây thừa. `It depends on what you need` tự nhiên hơn khi nói.",
      "Đang demo thao tác thật thì dùng `I can …` hoặc `I …`, không dùng `I want to …`."
     ],
     "quickRead": "`for example` [pho ig-ZÁM-pồ] · `supplier` [sờ-PLAI-ờ] · `group them by` [grúp đem bai] · `how many` [hao MÉ-ni] · `depends on` [đì-PÉNZ on]"
    }
   ],
   "phrases": [
    {
     "en": "Let me **open** the **Suggested orders** screen.",
     "vi": "Để tôi mở màn Đề xuất đặt hàng."
    },
    {
     "en": "This task is **past its due date**.",
     "vi": "Việc này đã quá hạn."
    },
    {
     "en": "The owner gets a reminder **7 days in advance**.",
     "vi": "Chủ nuôi được nhắc trước 7 ngày."
    },
    {
     "en": "The vet can add a **Suggested day** for the revisit.",
     "vi": "Bác sĩ nhập được ngày đề xuất tái khám."
    }
   ]
  }
 ]
};
