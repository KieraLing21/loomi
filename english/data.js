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
     "ipa": "/ˈæk.jɚ.ə.si/",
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
     "ipa": "/kəmˈper/",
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
     "ipa": "/ˈmɪs.ɪŋ əˈkaʊn.tɪŋ ˈfiː.tʃɚz/",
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
     "ipa": "/rɪˈvɝːs/",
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
     "ipa": "/fʊl ˈɑː.dɪt lɑːɡ/",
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
     "ipa": "/rɪˈkɔːr.dɪd/",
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
     "ipa": "/ˈredʒ.ɪ.stɚd ˈklaɪ.ənt/",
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
     "ipa": "/noʊts/",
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
     "ipa": "/ˈpɪr.i.əd ˈfɪl.tɚz/",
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
     "ipa": "/ˈɑːl.soʊ/",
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
     "ipa": "/noʊt/",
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
     "ipa": "/θɝːd/",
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
     "easy": "RÉ-vơ-nu",
     "ipa": "/ˈrev.ə.nuː/",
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
     "ipa": "/bæŋk ˈtræns.fɝː/",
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
     "ipa": "/kɑːrd/",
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
     "ipa": "/ˈhɪs.tɚ.i/",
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
     "ipa": "/ˈoʊ.pən/",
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
     "easy": "đu đâyt",
     "ipa": "/ˈduː deɪt/",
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
 ],
 "qa": [
  {
   "id": 1,
   "n": 1,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "How are you today?",
   "vi": "Hôm nay bạn thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Rất ổn / Vui vẻ",
     "en": "I'm **great**, thank you!",
     "vi": "Tôi rất ổn, cảm ơn bạn!"
    },
    {
     "k": "y",
     "label": "Bình thường / Hơi bận",
     "en": "I'm **doing pretty well**, just a bit **busy** with work today.",
     "vi": "Tôi vẫn ổn, hôm nay chỉ hơi bận việc một chút thôi."
    },
    {
     "k": "b",
     "label": "Hơi mệt vì thức khuya",
     "en": "To be **honest**, I'm a little **tired** because I **worked late** last night, **but** I'm **feeling good** after my morning coffee.",
     "vi": "Thật ra tôi hơi mệt chút vì tối qua làm muộn, nhưng uống ly cà phê sáng xong là thấy tỉnh táo hẳn."
    }
   ],
   "follow": "How about you? How is your day **going so far**?",
   "followVi": "Còn bạn thì sao? Ngày hôm nay của bạn thế nào rồi?",
   "quickRead": "`great` [greit] · `pretty well` [PRÍT-ti weo] · `busy` [BI-zi] · `honest` [O-nịst] · `tired` [TAI-ờđ] · `going so far` [GÂU-ing sâu pha]",
   "terms": []
  },
  {
   "id": 2,
   "n": 2,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "Did you sleep well last night?",
   "vi": "Tối qua bạn ngủ có ngon không?",
   "levels": [
    {
     "k": "g",
     "label": "Ngủ ngon",
     "en": "Yes, I **slept** really well, thanks!",
     "vi": "Có, tối qua tôi ngủ rất ngon, cảm ơn!"
    },
    {
     "k": "y",
     "label": "Thức khuya làm việc",
     "en": "Not really. I **stayed up** **past midnight** to **finish** some tasks, so I only **got** about 6 hours of sleep.",
     "vi": "Không hẳn. Tôi thức quá nửa đêm để làm nốt vài việc nên chỉ ngủ được tầm 6 tiếng."
    },
    {
     "k": "b",
     "label": "Ngủ sâu sau ngày mệt",
     "en": "Yes, I **slept like a baby**! I was quite **exhausted** after work, so I **fell asleep** right away and woke up feeling **refreshed**.",
     "vi": "Có, tôi ngủ say như chết! Sau giờ làm tôi khá đuối nên đặt lưng xuống là ngủ luôn, sáng dậy thấy rất tỉnh táo."
    }
   ],
   "follow": "What about you? Did you **get enough sleep**?",
   "followVi": "Còn bạn thì sao? Bạn có ngủ đủ giấc không?",
   "quickRead": "`slept` [slept] · `stayed up` [steiđ ắp] · `past midnight` [past MÍĐ-nait] · `exhausted` [ig-ZÓS-tịđ] · `refreshed` [rì-FRÉSHT] · `enough` [ì-NẮF]",
   "terms": []
  },
  {
   "id": 3,
   "n": 3,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "What are your plans for today?",
   "vi": "Hôm nay bạn có kế hoạch gì không?",
   "levels": [
    {
     "k": "g",
     "label": "Ngày làm việc bình thường",
     "en": "Nothing **special**, just **working** as usual.",
     "vi": "Không có gì đặc biệt, vẫn đi làm như mọi ngày thôi."
    },
    {
     "k": "y",
     "label": "Ngày làm Hybrid",
     "en": "I'm working **from home** this morning, and then I'll **head to the office** around noon to **meet my team**.",
     "vi": "Sáng nay tôi làm ở nhà, tầm trưa thì lên văn phòng họp với team."
    },
    {
     "k": "b",
     "label": "Ngày Demo / Check task & Chạy bộ",
     "en": "I have a **full day** today. I need to **review some features** and **join a meeting** with our **client** in the afternoon. After work, I hope to **go for a jog** at the park.",
     "vi": "Hôm nay lịch tôi khá kín. Tôi cần kiểm tra vài tính năng và họp với khách hàng vào buổi chiều. Tan làm thì tôi hy vọng ra công viên chạy bộ chút."
    }
   ],
   "follow": "Do you have a **busy schedule** today?",
   "followVi": "Hôm nay lịch của bạn có bận lắm không?",
   "quickRead": "`special` [SPÉ-shồ] · `usual` [JU-dju-ồ] · `head to` [heđ tu] · `features` [PHI-chờz] · `client` [KLAI-ần] · `schedule` [SKE-dju-ồ]",
   "terms": []
  },
  {
   "id": 4,
   "n": 4,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "What do you have for breakfast?",
   "vi": "Bạn thường ăn sáng món gì?",
   "levels": [
    {
     "k": "g",
     "label": "Ăn nhẹ đơn giản",
     "en": "I usually have **bread** and **eggs**, or **noodles**.",
     "vi": "Tôi thường ăn bánh mì với trứng, hoặc ăn bún/phở."
    },
    {
     "k": "y",
     "label": "Dậy trễ / Gộp bữa trưa",
     "en": "Actually, when I **wake up** late around 10 AM, I just **grab** a coffee and have an **early lunch** instead.",
     "vi": "Thật ra hôm nào dậy muộn tầm 10h thì tôi chỉ uống cà phê rồi ăn trưa sớm luôn."
    },
    {
     "k": "b",
     "label": "Món Việt quen thuộc",
     "en": "I **normally** eat something **quick and warm** like *phở* or *bánh mì* near my house before **starting work**. It gives me enough **energy** for the morning.",
     "vi": "Tôi thường ăn món gì nhanh và nóng hổi như phở hay bánh mì gần nhà trước khi bắt đầu làm việc. Nó giúp tôi đủ năng lượng cho cả buổi sáng."
    }
   ],
   "follow": "What's your **go-to breakfast**?",
   "followVi": "Món ăn sáng quen thuộc của bạn là gì?",
   "quickRead": "`bread` [bređ] · `noodles` [NU-đồz] · `grab` [gráp] · `normally` [NO-mờ-li] · `energy` [E-nơ-dji] · `go-to` [GÂU-tu]",
   "terms": []
  },
  {
   "id": 5,
   "n": 5,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "Did you have a good weekend?",
   "vi": "Cuối tuần vừa rồi của bạn có vui không?",
   "levels": [
    {
     "k": "g",
     "label": "Nghỉ ngơi nhẹ nhàng",
     "en": "Yes, it was very **relaxing**, thanks!",
     "vi": "Có, cuối tuần vừa rồi rất thư giãn, cảm ơn!"
    },
    {
     "k": "y",
     "label": "Gặp bạn bè / đồng nghiệp cũ",
     "en": "Yes, I did! I **met up with** some **friends** and **former colleagues** for **coffee** and **caught up** on life.",
     "vi": "Vui lắm! Tôi hẹn gặp vài người bạn và đồng nghiệp cũ đi cà phê để cập nhật tình hình cuộc sống."
    },
    {
     "k": "b",
     "label": "Ăn trưa & làm việc cùng team",
     "en": "It was **great**, though a bit **busy**. On Saturday, my **project team** **had lunch together** and then worked at a **nearby café** until the evening. On Sunday, I just **stayed home** to rest.",
     "vi": "Rất tuyệt, dù hơi bận một chút. Thứ Bảy team dự án tôi ăn trưa cùng nhau rồi ngồi làm ở quán cà phê gần đó tới tối. Chủ Nhật thì tôi ở nhà nghỉ ngơi thôi."
    }
   ],
   "follow": "How about yours? Did you **do anything fun** over the weekend?",
   "followVi": "Còn cuối tuần của bạn thì sao? Bạn có làm gì vui không?",
   "quickRead": "`relaxing` [rì-LÁK-sing] · `former colleagues` [PHO-mờ KO-ligz] · `caught up` [ko:t ắp] · `nearby café` [NIA-bai cà-PHÊ]",
   "terms": []
  },
  {
   "id": 6,
   "n": 6,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "How's the weather outside?",
   "vi": "Thời tiết bên ngoài thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Trời nắng",
     "en": "It's **sunny** and **quite hot** right now.",
     "vi": "Ngoài trời đang nắng và khá nóng."
    },
    {
     "k": "y",
     "label": "Trời mát dễ chịu",
     "en": "It's **pretty nice** today — **cool** with a **light breeze**, very **comfortable**.",
     "vi": "Hôm nay trời khá đẹp — mát mẻ có gió nhẹ, rất dễ chịu."
    },
    {
     "k": "b",
     "label": "Nắng gắt giữa trưa / Sắp mưa",
     "en": "It's **really sunny** around noon, so you might want to **wear a jacket** or **sunglasses** if you **go out**. Looks like it might **rain** later in the afternoon, though.",
     "vi": "Tầm trưa nắng khá gắt đấy, nên nếu ra ngoài bạn nhớ mặc áo khoác hoặc đeo kính râm. Nhưng nhìn trời có vẻ chiều muộn sẽ mưa."
    }
   ],
   "follow": "Is it **different** from where you are? / Are you **planning to go out** soon?",
   "followVi": "Chỗ bạn có khác không? / Bạn sắp ra ngoài à?",
   "quickRead": "`sunny` [SĂN-ni] · `light breeze` [lait bri:z] · `comfortable` [KĂM-phơ-tơ-bồ] · `sunglasses` [SĂN-gla-sịz] · `different` [ĐÍF-rần]",
   "terms": []
  },
  {
   "id": 7,
   "n": 7,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "Do you need any help with that?",
   "vi": "Bạn có cần tôi giúp việc đó không?",
   "levels": [
    {
     "k": "g",
     "label": "Tự làm được",
     "en": "No, I'm good, **thank you**! I can **handle** it.",
     "vi": "Không sao đâu, cảm ơn bạn! Tôi tự xử lý được."
    },
    {
     "k": "y",
     "label": "Nhờ giúp việc nhỏ",
     "en": "Yes, please! Could you **help me check** this **file** for a **second**?",
     "vi": "Có, phiền bạn nhé! Bạn giúp tôi xem qua file này một giây được không?"
    },
    {
     "k": "b",
     "label": "Cùng rà soát spec / checklist",
     "en": "That would be **awesome**, thanks! I'm trying to **double-check** these **requirements** before the meeting. Could you **take a quick look** at this part with me?",
     "vi": "Được thế thì tuyệt quá, cảm ơn bạn! Tôi đang rà lại mấy yêu cầu này trước cuộc họp. Bạn ngó nhanh phần này cùng tôi nhé?"
    }
   ],
   "follow": "Are you **free** for 5 minutes right now?",
   "followVi": "Bây giờ bạn có rảnh 5 phút không?",
   "quickRead": "`handle` [HAN-đồ] · `second` [SÉ-cần] · `awesome` [O-sầm] · `double-check` [ĐẮP-bồ chek] · `requirements` [rì-QUAI-ờ-mầnz]",
   "terms": []
  },
  {
   "id": 8,
   "n": 8,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "What time is it?",
   "vi": "Mấy giờ rồi?",
   "levels": [
    {
     "k": "g",
     "label": "Báo giờ ngắn",
     "en": "It's **10:30 AM**.",
     "vi": "Bây giờ là 10 giờ rưỡi sáng."
    },
    {
     "k": "y",
     "label": "Sắp tới giờ ăn trưa",
     "en": "It's **almost noon** — about **11:50**. Almost time for lunch!",
     "vi": "Gần 12 giờ trưa rồi — khoảng 11:50. Sắp đến giờ ăn trưa rồi đấy!"
    },
    {
     "k": "b",
     "label": "Nhắc khéo sắp tới giờ họp",
     "en": "It's **quarter past two** (2:15 PM) right now. By the way, our **meeting** starts in **15 minutes**, right?",
     "vi": "Bây giờ là 2 giờ 15 chiều. À nhân tiện, cuộc họp của mình bắt đầu sau 15 phút nữa đúng không?"
    }
   ],
   "follow": "Do you have a **call** or **appointment** coming up?",
   "followVi": "Bạn sắp có cuộc gọi hay lịch hẹn nào à?",
   "quickRead": "`almost` [Ô-mâust] · `noon` [nun] · `quarter past two` [QUO-tờ past tu] · `appointment` [ờ-POIN-mần]",
   "terms": []
  },
  {
   "id": 9,
   "n": 9,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "Are you feeling okay?",
   "vi": "Bạn thấy trong người ổn không?",
   "levels": [
    {
     "k": "g",
     "label": "Khỏe bình thường",
     "en": "Yes, I'm **totally fine**, thanks for **asking**!",
     "vi": "Ừ, tôi hoàn toàn ổn, cảm ơn đã hỏi thăm!"
    },
    {
     "k": "y",
     "label": "Hơi choáng / mệt nhẹ",
     "en": "I'm a bit **dizzy** and **tired** today, maybe I just need some **water** and **rest**.",
     "vi": "Hôm nay tôi hơi choáng và mệt chút, chắc chỉ cần uống nước rồi nghỉ ngơi là đỡ."
    },
    {
     "k": "b",
     "label": "Đang hồi phục sau khi trúng gió",
     "en": "I'm **much better** now, thank you. Last Friday my body was **weak** and I **caught a chill**, so I had to **rest in bed**, but I'm **recovering well** now.",
     "vi": "Giờ tôi đỡ nhiều rồi, cảm ơn bạn. Thứ Sáu vừa rồi người hơi yếu nên tôi bị trúng gió phải nằm nghỉ, nhưng giờ đang hồi phục tốt rồi."
    }
   ],
   "follow": "Why do you ask — do I look **tired**? How are you feeling today?",
   "followVi": "Sao bạn hỏi thế — trông tôi mệt lắm à? Hôm nay bạn thấy thế nào?",
   "quickRead": "`totally fine` [TÂU-tờ-li fain] · `dizzy` [ĐI-zi] · `caught a chill` [ko:t ờ chiu] · `recovering` [rì-KĂ-vơ-ring]",
   "terms": []
  },
  {
   "id": 10,
   "n": 10,
   "set": "s1",
   "part": "Chào hỏi, Giấc ngủ, Sức khỏe & Kế hoạch trong ngày",
   "en": "What did you do yesterday?",
   "vi": "Hôm qua bạn đã làm gì?",
   "levels": [
    {
     "k": "g",
     "label": "Đi làm bình thường",
     "en": "Yesterday, I **worked** at the office and **went home** around 5 PM.",
     "vi": "Hôm qua tôi làm việc ở văn phòng và về nhà lúc 5 giờ chiều."
    },
    {
     "k": "y",
     "label": "Làm việc + Tiệc nhỏ cùng team",
     "en": "It was a **productive** day. I **discussed** work **in person** with my team, and in the afternoon we **ordered** fried chicken and beer to **wrap up** the day.",
     "vi": "Hôm qua là một ngày rất năng suất. Tôi trao đổi công việc trực tiếp với team, chiều tụi tôi gọi gà rán với bia để khép lại ngày làm việc."
    },
    {
     "k": "b",
     "label": "Dậy muộn, cà phê & thư giãn",
     "en": "Yesterday was quite **chill**. I **started** my day at 10 AM because I **worked late** the night before. Then I **caught up** with a friend at a coffee shop and **relaxed** at home in the evening.",
     "vi": "Hôm qua khá nhẹ nhàng. Tôi bắt đầu ngày mới lúc 10h sáng vì hôm trước làm muộn. Sau đó tôi gặp bạn ở quán cà phê rồi tối về nhà thư giãn."
    }
   ],
   "follow": "How about you? Did you have a **productive** day yesterday?",
   "followVi": "Còn bạn thì sao? Hôm qua bạn có một ngày năng suất chứ?",
   "quickRead": "`went home` [went hâum] · `productive` [prờ-ĐẮC-tiv] · `discussed` [đì-SKỚST] · `ordered` [O-đờđ] · `wrap up` [ráp ắp]",
   "terms": []
  },
  {
   "id": 11,
   "n": 11,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "Have you finished your homework / tasks?",
   "vi": "Bạn đã làm xong bài tập / công việc chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Đã xong hết",
     "en": "Yes, I **already** **finished** them!",
     "vi": "Rồi, tôi làm xong hết rồi!"
    },
    {
     "k": "y",
     "label": "Gần xong",
     "en": "Not yet, I'm **almost done**. I just need **one more hour** to **complete** the last part.",
     "vi": "Chưa hẳn, tôi gần xong rồi. Chỉ cần thêm 1 tiếng nữa để hoàn thành phần cuối."
    },
    {
     "k": "b",
     "label": "Đang cập nhật checklist dự án",
     "en": "Most of them are **done**, yes. I finished **testing** the main **flows** this morning, and now I'm just **updating** the **checklist** to **send** to the team.",
     "vi": "Phần lớn đã xong rồi. Sáng nay tôi test xong các luồng chính, giờ chỉ đang cập nhật lại checklist để gửi cho team thôi."
    }
   ],
   "follow": "What about your tasks — are you **done** for today?",
   "followVi": "Còn việc của bạn thì sao — hôm nay xong hết chưa?",
   "quickRead": "`already` [ô-RE-đi] · `almost done` [Ô-mâust đăn] · `complete` [cầm-PLIT] · `flows` [flâuz] · `updating` [ắp-ĐÂY-ting]",
   "terms": []
  },
  {
   "id": 12,
   "n": 12,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "Have you read any good books recently?",
   "vi": "Gần đây bạn có đọc cuốn sách nào hay không?",
   "levels": [
    {
     "k": "g",
     "label": "Chưa đọc vì bận",
     "en": "Not **recently**. I've been too **busy** with work.",
     "vi": "Gần đây thì chưa. Tôi bận việc quá."
    },
    {
     "k": "y",
     "label": "Đang đọc sách kỹ năng",
     "en": "Yes, I'm **reading** a book about **product management**. It's quite **interesting**.",
     "vi": "Có, tôi đang đọc một cuốn về quản lý sản phẩm. Khá thú vị đấy."
    },
    {
     "k": "b",
     "label": "Chủ yếu đọc tài liệu công việc",
     "en": "Honestly, I **haven't had much time** for books lately because of my **heavy workload**. Most of my reading right now is **work documents** and **articles**, though I'd love to read more.",
     "vi": "Thú thật dạo này tôi không có nhiều thời gian đọc sách vì khối lượng công việc lớn. Hiện tại tôi chủ yếu đọc tài liệu công việc và bài báo, dù rất muốn đọc sách nhiều hơn."
    }
   ],
   "follow": "Do you have any good **recommendations** for me?",
   "followVi": "Bạn có cuốn nào hay giới thiệu cho tôi không?",
   "quickRead": "`recently` [RI-sần-li] · `interesting` [IN-trờ-sting] · `heavy workload` [HE-vi WỚK-lâuđ] · `documents` [ĐÓK-kju-mầnz] · `recommendations` [re-cờ-men-ĐÂY-shầnz]",
   "terms": []
  },
  {
   "id": 13,
   "n": 13,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "What's your favorite TV show?",
   "vi": "Chương trình TV yêu thích của bạn là gì?",
   "levels": [
    {
     "k": "g",
     "label": "Xem YouTube / Netflix",
     "en": "I don't **watch TV** much. I usually watch **YouTube** or **Netflix**.",
     "vi": "Tôi không xem TV nhiều. Tôi hay xem YouTube hoặc Netflix."
    },
    {
     "k": "y",
     "label": "Show hài & du lịch",
     "en": "I really like **comedy shows** and **travel shows**. They help me **relax** after work.",
     "vi": "Tôi rất thích mấy show hài và du lịch. Xem giúp thư giãn sau giờ làm."
    },
    {
     "k": "b",
     "label": "Series ngắn & Show nấu ăn",
     "en": "I don't really watch **traditional TV**, but on Netflix I love **short series** or **cooking shows**—especially *Culinary Class Wars* or *MasterChef*. They're **super entertaining**.",
     "vi": "Tôi không hay xem TV truyền thống, nhưng trên Netflix tôi thích các series ngắn hoặc show nấu ăn. Xem giải trí cực kỳ luôn."
    }
   ],
   "follow": "What kind of **shows** do you like to **watch**?",
   "followVi": "Bạn thích xem thể loại chương trình gì?",
   "quickRead": "`comedy` [KO-mơ-đi] · `traditional` [trờ-ĐI-shơ-nồ] · `series` [SIA-ri:z] · `super entertaining` [SU-pờ en-tờ-TÂY-ning]",
   "terms": []
  },
  {
   "id": 14,
   "n": 14,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "What are you having for lunch?",
   "vi": "Trưa nay bạn ăn gì thế?",
   "levels": [
    {
     "k": "g",
     "label": "Cơm sườn / Cơm tấm",
     "en": "I'm having **rice** with **grilled pork** (*Cơm tấm*).",
     "vi": "Tôi ăn cơm sườn nướng (Cơm tấm)."
    },
    {
     "k": "y",
     "label": "Đặt cơm online với team",
     "en": "My team and I are **ordering** food **online** today—maybe **noodles** or **chicken rice**.",
     "vi": "Hôm nay tôi với team đặt đồ ăn online — chắc ăn bún hoặc cơm gà."
    },
    {
     "k": "b",
     "label": "Chưa chọn, rủ đi ăn cùng",
     "en": "I haven't **decided** yet! I'm thinking about **getting** something **light** like *bún chả* or a **salad** near the office. Do you want to **join me**?",
     "vi": "Tôi vẫn chưa quyết định! Đang tính ăn gì nhẹ nhẹ như bún chả hoặc salad gần văn phòng. Bạn có muốn đi ăn cùng không?"
    }
   ],
   "follow": "Have you **ordered** lunch yet? / What are you **in the mood for**?",
   "followVi": "Bạn đặt cơm trưa chưa? / Nay bạn thèm món gì?",
   "quickRead": "`grilled pork` [griuđ po:k] · `decided` [đì-SAI-địđ] · `light` [lait] · `join me` [djoin mi] · `in the mood for` [in đờ mu:đ pho]",
   "terms": []
  },
  {
   "id": 15,
   "n": 15,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "How was work / school today?",
   "vi": "Hôm nay công việc / việc học thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Suôn sẻ",
     "en": "It was **good**! Everything went **smoothly**.",
     "vi": "Ổn lắm! Mọi thứ đều trôi chảy."
    },
    {
     "k": "y",
     "label": "Bận nhưng năng suất",
     "en": "It was **busy**, but **very productive**. I **finished** a lot of **tasks** with my team.",
     "vi": "Khá bận nhưng rất năng suất. Tôi hoàn thành được nhiều việc cùng team."
    },
    {
     "k": "b",
     "label": "Họp nhiều về luồng nghiệp vụ",
     "en": "Quite **intense** today! We had **several discussions** about **billing and inventory flows**, so my brain feels a bit **full**, but we **solved** most of the **issues**.",
     "vi": "Hôm nay khá căng! Tụi tôi thảo luận mấy buổi về luồng thanh toán và kho nên đầu óc hơi quá tải chút, nhưng cũng giải quyết được hầu hết vấn đề rồi."
    }
   ],
   "follow": "How about your day? Was it **busy**?",
   "followVi": "Còn ngày của bạn thế nào? Có bận lắm không?",
   "quickRead": "`smoothly` [SMU:TH-li] · `intense` [in-TENS] · `several` [SE-vơ-rồ] · `inventory` [IN-vần-tơ-ri] · `solved` [solvđ]",
   "terms": []
  },
  {
   "id": 16,
   "n": 16,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "Do you have any hobbies?",
   "vi": "Bạn có sở thích gì không?",
   "levels": [
    {
     "k": "g",
     "label": "Ngắn gọn",
     "en": "Yes, I like **jogging**, **drinking coffee**, and **watching movies**.",
     "vi": "Có, tôi thích chạy bộ, uống cà phê và xem phim."
    },
    {
     "k": "y",
     "label": "Chạy bộ & Cà phê",
     "en": "I enjoy **going jogging** in the park near my house and **hanging out** with friends at **cozy cafés**.",
     "vi": "Tôi thích chạy bộ ở công viên gần nhà và đi tụ tập với bạn bè ở các quán cà phê ấm cúng."
    },
    {
     "k": "b",
     "label": "Dạo này bận nên cố cân bằng lại",
     "en": "When I have **free time**, I love **jogging** to **stay healthy** and **catching up** with friends. **Recently**, I haven't had much time for hobbies because of work, but I'm trying to **balance my time** better.",
     "vi": "Khi có thời gian rảnh, tôi thích chạy bộ để giữ sức khỏe và gặp gỡ bạn bè. Gần đây hơi bận việc nên không có nhiều thời gian cho sở thích, nhưng tôi đang cố cân bằng lại."
    }
   ],
   "follow": "What do you like to do in your **free time**?",
   "followVi": "Bạn thích làm gì vào thời gian rảnh?",
   "quickRead": "`hobbies` [HO-biz] · `hanging out` [HANG-ing aut] · `cozy` [KÂU-zi] · `stay healthy` [stây HEO-thi] · `balance` [BA-lầnz]",
   "terms": []
  },
  {
   "id": 17,
   "n": 17,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "What's your favorite food?",
   "vi": "Món ăn yêu thích của bạn là gì?",
   "levels": [
    {
     "k": "g",
     "label": "Đồ ăn Việt & Gà rán",
     "en": "I really love **Vietnamese food**, especially **phở** and **fried chicken**!",
     "vi": "Tôi rất thích đồ ăn Việt, đặc biệt là phở và gà rán!"
    },
    {
     "k": "y",
     "label": "Đồ nướng & Lẩu cùng bạn",
     "en": "I love **BBQ** and **hotpot** because they are **great** for **sharing** with friends and my team.",
     "vi": "Tôi thích đồ nướng và lẩu vì rất hợp để ăn chung với bạn bè và team."
    },
    {
     "k": "b",
     "label": "Món tủ theo tâm trạng",
     "en": "That's a **hard question** because I love food! If I have to **pick one**, I'd say **crispy fried chicken** with a cold beer after a **productive** week, or a hot bowl of **beef noodles** on a rainy day.",
     "vi": "Câu này khó chọn ghê vì tôi thích ăn ngon! Nếu phải chọn 1 thì chắc là gà rán giòn với bia lạnh sau một tuần làm việc năng suất, hoặc một tô phở bò nóng hổi vào ngày mưa."
    }
   ],
   "follow": "How about you? Do you **like Vietnamese food**?",
   "followVi": "Còn bạn thì sao? Bạn có thích đồ ăn Việt Nam không?",
   "quickRead": "`especially` [ì-SPÉ-shờ-li] · `hotpot` [HÓT-pot] · `crispy` [KRÍS-pi] · `beef noodles` [bif NU-đồz]",
   "terms": []
  },
  {
   "id": 18,
   "n": 18,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "Are you going out tonight?",
   "vi": "Tối nay bạn có đi chơi đâu không?",
   "levels": [
    {
     "k": "g",
     "label": "Ở nhà nghỉ ngơi",
     "en": "No, I'm **staying home** tonight to **rest**.",
     "vi": "Không, tối nay tôi ở nhà nghỉ ngơi thôi."
    },
    {
     "k": "y",
     "label": "Đi ăn với bạn",
     "en": "Yes! I'm **meeting** some friends for **dinner** and a **quick chat**.",
     "vi": "Có chứ! Tôi hẹn mấy người bạn đi ăn tối và tám chuyện một chút."
    },
    {
     "k": "b",
     "label": "Làm nốt việc & Ngủ sớm",
     "en": "Probably not tonight. I still have a few **tasks** to **wrap up** and I want to **sleep early** tonight. I'll save my **energy** for the weekend!",
     "vi": "Tối nay chắc là không rồi. Tôi vẫn còn vài việc cần làm cho xong và muốn ngủ sớm tối nay. Để dành sức cho cuối tuần thôi!"
    }
   ],
   "follow": "What about you? Any **fun plans** for tonight?",
   "followVi": "Còn bạn thì sao? Tối nay có kế hoạch gì vui không?",
   "quickRead": "`staying home` [STÂY-ing hâum] · `probably` [PRO-bơ-bli] · `wrap up` [ráp ắp] · `save my energy` [seiv mai E-nơ-dji]",
   "terms": []
  },
  {
   "id": 19,
   "n": 19,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "Do you have any plans for the weekend?",
   "vi": "Cuối tuần này bạn có dự định gì chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Ngủ nướng & Thư giãn",
     "en": "Not yet! I'll probably just **sleep in** and **relax**.",
     "vi": "Chưa có gì cả! Chắc tôi sẽ ngủ nướng và thư giãn thôi."
    },
    {
     "k": "y",
     "label": "Gặp đồng nghiệp cũ",
     "en": "Yes, I plan to **meet up** with some **former colleagues** for lunch and **catch up**.",
     "vi": "Có, tôi tính hẹn mấy anh chị đồng nghiệp cũ đi ăn trưa và hỏi thăm nhau."
    },
    {
     "k": "b",
     "label": "Chạy bộ + Cà phê chuẩn bị tuần mới",
     "en": "On Saturday morning, I want to **go jogging** in the park if the weather is nice. In the afternoon, I might **sit at a coffee shop** to read or **prepare** for next week.",
     "vi": "Sáng thứ Bảy nếu trời đẹp tôi muốn ra công viên chạy bộ. Buổi chiều chắc ra quán cà phê ngồi đọc sách hoặc chuẩn bị cho tuần sau."
    }
   ],
   "follow": "How about you? Are you **going anywhere** this weekend?",
   "followVi": "Còn bạn thì sao? Cuối tuần này bạn có đi đâu chơi không?",
   "quickRead": "`sleep in` [slip in] · `former colleagues` [PHO-mờ KO-ligz] · `prepare` [prì-PE] · `anywhere` [E-ni-we]",
   "terms": []
  },
  {
   "id": 20,
   "n": 20,
   "set": "s1",
   "part": "Công việc, Giải trí, Ăn uống & Cuối tuần",
   "en": "What time do you usually go to bed?",
   "vi": "Bạn thường đi ngủ lúc mấy giờ?",
   "levels": [
    {
     "k": "g",
     "label": "Ngủ đúng giờ",
     "en": "I usually **go to bed** around **11 PM**.",
     "vi": "Tôi thường đi ngủ tầm 11 giờ đêm."
    },
    {
     "k": "y",
     "label": "Thức khuya làm việc",
     "en": "Usually quite late, around **midnight** or **1 AM**, because I often **work** at night.",
     "vi": "Thường khá muộn, tầm 12 giờ hoặc 1 giờ sáng, vì tôi hay làm việc buổi tối."
    },
    {
     "k": "b",
     "label": "Đang cố ngủ sớm hơn",
     "en": "Recently, I often **stay up past midnight** when the **workload** is heavy. **However**, after feeling tired lately, I'm trying to **go to bed earlier**—before **11:30 PM**.",
     "vi": "Gần đây lúc nhiều việc tôi hay thức quá nửa đêm. Nhưng sau đợt thấy hơi mệt gần đây, tôi đang cố đi ngủ sớm hơn — trước 11 rưỡi đêm."
    }
   ],
   "follow": "What about you? Do you **sleep early**?",
   "followVi": "Còn bạn thì sao? Bạn có ngủ sớm không?",
   "quickRead": "`midnight` [MÍĐ-nait] · `workload` [WỚK-lâuđ] · `earlier` [Ơ-li-ờ]",
   "terms": []
  },
  {
   "id": 21,
   "n": 21,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "Do you prefer tea or coffee?",
   "vi": "Bạn thích trà hay cà phê hơn?",
   "levels": [
    {
     "k": "g",
     "label": "Chọn cà phê",
     "en": "I **prefer** **coffee**, definitely!",
     "vi": "Tôi thích cà phê hơn, chắc chắn rồi!"
    },
    {
     "k": "y",
     "label": "Sáng cà phê, chiều trà",
     "en": "I **love** **iced milk coffee** in the morning to **wake up**, and sometimes **tea** in the afternoon.",
     "vi": "Tôi thích cà phê sữa đá buổi sáng cho tỉnh táo, còn buổi chiều thỉnh thoảng uống trà."
    },
    {
     "k": "b",
     "label": "Gu cà phê sữa đá Việt Nam",
     "en": "I'm a **coffee person**! I love **Vietnamese iced coffee**—it keeps me **focused** while working. But if it's late in the afternoon, I'll **switch to** **peach tea** or water so I can sleep at night.",
     "vi": "Tôi là dân ghiền cà phê! Tôi rất thích cà phê sữa đá Việt Nam vì giúp tập trung khi làm việc. Nhưng nếu chiều muộn rồi thì tôi đổi sang trà đào hoặc nước lọc để tối còn ngủ được."
    }
   ],
   "follow": "Which one do you **drink** more often?",
   "followVi": "Bạn hay uống loại nào hơn?",
   "quickRead": "`prefer` [prì-PHƠ] · `definitely` [ĐÉ-phi-nịt-li] · `focused` [PHÂU-cờst] · `switch to` [swítch tu]",
   "terms": []
  },
  {
   "id": 22,
   "n": 22,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "Did you exercise today?",
   "vi": "Hôm nay bạn có tập thể dục chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Chưa tập",
     "en": "Not yet! Maybe **later** this evening.",
     "vi": "Chưa! Chắc để chiều tối nay."
    },
    {
     "k": "y",
     "label": "Đi bộ / Chạy bộ sáng",
     "en": "Yes, I **went for a quick walk** *(hoặc **jog**)* in the morning for about 20 minutes.",
     "vi": "Có, sáng nay tôi đi bộ / chạy bộ nhanh tầm 20 phút."
    },
    {
     "k": "b",
     "label": "Ngồi làm cả ngày, tối sẽ giãn cơ",
     "en": "Unfortunately, no—I **started** work right away and have been **sitting at my desk** all day. I'll try to **stretch** or **go jogging** after work if I'm not too tired.",
     "vi": "Tiếc là chưa — tôi vào làm luôn nên ngồi bàn làm việc cả ngày. Tan làm nếu không mệt quá tôi sẽ giãn cơ hoặc chạy bộ chút."
    }
   ],
   "follow": "Did you **work out** today? What kind of **exercise** do you do?",
   "followVi": "Hôm nay bạn tập chưa? Bạn hay tập môn gì thế?",
   "quickRead": "`unfortunately` [ăn-PHO-chơ-nịt-li] · `stretch` [strétch] · `work out` [wớk aut] · `exercise` [ÉK-sơ-saiz]",
   "terms": []
  },
  {
   "id": 23,
   "n": 23,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "What's your favorite movie?",
   "vi": "Bộ phim yêu thích của bạn là gì?",
   "levels": [
    {
     "k": "g",
     "label": "Thể loại yêu thích",
     "en": "I really like **action movies** and **comedies**.",
     "vi": "Tôi rất thích phim hành động và phim hài."
    },
    {
     "k": "y",
     "label": "Phim truyền cảm hứng",
     "en": "My favorite is **Forrest Gump**. It's very **meaningful** and **easy to watch**.",
     "vi": "Phim tôi thích nhất là Forrest Gump. Nó rất ý nghĩa và dễ xem."
    },
    {
     "k": "b",
     "label": "Phim nhẹ nhàng / Viễn tưởng cuối tuần",
     "en": "I don't have just one **favorite**, but I love **feel-good movies** or **sci-fi** on **weekends**. Watching a good film at the **cinema** is a great way for me to **recharge**.",
     "vi": "Tôi không chỉ thích 1 phim cố định đâu, nhưng cuối tuần tôi hay xem phim nhẹ nhàng hoặc khoa học viễn tưởng. Ra rạp xem một bộ phim hay là cách sạc pin rất tốt đối với tôi."
    }
   ],
   "follow": "Have you **watched** any good **movies** lately?",
   "followVi": "Dạo này bạn có xem phim nào hay không?",
   "quickRead": "`action` [ÁC-shần] · `comedies` [KO-mơ-điz] · `meaningful` [MI-ning-phu] · `sci-fi` [SAI-phai] · `cinema` [SI-nơ-mờ] · `recharge` [ri-CHA:DJ]",
   "terms": []
  },
  {
   "id": 24,
   "n": 24,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "Have you seen the latest news?",
   "vi": "Bạn có xem tin tức mới nhất chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Chưa xem",
     "en": "No, I haven't. **What happened**?",
     "vi": "Chưa nữa. Có chuyện gì thế?"
    },
    {
     "k": "y",
     "label": "Mới lướt tiêu đề",
     "en": "I only saw the **headlines** this morning, not the **full story**.",
     "vi": "Sáng nay tôi mới lướt qua tiêu đề thôi, chưa đọc kỹ hết."
    },
    {
     "k": "b",
     "label": "Có thấy trên mạng xã hội",
     "en": "Yes, I saw a bit on **social media** earlier! **Everyone** is **talking about** it right now. What do you **think** about it?",
     "vi": "Có, lúc nãy tôi có thấy trên mạng xã hội! Mọi người đang bàn tán xôn xao vụ đó. Bạn nghĩ sao về chuyện này?"
    }
   ],
   "follow": "Is there any **big news** today?",
   "followVi": "Hôm nay có tin gì lớn à?",
   "quickRead": "`happened` [HA-pầnđ] · `headlines` [HEĐ-lainz] · `social media` [SÂU-shồ MI-đi-ờ] · `talking about` [TÓK-ing ờ-baut]",
   "terms": []
  },
  {
   "id": 25,
   "n": 25,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "Do you like to cook?",
   "vi": "Bạn có thích nấu ăn không?",
   "levels": [
    {
     "k": "g",
     "label": "Thích ăn ngoài / Đặt đồ",
     "en": "Not really, I usually **eat out** or **order food**.",
     "vi": "Không hẳn, tôi thường ăn ngoài hoặc đặt đồ ăn."
    },
    {
     "k": "y",
     "label": "Nấu mấy món đơn giản",
     "en": "A little bit! I can **cook** **simple meals** at home, like **eggs**, **soup**, or **fried rice**.",
     "vi": "Một chút thôi! Tôi nấu được mấy món đơn giản ở nhà như trứng, canh hay cơm chiên."
    },
    {
     "k": "b",
     "label": "Cuối tuần mới nấu, ngày thường đặt cho tiện",
     "en": "I actually **enjoy** cooking when I have **free time**, especially on weekends. **However**, on **busy workdays**, **ordering food** is much **faster** and more **convenient**.",
     "vi": "Thật ra tôi cũng thích nấu ăn lúc rảnh, nhất là cuối tuần. Nhưng những ngày đi làm bận rộn thì gọi đồ ăn nhanh và tiện hơn nhiều."
    }
   ],
   "follow": "How about you? Are you a **good cook**?",
   "followVi": "Còn bạn thì sao? Bạn nấu ăn ngon không?",
   "quickRead": "`eat out` [it aut] · `simple meals` [SIM-pồ miuz] · `convenient` [cần-VI-ni-ần] · `cook` [kuk]",
   "terms": []
  },
  {
   "id": 26,
   "n": 26,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "How do you usually spend your evenings?",
   "vi": "Buổi tối bạn thường làm gì?",
   "levels": [
    {
     "k": "g",
     "label": "Nghỉ ngơi cơ bản",
     "en": "I usually **have dinner**, **watch videos**, and **rest**.",
     "vi": "Tôi thường ăn tối, xem video rồi nghỉ ngơi."
    },
    {
     "k": "y",
     "label": "Nốt việc + Luyện tiếng Anh",
     "en": "After dinner, I sometimes **finish** a few work tasks, **practice English**, and **listen to music**.",
     "vi": "Sau bữa tối, thỉnh thoảng tôi làm nốt vài việc công ty, luyện tiếng Anh và nghe nhạc."
    },
    {
     "k": "b",
     "label": "Phân biệt ngày thường vs ngày bận",
     "en": "On **normal days**, I **head home** around 5 or 6 PM, eat dinner, and **chill** by watching YouTube or **scrolling** my phone. Sometimes I **hang out** with friends or **work late** if there's an **urgent** task.",
     "vi": "Ngày bình thường thì tầm 5–6h tôi về nhà, ăn tối rồi thư giãn bằng cách xem YouTube hoặc lướt điện thoại. Thỉnh thoảng tôi đi chơi với bạn hoặc làm muộn nếu có việc gấp."
    }
   ],
   "follow": "What's your **evening routine** like?",
   "followVi": "Buổi tối của bạn thường diễn ra thế nào?",
   "quickRead": "`practice` [PRÁK-ti-s] · `scrolling` [SKRÂU-ling] · `urgent` [Ơ-djần] · `routine` [ru-TIN]",
   "terms": []
  },
  {
   "id": 27,
   "n": 27,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "Are you a morning person or a night owl?",
   "vi": "Bạn là người thích dậy sớm hay cú đêm?",
   "levels": [
    {
     "k": "g",
     "label": "Cú đêm",
     "en": "Definitely a **night owl**!",
     "vi": "Chắc chắn là cú đêm rồi!"
    },
    {
     "k": "y",
     "label": "Tập trung vào ban đêm",
     "en": "I'm more of a **night owl**. I feel more **focused** at night and often **work** until **midnight**.",
     "vi": "Tôi nghiêng về cú đêm hơn. Ban đêm tôi thấy tập trung hơn và hay làm việc tới nửa đêm."
    },
    {
     "k": "b",
     "label": "Muốn đổi thói quen ngủ sớm hơn",
     "en": "I've always been a **night owl** because it's **quiet** at night, so I **get a lot done**. **However**, I'm trying to **change my habit** and **wake up earlier** for better **health**.",
     "vi": "Tôi luôn là cú đêm vì ban đêm yên tĩnh nên làm được nhiều việc. Tuy nhiên, tôi đang cố đổi thói quen và dậy sớm hơn để tốt cho sức khỏe."
    }
   ],
   "follow": "How about you? Can you **wake up early** easily?",
   "followVi": "Còn bạn thì sao? Bạn dậy sớm có dễ không?",
   "quickRead": "`morning person` [MO-ning PƠ-sần] · `night owl` [nait au-ồ] · `quiet` [QUAI-ợt] · `habit` [HA-bịt] · `health` [heoth]",
   "terms": []
  },
  {
   "id": 28,
   "n": 28,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "What's your favorite season?",
   "vi": "Bạn thích mùa nào nhất trong năm?",
   "levels": [
    {
     "k": "g",
     "label": "Mùa thu mát mẻ",
     "en": "I like **autumn** *(hoặc **fall**)* because it's **cool**.",
     "vi": "Tôi thích mùa thu vì trời mát."
    },
    {
     "k": "y",
     "label": "Mùa xuân / Tết",
     "en": "My favorite is **spring** because the weather is **nice** and we have the **Tết holiday**.",
     "vi": "Tôi thích nhất mùa xuân vì thời tiết đẹp và có kỳ nghỉ Tết."
    },
    {
     "k": "b",
     "label": "Thời tiết mát để chạy bộ & cà phê",
     "en": "I love **cool weather** like **autumn** or **early winter**. In Saigon it's **sunny** almost all year, so whenever it's **breezy** and cool, it's **perfect** for **jogging** or **sitting outside** at a café.",
     "vi": "Tôi thích thời tiết mát mẻ như mùa thu hay đầu đông. Ở Sài Gòn gần như nắng quanh năm, nên hôm nào có gió mát là quá lý tưởng để chạy bộ hoặc ngồi ngoài trời quán cà phê."
    }
   ],
   "follow": "Which **season** do you **enjoy** the most?",
   "followVi": "Bạn thích mùa nào nhất?",
   "quickRead": "`autumn` [O-tầm] · `spring` [spring] · `breezy` [BRI-zi] · `perfect` [PƠ-phịkt] · `enjoy` [in-DJOI]",
   "terms": []
  },
  {
   "id": 29,
   "n": 29,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "Do you have any pets?",
   "vi": "Bạn có nuôi thú cưng nào không?",
   "levels": [
    {
     "k": "g",
     "label": "Không nuôi",
     "en": "No, I don't have any **pets** right now.",
     "vi": "Không, hiện tại tôi không nuôi thú cưng nào."
    },
    {
     "k": "y",
     "label": "Thích nhưng bận",
     "en": "Not yet, because I'm **busy** with work, **but** I really **love dogs and cats**.",
     "vi": "Chưa, vì tôi bận đi làm quá, nhưng tôi rất thích chó và mèo."
    },
    {
     "k": "b",
     "label": "Gắn với công việc phần mềm thú y",
     "en": "Actually, I don't have a pet at home yet, **but** I **work on** a **veterinary clinic software** every day, so I see **cute pet photos** all the time! Maybe I'll **adopt** a dog or a cat in the **future**.",
     "vi": "Thật ra nhà tôi chưa nuôi bé nào, nhưng ngày nào tôi cũng làm việc trên phần mềm phòng khám thú y nên thấy ảnh thú cưng dễ thương suốt! Có lẽ tương lai tôi sẽ nhận nuôi một bé chó hoặc mèo."
    }
   ],
   "follow": "Do you have a **dog** or a **cat** at home?",
   "followVi": "Nhà bạn có nuôi chó hay mèo không?",
   "quickRead": "`pets` [pets] · `veterinary` [VE-tơ-rơ-ne-ri] · `software` [SÓP-we] · `adopt` [ờ-ĐÓPT] · `future` [PHJU-chờ]",
   "terms": []
  },
  {
   "id": 30,
   "n": 30,
   "set": "s1",
   "part": "Thói quen, Sở thích & Giải trí",
   "en": "What's your favorite sport?",
   "vi": "Môn thể thao yêu thích của bạn là gì?",
   "levels": [
    {
     "k": "g",
     "label": "Chạy bộ & Cầu lông",
     "en": "I like **jogging** and **badminton**.",
     "vi": "Tôi thích chạy bộ và cầu lông."
    },
    {
     "k": "y",
     "label": "Chạy bộ vì đơn giản dễ tập",
     "en": "My favorite is **jogging** because I just need a pair of **shoes** and a **park** nearby.",
     "vi": "Tôi thích nhất chạy bộ vì chỉ cần một đôi giày với công viên gần nhà là tập được rồi."
    },
    {
     "k": "b",
     "label": "Tập chạy bộ + Xem bóng đá",
     "en": "For **playing**, I enjoy **jogging** to **clear my mind** after work. For **watching**, I love **football** *(soccer)*—especially when watching big **matches** with friends.",
     "vi": "Nếu để tự tập thì tôi thích chạy bộ để đầu óc thư thái sau giờ làm. Còn để xem thì tôi mê bóng đá — nhất là lúc xem các trận lớn cùng bạn bè."
    }
   ],
   "follow": "Do you **play** any **sports** regularly?",
   "followVi": "Bạn có chơi môn thể thao nào thường xuyên không?",
   "quickRead": "`badminton` [BÁĐ-min-tần] · `shoes` [shu:z] · `clear my mind` [klia mai mainđ] · `matches` [MÁTCH-ịz] · `regularly` [RE-gju-lơ-li]",
   "terms": []
  },
  {
   "id": 31,
   "n": 31,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "Did you call your family recently?",
   "vi": "Gần đây bạn có gọi điện về cho gia đình không?",
   "levels": [
    {
     "k": "g",
     "label": "Mới gọi hôm qua",
     "en": "Yes, I **called** my parents **yesterday**.",
     "vi": "Có, hôm qua tôi mới gọi cho ba mẹ."
    },
    {
     "k": "y",
     "label": "Gọi video mỗi cuối tuần",
     "en": "Yes, I usually **video call** my family every **weekend** to **say hi** and **check on** them.",
     "vi": "Có, tôi hay gọi video cho gia đình mỗi cuối tuần để hỏi thăm sức khỏe."
    },
    {
     "k": "b",
     "label": "Dù bận vẫn nhắn tin / gọi hỏi thăm",
     "en": "Yes, I **talked to** my family a few days ago. Even when I'm **busy**, I try to **call** or **text** them **often** just to **make sure** everyone is **doing well**.",
     "vi": "Có, vài hôm trước tôi vừa nói chuyện với gia đình. Dù bận thì tôi vẫn cố gọi hoặc nhắn tin thường xuyên để chắc chắn mọi người ở nhà đều khỏe."
    }
   ],
   "follow": "How often do you **talk to** your **family**?",
   "followVi": "Bạn có hay gọi nói chuyện với gia đình không?",
   "quickRead": "`parents` [PE-rầns] · `check on` [chek on] · `text` [tekst] · `make sure` [meik shua]",
   "terms": []
  },
  {
   "id": 32,
   "n": 32,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "What's your favorite song?",
   "vi": "Bài hát yêu thích của bạn là gì?",
   "levels": [
    {
     "k": "g",
     "label": "Nhạc Pop & Ballad",
     "en": "I don't have one favorite song, I just like **pop** and **ballads**.",
     "vi": "Tôi không cố định một bài nào, chỉ thích nhạc pop và ballad nhẹ nhàng."
    },
    {
     "k": "y",
     "label": "Nhạc Acoustic / Lo-fi lúc làm việc",
     "en": "I like **soft acoustic songs** or **lo-fi music**—they help me **focus** while working.",
     "vi": "Tôi thích nhạc acoustic nhẹ nhàng hoặc nhạc lo-fi — nghe giúp tập trung lúc làm việc."
    },
    {
     "k": "b",
     "label": "Nghe tùy tâm trạng",
     "en": "It **depends on** my **mood**! When I'm working, I listen to **chill English or Vietnamese songs**. When I go **jogging**, I prefer something **upbeat** to give me more **energy**.",
     "vi": "Còn tùy tâm trạng của tôi nữa! Lúc làm việc thì tôi nghe nhạc Việt hoặc nhạc Anh nhẹ nhàng. Lúc đi chạy bộ thì thích nhạc sôi động để có thêm năng lượng."
    }
   ],
   "follow": "What **kind of music** do you **listen to**?",
   "followVi": "Bạn hay nghe thể loại nhạc gì?",
   "quickRead": "`ballads` [BA-lờđz] · `acoustic` [ờ-KU-stịk] · `depends on` [đì-PENZ on] · `mood` [mu:đ] · `upbeat` [ắp-BIT]",
   "terms": []
  },
  {
   "id": 33,
   "n": 33,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "Are you reading any interesting articles?",
   "vi": "Bạn có đang đọc bài báo nào thú vị không?",
   "levels": [
    {
     "k": "g",
     "label": "Đọc về AI & Công nghệ",
     "en": "Yes, I'm reading some **articles** about **AI** and **technology**.",
     "vi": "Có, tôi đang đọc vài bài về AI và công nghệ."
    },
    {
     "k": "y",
     "label": "Đọc về thiết kế User Flow",
     "en": "Yes, I just read a **great article** about **how to design better user flows** for work.",
     "vi": "Có, tôi vừa đọc một bài rất hay về cách thiết kế luồng người dùng tốt hơn cho công việc."
    },
    {
     "k": "b",
     "label": "Đọc về cân bằng cuộc sống & giấc ngủ",
     "en": "Actually, I read an **interesting** one yesterday about **work-life balance** and **sleep habits**. It reminded me not to **work too late** at night!",
     "vi": "Thật ra hôm qua tôi có đọc một bài khá hay về cân bằng cuộc sống và thói quen ngủ. Đọc xong nhắc mình không nên thức làm quá khuya nữa!"
    }
   ],
   "follow": "Have you **come across** anything **interesting** today?",
   "followVi": "Hôm nay bạn có đọc được gì hay ho không?",
   "quickRead": "`articles` [A-ti-kồz] · `technology` [ték-NO-lơ-dji] · `user flows` [JU-zờ flâuz] · `reminded` [rì-MAIN-địđ] · `come across` [kăm ờ-KROS]",
   "terms": []
  },
  {
   "id": 34,
   "n": 34,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "How do you commute to work / school?",
   "vi": "Bạn đi làm / đi học bằng phương tiện gì?",
   "levels": [
    {
     "k": "g",
     "label": "Đi xe máy",
     "en": "I go to work by **motorbike**.",
     "vi": "Tôi đi làm bằng xe máy."
    },
    {
     "k": "y",
     "label": "Nhà gần văn phòng, đi 10–15 phút",
     "en": "I **ride my motorbike** to the office. It's **not far** from my house, so it only **takes** about **10–15 minutes**.",
     "vi": "Tôi chạy xe máy lên văn phòng. Nhà tôi không xa nên chỉ mất tầm 10–15 phút thôi."
    },
    {
     "k": "b",
     "label": "Làm Hybrid, di chuyển dễ kể cả buổi trưa",
     "en": "I work in a **hybrid model**, so on days I go to the office, I **ride my motorbike**. Since my house is **quite close**, the **commute** is **easy**—even at **noon** when it's **sunny**.",
     "vi": "Tôi làm việc dạng hybrid, nên những hôm lên văn phòng tôi đi xe máy. Vì nhà khá gần nên đi lại rất khỏe — kể cả lúc giữa trưa nắng."
    }
   ],
   "follow": "How long does your **commute** take?",
   "followVi": "Bạn đi làm mất bao lâu?",
   "quickRead": "`commute` [cờ-MJU:T] · `motorbike` [MÂU-tơ-baik] · `hybrid model` [HAI-brịđ MO-đồ] · `quite close` [quai-t klâuz]",
   "terms": []
  },
  {
   "id": 35,
   "n": 35,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "Do you have any travel plans?",
   "vi": "Bạn có kế hoạch đi du lịch nào chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Chưa có, đang tập trung làm",
     "en": "Not yet! I'm **focusing** on work right now.",
     "vi": "Chưa đâu! Hiện tại tôi đang tập trung vào công việc."
    },
    {
     "k": "y",
     "label": "Tính đi biển hoặc Đà Lạt kỳ nghỉ tới",
     "en": "I'm thinking about a **short trip** to the **beach** or **Đà Lạt** on the next **holiday**.",
     "vi": "Tôi đang tính làm một chuyến đi ngắn ra biển hoặc lên Đà Lạt vào kỳ nghỉ tới."
    },
    {
     "k": "b",
     "label": "Đợi xong giai đoạn lớn của dự án",
     "en": "Nothing **booked** yet, **but** after my current **project** **finishes** a big phase, I'd love to **take a few days off** and travel somewhere **peaceful** to **recharge**.",
     "vi": "Chưa đặt vé gì cả, nhưng sau khi dự án hiện tại xong một giai đoạn lớn, tôi rất muốn xin nghỉ vài ngày đi đâu đó yên bình để nạp lại năng lượng."
    }
   ],
   "follow": "Are you **planning** a trip anytime **soon**?",
   "followVi": "Bạn có sắp đi du lịch đâu không?",
   "quickRead": "`focusing` [PHÂU-cơ-sing] · `short trip` [sho:t trip] · `booked` [bukt] · `phase` [pheiz] · `peaceful` [PIS-phu]",
   "terms": []
  },
  {
   "id": 36,
   "n": 36,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "How do you relax after a long day?",
   "vi": "Bạn thư giãn thế nào sau một ngày dài làm việc?",
   "levels": [
    {
     "k": "g",
     "label": "Tắm, nghe nhạc, nằm nghỉ",
     "en": "I just **take a hot shower**, **listen to music**, and **lie down**.",
     "vi": "Tôi tắm nước ấm, nghe nhạc rồi nằm nghỉ thôi."
    },
    {
     "k": "y",
     "label": "Chạy bộ hoặc ăn nhẹ với team",
     "en": "I like **going for a jog** at the park, or **grabbing food** with my team to **unwind**.",
     "vi": "Tôi thích chạy bộ ở công viên, hoặc đi ăn nhẹ cùng team để xả hơi."
    },
    {
     "k": "b",
     "label": "Rời laptop, xem video hài / cà phê yên tĩnh",
     "en": "After a **long workday**, I try to **step away from** my laptop, **order** something tasty, and watch a **funny video**—or sometimes **meet a friend** at a quiet **coffee shop**.",
     "vi": "Sau một ngày làm việc dài, tôi cố gắng rời khỏi laptop, gọi món gì ngon ngon rồi xem video hài — hoặc thỉnh thoảng hẹn bạn ra quán cà phê yên tĩnh."
    }
   ],
   "follow": "What's your favorite way to **unwind**?",
   "followVi": "Cách xả hơi yêu thích của bạn là gì?",
   "quickRead": "`shower` [SHAU-ờ] · `unwind` [ăn-WAIND] · `step away` [step ờ-WÂY] · `tasty` [TÂY-sti]",
   "terms": []
  },
  {
   "id": 37,
   "n": 37,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "What's your favorite holiday destination?",
   "vi": "Điểm đến du lịch yêu thích của bạn là đâu?",
   "levels": [
    {
     "k": "g",
     "label": "Đà Lạt / Đà Nẵng / Phú Quốc",
     "en": "I really love **Đà Lạt** *(hoặc **Đà Nẵng / Phú Quốc**)*!",
     "vi": "Tôi rất thích Đà Lạt (hoặc Đà Nẵng / Phú Quốc)!"
    },
    {
     "k": "y",
     "label": "Thích nơi mát mẻ, nhiều quán cà phê",
     "en": "My favorite place is **Đà Lạt** because the **weather** is **cool** and there are many **nice cafés**.",
     "vi": "Chỗ tôi thích nhất là Đà Lạt vì thời tiết mát mẻ và có nhiều quán cà phê đẹp."
    },
    {
     "k": "b",
     "label": "Thành phố biển có hải sản tươi",
     "en": "I love **coastal cities** like **Nha Trang** or **Đà Nẵng** because the **seafood** is **fresh** and the **beaches** are **beautiful**. It's the best place to **escape** from the busy city.",
     "vi": "Tôi thích các thành phố biển như Nha Trang hay Đà Nẵng vì hải sản tươi ngon và biển đẹp. Đó là nơi tuyệt nhất để trốn khỏi thành phố bận rộn."
    }
   ],
   "follow": "Where is your **dream destination**? / Have you **been** to Vietnam's beaches?",
   "followVi": "Điểm đến mơ ước của bạn là đâu? / Bạn đi biển ở Việt Nam bao giờ chưa?",
   "quickRead": "`destination` [đes-ti-NÂY-shần] · `coastal` [KÂU-stồ] · `seafood` [SI-phu:đ] · `escape` [ì-SKEIP]",
   "terms": []
  },
  {
   "id": 38,
   "n": 38,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "Are you learning anything new?",
   "vi": "Bạn có đang học thêm kỹ năng/kiến thức mới nào không?",
   "levels": [
    {
     "k": "g",
     "label": "Luyện nói tiếng Anh",
     "en": "Yes, I'm **practicing** my **English speaking**!",
     "vi": "Có, tôi đang luyện nói tiếng Anh!"
    },
    {
     "k": "y",
     "label": "Tiếng Anh thực chiến cho công việc",
     "en": "Yes! I'm learning **practical English** so I can **present** and **talk** more **confidently** at work.",
     "vi": "Có chứ! Tôi đang học tiếng Anh thực chiến để thuyết trình và giao tiếp tự tin hơn trong công việc."
    },
    {
     "k": "b",
     "label": "Tiếng Anh giao tiếp + Dùng AI cho công việc BA",
     "en": "Right now, I'm focusing on two things: **improving** my **daily English communication** and learning how to use **AI tools** to **work faster** and **write better specs**.",
     "vi": "Hiện tại tôi tập trung vào hai thứ: cải thiện giao tiếp tiếng Anh hàng ngày và học cách dùng công cụ AI để làm việc nhanh hơn, viết tài liệu chuẩn hơn."
    }
   ],
   "follow": "How about you? Are you **picking up** any new **skills** lately?",
   "followVi": "Còn bạn thì sao? Dạo này bạn có học kỹ năng mới nào không?",
   "quickRead": "`practicing` [PRÁK-ti-sing] · `practical` [PRÁK-ti-kồ] · `confidently` [KON-phi-đần-li] · `improving` [im-PRU-ving]",
   "terms": []
  },
  {
   "id": 39,
   "n": 39,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "How often do you exercise?",
   "vi": "Bạn có hay tập thể dục không / Bao lâu tập 1 lần?",
   "levels": [
    {
     "k": "g",
     "label": "2–3 lần/tuần",
     "en": "About **two or three times** a week.",
     "vi": "Khoảng 2 hoặc 3 lần một tuần."
    },
    {
     "k": "y",
     "label": "Khi không bận thì chạy bộ",
     "en": "Usually **2–3 times a week** when I'm **not busy**, mostly **jogging** in the park.",
     "vi": "Thường 2–3 lần một tuần lúc không bận, chủ yếu là chạy bộ ở công viên."
    },
    {
     "k": "b",
     "label": "Đang cố quay lại nhịp tập đều đặn",
     "en": "Honestly, lately I've been **too busy**, so I only **exercise** **once a week**—or sometimes **skip** it. **However**, I want to **get back on track** and jog **at least** 3 times a week.",
     "vi": "Thật ra dạo này bận quá nên tôi chỉ tập tầm 1 lần/tuần — có khi bỏ luôn. Nhưng tôi muốn quay lại nhịp tập và chạy ít nhất 3 buổi một tuần."
    }
   ],
   "follow": "How about you? Do you have a **workout routine**?",
   "followVi": "Còn bạn thì sao? Bạn có lịch tập đều đặn không?",
   "quickRead": "`mostly` [MÂUST-li] · `once a week` [wăns ờ wik] · `skip` [skip] · `get back on track` [gét bắk on trắc] · `at least` [ắt list]",
   "terms": []
  },
  {
   "id": 40,
   "n": 40,
   "set": "s1",
   "part": "Gia đình, Âm nhạc, Đi lại, Du lịch & Phát triển bản thân",
   "en": "What's your favorite way to spend a day off?",
   "vi": "Cách yêu thích của bạn để tận hưởng một ngày nghỉ là gì?",
   "levels": [
    {
     "k": "g",
     "label": "Ngủ nướng, ăn ngon, nghỉ việc",
     "en": "Sleeping in, eating good food, and **not checking work**!",
     "vi": "Ngủ nướng, ăn ngon và không đụng tới việc công ty!"
    },
    {
     "k": "y",
     "label": "Cà phê + Gặp bạn thân",
     "en": "I love **waking up slowly**, grabbing a **good coffee**, and **catching up** with close friends.",
     "vi": "Tôi thích dậy thong thả, uống một ly cà phê ngon và gặp gỡ trò chuyện với bạn thân."
    },
    {
     "k": "b",
     "label": "Ngày nghỉ lý tưởng cân bằng sức khỏe & thư giãn",
     "en": "My **ideal** day off starts **without an alarm**! I'd **take care of myself**—maybe go for a **morning jog**, have a **nice lunch** with friends, and spend the evening **relaxing** at home to **balance my life**.",
     "vi": "Một ngày nghỉ lý tưởng của tôi bắt đầu không cần chuông báo thức! Tôi sẽ chăm sóc bản thân — có thể chạy bộ buổi sáng, ăn trưa ngon miệng với bạn bè, rồi tối về nhà thư giãn để cân bằng lại cuộc sống."
    }
   ],
   "follow": "What does your **perfect day off** look like?",
   "followVi": "Một ngày nghỉ hoàn hảo của bạn trông như thế nào?",
   "quickRead": "`waking up slowly` [WÂY-king ắp SLÂU-li] · `ideal` [ai-ĐI-ồ] · `alarm` [ờ-LA:M] · `balance` [BA-lầnz]",
   "terms": []
  },
  {
   "id": 101,
   "n": 1,
   "set": "s2",
   "part": "Work or studies",
   "en": "What do you do, work or study?",
   "vi": "Bạn đi làm hay đi học?",
   "levels": [
    {
     "k": "g",
     "label": "Đi làm",
     "en": "I **work**. I'm a **business analyst**.",
     "vi": "Tôi đi làm. Tôi là chuyên viên phân tích nghiệp vụ."
    },
    {
     "k": "y",
     "label": "Nói việc chính",
     "en": "I work as a **BA** in a software company. I write **requirements** for our **product**.",
     "vi": "Tôi làm BA ở một công ty phần mềm. Tôi viết yêu cầu cho sản phẩm của bọn tôi."
    },
    {
     "k": "b",
     "label": "Kể một ngày làm việc",
     "en": "I'm a business analyst, so I work between **clients** and the **dev team**. I **collect requirements**, write **user stories**, and sometimes I **demo** new **features** to clients. It's **demanding**, but I like it.",
     "vi": "Tôi là BA nên làm cầu nối giữa khách hàng và đội lập trình. Tôi thu thập yêu cầu, viết user story, thỉnh thoảng demo tính năng mới cho khách. Việc khá vất vả nhưng tôi thích."
    }
   ],
   "follow": "How about you? What do you do?",
   "followVi": "Còn bạn thì sao? Bạn làm nghề gì?",
   "quickRead": "`business analyst` [BÍZ-nịs Á-nờ-lịst] · `requirements` [ri-KUÁI-ờ-mầnts] · `product` [PRÓ-đắct] · `user stories` [DIU-zờ STO-riz] · `features` [PHI-chờz] · `demanding` [đi-MÉN-đing]",
   "terms": [
    {
     "en": "requirement",
     "vi": "yêu cầu"
    },
    {
     "en": "user story",
     "vi": "câu chuyện người dùng"
    },
    {
     "en": "dev team",
     "vi": "đội lập trình"
    },
    {
     "en": "demo",
     "vi": "trình diễn sản phẩm"
    },
    {
     "en": "demanding",
     "vi": "đòi hỏi cao"
    }
   ]
  },
  {
   "id": 102,
   "n": 2,
   "set": "s2",
   "part": "Work or studies",
   "en": "Do you prefer studying alone or with others?",
   "vi": "Bạn thích học một mình hay học với người khác?",
   "levels": [
    {
     "k": "g",
     "label": "Học một mình",
     "en": "I prefer studying **alone**.",
     "vi": "Tôi thích học một mình hơn."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Alone, because I need a **quiet** place to **focus**. I usually study English on my **phone** after work.",
     "vi": "Một mình, vì tôi cần chỗ yên tĩnh để tập trung. Tôi hay học tiếng Anh trên điện thoại sau giờ làm."
    },
    {
     "k": "b",
     "label": "Tùy việc",
     "en": "It **depends**. I learn new words alone, because I need **concentration**. But for work topics, I like to **collaborate** with my team. We **share** what we know, and I learn faster.",
     "vi": "Tùy. Học từ mới thì tôi học một mình vì cần tập trung. Nhưng chủ đề công việc thì tôi thích cùng làm với team: mỗi người chia sẻ cái mình biết, tôi học nhanh hơn."
    }
   ],
   "follow": "What about you? Do you like studying with friends?",
   "followVi": "Còn bạn? Bạn có thích học cùng bạn bè không?",
   "quickRead": "`alone` [ờ-LÂUN] · `quiet` [KUAI-ợt] · `focus` [PHÂU-cợs] · `depends` [đi-PÉNĐZ] · `concentration` [con-sần-TRÊI-shần] · `collaborate` [cờ-LÁ-bờ-rêit]",
   "terms": [
    {
     "en": "collaborate",
     "vi": "cộng tác"
    },
    {
     "en": "concentration",
     "vi": "sự tập trung"
    },
    {
     "en": "share",
     "vi": "chia sẻ"
    }
   ]
  },
  {
   "id": 103,
   "n": 3,
   "set": "s2",
   "part": "Computers/tablets",
   "en": "Would you like to use a computer or tablet?",
   "vi": "Bạn thích dùng máy tính hay máy tính bảng?",
   "levels": [
    {
     "k": "g",
     "label": "Máy tính",
     "en": "A **computer**. I use it **every day**.",
     "vi": "Máy tính. Ngày nào tôi cũng dùng."
    },
    {
     "k": "y",
     "label": "Vì công việc",
     "en": "A computer, because I need a **big screen** for work. I use my **tablet** only to **watch videos**.",
     "vi": "Máy tính, vì làm việc tôi cần màn hình to. Máy tính bảng tôi chỉ dùng để xem video."
    },
    {
     "k": "b",
     "label": "So sánh hai thứ",
     "en": "For work, a **laptop** is better. I write **documents**, draw **flows**, and join **online meetings** all day. A tablet is **lighter**, so I take it when I **travel**.",
     "vi": "Làm việc thì laptop tốt hơn. Cả ngày tôi viết tài liệu, vẽ luồng, họp online. Máy tính bảng nhẹ hơn nên tôi mang theo khi đi xa."
    }
   ],
   "follow": "Which one do you use more?",
   "followVi": "Bạn dùng cái nào nhiều hơn?",
   "quickRead": "`computer` [cầm-PIU-tờ] · `tablet` [TÁB-lợt] · `screen` [scrin] · `laptop` [LÁP-top] · `documents` [ĐÓ-kiu-mầnts] · `lighter` [LAI-tờ]",
   "terms": [
    {
     "en": "document",
     "vi": "tài liệu"
    },
    {
     "en": "flow",
     "vi": "luồng"
    },
    {
     "en": "online meeting",
     "vi": "họp trực tuyến"
    }
   ]
  },
  {
   "id": 104,
   "n": 4,
   "set": "s2",
   "part": "Computers/tablets",
   "en": "In what conditions would you use a computer or tablet?",
   "vi": "Khi nào bạn dùng máy tính hoặc máy tính bảng?",
   "levels": [
    {
     "k": "g",
     "label": "Đi làm",
     "en": "I use a computer **at work**.",
     "vi": "Tôi dùng máy tính ở chỗ làm."
    },
    {
     "k": "y",
     "label": "Làm ở nhà và văn phòng",
     "en": "I use my laptop at the **office** and at **home**, because I work **hybrid**.",
     "vi": "Tôi dùng laptop ở văn phòng và ở nhà, vì tôi làm hybrid."
    },
    {
     "k": "b",
     "label": "Việc cụ thể",
     "en": "I use my laptop when I need to **write specs** or **prepare a demo**. When I'm **on the go**, I just **check messages** on my phone. I only use a tablet to **read** at night.",
     "vi": "Tôi dùng laptop khi cần viết đặc tả hoặc chuẩn bị demo. Lúc đang đi ngoài đường thì tôi chỉ xem tin nhắn trên điện thoại. Máy tính bảng tôi chỉ dùng để đọc buổi tối."
    }
   ],
   "follow": "Do you work from home too?",
   "followVi": "Bạn cũng làm ở nhà à?",
   "quickRead": "`office` [Ó-phịs] · `hybrid` [HAI-brịđ] · `specs` [specs] · `prepare` [pri-PE-ờ] · `on the go` [on đờ gâu] · `messages` [MÉ-sị-dịz]",
   "terms": [
    {
     "en": "hybrid",
     "vi": "làm nửa ở nhà nửa văn phòng"
    },
    {
     "en": "spec",
     "vi": "đặc tả"
    },
    {
     "en": "prepare a demo",
     "vi": "chuẩn bị buổi demo"
    }
   ]
  },
  {
   "id": 105,
   "n": 5,
   "set": "s2",
   "part": "Computers/tablets",
   "en": "When was the first time you used a computer or tablet?",
   "vi": "Lần đầu bạn dùng máy tính là khi nào?",
   "levels": [
    {
     "k": "g",
     "label": "Hồi nhỏ",
     "en": "When I was a **child**, at **school**.",
     "vi": "Hồi nhỏ, ở trường."
    },
    {
     "k": "y",
     "label": "Nhớ chút",
     "en": "I think I was **ten**. We had a **computer class** at school, and I played **simple games**.",
     "vi": "Hình như năm tôi mười tuổi. Ở trường có giờ tin học, tôi chơi mấy trò đơn giản."
    },
    {
     "k": "b",
     "label": "Kể và nối với bây giờ",
     "en": "My first time was in a computer class at **primary school**. I only knew how to **type** and play games. Now I use a computer **for everything**, from **emails** to **product backlogs**.",
     "vi": "Lần đầu là ở giờ tin học hồi tiểu học. Hồi đó tôi chỉ biết gõ chữ và chơi game. Giờ việc gì tôi cũng dùng máy tính, từ email tới backlog sản phẩm."
    }
   ],
   "follow": "Do you remember your first computer?",
   "followVi": "Bạn còn nhớ cái máy tính đầu tiên của mình không?",
   "quickRead": "`child` [chaiđ] · `class` [clas] · `simple` [SÍM-pồ] · `primary` [PRAI-me-ri] · `type` [taip] · `backlog` [BÁC-log]",
   "terms": [
    {
     "en": "product backlog",
     "vi": "danh sách việc của sản phẩm"
    }
   ]
  },
  {
   "id": 106,
   "n": 6,
   "set": "s2",
   "part": "Computers/tablets",
   "en": "What would your life be like without computers or tablets?",
   "vi": "Không có máy tính thì cuộc sống của bạn sẽ ra sao?",
   "levels": [
    {
     "k": "g",
     "label": "Rất khó",
     "en": "It would be very **hard**.",
     "vi": "Sẽ rất khó khăn."
    },
    {
     "k": "y",
     "label": "Vì công việc",
     "en": "Very hard. I **can't do my job** without a computer. All our **tools** are **online**.",
     "vi": "Rất khó. Không có máy tính thì tôi không làm việc được. Mọi công cụ của bọn tôi đều online."
    },
    {
     "k": "b",
     "label": "Hình dung",
     "en": "Honestly, I **would lose** my job! Everything I do is on a computer: **requirements**, **documentation**, **meetings**. But **maybe** I **would** read more books and **sleep earlier**.",
     "vi": "Thật lòng là tôi sẽ mất việc! Mọi thứ tôi làm đều trên máy tính: yêu cầu, tài liệu, họp. Nhưng biết đâu tôi sẽ đọc sách nhiều hơn và ngủ sớm hơn."
    }
   ],
   "follow": "Could you live without your phone for a day?",
   "followVi": "Bạn sống được một ngày không có điện thoại không?",
   "quickRead": "`hard` [haađ] · `tools` [tulz] · `online` [ON-lain] · `would lose` [guđ luz] · `documentation` [đo-kiu-men-TÊI-shần] · `earlier` [Ơ-li-ờ]",
   "terms": [
    {
     "en": "tool",
     "vi": "công cụ"
    },
    {
     "en": "documentation",
     "vi": "tài liệu"
    }
   ]
  },
  {
   "id": 107,
   "n": 7,
   "set": "s2",
   "part": "Computers/tablets",
   "en": "In what conditions would it be difficult for you to use a computer or tablet?",
   "vi": "Khi nào bạn khó dùng máy tính hoặc máy tính bảng?",
   "levels": [
    {
     "k": "g",
     "label": "Không có mạng",
     "en": "When there is **no internet**.",
     "vi": "Khi không có mạng."
    },
    {
     "k": "y",
     "label": "Mạng và pin",
     "en": "When the **Wi-Fi** is **slow** or my **battery** is **low**. Then I can't **join** my meetings.",
     "vi": "Khi Wi-Fi chậm hoặc máy sắp hết pin. Lúc đó tôi không vào họp được."
    },
    {
     "k": "b",
     "label": "Chuyện thật ở chỗ làm",
     "en": "The worst time is when the internet **goes down** **right before** a **client demo**. Now I always **keep a backup**: I **download** my **slides** and use my phone as a **hotspot**.",
     "vi": "Tệ nhất là lúc mạng sập ngay trước buổi demo cho khách. Giờ tôi luôn có phương án dự phòng: tải slide về máy và phát Wi-Fi từ điện thoại."
    }
   ],
   "follow": "Has that ever happened to you?",
   "followVi": "Bạn đã bao giờ gặp chuyện đó chưa?",
   "quickRead": "`internet` [IN-tờ-nét] · `battery` [BÁ-tờ-ri] · `goes down` [gâuz đaun] · `backup` [BÁC-ắp] · `download` [ĐAUN-lâuđ] · `hotspot` [HÓT-spot]",
   "terms": [
    {
     "en": "client demo",
     "vi": "buổi demo cho khách"
    },
    {
     "en": "backup",
     "vi": "phương án dự phòng"
    },
    {
     "en": "hotspot",
     "vi": "phát Wi-Fi từ điện thoại"
    }
   ]
  },
  {
   "id": 108,
   "n": 8,
   "set": "s2",
   "part": "Opportunities",
   "en": "Do you often get new opportunities?",
   "vi": "Bạn có hay có cơ hội mới không?",
   "levels": [
    {
     "k": "g",
     "label": "Thỉnh thoảng",
     "en": "**Sometimes**, at work.",
     "vi": "Thỉnh thoảng, ở chỗ làm."
    },
    {
     "k": "y",
     "label": "Ví dụ",
     "en": "Yes, sometimes. Last month my **manager** asked me to **lead** a **demo** for a new client.",
     "vi": "Có, thỉnh thoảng. Tháng trước quản lý giao tôi dẫn buổi demo cho một khách mới."
    },
    {
     "k": "b",
     "label": "Nói thêm cảm nghĩ",
     "en": "Yes, in my job new **opportunities come up** quite often, like a **new project** or a new **domain**. Each one is a **chance** to learn. Learning English is also an opportunity: it helps me **talk to** more **stakeholders**.",
     "vi": "Có, trong công việc cơ hội mới đến khá thường xuyên, như dự án mới hay lĩnh vực mới. Mỗi lần là một dịp để học. Học tiếng Anh cũng là một cơ hội: nó giúp tôi nói chuyện được với nhiều bên liên quan hơn."
    }
   ],
   "follow": "What about you? Any new opportunities this year?",
   "followVi": "Còn bạn? Năm nay có cơ hội gì mới không?",
   "quickRead": "`opportunities` [o-pờ-TIU-nị-tiz] · `manager` [MÁ-nị-giờ] · `lead` [liđ] · `come up` [cắm ắp] · `domain` [đâu-MÊIN] · `stakeholders` [STÊIK-hâul-đờz]",
   "terms": [
    {
     "en": "lead a demo",
     "vi": "dẫn buổi demo"
    },
    {
     "en": "project",
     "vi": "dự án"
    },
    {
     "en": "domain",
     "vi": "lĩnh vực nghiệp vụ"
    },
    {
     "en": "stakeholder",
     "vi": "bên liên quan"
    }
   ]
  },
  {
   "id": 109,
   "n": 9,
   "set": "s2",
   "part": "Opportunities",
   "en": "Do you like taking on new opportunities?",
   "vi": "Bạn có thích nhận cơ hội mới không?",
   "levels": [
    {
     "k": "g",
     "label": "Thích",
     "en": "Yes, I **like** it.",
     "vi": "Có, tôi thích."
    },
    {
     "k": "y",
     "label": "Thích nhưng hơi lo",
     "en": "Yes, but I feel a little **nervous** at first, **especially** when I have to **speak English**.",
     "vi": "Có, nhưng lúc đầu tôi hơi lo, nhất là khi phải nói tiếng Anh."
    },
    {
     "k": "b",
     "label": "Cách mình làm",
     "en": "Yes, I do. New things are **scary** at first, but I **grow** a lot. When I **take on** a new task, I **break it into small steps** and **ask questions early**. That way I don't feel **lost**.",
     "vi": "Có. Việc mới lúc đầu thì sợ, nhưng tôi lớn lên nhiều. Khi nhận một việc mới, tôi chia nó thành từng bước nhỏ và hỏi sớm. Nhờ vậy tôi không bị lạc."
    }
   ],
   "follow": "Are you the kind of person who likes new things?",
   "followVi": "Bạn có phải kiểu người thích cái mới không?",
   "quickRead": "`nervous` [NƠ-vợs] · `especially` [ịs-PÉ-shờ-li] · `scary` [SKE-ri] · `take on` [têik on] · `break it into` [brêik ịt IN-tu] · `lost` [lost]",
   "terms": [
    {
     "en": "task",
     "vi": "đầu việc"
    },
    {
     "en": "break into small steps",
     "vi": "chia nhỏ việc"
    },
    {
     "en": "ask questions early",
     "vi": "hỏi sớm"
    }
   ]
  },
  {
   "id": 110,
   "n": 10,
   "set": "s2",
   "part": "Opportunities",
   "en": "Should people try as many different things as they can?",
   "vi": "Có nên thử càng nhiều thứ khác nhau càng tốt không?",
   "levels": [
    {
     "k": "g",
     "label": "Nên",
     "en": "Yes, I think so.",
     "vi": "Có, tôi nghĩ vậy."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes, because you can **find out** what you **really like**. But **not too many** at the **same time**.",
     "vi": "Có, vì mình sẽ biết mình thật sự thích gì. Nhưng đừng thử quá nhiều cùng lúc."
    },
    {
     "k": "b",
     "label": "Cân nhắc",
     "en": "I think yes, **especially** when you are young. Different jobs give you **transferable skills**: for example, **talking to customers** helped me a lot as a BA. But you also need **follow-through**: try, then **finish** what you start.",
     "vi": "Tôi nghĩ là nên, nhất là lúc còn trẻ. Mỗi việc khác nhau cho mình những kỹ năng dùng được ở nhiều nơi: ví dụ nói chuyện với khách hàng giúp tôi rất nhiều khi làm BA. Nhưng cũng cần làm tới nơi tới chốn: thử, rồi làm xong cái mình đã bắt đầu."
    }
   ],
   "follow": "Do you like trying new things?",
   "followVi": "Bạn có thích thử cái mới không?",
   "quickRead": "`find out` [phaind aut] · `same time` [sêim taim] · `transferable` [trans-PHƠ-rờ-bồ] · `skills` [skilz] · `customers` [CẮS-tờ-mờz] · `follow-through` [PHÓ-lâu thru]",
   "terms": [
    {
     "en": "transferable skill",
     "vi": "kỹ năng dùng được ở nhiều việc"
    },
    {
     "en": "follow-through",
     "vi": "làm tới nơi tới chốn"
    },
    {
     "en": "customer",
     "vi": "khách hàng"
    }
   ]
  },
  {
   "id": 111,
   "n": 11,
   "set": "s2",
   "part": "Opportunities",
   "en": "Did you have any opportunities to take part in new activities as a child?",
   "vi": "Hồi nhỏ bạn có cơ hội tham gia hoạt động mới nào không?",
   "levels": [
    {
     "k": "g",
     "label": "Có, ở trường",
     "en": "Yes, at school.",
     "vi": "Có, ở trường."
    },
    {
     "k": "y",
     "label": "Một ví dụ",
     "en": "Yes. I **joined** a **drawing club** at school, and I **loved** it.",
     "vi": "Có. Tôi vào câu lạc bộ vẽ ở trường và rất thích."
    },
    {
     "k": "b",
     "label": "Nối với bây giờ",
     "en": "Yes, a few. I was in a drawing club and I **took part in** school **events**. It's **funny**, but now I still draw a lot at work: **wireframes** and **flowcharts**!",
     "vi": "Có vài cái. Tôi ở câu lạc bộ vẽ và tham gia các sự kiện của trường. Buồn cười là giờ đi làm tôi vẫn vẽ nhiều: wireframe và sơ đồ luồng!"
    }
   ],
   "follow": "What did you do after school as a kid?",
   "followVi": "Hồi nhỏ tan học bạn hay làm gì?",
   "quickRead": "`joined` [giointđ] · `drawing` [ĐRO-ing] · `took part in` [túc paat in] · `events` [i-VÉNTS] · `wireframes` [QUAI-ờ-phrêimz] · `flowcharts` [PHLÂU-chaats]",
   "terms": [
    {
     "en": "wireframe",
     "vi": "bản phác giao diện"
    },
    {
     "en": "flowchart",
     "vi": "sơ đồ luồng"
    }
   ]
  },
  {
   "id": 112,
   "n": 12,
   "set": "s2",
   "part": "Tiredness",
   "en": "When you feel tired, do you still go out with your friends?",
   "vi": "Khi mệt bạn có còn đi chơi với bạn bè không?",
   "levels": [
    {
     "k": "g",
     "label": "Không",
     "en": "No, I **stay home**.",
     "vi": "Không, tôi ở nhà."
    },
    {
     "k": "y",
     "label": "Tùy",
     "en": "Not usually. I **prefer** to **rest** at home, but I go if it's a **close friend**.",
     "vi": "Thường là không. Tôi thích nghỉ ở nhà hơn, nhưng nếu là bạn thân thì tôi vẫn đi."
    },
    {
     "k": "b",
     "label": "Có lý do",
     "en": "It depends. After a long day of **meetings**, I just want to **unwind** at home. But **sometimes** a short dinner with friends **gives me energy**, so I go for an hour.",
     "vi": "Tùy. Sau một ngày họp liên tục, tôi chỉ muốn ở nhà xả hơi. Nhưng đôi khi một bữa tối ngắn với bạn bè lại giúp tôi có thêm năng lượng, nên tôi đi tầm một tiếng."
    }
   ],
   "follow": "What about you? Do you go out when you're tired?",
   "followVi": "Còn bạn? Mệt thì bạn có đi chơi không?",
   "quickRead": "`stay home` [stêi hâum] · `prefer` [pri-PHƠ] · `rest` [rest] · `close friend` [clâus phrenđ] · `unwind` [ăn-QUAINĐ] · `energy` [É-nờ-gi]",
   "terms": [
    {
     "en": "meeting",
     "vi": "cuộc họp"
    },
    {
     "en": "unwind",
     "vi": "xả hơi sau giờ làm"
    }
   ]
  },
  {
   "id": 113,
   "n": 13,
   "set": "s2",
   "part": "Tiredness",
   "en": "What do you do when you feel tired?",
   "vi": "Khi mệt bạn làm gì?",
   "levels": [
    {
     "k": "g",
     "label": "Nghỉ",
     "en": "I **take a break**.",
     "vi": "Tôi nghỉ một chút."
    },
    {
     "k": "y",
     "label": "Cụ thể",
     "en": "I **drink some water**, **walk around** a little, or **take a short nap**.",
     "vi": "Tôi uống chút nước, đi lại một lát, hoặc chợp mắt một chút."
    },
    {
     "k": "b",
     "label": "Ở chỗ làm",
     "en": "At work, I **step away from** my screen for **five minutes** and get some **fresh air**. If I still feel tired, I do **easy tasks** first, like **updating tickets**, and **save** the hard thinking **for later**.",
     "vi": "Ở chỗ làm, tôi rời màn hình năm phút và ra hít thở không khí. Nếu vẫn mệt, tôi làm việc dễ trước, như cập nhật ticket, để việc cần suy nghĩ nhiều cho lúc sau."
    }
   ],
   "follow": "Do you drink coffee when you're tired?",
   "followVi": "Mệt thì bạn có uống cà phê không?",
   "quickRead": "`take a break` [têik ờ brêik] · `nap` [náp] · `step away` [step ờ-QUÊI] · `fresh air` [phresh e-ờ] · `updating` [ắp-ĐÊI-ting] · `tickets` [TÍ-kịts]",
   "terms": [
    {
     "en": "update a ticket",
     "vi": "cập nhật ticket/đầu việc"
    }
   ]
  },
  {
   "id": 114,
   "n": 14,
   "set": "s2",
   "part": "Tiredness",
   "en": "When would you feel tired?",
   "vi": "Khi nào bạn thấy mệt?",
   "levels": [
    {
     "k": "g",
     "label": "Cuối ngày",
     "en": "At the **end of the day**.",
     "vi": "Lúc cuối ngày."
    },
    {
     "k": "y",
     "label": "Vì họp",
     "en": "When I have **too many meetings** in one day. I talk a lot, so I get tired.",
     "vi": "Khi một ngày có quá nhiều cuộc họp. Tôi nói nhiều nên mệt."
    },
    {
     "k": "b",
     "label": "Lý do sâu hơn",
     "en": "I feel tired when I **switch** between too many things: a meeting, then a **bug**, then a **client question**. This **context-switching** **drains** my energy more than one long task.",
     "vi": "Tôi mệt khi phải chuyển qua lại giữa quá nhiều việc: họp, rồi một lỗi, rồi câu hỏi của khách. Việc nhảy qua nhảy lại này rút năng lượng hơn cả làm một việc dài."
    }
   ],
   "follow": "What makes you tired at work?",
   "followVi": "Ở chỗ làm cái gì làm bạn mệt?",
   "quickRead": "`end of the day` [enđ ợv đờ đêi] · `too many` [tu MÉ-ni] · `switch` [suých] · `bug` [bắg] · `context-switching` [CÓN-tecst SUÝCH-ing] · `drains` [đrêinz]",
   "terms": [
    {
     "en": "bug",
     "vi": "lỗi phần mềm"
    },
    {
     "en": "context-switching",
     "vi": "chuyển qua lại giữa nhiều việc"
    },
    {
     "en": "client question",
     "vi": "câu hỏi của khách"
    }
   ]
  },
  {
   "id": 115,
   "n": 15,
   "set": "s2",
   "part": "Tiredness",
   "en": "Do you often feel tired?",
   "vi": "Bạn có hay thấy mệt không?",
   "levels": [
    {
     "k": "g",
     "label": "Không nhiều",
     "en": "Not **very often**.",
     "vi": "Không thường xuyên lắm."
    },
    {
     "k": "y",
     "label": "Tùy tuần",
     "en": "Sometimes, **especially** before a **release**, because we work **late**.",
     "vi": "Thỉnh thoảng, nhất là trước đợt release, vì phải làm muộn."
    },
    {
     "k": "b",
     "label": "Cách giữ sức",
     "en": "Not too often now. I used to feel tired all the time when I **worked late**. Now I try to **plan my week**, **say no** to some meetings, and sleep **before midnight**. It **really helps**.",
     "vi": "Giờ thì không thường lắm. Trước đây tôi mệt suốt vì làm khuya. Giờ tôi cố lên kế hoạch cho cả tuần, từ chối bớt vài cuộc họp và ngủ trước nửa đêm. Thấy đỡ hẳn."
    }
   ],
   "follow": "How about you? Do you sleep enough?",
   "followVi": "Còn bạn? Bạn có ngủ đủ không?",
   "quickRead": "`very often` [VÉ-ri Ó-phần] · `release` [ri-LÍS] · `late` [lêit] · `used to` [DIUS-tu] · `plan` [plan] · `midnight` [MÍĐ-nait]",
   "terms": [
    {
     "en": "release",
     "vi": "đợt phát hành phần mềm"
    },
    {
     "en": "plan my week",
     "vi": "lên kế hoạch tuần"
    },
    {
     "en": "say no",
     "vi": "từ chối"
    }
   ]
  },
  {
   "id": 116,
   "n": 16,
   "set": "s2",
   "part": "Feeling Bored",
   "en": "Do you think childhood is boring or adulthood is boring?",
   "vi": "Bạn nghĩ tuổi thơ chán hay làm người lớn chán?",
   "levels": [
    {
     "k": "g",
     "label": "Người lớn",
     "en": "**Adulthood**, I think.",
     "vi": "Làm người lớn, tôi nghĩ vậy."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Adulthood, because we do the **same things** every day: **work**, **eat**, **sleep**.",
     "vi": "Làm người lớn, vì ngày nào cũng làm những việc giống nhau: làm, ăn, ngủ."
    },
    {
     "k": "b",
     "label": "Hai mặt",
     "en": "**Neither**, really. As a child, I was bored when I had **nothing to do**. As an adult, I'm **rarely** bored, but I'm often **busy**. I think adults have **less free time**, not more **fun**.",
     "vi": "Thật ra không cái nào cả. Hồi nhỏ tôi chán khi không có gì làm. Lớn rồi tôi hiếm khi chán, nhưng hay bận. Tôi nghĩ người lớn ít thời gian rảnh hơn, chứ không phải ít vui hơn."
    }
   ],
   "follow": "Which part of your life was more fun?",
   "followVi": "Giai đoạn nào trong đời bạn vui hơn?",
   "quickRead": "`adulthood` [ờ-ĐẮLT-huđ] · `childhood` [CHAIĐ-huđ] · `same` [sêim] · `neither` [NI-đờ] · `rarely` [RE-ờ-li] · `free time` [phri taim]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 117,
   "n": 17,
   "set": "s2",
   "part": "Feeling Bored",
   "en": "What do you do when you feel bored?",
   "vi": "Khi chán bạn làm gì?",
   "levels": [
    {
     "k": "g",
     "label": "Xem điện thoại",
     "en": "I **watch videos** on my phone.",
     "vi": "Tôi xem video trên điện thoại."
    },
    {
     "k": "y",
     "label": "Làm gì có ích",
     "en": "I watch **short videos**, or I **open** my English app and learn a few **new words**.",
     "vi": "Tôi xem video ngắn, hoặc mở app tiếng Anh học vài từ mới."
    },
    {
     "k": "b",
     "label": "Dùng thời gian",
     "en": "I try to **turn** boring time into **useful** time. On the bus, I **listen to** English **podcasts**. At home, I **cook** something new or **call** my family. Scrolling is easy, but it doesn't **make me happy**.",
     "vi": "Tôi cố biến lúc chán thành lúc có ích. Trên xe buýt, tôi nghe podcast tiếng Anh. Ở nhà, tôi nấu món gì đó mới hoặc gọi cho gia đình. Lướt điện thoại thì dễ, nhưng không làm tôi vui."
    }
   ],
   "follow": "What do you do when you have nothing to do?",
   "followVi": "Lúc không có gì làm bạn hay làm gì?",
   "quickRead": "`videos` [VÍ-đi-âuz] · `new words` [niu quơđz] · `turn into` [tơn IN-tu] · `useful` [DIÚS-phồ] · `podcasts` [PÓĐ-casts] · `scrolling` [SCRÂU-ling]",
   "terms": [
    {
     "en": "app",
     "vi": "ứng dụng"
    },
    {
     "en": "scrolling",
     "vi": "lướt màn hình"
    }
   ]
  },
  {
   "id": 118,
   "n": 18,
   "set": "s2",
   "part": "Feeling Bored",
   "en": "When would you feel bored?",
   "vi": "Khi nào bạn thấy chán?",
   "levels": [
    {
     "k": "g",
     "label": "Lúc chờ",
     "en": "When I **wait** for a long time.",
     "vi": "Khi phải chờ lâu."
    },
    {
     "k": "y",
     "label": "Ví dụ ở chỗ làm",
     "en": "In **long meetings** when the **topic** is **not about** my work.",
     "vi": "Trong những cuộc họp dài mà chủ đề không liên quan tới việc của tôi."
    },
    {
     "k": "b",
     "label": "Việc lặp lại",
     "en": "I get bored when I do the same task **again and again**, like **copying data** into a **spreadsheet**. **Then** I think: can we **automate** this? Sometimes that **turns into** a new **feature request**!",
     "vi": "Tôi chán khi phải làm đi làm lại một việc, như chép dữ liệu vào bảng tính. Lúc đó tôi nghĩ: mình tự động hóa việc này được không? Có khi thành luôn một đề nghị tính năng mới!"
    }
   ],
   "follow": "What kind of work is boring for you?",
   "followVi": "Loại việc nào làm bạn thấy chán?",
   "quickRead": "`wait` [quêit] · `topic` [TÓ-pic] · `again and again` [ờ-GHEN ợn ờ-GHEN] · `spreadsheet` [SPRÉĐ-shit] · `automate` [O-tờ-mêit] · `feature request` [PHI-chờ ri-QUÉST]",
   "terms": [
    {
     "en": "spreadsheet",
     "vi": "bảng tính"
    },
    {
     "en": "automate",
     "vi": "tự động hóa"
    },
    {
     "en": "feature request",
     "vi": "đề nghị thêm tính năng"
    },
    {
     "en": "data",
     "vi": "dữ liệu"
    }
   ]
  },
  {
   "id": 119,
   "n": 19,
   "set": "s2",
   "part": "Feeling Bored",
   "en": "Do you often feel bored?",
   "vi": "Bạn có hay thấy chán không?",
   "levels": [
    {
     "k": "g",
     "label": "Không",
     "en": "No, not really.",
     "vi": "Không, không hẳn."
    },
    {
     "k": "y",
     "label": "Vì bận",
     "en": "Not really. I'm **busy** with work, and I also study English **in my free time**.",
     "vi": "Không hẳn. Tôi bận việc, thời gian rảnh lại học tiếng Anh."
    },
    {
     "k": "b",
     "label": "Thấy chán là tín hiệu",
     "en": "**Rarely**. My job **changes** every day: new **questions**, new **problems** to solve. When I do feel bored, I take it as a **sign** that I need to **learn something new**.",
     "vi": "Hiếm khi. Công việc của tôi ngày nào cũng khác: câu hỏi mới, vấn đề mới phải giải. Khi thấy chán, tôi coi đó là dấu hiệu mình cần học thêm cái gì mới."
    }
   ],
   "follow": "Do you get bored easily?",
   "followVi": "Bạn có dễ chán không?",
   "quickRead": "`not really` [not RI-ờ-li] · `busy` [BI-zi] · `rarely` [RE-ờ-li] · `changes` [CHÊIN-giz] · `problems` [PRÓ-blầmz] · `sign` [sain]",
   "terms": [
    {
     "en": "problem to solve",
     "vi": "vấn đề cần giải quyết"
    }
   ]
  },
  {
   "id": 120,
   "n": 20,
   "set": "s2",
   "part": "Name",
   "en": "Do you often forget people's names?",
   "vi": "Bạn có hay quên tên người khác không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **sometimes**.",
     "vi": "Có, thỉnh thoảng."
    },
    {
     "k": "y",
     "label": "Lúc nào hay quên",
     "en": "Yes, **especially** in big meetings with **many new people**.",
     "vi": "Có, nhất là trong những buổi họp lớn có nhiều người mới."
    },
    {
     "k": "b",
     "label": "Chuyện ở chỗ làm",
     "en": "**To be honest**, yes. In a **kick-off meeting**, I can meet ten **stakeholders** at once, and I **forget** half of the names **in five minutes**. Now I **write them down** next to their **roles**.",
     "vi": "Nói thật là có. Trong buổi họp khởi động dự án, tôi có thể gặp mười bên liên quan một lúc, và quên một nửa số tên chỉ sau năm phút. Giờ tôi ghi tên lại cạnh vai trò của từng người."
    }
   ],
   "follow": "Are you good with names?",
   "followVi": "Bạn có nhớ tên giỏi không?",
   "quickRead": "`sometimes` [SẮM-taimz] · `many new people` [MÉ-ni niu PI-pồ] · `honest` [O-nịst] · `kick-off` [KÍC-of] · `forget` [phờ-GHÉT] · `roles` [râulz]",
   "terms": [
    {
     "en": "kick-off meeting",
     "vi": "buổi họp khởi động dự án"
    },
    {
     "en": "role",
     "vi": "vai trò"
    }
   ]
  },
  {
   "id": 121,
   "n": 21,
   "set": "s2",
   "part": "Name",
   "en": "How do you feel when people can't remember your name?",
   "vi": "Bạn thấy thế nào khi người khác không nhớ tên mình?",
   "levels": [
    {
     "k": "g",
     "label": "Không sao",
     "en": "It's **okay**. I **don't mind**.",
     "vi": "Không sao. Tôi không để ý."
    },
    {
     "k": "y",
     "label": "Hiểu được",
     "en": "I don't mind. My name is **Vietnamese**, so it's **hard** for some people to **say**.",
     "vi": "Tôi không để ý. Tên tôi là tên Việt nên có người thấy khó đọc."
    },
    {
     "k": "b",
     "label": "Cách xử lý",
     "en": "I **understand**, because I forget names too. I just **say my name again** with a **smile**, and sometimes I **spell it** in the **chat**. I also use an **English name** at work to make it **easier**.",
     "vi": "Tôi hiểu, vì tôi cũng hay quên tên. Tôi chỉ cười và nói lại tên mình, đôi khi đánh vần trong khung chat. Ở chỗ làm tôi cũng dùng tên tiếng Anh cho mọi người dễ gọi."
    }
   ],
   "follow": "Do people often get your name wrong?",
   "followVi": "Người ta có hay gọi sai tên bạn không?",
   "quickRead": "`don't mind` [đâunt maind] · `Vietnamese` [vi-ét-nờ-MÍZ] · `understand` [ăn-đờ-STÉNĐ] · `smile` [smai-ồ] · `spell` [spel] · `easier` [I-zi-ờ]",
   "terms": [
    {
     "en": "chat",
     "vi": "khung chat trong cuộc họp online"
    }
   ]
  },
  {
   "id": 122,
   "n": 22,
   "set": "s2",
   "part": "Name",
   "en": "How do you remember people's names?",
   "vi": "Bạn nhớ tên người khác bằng cách nào?",
   "levels": [
    {
     "k": "g",
     "label": "Nói lại",
     "en": "I **say** the name **again**.",
     "vi": "Tôi nói lại cái tên."
    },
    {
     "k": "y",
     "label": "Hai cách",
     "en": "I **repeat** the name when I **talk to** them, and I **check** their name in the meeting **invite**.",
     "vi": "Tôi nhắc lại tên khi nói chuyện với họ, và xem lại tên trong lời mời họp."
    },
    {
     "k": "b",
     "label": "Mẹo của mình",
     "en": "I have a few **tricks**. I repeat the name right away: '**Nice to meet you**, Anna.' I **link** the name to the person's **role**, like 'Anna from **Finance**'. **After** the meeting, I **add notes** to my **contact list**.",
     "vi": "Tôi có vài mẹo. Tôi nhắc tên ngay: \"Rất vui được gặp chị, Anna.\" Tôi gắn tên với vai trò của người đó, như \"Anna bên Tài chính\". Họp xong, tôi ghi chú vào danh bạ."
    }
   ],
   "follow": "Do you have a trick to remember names?",
   "followVi": "Bạn có mẹo gì để nhớ tên không?",
   "quickRead": "`repeat` [ri-PÍT] · `invite` [IN-vait] · `tricks` [tricks] · `link` [linh-k] · `finance` [PHAI-náns] · `contact list` [CÓN-tact list]",
   "terms": [
    {
     "en": "meeting invite",
     "vi": "lời mời họp"
    },
    {
     "en": "Finance",
     "vi": "phòng tài chính"
    },
    {
     "en": "contact list",
     "vi": "danh bạ"
    }
   ]
  },
  {
   "id": 123,
   "n": 23,
   "set": "s2",
   "part": "Name",
   "en": "Is it easy for you to remember people's names?",
   "vi": "Bạn có dễ nhớ tên người khác không?",
   "levels": [
    {
     "k": "g",
     "label": "Không dễ",
     "en": "Not really. It's **hard** for me.",
     "vi": "Không hẳn. Với tôi khó lắm."
    },
    {
     "k": "y",
     "label": "Tên tiếng Anh khó hơn",
     "en": "Not very easy. **English names** are **harder** for me than **Vietnamese** names.",
     "vi": "Không dễ lắm. Tên tiếng Anh khó nhớ hơn tên tiếng Việt."
    },
    {
     "k": "b",
     "label": "Đang tiến bộ",
     "en": "It **used to be** hard, **especially** with **foreign** names. But now I meet clients every week, so I **practise** a lot. I **remember faces** **better than** names, so I **connect** the two.",
     "vi": "Trước đây thì khó, nhất là tên nước ngoài. Nhưng giờ tuần nào tôi cũng gặp khách nên luyện được nhiều. Tôi nhớ mặt giỏi hơn nhớ tên, nên tôi gắn hai cái với nhau."
    }
   ],
   "follow": "Which is easier for you, names or faces?",
   "followVi": "Với bạn cái nào dễ nhớ hơn, tên hay mặt?",
   "quickRead": "`harder` [HAA-đờ] · `used to be` [DIUS-tu bi] · `foreign` [PHO-rần] · `practise` [PRÁC-tịs] · `faces` [PHÊI-sịz] · `connect` [cờ-NÉCT]",
   "terms": [
    {
     "en": "client",
     "vi": "khách hàng"
    }
   ]
  },
  {
   "id": 124,
   "n": 24,
   "set": "s2",
   "part": "Friends",
   "en": "How important are friends to you?",
   "vi": "Bạn bè quan trọng với bạn thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Rất quan trọng",
     "en": "Very **important**.",
     "vi": "Rất quan trọng."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Very important. My friends **listen to me** when I have a **bad day**.",
     "vi": "Rất quan trọng. Bạn bè lắng nghe tôi khi tôi có một ngày tệ."
    },
    {
     "k": "b",
     "label": "Bạn ở chỗ làm cũng tính",
     "en": "**Really** important. Some of my **closest** friends are **ex-colleagues**. We **support** each other, **share** job tips, and **celebrate** when someone **gets promoted**.",
     "vi": "Cực kỳ quan trọng. Vài người bạn thân nhất của tôi là đồng nghiệp cũ. Bọn tôi giúp đỡ nhau, chia sẻ kinh nghiệm đi làm, và ăn mừng khi ai đó được thăng chức."
    }
   ],
   "follow": "What about you? Do you have many friends?",
   "followVi": "Còn bạn? Bạn có nhiều bạn không?",
   "quickRead": "`important` [im-PO-tần] · `listen to` [LÍ-sần tu] · `closest` [CLÂU-sịst] · `colleagues` [CÓ-ligz] · `support` [sờ-PÓT] · `promoted` [prờ-MÂU-tịđ]",
   "terms": [
    {
     "en": "colleague",
     "vi": "đồng nghiệp"
    },
    {
     "en": "ex-colleague",
     "vi": "đồng nghiệp cũ"
    },
    {
     "en": "get promoted",
     "vi": "được thăng chức"
    }
   ]
  },
  {
   "id": 125,
   "n": 25,
   "set": "s2",
   "part": "Friends",
   "en": "Do you prefer to spend time with one friend or with a group of friends?",
   "vi": "Bạn thích đi chơi với một người bạn hay một nhóm bạn?",
   "levels": [
    {
     "k": "g",
     "label": "Một người",
     "en": "**One friend**. It's more **relaxing**.",
     "vi": "Một người. Thoải mái hơn."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "One or two friends. We can **talk** more **deeply**, and it's **quieter**.",
     "vi": "Một hai người thôi. Nói chuyện được sâu hơn và yên tĩnh hơn."
    },
    {
     "k": "b",
     "label": "Tùy lúc",
     "en": "**Usually** one friend, because I talk **all day** at work and I want something **calm**. But I also enjoy a **group dinner** **once in a while**, like our **team** **year-end party**.",
     "vi": "Thường là một người, vì cả ngày đi làm tôi nói nhiều rồi, tôi muốn cái gì đó nhẹ nhàng. Nhưng thỉnh thoảng tôi cũng thích ăn tối cả nhóm, như tiệc tất niên của team."
    }
   ],
   "follow": "Which do you like more, small or big groups?",
   "followVi": "Bạn thích nhóm nhỏ hay nhóm đông hơn?",
   "quickRead": "`relaxing` [ri-LÁC-sing] · `deeply` [ĐÍP-li] · `quieter` [KUAI-ợ-tờ] · `calm` [caam] · `once in a while` [quăns in ờ quai-ồ] · `year-end` [dia-enđ]",
   "terms": [
    {
     "en": "year-end party",
     "vi": "tiệc tất niên"
    }
   ]
  },
  {
   "id": 126,
   "n": 26,
   "set": "s2",
   "part": "Friends",
   "en": "What do you usually do with your friends?",
   "vi": "Bạn thường làm gì với bạn bè?",
   "levels": [
    {
     "k": "g",
     "label": "Đi cà phê",
     "en": "We **go for coffee**.",
     "vi": "Bọn tôi đi cà phê."
    },
    {
     "k": "y",
     "label": "Thêm việc",
     "en": "We go for coffee or **have dinner**, and we **chat** about work and life.",
     "vi": "Bọn tôi đi cà phê hoặc ăn tối, nói chuyện công việc và cuộc sống."
    },
    {
     "k": "b",
     "label": "Kể cụ thể",
     "en": "On **weekends**, we often **try a new café** or a **new restaurant**. We **catch up** on each other's lives. Sometimes we **plan** a **short trip** together, but planning takes **longer than** the trip!",
     "vi": "Cuối tuần bọn tôi hay thử quán cà phê hoặc nhà hàng mới. Bọn tôi kể cho nhau nghe dạo này thế nào. Thỉnh thoảng lên kế hoạch đi chơi ngắn ngày, nhưng lên kế hoạch còn lâu hơn chuyến đi!"
    }
   ],
   "follow": "What do you and your friends like to do?",
   "followVi": "Bạn với bạn bè hay làm gì?",
   "quickRead": "`go for coffee` [gâu pho CÓ-phi] · `chat` [chát] · `café` [ca-PHÊI] · `restaurant` [RÉS-tờ-ront] · `catch up` [cách ắp] · `longer than` [LONG-gờ đần]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    },
    {
     "en": "plan",
     "vi": "lên kế hoạch"
    }
   ]
  },
  {
   "id": 127,
   "n": 27,
   "set": "s2",
   "part": "Friends",
   "en": "Where do you often meet each other?",
   "vi": "Các bạn thường gặp nhau ở đâu?",
   "levels": [
    {
     "k": "g",
     "label": "Quán cà phê",
     "en": "At a **coffee shop**.",
     "vi": "Ở quán cà phê."
    },
    {
     "k": "y",
     "label": "Gần chỗ làm",
     "en": "Usually at a coffee shop **near** our **offices**, **after work**.",
     "vi": "Thường ở quán cà phê gần chỗ làm, sau giờ làm."
    },
    {
     "k": "b",
     "label": "Có lý do",
     "en": "We usually meet at a **quiet** café **in the middle**, so **nobody** has to **travel far**. If we're **too busy**, we just have a **video call**. It's not the same, but it's **better than nothing**.",
     "vi": "Bọn tôi hay gặp ở một quán yên tĩnh nằm giữa đường, để không ai phải đi xa. Bận quá thì gọi video. Không giống gặp thật, nhưng còn hơn không."
    }
   ],
   "follow": "Where do you like to meet your friends?",
   "followVi": "Bạn thích gặp bạn bè ở đâu?",
   "quickRead": "`coffee shop` [CÓ-phi shop] · `near` [ni-ờ] · `offices` [Ó-phi-sịz] · `in the middle` [in đờ MÍ-đồ] · `travel far` [TRÁ-vồ phaa] · `video call` [VÍ-đi-âu col]",
   "terms": [
    {
     "en": "video call",
     "vi": "gọi video"
    }
   ]
  },
  {
   "id": 128,
   "n": 28,
   "set": "s2",
   "part": "Friends",
   "en": "Do you have a friend you have known for a long time?",
   "vi": "Bạn có người bạn nào quen lâu năm không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, my **best friend** from **school**.",
     "vi": "Có, bạn thân hồi đi học."
    },
    {
     "k": "y",
     "label": "Bao lâu",
     "en": "Yes. I have known her **for about fifteen years**. We were **classmates** in high school.",
     "vi": "Có. Tôi quen bạn ấy khoảng mười lăm năm rồi. Bọn tôi học cùng lớp hồi cấp ba."
    },
    {
     "k": "b",
     "label": "Vì sao còn thân",
     "en": "Yes, we've been friends **since** high school. We **work in** **different fields** now, so we don't meet often. But when we do, it **feels like** **no time has passed**.",
     "vi": "Có, bọn tôi là bạn từ cấp ba. Giờ mỗi người làm một ngành nên ít gặp. Nhưng mỗi lần gặp lại thấy như chưa xa nhau ngày nào."
    }
   ],
   "follow": "Who is your oldest friend?",
   "followVi": "Người bạn lâu năm nhất của bạn là ai?",
   "quickRead": "`best friend` [best phrenđ] · `known` [nâun] · `classmates` [CLÁS-mêits] · `since` [sins] · `different fields` [ĐÍ-phrần phiu-đz] · `passed` [past]",
   "terms": [
    {
     "en": "field",
     "vi": "ngành"
    }
   ]
  },
  {
   "id": 129,
   "n": 29,
   "set": "s2",
   "part": "Travelling",
   "en": "Do you like to travel?",
   "vi": "Bạn có thích đi du lịch không?",
   "levels": [
    {
     "k": "g",
     "label": "Thích",
     "en": "Yes, I **love** it.",
     "vi": "Có, tôi rất thích."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes, very much. **Travelling** helps me **relax** and **forget about work**.",
     "vi": "Có, rất thích. Đi du lịch giúp tôi thư giãn và quên chuyện công việc."
    },
    {
     "k": "b",
     "label": "Thêm cảm nghĩ",
     "en": "Yes, I do. I like **seeing** **new places** and **trying local food**. Travelling also **gives me** **fresh ideas**: after a trip, I often **come back** to work with **more energy**.",
     "vi": "Có. Tôi thích ngắm nơi mới và thử món địa phương. Đi chơi về tôi còn có thêm ý tưởng mới: sau mỗi chuyến, tôi quay lại làm việc với nhiều năng lượng hơn."
    }
   ],
   "follow": "How often do you travel?",
   "followVi": "Bạn có hay đi du lịch không?",
   "quickRead": "`travelling` [TRÁ-vồ-ling] · `relax` [ri-LÁCS] · `places` [PLÊI-sịz] · `local food` [LÂU-cồ phuđ] · `fresh ideas` [phresh ai-ĐI-ờz] · `energy` [É-nờ-gi]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 130,
   "n": 30,
   "set": "s2",
   "part": "Travelling",
   "en": "Where have you travelled to recently?",
   "vi": "Gần đây bạn đi du lịch ở đâu?",
   "levels": [
    {
     "k": "g",
     "label": "Một nơi",
     "en": "I went to **the beach**.",
     "vi": "Tôi đi biển."
    },
    {
     "k": "y",
     "label": "Kể ngắn",
     "en": "Last month I went to the beach **with my family** for **three days**. The **weather** was **great**.",
     "vi": "Tháng trước tôi đi biển với gia đình ba ngày. Thời tiết rất đẹp."
    },
    {
     "k": "b",
     "label": "Có cả công tác",
     "en": "**Recently** I had a **business trip** to meet a **client**. After the **workshop**, I **stayed** one more day to **look around** the city. It was **busy** but **worth it**.",
     "vi": "Gần đây tôi đi công tác gặp khách. Xong buổi workshop, tôi ở lại thêm một ngày để đi dạo thành phố. Bận nhưng đáng."
    }
   ],
   "follow": "Have you been anywhere nice lately?",
   "followVi": "Dạo này bạn có đi đâu hay không?",
   "quickRead": "`beach` [bich] · `weather` [QUÉ-đờ] · `recently` [RI-sần-li] · `business trip` [BÍZ-nịs trip] · `workshop` [QUỚC-shop] · `worth it` [quơth ịt]",
   "terms": [
    {
     "en": "business trip",
     "vi": "chuyến công tác"
    },
    {
     "en": "workshop",
     "vi": "buổi làm việc với khách"
    }
   ]
  },
  {
   "id": 131,
   "n": 31,
   "set": "s2",
   "part": "Travelling",
   "en": "Do you prefer domestic or international travel?",
   "vi": "Bạn thích du lịch trong nước hay nước ngoài?",
   "levels": [
    {
     "k": "g",
     "label": "Trong nước",
     "en": "**Domestic**. It's **easier**.",
     "vi": "Trong nước. Dễ hơn."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Domestic, because it's **cheaper** and I don't need to **speak English** all the time.",
     "vi": "Trong nước, vì rẻ hơn và không phải nói tiếng Anh suốt."
    },
    {
     "k": "b",
     "label": "Hai mặt",
     "en": "For short holidays, domestic: it's cheaper and **takes less time**. But I want to travel **abroad** more, because it's a **real chance** to **practise English**. **Ordering food** in English is **scary**, but fun.",
     "vi": "Nghỉ ngắn thì trong nước: rẻ hơn và đỡ mất thời gian. Nhưng tôi muốn ra nước ngoài nhiều hơn, vì đó là dịp thật để luyện tiếng Anh. Gọi món bằng tiếng Anh thì run, nhưng vui."
    }
   ],
   "follow": "Which countries do you want to visit?",
   "followVi": "Bạn muốn đi nước nào?",
   "quickRead": "`domestic` [đờ-MÉS-tic] · `easier` [I-zi-ờ] · `cheaper` [CHI-pờ] · `abroad` [ờ-BRÓĐ] · `practise` [PRÁC-tịs] · `ordering` [O-đờ-ring]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 132,
   "n": 32,
   "set": "s2",
   "part": "Travelling",
   "en": "What do you look for when you travel?",
   "vi": "Khi đi du lịch bạn tìm kiếm điều gì?",
   "levels": [
    {
     "k": "g",
     "label": "Đồ ăn ngon",
     "en": "**Good food**.",
     "vi": "Đồ ăn ngon."
    },
    {
     "k": "y",
     "label": "Hai thứ",
     "en": "Good food and a **clean**, **quiet** hotel. I want to **sleep well**.",
     "vi": "Đồ ăn ngon và khách sạn sạch sẽ, yên tĩnh. Tôi muốn ngủ ngon."
    },
    {
     "k": "b",
     "label": "Như làm requirement",
     "en": "I **plan** a trip **like a project**! First I **list** my **must-haves**: good food, a **safe area**, and **easy transport**. Then I **check reviews** **before** I **book** anything.",
     "vi": "Tôi lên kế hoạch đi chơi như làm dự án! Đầu tiên liệt kê những thứ bắt buộc phải có: đồ ăn ngon, khu vực an toàn, đi lại dễ. Rồi đọc đánh giá trước khi đặt bất cứ thứ gì."
    }
   ],
   "follow": "What's most important for you on a trip?",
   "followVi": "Đi du lịch thì với bạn cái gì quan trọng nhất?",
   "quickRead": "`clean` [clin] · `quiet` [KUAI-ợt] · `must-haves` [MẮST-hévz] · `transport` [TRÁNS-pot] · `reviews` [ri-VIUZ] · `book` [buc]",
   "terms": [
    {
     "en": "like a project",
     "vi": "như một dự án"
    },
    {
     "en": "must-have",
     "vi": "thứ bắt buộc phải có"
    },
    {
     "en": "list",
     "vi": "liệt kê"
    },
    {
     "en": "review",
     "vi": "đánh giá"
    }
   ]
  },
  {
   "id": 133,
   "n": 33,
   "set": "s2",
   "part": "Home & Accommodation",
   "en": "Do you like where you live?",
   "vi": "Bạn có thích chỗ mình đang ở không?",
   "levels": [
    {
     "k": "g",
     "label": "Thích",
     "en": "Yes, I **like** it.",
     "vi": "Có, tôi thích."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes. My **apartment** is **small**, but it's **cozy** and **close to** my office.",
     "vi": "Có. Căn hộ của tôi nhỏ nhưng ấm cúng và gần chỗ làm."
    },
    {
     "k": "b",
     "label": "Thêm góc làm việc",
     "en": "**Mostly**, yes. I live in a small apartment, but I made a **work corner** with a **good desk** and a **big monitor**. On **work-from-home days**, that corner is my **office**.",
     "vi": "Phần lớn là thích. Tôi ở một căn hộ nhỏ, nhưng tôi làm một góc làm việc có bàn tốt và màn hình to. Những ngày làm ở nhà, góc đó là văn phòng của tôi."
    }
   ],
   "follow": "Do you live in a house or an apartment?",
   "followVi": "Bạn ở nhà riêng hay căn hộ?",
   "quickRead": "`apartment` [ờ-PAAT-mần] · `cozy` [CÂU-zi] · `close to` [clâus tu] · `mostly` [MÂUST-li] · `corner` [CO-nờ] · `monitor` [MÓ-ni-tờ]",
   "terms": [
    {
     "en": "monitor",
     "vi": "màn hình"
    },
    {
     "en": "work from home",
     "vi": "làm ở nhà"
    },
    {
     "en": "work corner",
     "vi": "góc làm việc"
    }
   ]
  },
  {
   "id": 134,
   "n": 34,
   "set": "s2",
   "part": "Home & Accommodation",
   "en": "What kind of home do you want in the future?",
   "vi": "Sau này bạn muốn có ngôi nhà thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Nhà to hơn",
     "en": "A **bigger** home.",
     "vi": "Một ngôi nhà rộng hơn."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "A bigger home **with a small garden**, so I can **grow** some **plants**.",
     "vi": "Nhà rộng hơn có một khoảnh vườn nhỏ để trồng ít cây."
    },
    {
     "k": "b",
     "label": "Như bản yêu cầu",
     "en": "My **requirements** are **simple**: **two bedrooms**, **lots of light**, and a **real home office**. **Ideally**, it's near a **park**, so I can **walk** after work.",
     "vi": "Yêu cầu của tôi đơn giản: hai phòng ngủ, nhiều ánh sáng, và một phòng làm việc đàng hoàng. Lý tưởng là gần công viên để tan làm đi bộ."
    }
   ],
   "follow": "What's your dream home like?",
   "followVi": "Ngôi nhà mơ ước của bạn thế nào?",
   "quickRead": "`bigger` [BÍ-gờ] · `garden` [GAA-đần] · `plants` [plants] · `bedrooms` [BÉĐ-rumz] · `ideally` [ai-ĐI-ờ-li] · `home office` [hâum Ó-phịs]",
   "terms": [
    {
     "en": "requirements",
     "vi": "yêu cầu"
    },
    {
     "en": "home office",
     "vi": "phòng làm việc ở nhà"
    }
   ]
  },
  {
   "id": 135,
   "n": 35,
   "set": "s2",
   "part": "Hometown",
   "en": "Where is your hometown?",
   "vi": "Quê bạn ở đâu?",
   "levels": [
    {
     "k": "g",
     "label": "Tên quê",
     "en": "My hometown is **Quang Ngai**.",
     "vi": "Quê tôi ở Quảng Ngãi."
    },
    {
     "k": "y",
     "label": "Ở đâu, có gì",
     "en": "It's Quang Ngai, in **Central Vietnam**. It's **famous for** **Ly Son Island** and its **garlic**.",
     "vi": "Ở Quảng Ngãi, miền Trung Việt Nam. Nổi tiếng với đảo Lý Sơn và tỏi Lý Sơn."
    },
    {
     "k": "b",
     "label": "Kể thêm",
     "en": "I'm from Quang Ngai, in Central Vietnam. It's famous for Ly Son Island, **beautiful beaches**, and **simple food** like **don**, a **small river clam soup**. It's **quieter than** the city where I work now, so I **go back** to **recharge**.",
     "vi": "Tôi quê Quảng Ngãi, miền Trung. Ở đó nổi tiếng với đảo Lý Sơn, biển đẹp, và những món dân dã như don, một món canh hến nhỏ của sông. Quê yên tĩnh hơn thành phố tôi đang làm việc, nên tôi về quê để nạp lại năng lượng."
    }
   ],
   "follow": "Where are you from?",
   "followVi": "Bạn quê ở đâu?",
   "quickRead": "`Central` [SÉN-trồ] · `famous for` [PHÊI-mợs pho] · `garlic` [GAA-lic] · `beaches` [BI-chịz] · `clam` [clám] · `recharge` [ri-CHAAJ]",
   "terms": [
    {
     "en": "recharge",
     "vi": "nạp lại năng lượng"
    }
   ]
  },
  {
   "id": 136,
   "n": 36,
   "set": "s2",
   "part": "Hometown",
   "en": "Do you want to live in your hometown in the future?",
   "vi": "Sau này bạn có muốn sống ở quê không?",
   "levels": [
    {
     "k": "g",
     "label": "Có thể",
     "en": "**Maybe**, **when I'm older**.",
     "vi": "Có thể, khi tôi lớn tuổi hơn."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Not now. There are **more jobs** in the city. But maybe **later**, **near** my **parents**.",
     "vi": "Bây giờ thì chưa. Ở thành phố nhiều việc hơn. Nhưng sau này có thể, để gần bố mẹ."
    },
    {
     "k": "b",
     "label": "Làm từ xa",
     "en": "**Maybe one day**. Now **remote work** is **more common**, so I could **work from** my hometown and **visit** the office **once a month**. That would be **the best of both worlds**.",
     "vi": "Có thể một ngày nào đó. Giờ làm từ xa phổ biến hơn, nên tôi có thể làm ở quê và lên văn phòng mỗi tháng một lần. Như vậy là vẹn cả đôi đường."
    }
   ],
   "follow": "Would you go back to your hometown?",
   "followVi": "Bạn có muốn về quê sống không?",
   "quickRead": "`maybe` [MÊI-bi] · `parents` [PE-rần-ts] · `remote work` [ri-MÂUT quớc] · `common` [CÓ-mần] · `once a month` [quăns ờ mănth] · `both worlds` [bâuth quơ-đz]",
   "terms": [
    {
     "en": "remote work",
     "vi": "làm việc từ xa"
    }
   ]
  },
  {
   "id": 137,
   "n": 37,
   "set": "s2",
   "part": "The area you live in",
   "en": "Do you like the area you live in?",
   "vi": "Bạn có thích khu mình đang ở không?",
   "levels": [
    {
     "k": "g",
     "label": "Thích",
     "en": "Yes, it's **convenient**.",
     "vi": "Có, tiện lắm."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes. There are **many shops** and **cafés**, and it's **close to** my office.",
     "vi": "Có. Có nhiều cửa hàng, quán cà phê, lại gần chỗ làm."
    },
    {
     "k": "b",
     "label": "Hai mặt",
     "en": "**Overall**, yes. **Everything** I need is **within walking distance**: a **market**, a **gym**, and some **quiet** cafés where I can **work**. The **only problem** is the **traffic** **at rush hour**.",
     "vi": "Nhìn chung là thích. Mọi thứ tôi cần đều đi bộ tới được: chợ, phòng gym, vài quán cà phê yên tĩnh để làm việc. Chỉ có điều là giờ cao điểm thì kẹt xe."
    }
   ],
   "follow": "What's your neighborhood like?",
   "followVi": "Khu nhà bạn thế nào?",
   "quickRead": "`convenient` [cờn-VI-ni-ần] · `overall` [âu-vờ-ROL] · `within walking distance` [quí-đin QUÓ-king ĐÍS-tầns] · `traffic` [TRÁ-phic] · `rush hour` [rắsh ao-ờ] · `neighborhood` [NÊI-bờ-huđ]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 138,
   "n": 38,
   "set": "s2",
   "part": "The area you live in",
   "en": "What would you change about the area you live in?",
   "vi": "Bạn muốn thay đổi gì ở khu mình ở?",
   "levels": [
    {
     "k": "g",
     "label": "Thêm cây",
     "en": "**More trees**.",
     "vi": "Thêm cây xanh."
    },
    {
     "k": "y",
     "label": "Hai điều",
     "en": "I want **more trees** and **less noise**. It's **too loud** at night.",
     "vi": "Tôi muốn nhiều cây hơn và bớt ồn. Buổi tối ồn quá."
    },
    {
     "k": "b",
     "label": "Như đề xuất cải tiến",
     "en": "If I could **make a change request**, I'd ask for a **small park** and **better sidewalks**. **Right now**, it's **hard** to walk **safely**, so people **use** their **motorbikes** even for short trips.",
     "vi": "Nếu được gửi một \"yêu cầu thay đổi\", tôi sẽ xin một công viên nhỏ và vỉa hè tốt hơn. Bây giờ đi bộ khó an toàn, nên đi gần người ta cũng dùng xe máy."
    }
   ],
   "follow": "Is there anything you'd change about your area?",
   "followVi": "Bạn có muốn đổi gì ở khu mình không?",
   "quickRead": "`trees` [triz] · `noise` [noiz] · `loud` [lauđ] · `change request` [chêinj ri-QUÉST] · `sidewalks` [SAIĐ-quoks] · `motorbikes` [MÂU-tờ-baiks]",
   "terms": [
    {
     "en": "change request",
     "vi": "yêu cầu thay đổi"
    }
   ]
  },
  {
   "id": 139,
   "n": 39,
   "set": "s2",
   "part": "Lost and Found",
   "en": "Have you ever lost your keys?",
   "vi": "Bạn đã bao giờ làm mất chìa khóa chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **once**.",
     "vi": "Có, một lần."
    },
    {
     "k": "y",
     "label": "Kể ngắn",
     "en": "Yes. I **left** them **in the office** and **couldn't get into** my apartment.",
     "vi": "Có. Tôi để quên ở văn phòng và không vào được nhà."
    },
    {
     "k": "b",
     "label": "Bài học",
     "en": "Yes, **more than once**! The worst time, I had to **wait outside** for an hour. Now I **keep a spare key** at my friend's place and **always check** my bag **before** I **leave**.",
     "vi": "Có, hơn một lần! Lần tệ nhất tôi phải đứng chờ ngoài cửa một tiếng. Giờ tôi gửi một chìa dự phòng ở nhà bạn và luôn kiểm tra túi trước khi ra khỏi nhà."
    }
   ],
   "follow": "Do you often lose things?",
   "followVi": "Bạn có hay làm mất đồ không?",
   "quickRead": "`once` [quăns] · `left` [left] · `couldn't` [CÚ-đần] · `outside` [aut-SAIĐ] · `spare key` [spe-ờ ki] · `leave` [liv]",
   "terms": [
    {
     "en": "spare",
     "vi": "dự phòng"
    }
   ]
  },
  {
   "id": 140,
   "n": 40,
   "set": "s2",
   "part": "Lost and Found",
   "en": "Will you post on social media if you lose your item?",
   "vi": "Mất đồ thì bạn có đăng lên mạng xã hội không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **maybe**.",
     "vi": "Có, có thể."
    },
    {
     "k": "y",
     "label": "Tùy đồ",
     "en": "Yes, **if** it's **important**, like my **wallet** or **ID card**.",
     "vi": "Có, nếu là đồ quan trọng như ví hay căn cước."
    },
    {
     "k": "b",
     "label": "Cẩn thận",
     "en": "Yes, **local groups** can **help** a lot. But I'm **careful**: I don't **post** my **phone number** or **address** **in public**. I ask people to **send me a message** instead.",
     "vi": "Có, mấy nhóm khu vực giúp được nhiều. Nhưng tôi cẩn thận: tôi không đăng số điện thoại hay địa chỉ công khai, mà nhờ mọi người nhắn tin riêng."
    }
   ],
   "follow": "Have you ever found something through social media?",
   "followVi": "Bạn đã bao giờ tìm lại đồ nhờ mạng xã hội chưa?",
   "quickRead": "`social media` [SÂU-shồ MI-đi-ờ] · `wallet` [QUÓ-lịt] · `ID card` [ai-ĐI caađ] · `careful` [KE-ờ-phồ] · `address` [ờ-ĐRÉS] · `in public` [in PẮB-lic]",
   "terms": [
    {
     "en": "in public",
     "vi": "công khai"
    },
    {
     "en": "personal data",
     "vi": "dữ liệu cá nhân"
    }
   ]
  },
  {
   "id": 141,
   "n": 41,
   "set": "s2",
   "part": "Lost and Found",
   "en": "Have you ever lost things?",
   "vi": "Bạn đã bao giờ làm mất đồ chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **small things**.",
     "vi": "Có, đồ lặt vặt."
    },
    {
     "k": "y",
     "label": "Ví dụ",
     "en": "Yes. I **often lose** my **earphones** and my **charger**.",
     "vi": "Có. Tôi hay làm mất tai nghe với sạc."
    },
    {
     "k": "b",
     "label": "Cả \"mất\" ở chỗ làm",
     "en": "Yes, small things like **chargers** and **pens**. But the worst was **losing** a **document** I **didn't save**. Now I **save** everything **in the cloud**, and I **use version history**.",
     "vi": "Có, đồ nhỏ như sạc, bút. Nhưng tệ nhất là mất một tài liệu chưa lưu. Giờ tôi lưu mọi thứ lên đám mây và dùng lịch sử phiên bản."
    }
   ],
   "follow": "What did you lose last time?",
   "followVi": "Lần gần nhất bạn mất gì?",
   "quickRead": "`earphones` [I-ờ-phâunz] · `charger` [CHAA-giờ] · `document` [ĐÓ-kiu-mần] · `save` [sêiv] · `cloud` [clauđ] · `version history` [VƠ-shần HÍS-tờ-ri]",
   "terms": [
    {
     "en": "save",
     "vi": "lưu"
    },
    {
     "en": "in the cloud",
     "vi": "trên đám mây"
    },
    {
     "en": "version history",
     "vi": "lịch sử phiên bản"
    }
   ]
  },
  {
   "id": 142,
   "n": 42,
   "set": "s2",
   "part": "Lost and Found",
   "en": "Do you report to the police when finding something lost by others? Why?",
   "vi": "Nhặt được đồ của người khác bạn có báo công an không? Vì sao?",
   "levels": [
    {
     "k": "g",
     "label": "Tùy",
     "en": "**It depends** on the **item**.",
     "vi": "Tùy món đồ."
    },
    {
     "k": "y",
     "label": "Đồ quý thì báo",
     "en": "Yes, if it's **valuable**, like a **wallet**. The police can **find the owner**.",
     "vi": "Có, nếu là đồ có giá trị như ví. Công an tìm được chủ."
    },
    {
     "k": "b",
     "label": "Cách làm",
     "en": "For **valuable** things, yes, because the police can **check** the **ID** and **contact the owner**. For small things, I **give** them to the **security guard** or the **shop staff** **nearby**. It's **faster**.",
     "vi": "Đồ có giá trị thì có, vì công an xem được giấy tờ và liên hệ chủ. Đồ nhỏ thì tôi đưa bảo vệ hoặc nhân viên cửa hàng gần đó. Nhanh hơn."
    }
   ],
   "follow": "What would you do in that case?",
   "followVi": "Gặp trường hợp đó bạn sẽ làm gì?",
   "quickRead": "`item` [AI-tầm] · `valuable` [VÁ-liu-ờ-bồ] · `owner` [ÂU-nờ] · `contact` [CÓN-tact] · `security guard` [si-KIU-rị-ti gaađ] · `staff` [stáf]",
   "terms": [
    {
     "en": "contact",
     "vi": "liên hệ"
    },
    {
     "en": "staff",
     "vi": "nhân viên"
    }
   ]
  },
  {
   "id": 143,
   "n": 43,
   "set": "s2",
   "part": "Lost and Found",
   "en": "What will you do if you find something lost by others?",
   "vi": "Nếu nhặt được đồ của người khác bạn sẽ làm gì?",
   "levels": [
    {
     "k": "g",
     "label": "Tìm chủ",
     "en": "I **try to find** the **owner**.",
     "vi": "Tôi cố tìm chủ."
    },
    {
     "k": "y",
     "label": "Hai bước",
     "en": "I **wait** there **for a while**. If nobody **comes back**, I give it to the **staff**.",
     "vi": "Tôi đợi ở đó một lúc. Không ai quay lại thì tôi đưa cho nhân viên."
    },
    {
     "k": "b",
     "label": "Chuyện ở văn phòng",
     "en": "Last month I found a **laptop charger** in our **meeting room**. I **posted** a **quick message** in the **team chat**, and the owner **came** **in five minutes**. Easy!",
     "vi": "Tháng trước tôi nhặt được cục sạc laptop trong phòng họp. Tôi nhắn nhanh lên nhóm chat của team, năm phút sau chủ đến lấy. Dễ!"
    }
   ],
   "follow": "Have you ever found something and returned it?",
   "followVi": "Bạn đã bao giờ nhặt được đồ và trả lại chưa?",
   "quickRead": "`owner` [ÂU-nờ] · `for a while` [pho ờ quai-ồ] · `comes back` [cắmz bác] · `meeting room` [MI-ting rum] · `posted` [PÂUS-tịđ] · `team chat` [tim chát]",
   "terms": [
    {
     "en": "meeting room",
     "vi": "phòng họp"
    },
    {
     "en": "team chat",
     "vi": "nhóm chat của team"
    }
   ]
  },
  {
   "id": 144,
   "n": 44,
   "set": "s2",
   "part": "Collecting things",
   "en": "Where do you usually keep things you need?",
   "vi": "Bạn thường cất đồ cần dùng ở đâu?",
   "levels": [
    {
     "k": "g",
     "label": "Trong túi",
     "en": "In my **bag**.",
     "vi": "Trong túi."
    },
    {
     "k": "y",
     "label": "Có chỗ cố định",
     "en": "In my bag and in a **drawer** at my desk. I always put things **in the same place**.",
     "vi": "Trong túi và ngăn kéo bàn làm việc. Tôi luôn để đồ ở cùng một chỗ."
    },
    {
     "k": "b",
     "label": "Cả đồ số",
     "en": "**Physical** things go in **one drawer**, so I don't **waste time** **looking for** them. **Digital** things are **the same**: I keep **one folder** for each **project** and **name** files **clearly**.",
     "vi": "Đồ thật thì để chung một ngăn kéo, để khỏi mất thời gian tìm. Đồ số cũng vậy: mỗi dự án một thư mục, đặt tên file rõ ràng."
    }
   ],
   "follow": "Are you an organized person?",
   "followVi": "Bạn có phải người ngăn nắp không?",
   "quickRead": "`drawer` [ĐRO-ờ] · `same place` [sêim plêis] · `physical` [PHÍ-zi-cồ] · `digital` [ĐÍ-gi-tồ] · `folder` [PHÂUL-đờ] · `clearly` [CLI-ờ-li]",
   "terms": [
    {
     "en": "folder",
     "vi": "thư mục"
    },
    {
     "en": "digital",
     "vi": "số"
    },
    {
     "en": "name files",
     "vi": "đặt tên file"
    }
   ]
  },
  {
   "id": 145,
   "n": 45,
   "set": "s2",
   "part": "Collecting things",
   "en": "Would you keep old things for a long time? Why?",
   "vi": "Bạn có giữ đồ cũ lâu không? Vì sao?",
   "levels": [
    {
     "k": "g",
     "label": "Không nhiều",
     "en": "Not **many**.",
     "vi": "Không nhiều."
    },
    {
     "k": "y",
     "label": "Giữ đồ có kỷ niệm",
     "en": "Only things with **memories**, like **old photos** and **letters**.",
     "vi": "Chỉ những thứ có kỷ niệm, như ảnh cũ và thư."
    },
    {
     "k": "b",
     "label": "Giữ gì, bỏ gì",
     "en": "I keep things that **mean something**, like **photos** from **school**. Other things, I **give away**. My **rule** is simple: if I **haven't used** it **in a year**, I don't need it.",
     "vi": "Tôi giữ những thứ có ý nghĩa, như ảnh hồi đi học. Thứ khác thì tôi cho đi. Quy tắc của tôi đơn giản: một năm không dùng tới là không cần."
    }
   ],
   "follow": "Do you keep a lot of old things?",
   "followVi": "Bạn có giữ nhiều đồ cũ không?",
   "quickRead": "`memories` [MÉ-mờ-riz] · `photos` [PHÂU-tâuz] · `letters` [LÉ-tờz] · `mean something` [min SẮM-thing] · `give away` [ghiv ờ-QUÊI] · `rule` [rul]",
   "terms": [
    {
     "en": "rule",
     "vi": "quy tắc"
    }
   ]
  },
  {
   "id": 146,
   "n": 46,
   "set": "s2",
   "part": "Collecting things",
   "en": "Have you ever collected anything as a hobby?",
   "vi": "Bạn đã bao giờ sưu tầm thứ gì làm sở thích chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Hồi nhỏ",
     "en": "Yes, **stamps**, when I was a child.",
     "vi": "Có, tem, hồi nhỏ."
    },
    {
     "k": "y",
     "label": "Bây giờ",
     "en": "When I was a child, I collected **stickers**. Now I don't collect anything.",
     "vi": "Hồi nhỏ tôi sưu tầm hình dán. Giờ thì không sưu tầm gì."
    },
    {
     "k": "b",
     "label": "Sưu tầm kiểu mới",
     "en": "Not really, but I **collect** **useful English phrases**! I **save** them in my app, and I **use** them in meetings. **It's my** **favourite** **collection** **right now**.",
     "vi": "Không hẳn, nhưng tôi sưu tầm cụm tiếng Anh hay! Tôi lưu vào app và dùng trong cuộc họp. Đó là bộ sưu tầm tôi thích nhất bây giờ."
    }
   ],
   "follow": "Do you collect anything?",
   "followVi": "Bạn có sưu tầm gì không?",
   "quickRead": "`stamps` [stamps] · `stickers` [STÍ-kờz] · `collect` [cờ-LÉCT] · `phrases` [PHRÊI-zịz] · `favourite` [PHÊI-vờ-rịt] · `collection` [cờ-LÉC-shần]",
   "terms": [
    {
     "en": "phrase",
     "vi": "cụm từ"
    }
   ]
  },
  {
   "id": 147,
   "n": 47,
   "set": "s2",
   "part": "Collecting things",
   "en": "Do you have a lot of possessions?",
   "vi": "Bạn có nhiều đồ đạc không?",
   "levels": [
    {
     "k": "g",
     "label": "Không nhiều",
     "en": "No, **not a lot**.",
     "vi": "Không, không nhiều."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Not many. My apartment is **small**, so I only **buy** what I **need**.",
     "vi": "Không nhiều. Căn hộ nhỏ nên tôi chỉ mua cái cần."
    },
    {
     "k": "b",
     "label": "Lối sống",
     "en": "Not really. I try to **keep it simple**: fewer things, **less cleaning**, **less stress**. **Most** of my **important** things are **digital** anyway: photos, documents, books.",
     "vi": "Không hẳn. Tôi cố sống đơn giản: ít đồ, ít dọn, ít mệt. Mà phần lớn đồ quan trọng của tôi là đồ số: ảnh, tài liệu, sách."
    }
   ],
   "follow": "Do you like buying things?",
   "followVi": "Bạn có thích mua sắm không?",
   "quickRead": "`possessions` [pờ-ZÉ-shần-z] · `not a lot` [not ờ lot] · `need` [niđ] · `simple` [SÍM-pồ] · `stress` [stres] · `digital` [ĐÍ-gi-tồ]",
   "terms": [
    {
     "en": "keep it simple",
     "vi": "giữ cho đơn giản"
    }
   ]
  },
  {
   "id": 148,
   "n": 48,
   "set": "s2",
   "part": "Politeness",
   "en": "What did you do to show your politeness as a child?",
   "vi": "Hồi nhỏ bạn thể hiện sự lễ phép thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Chào người lớn",
     "en": "I **said hello** to **older people**.",
     "vi": "Tôi chào người lớn."
    },
    {
     "k": "y",
     "label": "Thêm ví dụ",
     "en": "I **greeted** older people and **used** both hands to **give** or **take** things.",
     "vi": "Tôi chào người lớn và đưa, nhận đồ bằng hai tay."
    },
    {
     "k": "b",
     "label": "Văn hóa",
     "en": "In Vietnam, children **learn** to **greet** older people **first** and **say thank you** **with both hands**. I also **waited** for my **grandparents** to **start eating** **before** I ate.",
     "vi": "Ở Việt Nam, trẻ con được dạy chào người lớn trước và cảm ơn bằng hai tay. Tôi cũng đợi ông bà cầm đũa trước rồi mới ăn."
    }
   ],
   "follow": "How do children show politeness in your country?",
   "followVi": "Ở nước bạn trẻ con thể hiện sự lễ phép thế nào?",
   "quickRead": "`said hello` [séđ hê-LÂU] · `older people` [ÂUL-đờ PI-pồ] · `greeted` [GRI-tịđ] · `both hands` [bâuth hénđz] · `grandparents` [GRÉN-pe-rần-ts] · `before` [bi-PHO]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 149,
   "n": 49,
   "set": "s2",
   "part": "Politeness",
   "en": "On what occasions should we be polite?",
   "vi": "Khi nào chúng ta nên lịch sự?",
   "levels": [
    {
     "k": "g",
     "label": "Lúc nào cũng nên",
     "en": "**All the time**.",
     "vi": "Lúc nào cũng nên."
    },
    {
     "k": "y",
     "label": "Nhất là",
     "en": "All the time, **especially** with **older people** and **customers**.",
     "vi": "Lúc nào cũng nên, nhất là với người lớn tuổi và khách hàng."
    },
    {
     "k": "b",
     "label": "Ở chỗ làm",
     "en": "**Always**, but **especially** when we **disagree**. In meetings, I say '**Could we look at** this **another way**?' **instead of** 'That's wrong.' The **message** is the same, but people **listen better**.",
     "vi": "Luôn luôn, nhưng nhất là khi không đồng ý với nhau. Trong cuộc họp, tôi nói \"Mình thử nhìn vấn đề này theo cách khác được không?\" thay vì \"Sai rồi\". Ý vẫn vậy, nhưng người ta chịu nghe hơn."
    }
   ],
   "follow": "When is it hard for you to stay polite?",
   "followVi": "Lúc nào thì bạn khó giữ lịch sự?",
   "quickRead": "`all the time` [ol đờ taim] · `customers` [CẮS-tờ-mờz] · `disagree` [đis-ờ-GRI] · `another way` [ờ-NẮ-đờ quêi] · `instead of` [in-STÉĐ ợv] · `message` [MÉ-sịj]",
   "terms": [
    {
     "en": "disagree",
     "vi": "không đồng ý"
    }
   ]
  },
  {
   "id": 150,
   "n": 50,
   "set": "s2",
   "part": "Politeness",
   "en": "Do you think being polite is very important?",
   "vi": "Bạn có nghĩ lịch sự là rất quan trọng không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, very important.",
     "vi": "Có, rất quan trọng."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes. When you are **polite**, people **feel respected** and **want to help** you.",
     "vi": "Có. Khi mình lịch sự, người khác thấy được tôn trọng và muốn giúp mình."
    },
    {
     "k": "b",
     "label": "Trong công việc",
     "en": "Yes, **especially** at work. A **polite** **email** gets a **faster reply**. When I ask the **dev team** for help, I write '**Could you** **please** check this **when you have time**?' and they're **happy to help**.",
     "vi": "Có, nhất là trong công việc. Email lịch sự được trả lời nhanh hơn. Khi nhờ đội lập trình, tôi viết \"Khi nào rảnh anh/chị xem giúp em cái này được không?\" và họ vui vẻ giúp."
    }
   ],
   "follow": "Do you think people are less polite online?",
   "followVi": "Bạn có nghĩ trên mạng người ta kém lịch sự hơn không?",
   "quickRead": "`polite` [pờ-LAIT] · `respected` [ris-PÉC-tịđ] · `reply` [ri-PLAI] · `could you` [CÚ-đgiu] · `please` [pliz] · `when you have time` [quen diu hév taim]",
   "terms": [
    {
     "en": "reply",
     "vi": "phản hồi"
    }
   ]
  },
  {
   "id": 151,
   "n": 51,
   "set": "s2",
   "part": "Politeness",
   "en": "How did you learn to be polite as a child?",
   "vi": "Hồi nhỏ bạn học lễ phép thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Từ bố mẹ",
     "en": "From my **parents**.",
     "vi": "Từ bố mẹ."
    },
    {
     "k": "y",
     "label": "Hai nguồn",
     "en": "From my parents **at home** and my **teachers** **at school**.",
     "vi": "Từ bố mẹ ở nhà và thầy cô ở trường."
    },
    {
     "k": "b",
     "label": "Học bằng cách nhìn",
     "en": "**Mostly** by **watching** my parents. They **always** said **thank you** and **sorry**, even to **children**. I **didn't** **notice** it then, but now I **do the same** with my **team**.",
     "vi": "Chủ yếu là nhìn bố mẹ. Bố mẹ lúc nào cũng nói cảm ơn và xin lỗi, kể cả với trẻ con. Hồi đó tôi không để ý, nhưng giờ tôi cũng làm vậy với team của mình."
    }
   ],
   "follow": "Who taught you good manners?",
   "followVi": "Ai dạy bạn cách cư xử?",
   "quickRead": "`parents` [PE-rần-ts] · `teachers` [TI-chờz] · `watching` [QUÓ-ching] · `sorry` [SO-ri] · `notice` [NÂU-tịs] · `manners` [MÉ-nờz]",
   "terms": []
  },
  {
   "id": 152,
   "n": 52,
   "set": "s2",
   "part": "Secondary School",
   "en": "Is there anything you miss about your secondary school?",
   "vi": "Bạn có nhớ gì về thời cấp hai, cấp ba không?",
   "levels": [
    {
     "k": "g",
     "label": "Bạn bè",
     "en": "I **miss** my **friends**.",
     "vi": "Tôi nhớ bạn bè."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "I miss my friends and the **free time**. **Life** was **simple** then.",
     "vi": "Tôi nhớ bạn bè và thời gian rảnh. Hồi đó cuộc sống đơn giản."
    },
    {
     "k": "b",
     "label": "So với bây giờ",
     "en": "I miss **having** a **clear schedule**: the **bell** rang, and I **knew** what to do next. Now my **calendar** **changes** every hour. I also miss **eating snacks** with friends after class.",
     "vi": "Tôi nhớ cái lịch rõ ràng: chuông reo là biết làm gì tiếp. Giờ lịch làm việc của tôi thay đổi từng giờ. Tôi cũng nhớ cảnh ăn vặt với bạn sau giờ học."
    }
   ],
   "follow": "What do you miss about school?",
   "followVi": "Bạn nhớ gì về thời đi học?",
   "quickRead": "`miss` [mis] · `free time` [phri taim] · `simple` [SÍM-pồ] · `schedule` [SKÉ-giu-ồ] · `calendar` [CÁ-lần-đờ] · `snacks` [snácks]",
   "terms": [
    {
     "en": "schedule",
     "vi": "lịch"
    },
    {
     "en": "calendar",
     "vi": "lịch làm việc"
    }
   ]
  },
  {
   "id": 153,
   "n": 53,
   "set": "s2",
   "part": "Secondary School",
   "en": "What was your favourite subject at secondary school?",
   "vi": "Hồi đi học bạn thích môn nào nhất?",
   "levels": [
    {
     "k": "g",
     "label": "Toán",
     "en": "**Maths**.",
     "vi": "Toán."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Maths, because I liked **solving problems** **step by step**.",
     "vi": "Toán, vì tôi thích giải bài từng bước một."
    },
    {
     "k": "b",
     "label": "Nối với nghề",
     "en": "Maths. I loved **finding** the **logic** behind a problem. **Funny enough**, I still do that every day as a BA: I **break down** a **process** and **find** the **rules**.",
     "vi": "Toán. Tôi thích tìm ra logic đằng sau một bài toán. Buồn cười là giờ làm BA ngày nào tôi cũng làm vậy: chia nhỏ một quy trình và tìm ra các quy tắc."
    }
   ],
   "follow": "What was your favourite subject?",
   "followVi": "Bạn thích môn nào nhất?",
   "quickRead": "`maths` [máths] · `solving` [SÓL-ving] · `step by step` [step bai step] · `logic` [LÓ-gic] · `break down` [brêik đaun] · `process` [PRÂU-ses]",
   "terms": [
    {
     "en": "break down",
     "vi": "phân rã"
    },
    {
     "en": "process",
     "vi": "quy trình"
    },
    {
     "en": "business rule",
     "vi": "quy tắc nghiệp vụ"
    }
   ]
  },
  {
   "id": 154,
   "n": 54,
   "set": "s2",
   "part": "Secondary School",
   "en": "Were there any subjects that you found difficult at secondary school?",
   "vi": "Hồi đi học có môn nào bạn thấy khó không?",
   "levels": [
    {
     "k": "g",
     "label": "Tiếng Anh",
     "en": "Yes, **English**.",
     "vi": "Có, tiếng Anh."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "English. I could **read** a little, but I was **afraid** to **speak**.",
     "vi": "Tiếng Anh. Tôi đọc được chút ít, nhưng sợ nói."
    },
    {
     "k": "b",
     "label": "Bây giờ khác",
     "en": "English was the **hardest** for me. We **studied grammar** a lot but **rarely spoke**. Now I'm **learning** it again **in a different way**: I **practise speaking** about **my own work**, and it **makes more sense**.",
     "vi": "Tiếng Anh là môn khó nhất với tôi. Hồi đó học ngữ pháp nhiều mà hiếm khi được nói. Giờ tôi học lại theo cách khác: luyện nói về chính công việc của mình, và thấy dễ hiểu hơn hẳn."
    }
   ],
   "follow": "Which subject was hard for you?",
   "followVi": "Môn nào khó với bạn?",
   "quickRead": "`English` [ÍNG-glish] · `afraid` [ờ-PHRÊIĐ] · `hardest` [HAA-địst] · `grammar` [GRÁ-mờ] · `practise` [PRÁC-tịs] · `makes sense` [mêiks sens]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 155,
   "n": 55,
   "set": "s2",
   "part": "Secondary School",
   "en": "Do you remember your first day at secondary school?",
   "vi": "Bạn còn nhớ ngày đầu tiên vào cấp hai không?",
   "levels": [
    {
     "k": "g",
     "label": "Có, hơi sợ",
     "en": "Yes. I was **nervous**.",
     "vi": "Có. Tôi đã rất hồi hộp."
    },
    {
     "k": "y",
     "label": "Kể ngắn",
     "en": "Yes. I didn't **know anyone**, so I **sat alone**. But after **lunch**, I **made** a new **friend**.",
     "vi": "Có. Tôi không quen ai nên ngồi một mình. Nhưng sau bữa trưa thì có thêm một người bạn mới."
    },
    {
     "k": "b",
     "label": "Giống ngày đầu đi làm",
     "en": "Yes, **a little**. The school was **big**, and I **got lost**. It **felt like** my **first day** at a new **job**: new people, new **rules**, and **too many names** to remember!",
     "vi": "Nhớ chút chút. Trường to, tôi bị lạc. Cảm giác giống ngày đầu đi làm chỗ mới: người mới, quy định mới, và quá nhiều tên phải nhớ!"
    }
   ],
   "follow": "How did you feel on your first day?",
   "followVi": "Ngày đầu tiên bạn thấy thế nào?",
   "quickRead": "`nervous` [NƠ-vợs] · `anyone` [É-ni-quăn] · `alone` [ờ-LÂUN] · `got lost` [got lost] · `first day` [phơst đêi] · `rules` [rulz]",
   "terms": [
    {
     "en": "first day at a new job",
     "vi": "ngày đầu đi làm"
    }
   ]
  },
  {
   "id": 156,
   "n": 56,
   "set": "s2",
   "part": "Paper",
   "en": "Do you carry paper and pens with you when you go out?",
   "vi": "Ra ngoài bạn có mang giấy bút không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, a **small notebook**.",
     "vi": "Có, một cuốn sổ nhỏ."
    },
    {
     "k": "y",
     "label": "Vì sao",
     "en": "Yes, I always **take** a **notebook** to **meetings**. **Writing** helps me **remember**.",
     "vi": "Có, tôi luôn mang sổ vào họp. Viết tay giúp tôi nhớ."
    },
    {
     "k": "b",
     "label": "Giấy và máy",
     "en": "Yes, a notebook and a pen. In **client meetings**, **typing** can **look rude**, so I **take notes** **by hand**. **Later**, I **type** the **key points** into our **tool**.",
     "vi": "Có, một cuốn sổ và cây bút. Họp với khách mà gõ máy thì trông bất lịch sự, nên tôi ghi tay. Sau đó tôi gõ ý chính vào công cụ của team."
    }
   ],
   "follow": "Do you take notes on paper or on your phone?",
   "followVi": "Bạn ghi chép trên giấy hay trên điện thoại?",
   "quickRead": "`notebook` [NÂUT-buc] · `meetings` [MI-tingz] · `remember` [ri-MÉM-bờ] · `typing` [TAI-ping] · `rude` [ruđ] · `key points` [ki points]",
   "terms": [
    {
     "en": "take notes",
     "vi": "ghi chép"
    },
    {
     "en": "key points",
     "vi": "ý chính"
    }
   ]
  },
  {
   "id": 157,
   "n": 57,
   "set": "s2",
   "part": "Paper",
   "en": "Do people still keep handwritten letters today?",
   "vi": "Ngày nay người ta còn giữ thư viết tay không?",
   "levels": [
    {
     "k": "g",
     "label": "Ít",
     "en": "Not **many** people.",
     "vi": "Không nhiều người."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Not many. People **send messages** now. It's **faster**.",
     "vi": "Không nhiều. Giờ người ta nhắn tin. Nhanh hơn."
    },
    {
     "k": "b",
     "label": "Vẫn có giá trị",
     "en": "**Fewer** people do, but **some** still **keep** **old letters** from their **family**. A **handwritten** letter **feels** more **personal**, because **someone** **spent time** on it.",
     "vi": "Ít người hơn, nhưng vẫn có người giữ thư cũ của gia đình. Thư viết tay có cảm giác gần gũi hơn, vì ai đó đã bỏ thời gian ra viết."
    }
   ],
   "follow": "Do you keep any old letters?",
   "followVi": "Bạn có giữ lá thư cũ nào không?",
   "quickRead": "`handwritten` [HÉNĐ-ri-tần] · `letters` [LÉ-tờz] · `messages` [MÉ-sị-dịz] · `fewer` [PHIU-ờ] · `personal` [PƠ-sờ-nồ] · `spent time` [spent taim]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 158,
   "n": 58,
   "set": "s2",
   "part": "Paper",
   "en": "Do you still write physical letters?",
   "vi": "Bạn còn viết thư tay không?",
   "levels": [
    {
     "k": "g",
     "label": "Không",
     "en": "No, I **don't**.",
     "vi": "Không."
    },
    {
     "k": "y",
     "label": "Chỉ thiệp",
     "en": "Not letters, but I **write cards** **for birthdays** and **Tết**.",
     "vi": "Không viết thư, nhưng tôi viết thiệp sinh nhật và thiệp Tết."
    },
    {
     "k": "b",
     "label": "Cả ở chỗ làm",
     "en": "**Rarely**. I write **emails** all day, so I don't write letters. But when a **colleague** **leaves** the company, our team writes a **goodbye card**. **Everyone** **adds** a few **lines**.",
     "vi": "Hiếm khi. Cả ngày tôi viết email nên không viết thư. Nhưng khi có đồng nghiệp nghỉ việc, cả team viết thiệp chia tay, mỗi người viết vài dòng."
    }
   ],
   "follow": "When did you last write something by hand?",
   "followVi": "Lần cuối bạn viết tay là khi nào?",
   "quickRead": "`physical` [PHÍ-zi-cồ] · `cards` [caađz] · `birthdays` [BƠTH-đêiz] · `colleague` [CÓ-lig] · `goodbye card` [guđ-BAI caađ] · `lines` [lainz]",
   "terms": [
    {
     "en": "goodbye card",
     "vi": "thiệp chia tay"
    }
   ]
  },
  {
   "id": 159,
   "n": 59,
   "set": "s2",
   "part": "Paper",
   "en": "What did you like to do with paper as a child?",
   "vi": "Hồi nhỏ bạn thích làm gì với giấy?",
   "levels": [
    {
     "k": "g",
     "label": "Vẽ",
     "en": "I liked to **draw**.",
     "vi": "Tôi thích vẽ."
    },
    {
     "k": "y",
     "label": "Thêm",
     "en": "I liked to draw and **fold paper planes**. I **threw** them **from** the **balcony**.",
     "vi": "Tôi thích vẽ và gấp máy bay giấy, rồi phi từ ban công xuống."
    },
    {
     "k": "b",
     "label": "Nối với bây giờ",
     "en": "I loved **drawing** and **making** paper **boats**. **Even now**, when I **think through** a **new feature**, I **start** on **paper**: a **quick sketch** is faster than any tool.",
     "vi": "Tôi thích vẽ và gấp thuyền giấy. Đến giờ, khi nghĩ một tính năng mới, tôi vẫn bắt đầu trên giấy: phác nhanh thì nhanh hơn mọi công cụ."
    }
   ],
   "follow": "Did you make paper planes as a kid?",
   "followVi": "Hồi nhỏ bạn có gấp máy bay giấy không?",
   "quickRead": "`draw` [đro] · `fold` [phâulđ] · `paper planes` [PÊI-pờ plêinz] · `balcony` [BÁL-cờ-ni] · `think through` [think thru] · `sketch` [skéch]",
   "terms": [
    {
     "en": "think through",
     "vi": "nghĩ kỹ từ đầu tới cuối"
    },
    {
     "en": "sketch",
     "vi": "bản phác"
    }
   ]
  },
  {
   "id": 160,
   "n": 60,
   "set": "s2",
   "part": "Paper",
   "en": "Have you made any crafts with paper?",
   "vi": "Bạn đã làm đồ thủ công bằng giấy bao giờ chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Có, hồi nhỏ",
     "en": "Yes, **at school**.",
     "vi": "Có, ở trường."
    },
    {
     "k": "y",
     "label": "Ví dụ",
     "en": "Yes. We made **lanterns** for the **Mid-Autumn Festival** at school.",
     "vi": "Có. Bọn tôi làm lồng đèn Trung thu ở trường."
    },
    {
     "k": "b",
     "label": "Kể thêm",
     "en": "Yes, when I was a child, I made paper **lanterns** for Mid-Autumn. They were **not perfect**, but I was **proud**. Now I only **cut** **sticky notes** for **workshops**!",
     "vi": "Có, hồi nhỏ tôi làm lồng đèn giấy cho Trung thu. Không đẹp lắm nhưng tôi rất tự hào. Giờ thì tôi chỉ cắt giấy nhớ cho các buổi workshop!"
    }
   ],
   "follow": "Are you good at making things by hand?",
   "followVi": "Bạn có khéo tay không?",
   "quickRead": "`crafts` [crafts] · `lanterns` [LÉN-tờnz] · `Mid-Autumn` [miđ O-tầm] · `perfect` [PƠ-phịct] · `proud` [prauđ] · `sticky notes` [STÍ-ki nâuts]",
   "terms": [
    {
     "en": "sticky note",
     "vi": "giấy nhớ"
    },
    {
     "en": "workshop",
     "vi": "buổi làm việc nhóm"
    }
   ]
  },
  {
   "id": 161,
   "n": 61,
   "set": "s2",
   "part": "Fruit and Vegetables",
   "en": "Do people in your country like planting vegetables?",
   "vi": "Người nước bạn có thích trồng rau không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **many people** do.",
     "vi": "Có, nhiều người thích."
    },
    {
     "k": "y",
     "label": "Ở đâu",
     "en": "Yes. In the **countryside**, many **families** **grow** their **own** vegetables.",
     "vi": "Có. Ở quê nhiều nhà tự trồng rau."
    },
    {
     "k": "b",
     "label": "Thành phố cũng có",
     "en": "Yes, **a lot**. Even in **big cities**, people grow **herbs** on their **balcony** or **rooftop**. They **want** **clean food** and they **know** **where it comes from**.",
     "vi": "Có, nhiều lắm. Ở thành phố lớn người ta cũng trồng rau thơm ngoài ban công hay trên sân thượng. Họ muốn ăn sạch và biết rau từ đâu ra."
    }
   ],
   "follow": "Do you grow anything at home?",
   "followVi": "Bạn có trồng gì ở nhà không?",
   "quickRead": "`planting` [PLÁN-ting] · `countryside` [CẮN-tri-saiđ] · `grow` [grâu] · `herbs` [ơbz] · `balcony` [BÁL-cờ-ni] · `rooftop` [RÚPH-top]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 162,
   "n": 62,
   "set": "s2",
   "part": "Fruit and Vegetables",
   "en": "Were there any kind of fruits and vegetables you disliked as a child?",
   "vi": "Hồi nhỏ bạn có ghét loại rau quả nào không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **bitter melon**.",
     "vi": "Có, mướp đắng."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes, bitter melon. It was **too bitter** for me.",
     "vi": "Có, mướp đắng. Với tôi nó đắng quá."
    },
    {
     "k": "b",
     "label": "Giờ thì khác",
     "en": "Yes, I **hated** bitter melon. My mom **cooked** it **in soup**, and I **left** it **on the plate**. **Now** I **actually** **like** it. **Tastes** **change** **as** we **grow up**.",
     "vi": "Có, tôi ghét mướp đắng lắm. Mẹ nấu canh, tôi để lại trên đĩa. Giờ thì tôi lại thích. Khẩu vị thay đổi khi mình lớn lên."
    }
   ],
   "follow": "What food did you hate as a kid?",
   "followVi": "Hồi nhỏ bạn ghét món gì?",
   "quickRead": "`bitter melon` [BÍ-tờ MÉ-lần] · `bitter` [BÍ-tờ] · `hated` [HÊI-tịđ] · `soup` [sup] · `actually` [ÁC-chu-ờ-li] · `tastes` [têists]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 163,
   "n": 63,
   "set": "s2",
   "part": "Fruit and Vegetables",
   "en": "What kind of fruits and vegetables do you dislike?",
   "vi": "Bạn không thích loại rau quả nào?",
   "levels": [
    {
     "k": "g",
     "label": "Không có",
     "en": "I **like** **most** of them.",
     "vi": "Tôi thích gần hết."
    },
    {
     "k": "y",
     "label": "Một thứ",
     "en": "I don't like **durian**. The **smell** is **too strong** for me.",
     "vi": "Tôi không thích sầu riêng. Mùi nặng quá."
    },
    {
     "k": "b",
     "label": "Thành thật",
     "en": "I eat **almost everything**, but I **can't** eat **durian**. **Many** of my friends **love** it, so I'm **the odd one out**. When they **order** it, I **just** have **mango** instead.",
     "vi": "Tôi ăn được gần hết, trừ sầu riêng. Bạn bè tôi nhiều người mê lắm, nên tôi là người lạc loài. Họ gọi sầu riêng thì tôi ăn xoài."
    }
   ],
   "follow": "Is there any fruit you can't eat?",
   "followVi": "Có loại quả nào bạn không ăn được không?",
   "quickRead": "`most` [mâust] · `durian` [ĐIU-ri-ần] · `smell` [smeo] · `strong` [strong] · `odd one out` [ođ quăn aut] · `mango` [MÉNG-gâu]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 164,
   "n": 64,
   "set": "s2",
   "part": "Fruit and Vegetables",
   "en": "Where do you usually buy fruit and vegetables?",
   "vi": "Bạn thường mua rau quả ở đâu?",
   "levels": [
    {
     "k": "g",
     "label": "Chợ",
     "en": "At the **market**.",
     "vi": "Ở chợ."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "At the **local market**. It's **fresh** and **cheap**.",
     "vi": "Ở chợ gần nhà. Tươi và rẻ."
    },
    {
     "k": "b",
     "label": "Hai chỗ",
     "en": "**On weekdays**, I **order** online **after work**, because I don't have time. On **weekends**, I go to the market. I like **talking** to the **sellers**, and I can **choose** **myself**.",
     "vi": "Ngày thường tôi đặt online sau giờ làm, vì không có thời gian. Cuối tuần tôi ra chợ. Tôi thích nói chuyện với người bán, và được tự chọn."
    }
   ],
   "follow": "Do you buy food online?",
   "followVi": "Bạn có mua đồ ăn online không?",
   "quickRead": "`market` [MAA-kịt] · `local` [LÂU-cồ] · `fresh` [phresh] · `weekdays` [QUÍC-đêiz] · `order` [O-đờ] · `sellers` [SÉ-lờz]",
   "terms": [
    {
     "en": "order online",
     "vi": "đặt hàng trực tuyến"
    }
   ]
  },
  {
   "id": 165,
   "n": 65,
   "set": "s2",
   "part": "Fruit and Vegetables",
   "en": "How often do you eat fruit and vegetables?",
   "vi": "Bạn ăn rau quả có thường xuyên không?",
   "levels": [
    {
     "k": "g",
     "label": "Mỗi ngày",
     "en": "**Every day**.",
     "vi": "Ngày nào cũng ăn."
    },
    {
     "k": "y",
     "label": "Ăn thế nào",
     "en": "Every day. **Vietnamese meals** **always** have **vegetables**.",
     "vi": "Ngày nào cũng ăn. Bữa cơm Việt lúc nào cũng có rau."
    },
    {
     "k": "b",
     "label": "Thói quen ở chỗ làm",
     "en": "**Every day**, **thanks to** Vietnamese food: **almost every meal** has vegetables. I also **keep** some fruit **on my desk**. It **stops** me **from eating** **snacks** during **long meetings**.",
     "vi": "Ngày nào cũng ăn, nhờ món Việt: gần như bữa nào cũng có rau. Tôi còn để ít trái cây trên bàn làm việc, để khỏi ăn vặt trong những cuộc họp dài."
    }
   ],
   "follow": "Do you eat enough vegetables?",
   "followVi": "Bạn có ăn đủ rau không?",
   "quickRead": "`every day` [É-vri đêi] · `meals` [miu-z] · `vegetables` [VÉ-giờ-tờ-bồz] · `thanks to` [thénks tu] · `desk` [đesk] · `snacks` [snácks]",
   "terms": [
    {
     "en": "long meeting",
     "vi": "họp dài"
    }
   ]
  },
  {
   "id": 166,
   "n": 66,
   "set": "s2",
   "part": "Rubbish and Recycling",
   "en": "Did you recycle when you were a kid?",
   "vi": "Hồi nhỏ bạn có tái chế không?",
   "levels": [
    {
     "k": "g",
     "label": "Không nhiều",
     "en": "Not **really**.",
     "vi": "Không hẳn."
    },
    {
     "k": "y",
     "label": "Một chút",
     "en": "A little. We **kept** **old paper** and **bottles** and **sold** them.",
     "vi": "Có chút. Nhà tôi giữ giấy cũ, chai lọ rồi bán."
    },
    {
     "k": "b",
     "label": "Kể thêm",
     "en": "**In a way**, yes. My family **saved** old **newspapers** and **plastic bottles**, and a **woman** came to **buy** them. We didn't **call** it **recycling**, but it was.",
     "vi": "Theo một cách nào đó là có. Nhà tôi để dành báo cũ và chai nhựa, rồi có cô đồng nát tới mua. Hồi đó không gọi là tái chế, nhưng đúng là tái chế."
    }
   ],
   "follow": "Did your family recycle when you were young?",
   "followVi": "Hồi bạn nhỏ nhà bạn có tái chế không?",
   "quickRead": "`recycle` [ri-SAI-cồ] · `bottles` [BÓ-tồz] · `sold` [sâulđ] · `in a way` [in ờ quêi] · `newspapers` [NIUZ-pêi-pờz] · `plastic` [PLÁS-tic]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 167,
   "n": 67,
   "set": "s2",
   "part": "Rubbish and Recycling",
   "en": "Is waste sorting common in your country?",
   "vi": "Ở nước bạn phân loại rác có phổ biến không?",
   "levels": [
    {
     "k": "g",
     "label": "Chưa nhiều",
     "en": "Not **very common**.",
     "vi": "Chưa phổ biến lắm."
    },
    {
     "k": "y",
     "label": "Đang tăng",
     "en": "Not yet, but it's **growing**. Some **buildings** now have **different bins**.",
     "vi": "Chưa, nhưng đang tăng lên. Vài tòa nhà giờ đã có thùng rác riêng từng loại."
    },
    {
     "k": "b",
     "label": "Lý do",
     "en": "It's **becoming** more common, **especially** in big cities. **The problem** is that **people** **sort** at home, **but** **sometimes** it **all goes** into **one truck**. So people **lose** **motivation**.",
     "vi": "Đang phổ biến dần, nhất là ở thành phố lớn. Vấn đề là người ta phân loại ở nhà, nhưng đôi khi tất cả lại đổ chung một xe. Thế là người ta mất động lực."
    }
   ],
   "follow": "Do people sort rubbish where you live?",
   "followVi": "Chỗ bạn ở người ta có phân loại rác không?",
   "quickRead": "`waste` [quêist] · `sorting` [SO-ting] · `common` [CÓ-mần] · `bins` [binz] · `truck` [trắc] · `motivation` [mâu-tị-VÊI-shần]",
   "terms": [
    {
     "en": "motivation",
     "vi": "động lực"
    }
   ]
  },
  {
   "id": 168,
   "n": 68,
   "set": "s2",
   "part": "Rubbish and Recycling",
   "en": "How do you recycle things like paper and plastic?",
   "vi": "Bạn tái chế giấy và nhựa thế nào?",
   "levels": [
    {
     "k": "g",
     "label": "Để riêng",
     "en": "I **put** them in a **separate** bag.",
     "vi": "Tôi để riêng vào một túi."
    },
    {
     "k": "y",
     "label": "Cụ thể",
     "en": "I **keep** paper and plastic **in separate bags**, then I **give** them to the **collector**.",
     "vi": "Tôi để giấy và nhựa vào túi riêng, rồi đưa cho người thu gom."
    },
    {
     "k": "b",
     "label": "Ít dùng hơn",
     "en": "I **separate** them at home. But **the best way** is to **use less**: I **bring** my **own bottle**, and at work I **print** **less**, because **most** documents **are** **online** now.",
     "vi": "Tôi phân loại ở nhà. Nhưng cách tốt nhất là dùng ít đi: tôi mang bình nước riêng, và ở chỗ làm tôi in ít hơn, vì giờ phần lớn tài liệu là online."
    }
   ],
   "follow": "What do you do with plastic bottles?",
   "followVi": "Bạn làm gì với chai nhựa?",
   "quickRead": "`separate` [SÉ-pờ-rợt] · `collector` [cờ-LÉC-tờ] · `use less` [diuz les] · `own bottle` [âun BÓ-tồ] · `print` [print] · `online` [ON-lain]",
   "terms": [
    {
     "en": "print",
     "vi": "in"
    },
    {
     "en": "online document",
     "vi": "tài liệu trực tuyến"
    }
   ]
  },
  {
   "id": 169,
   "n": 69,
   "set": "s2",
   "part": "Rubbish and Recycling",
   "en": "What do you do when you see rubbish on the street?",
   "vi": "Thấy rác ngoài đường bạn làm gì?",
   "levels": [
    {
     "k": "g",
     "label": "Nhặt",
     "en": "I **pick it up**.",
     "vi": "Tôi nhặt lên."
    },
    {
     "k": "y",
     "label": "Tùy",
     "en": "If it's **small**, I pick it up and **throw it** in a **bin**.",
     "vi": "Nếu nhỏ, tôi nhặt lên và bỏ vào thùng rác."
    },
    {
     "k": "b",
     "label": "Thành thật",
     "en": "**Honestly**, I don't **always** pick it up. But I **never** **throw** rubbish **on the street** **myself**. If there's no bin, I **keep** it **in my bag** **until** I find one.",
     "vi": "Nói thật là không phải lúc nào tôi cũng nhặt. Nhưng tôi không bao giờ tự xả rác ra đường. Không có thùng rác thì tôi để trong túi cho tới khi tìm được."
    }
   ],
   "follow": "Is your street clean?",
   "followVi": "Đường nhà bạn có sạch không?",
   "quickRead": "`rubbish` [RẮ-bish] · `pick it up` [pi-kịt ắp] · `throw` [thrâu] · `bin` [bin] · `never` [NÉ-vờ] · `until` [ăn-TIU]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 170,
   "n": 70,
   "set": "s2",
   "part": "Advertisement",
   "en": "Have you ever bought something because of an advertisement?",
   "vi": "Bạn đã bao giờ mua đồ vì quảng cáo chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **sometimes**.",
     "vi": "Có, thỉnh thoảng."
    },
    {
     "k": "y",
     "label": "Ví dụ",
     "en": "Yes. I **saw** an **ad** for a **coffee shop** and I **tried** it. It was **good**.",
     "vi": "Có. Tôi thấy quảng cáo một quán cà phê nên thử. Ngon."
    },
    {
     "k": "b",
     "label": "Nhìn bằng mắt Product",
     "en": "Yes, **many times**! Last month, an ad **showed** a **free trial** of a **learning app**, and I **signed up**. As a **Product** person, I **noticed** how **easy** the **sign-up flow** was.",
     "vi": "Có, nhiều lần! Tháng trước tôi thấy quảng cáo dùng thử miễn phí một app học, thế là đăng ký. Là người làm Product, tôi để ý luồng đăng ký dễ thế nào."
    }
   ],
   "follow": "What was the last thing you bought from an ad?",
   "followVi": "Thứ gần nhất bạn mua vì quảng cáo là gì?",
   "quickRead": "`advertisement` [ờđ-VƠ-tịs-mần] · `ad` [áđ] · `free trial` [phri TRAI-ồ] · `signed up` [saind ắp] · `noticed` [NÂU-tịst] · `flow` [phlâu]",
   "terms": [
    {
     "en": "free trial",
     "vi": "dùng thử miễn phí"
    },
    {
     "en": "sign up",
     "vi": "đăng ký"
    },
    {
     "en": "sign-up flow",
     "vi": "luồng đăng ký"
    }
   ]
  },
  {
   "id": 171,
   "n": 71,
   "set": "s2",
   "part": "Advertisement",
   "en": "Do you often see advertisements when you are on your phone or computer?",
   "vi": "Bạn có hay thấy quảng cáo trên điện thoại, máy tính không?",
   "levels": [
    {
     "k": "g",
     "label": "Rất nhiều",
     "en": "Yes, **all the time**.",
     "vi": "Có, suốt."
    },
    {
     "k": "y",
     "label": "Ở đâu",
     "en": "Yes, **on social media** and **in videos**. There are **too many**.",
     "vi": "Có, trên mạng xã hội và trong video. Nhiều quá."
    },
    {
     "k": "b",
     "label": "Biết vì sao",
     "en": "**Constantly**. The ads **follow me**: I **search for** shoes once, and I see shoes **for a week**. I **understand** it's **based on** my **data**, but it **feels** a bit **creepy**.",
     "vi": "Liên tục. Quảng cáo bám theo tôi: tìm giày một lần là cả tuần thấy giày. Tôi hiểu là dựa trên dữ liệu của mình, nhưng thấy hơi rợn."
    }
   ],
   "follow": "Do ads on your phone annoy you?",
   "followVi": "Quảng cáo trên điện thoại có làm bạn khó chịu không?",
   "quickRead": "`all the time` [ol đờ taim] · `social media` [SÂU-shồ MI-đi-ờ] · `constantly` [CÓN-stần-li] · `search for` [sơch pho] · `based on` [bêist on] · `creepy` [CRI-pi]",
   "terms": [
    {
     "en": "data",
     "vi": "dữ liệu"
    },
    {
     "en": "based on",
     "vi": "dựa trên"
    },
    {
     "en": "search",
     "vi": "tìm kiếm"
    }
   ]
  },
  {
   "id": 172,
   "n": 72,
   "set": "s2",
   "part": "Advertisement",
   "en": "What kind of advertising do you like?",
   "vi": "Bạn thích kiểu quảng cáo nào?",
   "levels": [
    {
     "k": "g",
     "label": "Vui",
     "en": "**Funny** ads.",
     "vi": "Quảng cáo vui."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Funny and **short** ads. **Long** ads are **boring**.",
     "vi": "Vui và ngắn. Quảng cáo dài thì chán."
    },
    {
     "k": "b",
     "label": "Như viết user story",
     "en": "I like ads that **show** a **real problem** and **how** the product **solves** it **in a few seconds**. It's **like** a good **user story**: **who** the user is, **what** they need, and **why**.",
     "vi": "Tôi thích quảng cáo cho thấy một vấn đề thật và sản phẩm giải quyết nó thế nào chỉ trong vài giây. Giống một user story tốt: người dùng là ai, cần gì, và vì sao."
    }
   ],
   "follow": "Which ads do you remember?",
   "followVi": "Bạn nhớ quảng cáo nào?",
   "quickRead": "`funny` [PHẮ-ni] · `short` [shot] · `boring` [BO-ring] · `real problem` [ri-ồ PRÓ-blầm] · `solves` [sóovz] · `user story` [DIU-zờ STO-ri]",
   "terms": [
    {
     "en": "solve a problem",
     "vi": "giải quyết vấn đề"
    }
   ]
  },
  {
   "id": 173,
   "n": 73,
   "set": "s2",
   "part": "Advertisement",
   "en": "Do you like advertisements?",
   "vi": "Bạn có thích quảng cáo không?",
   "levels": [
    {
     "k": "g",
     "label": "Không lắm",
     "en": "Not **really**.",
     "vi": "Không hẳn."
    },
    {
     "k": "y",
     "label": "Tùy",
     "en": "Not really. But **some** ads are **useful**, like **sales** at my **favourite** shop.",
     "vi": "Không hẳn. Nhưng có quảng cáo có ích, như giảm giá ở cửa hàng tôi thích."
    },
    {
     "k": "b",
     "label": "Hai mặt",
     "en": "**It depends**. I **don't like** ads that **stop** my video **every two minutes**. But a **good** ad can **tell** me about a **useful** product I **didn't know**. **Timing** **matters** a lot.",
     "vi": "Tùy. Tôi không thích quảng cáo cứ hai phút lại chặn video. Nhưng quảng cáo hay có thể cho tôi biết một sản phẩm có ích mà tôi chưa biết. Thời điểm rất quan trọng."
    }
   ],
   "follow": "Do you skip ads on YouTube?",
   "followVi": "Bạn có bỏ qua quảng cáo trên YouTube không?",
   "quickRead": "`useful` [DIÚS-phồ] · `sales` [sêiu-z] · `favourite` [PHÊI-vờ-rịt] · `every two minutes` [É-vri tu MÍ-nịts] · `timing` [TAI-ming] · `matters` [MÁ-tờz]",
   "terms": [
    {
     "en": "timing",
     "vi": "thời điểm"
    }
   ]
  },
  {
   "id": 174,
   "n": 74,
   "set": "s2",
   "part": "Advertisement",
   "en": "Do you see a lot of advertising on trains or other transport?",
   "vi": "Bạn có thấy nhiều quảng cáo trên tàu xe không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, on **buses**.",
     "vi": "Có, trên xe buýt."
    },
    {
     "k": "y",
     "label": "Ở đâu",
     "en": "Yes, on buses and **at bus stops**. Also on **big screens** in the **street**.",
     "vi": "Có, trên xe buýt và ở trạm xe buýt. Cả màn hình lớn ngoài đường nữa."
    },
    {
     "k": "b",
     "label": "Để ý gì",
     "en": "Yes, **quite a lot**: on buses, **metro** **stations**, and **taxis**. I **notice** that **most** of them are now **QR codes**, so you can **scan** and **go to** the app **right away**.",
     "vi": "Có, khá nhiều: trên xe buýt, ga metro, taxi. Tôi để ý giờ phần lớn có mã QR, quét là vào app luôn."
    }
   ],
   "follow": "Do you look at ads when you travel?",
   "followVi": "Đi đường bạn có nhìn quảng cáo không?",
   "quickRead": "`buses` [BẮ-sịz] · `bus stops` [bắs stops] · `screens` [scrinz] · `metro` [MÉ-trâu] · `QR codes` [kiu-aa câuđz] · `scan` [scan]",
   "terms": [
    {
     "en": "scan",
     "vi": "quét"
    }
   ]
  },
  {
   "id": 175,
   "n": 75,
   "set": "s2",
   "part": "Advertisement",
   "en": "Is there an advertisement that made an impression on you when you were a child?",
   "vi": "Hồi nhỏ có quảng cáo nào làm bạn ấn tượng không?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, a **milk** ad.",
     "vi": "Có, một quảng cáo sữa."
    },
    {
     "k": "y",
     "label": "Kể ngắn",
     "en": "Yes, a milk ad with a **cute cow**. I **sang** the **song** **all the time**.",
     "vi": "Có, quảng cáo sữa có con bò dễ thương. Tôi hát bài đó suốt."
    },
    {
     "k": "b",
     "label": "Vì sao còn nhớ",
     "en": "Yes, a milk ad with a **catchy song**. I **still remember** the **song** today! Now I **understand** why: **simple** **words**, **repeated** **many times**. That's **also** how I **learn English** now.",
     "vi": "Có, một quảng cáo sữa có bài hát rất bắt tai. Giờ tôi vẫn nhớ! Giờ tôi hiểu vì sao: từ đơn giản, lặp lại nhiều lần. Tôi học tiếng Anh bây giờ cũng theo cách đó."
    }
   ],
   "follow": "Do you remember any ads from your childhood?",
   "followVi": "Bạn có nhớ quảng cáo nào hồi nhỏ không?",
   "quickRead": "`milk` [miu-k] · `cute` [kiut] · `cow` [cao] · `catchy` [CÁ-chi] · `repeated` [ri-PI-tịđ] · `childhood` [CHAIĐ-huđ]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 176,
   "n": 76,
   "set": "s2",
   "part": "Shoes",
   "en": "Which do you prefer, fashionable shoes or comfortable shoes?",
   "vi": "Bạn thích giày thời trang hay giày thoải mái?",
   "levels": [
    {
     "k": "g",
     "label": "Thoải mái",
     "en": "**Comfortable** shoes.",
     "vi": "Giày thoải mái."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Comfortable shoes. I **walk a lot**, so my **feet** **need** to **feel good**.",
     "vi": "Giày thoải mái. Tôi đi bộ nhiều nên chân phải dễ chịu."
    },
    {
     "k": "b",
     "label": "Tùy dịp",
     "en": "**Mostly** comfortable ones, like **sneakers**. But for **client meetings** or **demos**, I wear **nicer** shoes, because **first impressions** **matter**.",
     "vi": "Phần lớn là giày thoải mái như giày thể thao. Nhưng họp khách hay demo thì tôi đi giày đẹp hơn, vì ấn tượng đầu tiên quan trọng."
    }
   ],
   "follow": "What kind of shoes do you wear to work?",
   "followVi": "Bạn đi giày gì đi làm?",
   "quickRead": "`fashionable` [PHÉ-shờ-nờ-bồ] · `comfortable` [CẮM-phờ-tờ-bồ] · `feet` [phit] · `sneakers` [SNI-kờz] · `nicer` [NAI-sờ] · `first impressions` [phơst im-PRÉ-shầnz]",
   "terms": [
    {
     "en": "first impression",
     "vi": "ấn tượng đầu"
    }
   ]
  },
  {
   "id": 177,
   "n": 77,
   "set": "s2",
   "part": "Shoes",
   "en": "How much money do you usually spend on shoes?",
   "vi": "Bạn thường chi bao nhiêu tiền cho giày?",
   "levels": [
    {
     "k": "g",
     "label": "Không nhiều",
     "en": "Not **much**.",
     "vi": "Không nhiều."
    },
    {
     "k": "y",
     "label": "Khoảng",
     "en": "**About** **one million dong** a **pair**. I buy **one or two pairs** a year.",
     "vi": "Khoảng một triệu một đôi. Một năm tôi mua một hai đôi."
    },
    {
     "k": "b",
     "label": "Đáng tiền",
     "en": "I **don't** buy shoes **often**, so I **spend** a bit **more** on **good ones**. A **good pair** **lasts** **two or three years**, so **in the end** it's **cheaper**.",
     "vi": "Tôi ít mua giày nên chịu chi hơn cho đôi tốt. Một đôi tốt đi được hai ba năm, tính ra lại rẻ hơn."
    }
   ],
   "follow": "Do you spend a lot on shoes?",
   "followVi": "Bạn có chi nhiều cho giày không?",
   "quickRead": "`much` [mắch] · `million` [MÍ-li-ần] · `pair` [pe-ờ] · `spend` [spenđ] · `lasts` [lásts] · `in the end` [in đi enđ]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 178,
   "n": 78,
   "set": "s2",
   "part": "Shoes",
   "en": "Have you ever bought shoes online?",
   "vi": "Bạn đã bao giờ mua giày online chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **a few times**.",
     "vi": "Có, vài lần."
    },
    {
     "k": "y",
     "label": "Có vấn đề",
     "en": "Yes, but **once** the **size** was **wrong**, so I **sent** them **back**.",
     "vi": "Có, nhưng có lần sai cỡ nên phải gửi trả."
    },
    {
     "k": "b",
     "label": "Như kiểm thử",
     "en": "Yes. Now I **check** **three things** first: the **size chart**, **real customer photos**, and the **return policy**. **It's like** testing a product: **check** the **important** **cases** **before** you **pay**.",
     "vi": "Có. Giờ tôi kiểm ba thứ trước: bảng size, ảnh thật của khách, và chính sách đổi trả. Giống kiểm thử sản phẩm: xem các trường hợp quan trọng trước khi trả tiền."
    }
   ],
   "follow": "Do you like shopping online?",
   "followVi": "Bạn có thích mua sắm online không?",
   "quickRead": "`a few times` [ờ phiu taimz] · `size` [saiz] · `sent back` [sent bác] · `size chart` [saiz chaat] · `return policy` [ri-TƠN PÓ-lị-si] · `cases` [KÊI-sịz]",
   "terms": [
    {
     "en": "return policy",
     "vi": "chính sách đổi trả"
    },
    {
     "en": "test cases",
     "vi": "trường hợp kiểm thử"
    }
   ]
  },
  {
   "id": 179,
   "n": 79,
   "set": "s2",
   "part": "Shoes",
   "en": "Do you like buying shoes? How often?",
   "vi": "Bạn có thích mua giày không? Bao lâu mua một lần?",
   "levels": [
    {
     "k": "g",
     "label": "Không lắm",
     "en": "Not really. **Once or twice** a year.",
     "vi": "Không hẳn. Một hai lần một năm."
    },
    {
     "k": "y",
     "label": "Khi cần",
     "en": "Not much. I only buy **new shoes** **when** my old ones **are broken**.",
     "vi": "Không lắm. Tôi chỉ mua giày mới khi giày cũ hỏng."
    },
    {
     "k": "b",
     "label": "Lý do",
     "en": "**Not really**. **Trying on** shoes **takes** **a long time**, and I'm **picky**. So I buy **about once a year**, **usually** **during** a **big sale**.",
     "vi": "Không hẳn. Thử giày mất nhiều thời gian, mà tôi lại kén. Nên khoảng một năm tôi mua một lần, thường vào đợt giảm giá lớn."
    }
   ],
   "follow": "How often do you buy new shoes?",
   "followVi": "Bao lâu bạn mua giày mới một lần?",
   "quickRead": "`once or twice` [quăns o tuais] · `broken` [BRÂU-kần] · `trying on` [TRAI-ing on] · `picky` [PÍ-ki] · `once a year` [quăns ờ dia] · `sale` [sêiu]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 180,
   "n": 80,
   "set": "s2",
   "part": "Street market",
   "en": "Do you like street markets?",
   "vi": "Bạn có thích chợ đêm, chợ đường phố không?",
   "levels": [
    {
     "k": "g",
     "label": "Thích",
     "en": "Yes, I **love** them.",
     "vi": "Có, tôi rất thích."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Yes. The **food** is **cheap** and **tasty**, and it's **fun** to **walk around**.",
     "vi": "Có. Đồ ăn rẻ và ngon, đi dạo cũng vui."
    },
    {
     "k": "b",
     "label": "Không khí",
     "en": "Yes, I do. I like the **energy**: people **talking**, **music**, the **smell** of **grilled food**. It's a **nice** **change** after a day **in front of** a **screen**.",
     "vi": "Có. Tôi thích không khí ở đó: người nói chuyện, nhạc, mùi đồ nướng. Đổi gió hay sau một ngày ngồi trước màn hình."
    }
   ],
   "follow": "Are there street markets where you live?",
   "followVi": "Chỗ bạn ở có chợ đường phố không?",
   "quickRead": "`street markets` [strit MAA-kịts] · `tasty` [TÊIS-ti] · `walk around` [quoc ờ-RAUNĐ] · `energy` [É-nờ-gi] · `grilled` [griu-đ] · `in front of` [in phrắnt ợv]",
   "terms": [
    {
     "en": "screen",
     "vi": "màn hình"
    }
   ]
  },
  {
   "id": 181,
   "n": 81,
   "set": "s2",
   "part": "Street market",
   "en": "Have you ever been to a street market?",
   "vi": "Bạn đã đi chợ đường phố bao giờ chưa?",
   "levels": [
    {
     "k": "g",
     "label": "Có",
     "en": "Yes, **many times**.",
     "vi": "Có, nhiều lần rồi."
    },
    {
     "k": "y",
     "label": "Gần đây",
     "en": "Yes. I went to a **night market** **last weekend** with my friends.",
     "vi": "Có. Cuối tuần trước tôi đi chợ đêm với bạn."
    },
    {
     "k": "b",
     "label": "Kể thêm",
     "en": "Yes, **lots of times**. **My favourite** is a **night market** **near** my place. **Every time** I go, I **try** **one new dish**. **Last time** it was **grilled squid**, and it was **amazing**.",
     "vi": "Có, nhiều lần lắm. Tôi thích nhất một chợ đêm gần nhà. Mỗi lần đi tôi thử một món mới. Lần trước là mực nướng, ngon tuyệt."
    }
   ],
   "follow": "What do you usually buy at a market?",
   "followVi": "Đi chợ bạn hay mua gì?",
   "quickRead": "`many times` [MÉ-ni taimz] · `night market` [nait MAA-kịt] · `favourite` [PHÊI-vờ-rịt] · `dish` [đish] · `grilled squid` [griu-đ squiđ] · `amazing` [ờ-MÊI-zing]",
   "terms": [
    {
     "en": "",
     "vi": "chủ đề đời sống"
    }
   ]
  },
  {
   "id": 182,
   "n": 82,
   "set": "s2",
   "part": "Street market",
   "en": "What do you like about street markets?",
   "vi": "Bạn thích gì ở chợ đường phố?",
   "levels": [
    {
     "k": "g",
     "label": "Đồ ăn",
     "en": "The **food**.",
     "vi": "Đồ ăn."
    },
    {
     "k": "y",
     "label": "Hai thứ",
     "en": "The **street food** and the **low prices**. I can **try** **many things**.",
     "vi": "Đồ ăn đường phố và giá rẻ. Tôi được thử nhiều thứ."
    },
    {
     "k": "b",
     "label": "Con người",
     "en": "I like that **it feels** **human**. You can **talk** to the **sellers**, **ask questions**, and **bargain** a little. **It's** **the opposite** of **online shopping**, where you just **click** **buy**.",
     "vi": "Tôi thích vì nó có tình người. Mình nói chuyện được với người bán, hỏi han, mặc cả chút xíu. Ngược hẳn với mua online, chỉ bấm \"mua\" là xong."
    }
   ],
   "follow": "Do you like bargaining?",
   "followVi": "Bạn có thích mặc cả không?",
   "quickRead": "`street food` [strit phuđ] · `low prices` [lâu PRAI-sịz] · `human` [HIU-mần] · `bargain` [BAA-gần] · `opposite` [Ó-pờ-zịt] · `click` [click]",
   "terms": [
    {
     "en": "click",
     "vi": "bấm"
    }
   ]
  },
  {
   "id": 183,
   "n": 83,
   "set": "s2",
   "part": "Street market",
   "en": "Do you prefer shopping in street markets or in supermarkets?",
   "vi": "Bạn thích mua sắm ở chợ đường phố hay siêu thị?",
   "levels": [
    {
     "k": "g",
     "label": "Siêu thị",
     "en": "**Supermarkets**.",
     "vi": "Siêu thị."
    },
    {
     "k": "y",
     "label": "Có lý do",
     "en": "Supermarkets, because they're **clean** and the **prices** are **clear**.",
     "vi": "Siêu thị, vì sạch sẽ và giá rõ ràng."
    },
    {
     "k": "b",
     "label": "Tùy mua gì",
     "en": "It **depends on** **what** I buy. For **daily things** like **milk** and **rice**, I go to the supermarket: it's **fast** and I can **pay by card**. For **food** and **fun**, I **choose** street markets.",
     "vi": "Tùy mua gì. Đồ dùng hằng ngày như sữa, gạo thì tôi ra siêu thị: nhanh, trả bằng thẻ được. Còn ăn uống, đi chơi thì tôi chọn chợ đường phố."
    }
   ],
   "follow": "Where do you usually go shopping?",
   "followVi": "Bạn hay đi mua sắm ở đâu?",
   "quickRead": "`supermarkets` [SU-pờ-maa-kịts] · `clean` [clin] · `prices` [PRAI-sịz] · `depends on` [đi-PÉNĐZ on] · `daily` [ĐÊI-li] · `pay by card` [pêi bai caađ]",
   "terms": [
    {
     "en": "pay by card",
     "vi": "trả bằng thẻ"
    }
   ]
  }
 ],
 "topics": [
  {
   "id": 1,
   "title": "Introducing Yourself",
   "questions": [
    "What is your name?",
    "How old are you?",
    "Where are you from?",
    "What do you do (for work/for a living)?",
    "What are your hobbies?",
    "What languages do you speak?",
    "Do you have any pets?",
    "What is your favorite color?",
    "What is your favorite food?"
   ],
   "hints": [
    {
     "en": "My name is...",
     "vi": "Tên tôi là..."
    },
    {
     "en": "I am ... years old.",
     "vi": "Tôi ... tuổi."
    },
    {
     "en": "I am from...",
     "vi": "Tôi đến từ..."
    },
    {
     "en": "I work as a... / I am a student.",
     "vi": "Tôi làm nghề ... / Tôi là sinh viên."
    },
    {
     "en": "In my free time, I like...",
     "vi": "Trong thời gian rảnh, tôi thích..."
    },
    {
     "en": "I can speak...",
     "vi": "Tôi có thể nói ..."
    }
   ],
   "example": "My name is Anna. I am 20 years old. I am from Vietnam. I am a student. In my free time, I like reading books and listening to music."
  },
  {
   "id": 2,
   "title": "Family",
   "questions": [
    "Do you have a big or small family?",
    "How many people are there in your family?",
    "Do you have any brothers or sisters?",
    "What do your parents do for work?",
    "Do you live with your family?",
    "How often do you visit your family/ relatives?",
    "Who is the funniest person in your family?",
    "What do you usually do with your family?"
   ],
   "hints": [
    {
     "en": "There are ... people in my family.",
     "vi": "Gia đình tôi có ... người."
    },
    {
     "en": "I have ... brothers and ... sisters.",
     "vi": "Tôi có ... anh/em trai và ... chị/em gái."
    },
    {
     "en": "My father/mother is a ...",
     "vi": "Bố/mẹ tôi là..."
    },
    {
     "en": "I live with my family / I live alone.",
     "vi": "Tôi sống cùng gia đình / Tôi sống một mình."
    },
    {
     "en": "We usually...",
     "vi": "Chúng tôi thường..."
    }
   ],
   "example": "There are five people in my family: my parents, my two sisters, and me. My father is a doctor, and my mother is a teacher. We usually have dinner together in the evening."
  },
  {
   "id": 3,
   "title": "Friends",
   "questions": [
    "Do you have many friends?",
    "Who is your best friend?",
    "What do you and your friends like to do together?",
    "How often do you meet your friends?",
    "Do you prefer having a few close friends or many friends?",
    "What do you like most about your best friend?"
   ],
   "hints": [
    {
     "en": "I have many/few friends.",
     "vi": "Tôi có nhiều/ít bạn."
    },
    {
     "en": "My best friend is...",
     "vi": "Bạn thân của tôi là..."
    },
    {
     "en": "We like to...",
     "vi": "Chúng tôi thích..."
    },
    {
     "en": "We often meet on... (weekends/evenings).",
     "vi": "Chúng tôi thường gặp nhau vào..."
    },
    {
     "en": "I like my best friend because...",
     "vi": "Tôi thích bạn thân của mình vì..."
    }
   ],
   "example": "My best friend is Mai. She is very kind and funny. We like to go shopping and watch movies together. We often meet on the weekends."
  },
  {
   "id": 4,
   "title": "Weather",
   "questions": [
    "What is the weather like today? *(câu đầu bị cắt nhẹ phần mép trên ảnh)*",
    "What is your favorite season? Why?",
    "Do you like hot or cold weather?",
    "What do you like to do on rainy days?",
    "How is the weather in your country?",
    "What do you wear in the winter?"
   ],
   "hints": [
    {
     "en": "Today, the weather is...",
     "vi": "Hôm nay thời tiết ..."
    },
    {
     "en": "I like (summer/winter/spring/autumn/fall) because...",
     "vi": "Tôi thích ... vì..."
    },
    {
     "en": "In my country, it is usually...",
     "vi": "Ở nước tôi, thời tiết thường..."
    },
    {
     "en": "When it rains, I ...",
     "vi": "Khi trời mưa, tôi..."
    }
   ],
   "example": "Today, the weather is sunny and warm. I like summer because I can go to the beach. In my country, it is usually hot in summer and cold in winter."
  },
  {
   "id": 5,
   "title": "Shopping",
   "questions": [
    "Do you like shopping?",
    "How often do you go shopping?",
    "Where do you usually buy clothes?",
    "What is your favorite shop?",
    "Do you prefer shopping online or in a store?",
    "What was the last thing you bought?",
    "What do you usually buy when you go shopping?"
   ],
   "hints": [
    {
     "en": "I like/don't like shopping because...",
     "vi": "Tôi thích/không thích mua sắm vì..."
    },
    {
     "en": "I usually go shopping on...",
     "vi": "Tôi thường đi mua sắm vào..."
    },
    {
     "en": "My favorite shop is...",
     "vi": "Cửa hàng yêu thích của tôi là..."
    },
    {
     "en": "I bought ... last time.",
     "vi": "Lần trước, tôi đã mua..."
    }
   ],
   "example": "I like shopping because I can buy nice clothes. I usually go shopping on the weekends. My favorite shop is H&M. Last time, I bought a new T-shirt."
  },
  {
   "id": 6,
   "title": "Hobbies",
   "questions": [
    "What are your hobbies?",
    "Do you like reading? What is your favorite book?",
    "Do you like listening to music? What kind of music do you like?",
    "Do you prefer watching TV or playing games?",
    "What do you usually do in your free time?",
    "Do you like playing sports? Which sport do you like the most?"
   ],
   "hints": [
    {
     "en": "My hobby is...",
     "vi": "Sở thích của tôi là..."
    },
    {
     "en": "I like ... because...",
     "vi": "Tôi thích ... vì..."
    },
    {
     "en": "I usually ... in my free time.",
     "vi": "Tôi thường ... vào thời gian rảnh."
    },
    {
     "en": "I started this hobby ... years ago.",
     "vi": "Tôi bắt đầu sở thích này ... năm trước."
    }
   ],
   "example": "My hobby is playing football. I like it because it is fun and healthy. I usually play football with my friends every weekend."
  },
  {
   "id": 7,
   "title": "Food & Drinks",
   "questions": [
    "What is your favorite food?",
    "Can you cook? What can you cook?",
    "Do you like eating out or eating at home?",
    "What is your favorite restaurant?",
    "What do you usually eat for breakfast?",
    "Do you like fast food? Why or why not?",
    "What is a popular food in your country?"
   ],
   "hints": [
    {
     "en": "My favorite food is...",
     "vi": "Món ăn yêu thích của tôi là..."
    },
    {
     "en": "I can/can't cook.",
     "vi": "Tôi có thể/không thể nấu ăn."
    },
    {
     "en": "I like eating at home / at restaurants.",
     "vi": "Tôi thích ăn ở nhà / nhà hàng."
    },
    {
     "en": "I usually eat ... for breakfast.",
     "vi": "Tôi thường ăn ... vào bữa sáng."
    }
   ],
   "example": "My favorite food is pizza. I can cook simple food, but I love eating at restaurants. For breakfast, I usually eat bread and eggs."
  }
 ],
 "journal": [
  {
   "id": "2026-11-10-entry-01",
   "n": 1,
   "date": "10/11/2026",
   "title": "Tuần làm việc năng suất & Cân bằng cuộc sống",
   "source": "co-san",
   "vi": [
    "Tuần trước, tôi đã xin nghỉ học một tuần để tập trung xử lý khối lượng công việc lớn ở công ty. Đó là một tuần làm việc rất năng suất khi tôi dành nhiều thời gian và năng lượng cho các nghiệp vụ, phát triển tính năng mới và các công việc hàng ngày với team. Cuối tuần vừa rồi, team dự án của chúng tôi đã hẹn gặp trực tiếp để cùng ăn trưa, sau đó cùng nhau làm việc tại một quán cà phê gần đó đến hết ngày. Dạo này tôi không có nhiều thời gian cho bản thân để vận động thể thao như chạy bộ. Khi rảnh rỗi, tôi thường chạy bộ ở công viên gần nhà. Tôi hy vọng sẽ sớm cân bằng lại thời gian cho bản thân!"
   ],
   "paras": [
    {
     "en": "Last week, I **took a one-week break** from my English class to **focus on** a **heavy workload** at work. It was a very **productive** week. I **spent** a lot of time and **energy** on **business flows**, **new features**, and **daily tasks** with my team.",
     "quickRead": "`break` [BREIK] · `focus on` [PHÂU-cờs on] · `workload` [WỚK-lâuđ] · `productive` [prờ-ĐẮC-tiv] · `energy` [E-nơ-dji] · `features` [PHI-chờz]"
    },
    {
     "en": "Last weekend, our **project team** **met in person** for **lunch**. After that, we worked **together** at a **nearby coffee shop** **until** the end of the day.",
     "quickRead": "`project` [PRO-djekt] · `met in person` [met in PƠ-sần] · `lunch` [lănch] · `together` [tờ-GE-đờ] · `nearby` [NIA-bai] · `until` [ăn-TIl]"
    },
    {
     "en": "**Recently**, I don't have much time for **myself** to **exercise**, like **jogging**. When I have free time, I **usually** **go jogging** in the park near my house. I hope I can **balance my time** **again soon**!",
     "quickRead": "`recently` [RI-sần-li] · `exercise` [ÉK-sơ-saiz] · `jogging` [DJÓC-ging] · `usually` [JU-dju-ờ-li] · `balance` [BA-lầnz]"
    }
   ]
  },
  {
   "id": "2026-11-17-entry-02",
   "n": 2,
   "date": "17/11/2026",
   "title": "Một ngày làm việc Hybrid năng suất & Tiệc nhỏ cùng Team",
   "source": "co-san",
   "vi": [
    "Cũng như mọi ngày, một ngày của tôi không có gì quá mới mẻ và chủ yếu xoay quanh công việc. Hôm qua, tôi bắt đầu ngày mới lúc 10 giờ sáng vì đêm hôm trước tôi đã làm việc khá muộn, đến hơn 12 giờ đêm. Sau đó, tôi ăn sáng và chuẩn bị lên công ty vào lúc 12 giờ trưa. Thời tiết lúc giữa trưa khá nắng, nhưng vì nhà tôi không quá xa văn phòng nên việc di chuyển vẫn rất ổn. Tôi rất thích hình thức làm việc kết hợp (*hybrid* — vừa online vừa lên văn phòng) vì sự linh hoạt và không bị gò bó.",
    "Buổi chiều, tôi làm việc tại văn phòng cùng với team. Khi có vấn đề cần thảo luận, mọi người có thể trao đổi trực tiếp với nhau. Nhờ vậy, cả nhóm hiểu ý nhau nhanh hơn và làm việc hiệu quả hơn rất nhiều. Hôm qua thực sự là một ngày làm việc rất năng suất đối với tôi. Đến cuối buổi chiều, cả team đã đặt gà rán và bia về cùng thưởng thức để khép lại ngày làm việc. Khoảng 5 giờ chiều, tôi rời văn phòng và trở về nhà."
   ],
   "paras": [
    {
     "en": "Just like every day, my day is **quite simple** and **mostly about work**. **Yesterday**, I **started** my day at 10 AM **because** I **worked late** the night before, **until past midnight**. After that, I had **breakfast** and **got ready** to go to the **office** at 12 PM. It was **quite sunny** at **noon**. **However**, my house is not far from the office, so **the commute** was fine. I really like **hybrid working** (working both online and at the office) because it is **flexible** and **comfortable**.",
     "quickRead": "`quite simple` [quai-t SIM-pồ] · `mostly` [MÂUST-li] · `past midnight` [past MÍĐ-nait] · `breakfast` [BREK-phờst] · `office` [ÓP-phịs] · `noon` [nun] · `however` [hau-E-vờ] · `commute` [cờ-MJU:T] · `hybrid` [HAI-brịđ] · `flexible` [FLÉK-sơ-bồ] · `comfortable` [KĂM-phơ-tơ-bồ]"
    },
    {
     "en": "In the **afternoon**, I worked at the office with my team. When we had **issues** to **discuss**, we **talked in person**. This helped us **understand each other** **easily** and **work more effectively**. Yesterday was a very **productive** day for me. Late in the afternoon, our team **ordered** **fried chicken** and **beer** to **enjoy together** and **wrap up** the **workday**. **Around** 5 PM, I **left** the office and **went home**.",
     "quickRead": "`afternoon` [áp-tơ-NUN] · `issues` [Í-shuz] · `discuss` [đì-SKỚS] · `talked in person` [tókt in PƠ-sần] · `effectively` [ì-PHÉK-tiv-li] · `productive` [prờ-ĐẮC-tiv] · `ordered` [O-đờđ] · `fried chicken` [fraiđ CHÍK-kần] · `wrap up` [ráp ắp] · `left` [lép]"
    }
   ]
  },
  {
   "id": "2026-12-02-entry-04",
   "n": 4,
   "date": "02/12/2026",
   "title": "Rà soát nghiệp vụ dự án & Chuyện hay quên lịch gần đây",
   "source": "co-san",
   "vi": [
    "Tuần này, tôi tập trung kiểm thử và rà soát nhiều luồng nghiệp vụ quan trọng của dự án, như thanh toán hóa đơn, lưu trú nội trú và quản lý kho hàng. Vì có quá nhiều chi tiết nhỏ cần kiểm tra nên đầu óc tôi đôi khi bị quá tải.",
    "Gần đây, tôi cảm thấy mình hơi hay quên trước quên sau. Tôi thậm chí đã vô tình bỏ lỡ một vài lịch hẹn và buổi họp quan trọng. Điều này làm tôi thấy hơi áy náy và lo lắng. Từ tuần này, tôi sẽ tập thói quen ghi chú mọi thứ vào lịch, đặt thông báo nhắc trước và sắp xếp lại thứ tự ưu tiên để không bị sót việc hay trễ lịch nữa."
   ],
   "paras": [
    {
     "en": "This week, I am **focusing on** **testing** and **checking** many **important flows** in our **project**, like **billing**, **boarding**, and **inventory**. There are so many **small details** to **review**, so my **mind** feels a bit **overloaded** sometimes.",
     "quickRead": "`focusing on` [PHÂU-cơ-sing on] · `important flows` [im-PO-tần flâuz] · `billing` [BI-ling] · `boarding` [BO-đing] · `inventory` [IN-vần-tơ-ri] · `details` [ĐI-teilz] · `overloaded` [âu-vờ-LÂU-địđ]"
    },
    {
     "en": "**Recently**, I feel a little **forgetful**. I even **missed** some **schedules** and **meetings** by **mistake**. This made me feel a bit **bad** and **worried**. Starting this week, I will **write everything down** on my **calendar**, **set reminders**, and **manage my tasks** better so I won't **miss** anything again.",
     "quickRead": "`recently` [RI-sần-li] · `forgetful` [phờ-GÉT-phu] · `missed` [míst] · `schedules` [SKE-dju-ồz] · `by mistake` [bai mì-STEIK] · `calendar` [KA-lần-đờ] · `reminders` [rì-MAIN-đờz]"
    }
   ]
  }
 ],
 "readings": [
  {
   "id": "adlc-phases",
   "title": "ADLC: Build with agents. Lead with intent.",
   "sections": [
    {
     "title": "1) Intent — Dẫn dắt bằng mục tiêu",
     "en": "Instead of writing very long technical steps, we define **what outcome we want** and **why it matters**.",
     "quickRead": "`instead of` [in-STÉĐ ờv] · `define` [đì-FAIN] · `outcome` [AUT-kăm]",
     "vi": "Thay vì viết từng bước kỹ thuật quá dài, ta xác định **kết quả mong muốn là gì** và **tại sao nó quan trọng**."
    },
    {
     "title": "2) Generate — Xây dựng cùng AI agents",
     "en": "**AI agents** read the codebase, write code, create tests, and update docs **in parallel** instead of one by one.",
     "quickRead": "`agents` [ÂY-djầnts] · `codebase` [KÂUĐ-beis] · `in parallel` [in PA-rơ-leo]",
     "vi": "**AI agents** đọc mã nguồn, viết code, tạo test và cập nhật tài liệu **song song** thay vì làm tuần tự từng việc."
    },
    {
     "title": "3) Validate — Kiểm chứng liên tục",
     "en": "We don't wait until the end for QA. Tests, evals, and security checks **run right away** with generation.",
     "quickRead": "`validate` [VA-li-đeit] · `security` [sì-KJU-rơ-ti] · `generation` [dje-nơ-RÂY-shần]",
     "vi": "Ta không chờ tới cuối mới QA. Kiểm thử, đánh giá và bảo mật **chạy ngay song song** khi tạo code."
    },
    {
     "title": "4) Govern — Con người kiểm soát",
     "en": "Humans **review the intent and risk**, not just every single line of code. We check if it fits the business goal.",
     "quickRead": "`govern` [GĂ-vờn] · `review` [rì-VJU] · `business goal` [BÍZ-nịs gâul]",
     "vi": "Con người **rà soát mục tiêu và rủi ro**, không chỉ soi từng dòng code. Ta kiểm tra xem kết quả có đúng mục tiêu kinh doanh không."
    },
    {
     "title": "5) Deploy — Triển khai tự động",
     "en": "Release steps are **automated**, while humans keep **clear safety rules** and approval gates.",
     "quickRead": "`deploy` [đì-PLOI] · `automated` [O-tơ-mei-tịđ] · `approval gates` [ờ-PRU-vồ geits]",
     "vi": "Các bước phát hành được **tự động hóa**, còn con người giữ **quy tắc an toàn** và cổng phê duyệt rõ ràng."
    },
    {
     "title": "6) Observe — Theo dõi & khép vòng lặp",
     "en": "We **monitor real usage** in production. **Signals and feedback** go straight back to **Intent** for the next loop.",
     "quickRead": "`observe` [ờb-ZỚV] · `monitor` [MO-ni-tờ] · `production` [prờ-ĐẮK-shần] · `signals` [SÍG-nồz]",
     "vi": "Ta **theo dõi dữ liệu sử dụng thực tế** trên môi trường thật. **Tín hiệu và phản hồi** quay thẳng về **Intent** cho vòng tiếp theo."
    }
   ]
  }
 ],
 "napDone": [
  "1797950999728"
 ],
 "napLessons": [
  {
   "file": "2026-12-22-hoan-tien-mot-phan",
   "from": 1,
   "ma": [
    "1797950999728"
   ],
   "kind": "hoi-dap",
   "q": "Can we give a client a partial refund?",
   "en": "Yes. You can refund part of the credit.",
   "vi": "Được. Có thể hoàn một phần credit.",
   "ex": "Yes, you can. Staff choose how much to return, pick the refund method, and enter a reason.",
   "qr": "partial refund [PA-shồl RI-phănđ] /ˈpɑːr.ʃəl ˈriː.fʌnd/ · part of the credit [pat ợv đờ KRÉ-địt] /pɑːrt əv ðə ˈkred.ɪt/ · refund method [RI-phănđ MÉ-thờđ] /ˈriː.fʌnd ˈmeθ.əd/ · reason [RI-zần] /ˈriː.zən/"
  },
  {
   "file": "2026-12-22-hoan-tien-mot-phan",
   "from": 1,
   "ma": [
    "1797950999728"
   ],
   "kind": "cum",
   "q": "",
   "en": "partial refund",
   "vi": "hoàn tiền một phần",
   "ex": "",
   "qr": "PA-shồl RI-phănđ",
   "ipa": "/ˈpɑːr.ʃəl ˈriː.fʌnd/"
  },
  {
   "file": "2026-12-22-hoan-tien-mot-phan",
   "from": 1,
   "ma": [
    "1797950999728"
   ],
   "kind": "cum",
   "q": "",
   "en": "part of the amount",
   "vi": "một phần số tiền",
   "ex": "",
   "qr": "pat ợv đi ờ-MAUNT",
   "ipa": "/pɑːrt əv ði əˈmaʊnt/"
  },
  {
   "file": "2026-12-23-du-lieu-thu-loai",
   "from": 1,
   "ma": [],
   "kind": "cum",
   "q": "",
   "en": "follow up",
   "vi": "hỏi lại sau, theo sát việc",
   "ex": "",
   "qr": "pho-lâu ắp",
   "ipa": "/ˈfɑː.loʊ ʌp/"
  },
  {
   "file": "2026-12-23-du-lieu-thu-loai",
   "from": 1,
   "ma": [],
   "kind": "khung",
   "q": "",
   "en": "Let me ___ first.",
   "ex": "Let me check the invoice first.",
   "vi": "Để tôi ___ trước đã.",
   "when": "Cần thời gian kiểm tra trước khi trả lời",
   "g": 5,
   "qr": ""
  },
  {
   "file": "2026-12-23-du-lieu-thu-loai",
   "from": 1,
   "ma": [],
   "kind": "khung",
   "q": "",
   "en": "I'm still working on ___.",
   "ex": "I'm still working on the report.",
   "vi": "Tôi vẫn đang làm ___.",
   "when": "Báo việc chưa xong",
   "g": 6,
   "qr": ""
  },
  {
   "file": "2026-12-23-du-lieu-thu-loai",
   "from": 1,
   "ma": [],
   "kind": "meo",
   "q": "Không nói \"married with\"",
   "en": "She is married to a doctor",
   "ex": "She is married with a doctor",
   "vi": "\"cưới ai\" là *married to* (người), không dùng *with*.",
   "rule": true,
   "qr": ""
  },
  {
   "file": "2026-12-23-du-lieu-thu-loai",
   "from": 1,
   "ma": [],
   "kind": "meo",
   "q": "Việc đang làm dở thì dùng \"am / is / are + -ing\"",
   "en": "I'm working on the report now",
   "ex": "I work on the report now",
   "vi": "việc chưa xong, đang làm quanh lúc nói thì dùng *I'm working on…*, không dùng *I work on…*.",
   "rule": false,
   "qr": ""
  }
 ],
 "khung": {
  "outputs": [
   {
    "n": "1",
    "name": "Demo 5 module (~41')",
    "measure": "Thời gian phải nhìn kịch bản",
    "m235": "≤ 40%",
    "m470": "≤ 10% (chỉ liếc từ khóa)"
   },
   {
    "n": "2",
    "name": "Trả lời câu hỏi bất ngờ của khách",
    "measure": "Số câu trả lời được trong 5 giây (trên 10 câu ngẫu nhiên)",
    "m235": "6/10",
    "m470": "9/10"
   },
   {
    "n": "3",
    "name": "Xã giao",
    "measure": "Số phút nói không chuyển sang tiếng Việt",
    "m235": "3'",
    "m470": "10'"
   },
   {
    "n": "4",
    "name": "Giải thích tính năng mới, không kịch bản",
    "measure": "Nói liền mạch",
    "m235": "1'",
    "m470": "3'"
   },
   {
    "n": "5",
    "name": "Họp",
    "measure": "Tự đặt câu hỏi, xác nhận lại, nêu ý kiến trong cuộc họp",
    "m235": "—",
    "m470": "Ít nhất 3 lần/cuộc họp"
   },
   {
    "n": "6",
    "name": "Viết Slack/email ngắn",
    "measure": "Số tin nhắn/tuần không cần dịch máy",
    "m235": "3",
    "m470": "10"
   },
   {
    "n": "7",
    "name": "Vốn từ dùng được",
    "measure": "Từ & cụm câu \"đã thuộc\"",
    "m235": "350",
    "m470": "800"
   }
  ],
  "plan": [
   {
    "out": "1 Demo",
    "gd": [
     "D01–D05 theo nấc, có nhìn kịch bản",
     "Chỉ nhìn từ khóa",
     "Demo release mới (bạn nạp)",
     "Chạy thử, tổng duyệt 41'"
    ],
    "groups": "1, 2"
   },
   {
    "out": "2 Khách hỏi bất ngờ",
    "gd": [
     "Câu khách hỏi quanh demo (giọng nam)",
     "Trọng tâm: câu hỏi ngoài kịch bản",
     "Hỏi vặn về logic tính năng",
     "Câu hỏi ngẫu nhiên, 5 giây"
    ],
    "groups": "3, 5"
   },
   {
    "out": "3 Xã giao",
    "gd": [
     "Set-01, Topics 1–3",
     "Topics 4–7, Đề đã chọn lọc",
     "Duy trì (xen ôn)",
     "Xã giao 10' liên tục"
    ],
    "groups": "4"
   },
   {
    "out": "4 Giải thích tính năng",
    "gd": [
     "—",
     "Câu because / after that",
     "Trọng tâm: khung giải thích, Bad vs Clear",
     "Giải thích không kịch bản 3'"
    ],
    "groups": "7"
   },
   {
    "out": "5 Họp",
    "gd": [
     "Câu cứu cánh",
     "Hỏi & xác nhận lại",
     "Báo tiến độ, nêu ý kiến",
     "Họp giả lập"
    ],
    "groups": "5, 6, 8"
   },
   {
    "out": "6 Slack/email",
    "gd": [
     "Tin nhắn báo tiến độ (từ lượt 37)",
     "Hỏi lại, xin dời lịch",
     "Báo lỗi, xác nhận yêu cầu",
     "Tự viết, không mẫu"
    ],
    "groups": "6"
   },
   {
    "out": "7 Vốn từ",
    "gd": [
     "~250 từ",
     "~450",
     "~620",
     "~800"
    ],
    "groups": "—"
   }
  ],
  "quota": [
   {
    "what": "1 Demo: phụ lục từ & câu hỏi chặng 3, 4",
    "target": "5/5 chặng",
    "have": "5/5 (đợt 2)",
    "need": "0"
   },
   {
    "what": "1 Demo: kịch bản D03–D05 đầy đủ",
    "target": "—",
    "have": "mỏng",
    "need": "—"
   },
   {
    "what": "2 Câu khách hỏi",
    "target": "60",
    "have": "~92 (phụ lục ~32 + đợt 3: 20 + đợt 4: 40 ngoài kịch bản)",
    "need": "0"
   },
   {
    "what": "3 Thẻ câu hỏi 3 mức (xã giao)",
    "target": "120",
    "have": "~81 (+34 Đề 2, 4 chọn lọc, đợt 4)",
    "need": "~40 (chọn từ Đề 3, 5, mục G)"
   },
   {
    "what": "4 Bài giải thích tính năng",
    "target": "20",
    "have": "20 (đợt 5)",
    "need": "0"
   },
   {
    "what": "4 Cặp Bad vs Clear",
    "target": "30",
    "have": "30 (đợt 5)",
    "need": "0"
   },
   {
    "what": "5 Tình huống họp",
    "target": "12",
    "have": "12 (đợt 6)",
    "need": "0"
   },
   {
    "what": "Mẫu cụm câu nhóm 1–8",
    "target": "8 nhóm",
    "have": "8 nhóm (đợt 1, 4, 5)",
    "need": "0"
   },
   {
    "what": "6 Mẫu tin nhắn",
    "target": "30",
    "have": "30 (đợt 1, 5)",
    "need": "0"
   },
   {
    "what": "Hội thoại nghe",
    "target": "40",
    "have": "40 (đợt 2, 4, 6)",
    "need": "0"
   },
   {
    "what": "Bài đọc ngắn A2",
    "target": "15",
    "have": "15 (1 có sẵn + 14 đợt 5)",
    "need": "0"
   },
   {
    "what": "7 Danh sách từ cốt lõi",
    "target": "800 (≈300 công việc · 300 đời thường · 200 từ chức năng)",
    "have": "819 (đợt 1: 253 · đợt 4: 204 · đợt 5: 166 · đợt 6: 196)",
    "need": "0"
   }
  ],
  "groups": [
   "Câu đơn & 3 thì: Before, we… / Now, you can… / Next week, we will…",
   "Dẫn dắt khi demo: Look here. / When I click…",
   "Cứu cánh: Could you say that again? / Let me check and get back to you.",
   "Xã giao & hỏi lại: How about you? / How are things on your side?",
   "Hỏi & xác nhận lại: Do you mean…? / So, you want… right?",
   "Báo tiến độ: I have finished… / I'm working on… / It will be ready by Friday.",
   "Giải thích logic: If…, the system will… / because / after that",
   "Ý kiến trong họp: I think… / I suggest we… / What do you think?"
  ],
  "stages": [
   {
    "gd": 1,
    "from": 1,
    "to": 144
   },
   {
    "gd": 2,
    "from": 145,
    "to": 290
   },
   {
    "gd": 3,
    "from": 291,
    "to": 380
   },
   {
    "gd": 4,
    "from": 381,
    "to": 470
   }
  ]
 },
 "patterns": [
  {
   "g": 1,
   "name": "Câu đơn & 3 thì",
   "formula": "Before, … + V-ed → Now, you can + V → Next week, we will + V",
   "ex": [
    {
     "en": "Before, staff wrote appointments on paper.",
     "qr": "wrote [râut] · appointments [ờ-POINT-mầnts] · on paper [on PÂY-pờ]",
     "vi": "Trước đây, nhân viên ghi lịch hẹn ra giấy."
    },
    {
     "en": "Now, you can see all appointments on one screen.",
     "qr": "can see [ken si] · one screen [wăn SKRIN]",
     "vi": "Bây giờ, bạn có thể xem mọi lịch hẹn trên một màn hình."
    },
    {
     "en": "Next week, we will add a new report.",
     "qr": "will add [wiồ ÉĐ] · report [rì-PO:T]",
     "vi": "Tuần sau, chúng tôi sẽ thêm một báo cáo mới."
    },
    {
     "en": "Before, the reminder went to the vet. Now, it goes to the CS team.",
     "qr": "went [went] · goes [gâuz] · CS team [xi-ÉT tim]",
     "vi": "Trước đây, lời nhắc gửi cho bác sĩ. Bây giờ, nó gửi cho team CS."
    },
    {
     "en": "Yesterday, I tested the invoice page. Today, I am fixing two bugs.",
     "qr": "tested [TÉS-tịđ] · fixing [FÍK-sing] · bugs [bắgz]",
     "vi": "Hôm qua tôi đã test trang hóa đơn. Hôm nay tôi đang sửa hai lỗi."
    }
   ]
  },
  {
   "g": 2,
   "name": "Dẫn dắt khi demo",
   "formula": "Look here. · When I click …, the system … · First … Then …",
   "ex": [
    {
     "en": "Look here. This is the new button.",
     "qr": "look here [luk HIA] · new [nju]",
     "vi": "Nhìn chỗ này. Đây là nút mới."
    },
    {
     "en": "When I click Save, the system shows a warning.",
     "qr": "click [klik] · shows [shâuz] · warning [WO-ning]",
     "vi": "Khi tôi bấm Lưu, hệ thống hiện một cảnh báo."
    },
    {
     "en": "Let me show you how it works.",
     "qr": "show you [SHÂU ju] · works [wơks]",
     "vi": "Để tôi cho bạn xem nó chạy thế nào."
    },
    {
     "en": "First, I open the invoice. Then, I click Collect payment.",
     "qr": "first [phơst] · then [đen] · collect payment [kờ-LÉKT PÂY-mần]",
     "vi": "Đầu tiên, tôi mở hóa đơn. Sau đó, tôi bấm Thu tiền."
    },
    {
     "en": "As you can see, the status is now Arrived.",
     "qr": "as you can see [ez ju ken SI] · status [STÂY-tờs] · arrived [ờ-RAIVĐ]",
     "vi": "Như bạn thấy, trạng thái bây giờ là Đã đến."
    }
   ]
  },
  {
   "g": 3,
   "name": "Cứu cánh",
   "formula": "xin nhắc lại · xin nói chậm · hẹn trả lời sau",
   "ex": [
    {
     "en": "Sorry, I didn't catch that.",
     "qr": "didn't catch [ĐÍ-đần KETCH]",
     "vi": "Xin lỗi, tôi nghe chưa kịp."
    },
    {
     "en": "Could you speak a bit slower, please?",
     "qr": "speak [spik] · a bit slower [ờ bít SLÂU-ờ]",
     "vi": "Bạn nói chậm hơn một chút được không?"
    },
    {
     "en": "Let me check and get back to you by tomorrow.",
     "qr": "get back to you [ghét BÉK tu ju] · tomorrow [tờ-MO-râu]",
     "vi": "Để tôi kiểm tra rồi trả lời bạn trước ngày mai."
    },
    {
     "en": "That's a good question. Give me a moment to think.",
     "qr": "question [QUÉS-chần] · moment [MÂU-mần]",
     "vi": "Câu hỏi hay đó. Cho tôi một chút để suy nghĩ."
    },
    {
     "en": "Could you type it in the chat, please?",
     "qr": "type [taip] · chat [chet]",
     "vi": "Bạn gõ vào khung chat giúp tôi được không?"
    }
   ]
  },
  {
   "g": 4,
   "name": "Xã giao & hỏi lại",
   "formula": "chào → hỏi thăm → đáp ngắn → hỏi lại → chào kết",
   "ex": [
    {
     "en": "Nice to see you again.",
     "qr": "nice [nais] · again [ờ-GHEN]",
     "vi": "Rất vui được gặp lại bạn."
    },
    {
     "en": "How was your weekend?",
     "qr": "how was [hau woz] · weekend [UÍK-end]",
     "vi": "Cuối tuần của bạn thế nào?"
    },
    {
     "en": "Really? Tell me more!",
     "qr": "really [RIA-li] · tell me more [tel mi MO]",
     "vi": "Thật à? Kể thêm đi!"
    },
    {
     "en": "That sounds great!",
     "qr": "sounds [saunđz] · great [greit]",
     "vi": "Nghe tuyệt quá!"
    },
    {
     "en": "Have a nice day. Talk to you soon.",
     "qr": "talk [tók] · soon [sun]",
     "vi": "Chúc bạn một ngày tốt lành. Nói chuyện sau nhé."
    }
   ]
  },
  {
   "g": 5,
   "name": "Hỏi & xác nhận lại",
   "formula": "Do you mean …? · So, you want …, right? · Just to confirm, …",
   "ex": [
    {
     "en": "Do you mean the invoice screen or the payment screen?",
     "qr": "do you mean [đu ju MIN] · or [o]",
     "vi": "Ý anh/chị là màn hình hóa đơn hay màn hình thanh toán?"
    },
    {
     "en": "So, you want a warning before staff save, right?",
     "qr": "so you want [sâu ju WÓNT] · before [bì-PHO] · right [rait]",
     "vi": "Vậy anh/chị muốn có cảnh báo trước khi nhân viên lưu, đúng không?"
    },
    {
     "en": "Just to confirm, the deadline is next Friday?",
     "qr": "just to confirm [djắst tu cần-PHƠM] · next Friday [nékst PHRAI-đây]",
     "vi": "Để xác nhận lại, hạn chót là thứ Sáu tuần sau phải không?"
    },
    {
     "en": "Could you give me an example?",
     "qr": "give me [GHÍV mi] · an example [ần ig-ZÉM-pồ]",
     "vi": "Anh/chị cho tôi một ví dụ được không?"
    },
    {
     "en": "Let me repeat to make sure I understand: you need two reports, not one.",
     "qr": "let me repeat [let mi rì-PÍT] · make sure [mêik SHUA] · two reports [tu rì-PO:TS]",
     "vi": "Để tôi nhắc lại cho chắc là tôi hiểu: anh/chị cần hai báo cáo, không phải một."
    },
    {
     "en": "Who will use this feature most?",
     "qr": "who will use [hu wiồ JUZ] · most [mâust]",
     "vi": "Ai sẽ dùng tính năng này nhiều nhất?"
    }
   ]
  },
  {
   "g": 6,
   "name": "Báo tiến độ",
   "formula": "I have finished … (xong) · I'm working on … (đang làm) · It will be ready by … (khi nào xong) · I'm waiting for … (đang chờ)",
   "ex": [
    {
     "en": "Yesterday, I finished the test cases. Today, I'm writing the user guide.",
     "qr": "finished [PHÍ-nisht] · test cases [TEST kêi-sịz] · writing [RAI-ting]",
     "vi": "Hôm qua tôi làm xong các test case. Hôm nay tôi đang viết hướng dẫn sử dụng."
    },
    {
     "en": "I have finished about half of the requirements.",
     "qr": "have finished [hev PHÍ-nisht] · about half [ờ-BAUT HÁF]",
     "vi": "Tôi đã làm xong khoảng một nửa phần yêu cầu."
    },
    {
     "en": "I'm still working on the boarding flow.",
     "qr": "still working on [stiồ UƠ-king on] · boarding flow [BO-đing phlâu]",
     "vi": "Tôi vẫn đang làm luồng lưu trú."
    },
    {
     "en": "I'm waiting for the client's answer about the deposit rule.",
     "qr": "waiting for [UÂY-ting pho] · answer [ÁN-sờ]",
     "vi": "Tôi đang chờ khách trả lời về quy tắc tiền cọc."
    },
    {
     "en": "It will be ready by Wednesday, if the client replies today.",
     "qr": "ready by [RÉ-đi bai] · Wednesday [UÉNZ-đây] · replies [rì-PLAIZ]",
     "vi": "Thứ Tư sẽ xong, nếu hôm nay khách trả lời."
    },
    {
     "en": "There is one problem: the test site is slow, so testing takes longer.",
     "qr": "there is one problem [đe-ờ iz wăn PRÓ-blầm] · slow [slâu] · takes longer [têiks LONG-gờ]",
     "vi": "Có một vấn đề: trang test chạy chậm nên test lâu hơn."
    }
   ]
  },
  {
   "g": 7,
   "name": "Giải thích logic",
   "formula": "If …, the system will … (điều kiện → kết quả) · because … (lý do) · After that, … (bước tiếp) · Otherwise, … (nếu không)",
   "ex": [
    {
     "en": "If the vet is off, the system will show a warning.",
     "qr": "if [ip] · the system will [đờ SÍS-tầm wiồ]",
     "vi": "Nếu bác sĩ nghỉ, hệ thống sẽ hiện cảnh báo."
    },
    {
     "en": "Staff must enter a reason, because every change needs a record.",
     "qr": "because [bì-KÓZ] · needs a record [nidz ờ RÉ-co:đ]",
     "vi": "Nhân viên phải nhập lý do, vì mọi thay đổi đều cần được ghi lại."
    },
    {
     "en": "First, the vet clicks Ready to pay. After that, reception collects the payment.",
     "qr": "after that [ÁP-tờ đét] · collects the payment [cờ-LÉKTS đờ PÂY-mần]",
     "vi": "Đầu tiên bác sĩ bấm Chờ thanh toán. Sau đó lễ tân thu tiền."
    },
    {
     "en": "The vet can add a suggested day. Otherwise, reception gets a task.",
     "qr": "otherwise [Ă-đờ-waiz] · gets a task [ghéts ờ TÁSK]",
     "vi": "Bác sĩ có thể nhập ngày đề xuất. Nếu không, lễ tân sẽ nhận việc."
    },
    {
     "en": "When goods arrive, staff enter the cost. If it is higher, the system will create a task.",
     "qr": "when [wen] · goods arrive [guđz ờ-RAIV]",
     "vi": "Khi hàng về, nhân viên nhập giá. Nếu giá cao hơn, hệ thống sẽ tạo việc."
    },
    {
     "en": "This means staff don't need to check it by hand.",
     "qr": "this means [đis MINZ] · don't need to [đâunt NIĐ tu] · by hand [bai HÉNĐ]",
     "vi": "Nghĩa là nhân viên không cần kiểm tra bằng tay."
    }
   ]
  },
  {
   "g": 8,
   "name": "Ý kiến trong họp",
   "formula": "I think … · I suggest we … · What do you think? (mời người khác nói) · đồng ý / chưa đồng ý một cách lịch sự",
   "ex": [
    {
     "en": "I think we should test it with one clinic first.",
     "qr": "I think [ai THINK] · test it [TÉS-tịt] · first [phơst]",
     "vi": "Tôi nghĩ mình nên thử với một phòng khám trước."
    },
    {
     "en": "I suggest we move this feature to the next sprint.",
     "qr": "I suggest we [ai sờ-DJÉST wi] · the next sprint [đờ nékst SPRINT]",
     "vi": "Tôi đề xuất mình dời tính năng này sang sprint sau."
    },
    {
     "en": "How do you feel about this idea?",
     "qr": "how do you feel about [hau đu ju PHIL ờ-BAUT]",
     "vi": "Mọi người thấy ý này thế nào?"
    },
    {
     "en": "I agree with Ben. It's simple for staff.",
     "qr": "I agree with [ai ờ-GRI wiđ] · it's simple [ịts SÍM-pồ]",
     "vi": "Tôi đồng ý với Ben. Nó đơn giản cho nhân viên."
    },
    {
     "en": "I see your point, but I'm worried about the deadline.",
     "qr": "I see your point [ai si jo POINT] · worried about [UƠ-riđ ờ-BAUT]",
     "vi": "Tôi hiểu ý anh, nhưng tôi lo về hạn chót."
    },
    {
     "en": "Maybe we can ask the client before we decide.",
     "qr": "maybe we can [MÂY-bi wi ken] · ask the client [ásk đờ KLAI-ần] · before we decide [bì-PHO wi đì-SAIĐ]",
     "vi": "Có lẽ mình nên hỏi khách trước khi quyết định."
    }
   ]
  }
 ],
 "cueCards": [
  {
   "id": 1,
   "title": "A Person You Met Once and Want to Know More About",
   "task": "Describe a person you only met once recently and want to know more about",
   "say": [
    "Who he/she is",
    "When you met him/her",
    "Why you want to know more about him/her",
    "And explain how you feel about him/her"
   ],
   "qs": [
    "What should we not talk about when we meet a person for the first time?",
    "What can we do to leave a good impression on people we meet for the first time?",
    "What qualities make true friends?"
   ]
  },
  {
   "id": 2,
   "title": "A Friend of Yours Who Is Creative",
   "task": "Describe a friend of yours who is creative",
   "say": [
    "Who he/she is",
    "How you met him/her",
    "What materials he/she uses when making things by hand",
    "And explain why you think he/ she is a creative person"
   ],
   "qs": [
    "Does creativity come from nature or nurture?",
    "Do you think creativity is important for everyone?",
    "Do you think art classes are important for children?"
   ]
  },
  {
   "id": 3,
   "title": "A Person You Know Who Has Healthy Habits and a Healthy Daily Routine",
   "task": "Describe a person you know who has healthy habits and a healthy daily routine",
   "say": [
    "Who this person is",
    "How you got to know each other",
    "What he/she does to keep this lifestyle",
    "And explain how you feel about him/her"
   ],
   "qs": [
    "Does the government play an important role in promoting healthy lifestyles in a community?",
    "What effect does stress have on health?",
    "Which group pays more attention to health, young people or old people?"
   ]
  },
  {
   "id": 4,
   "title": "A Person Who Taught You a New Skill",
   "task": "Describe a person who taught you a new skill",
   "say": [
    "Who this person is",
    "What skill they taught you",
    "How they taught you",
    "And explain how useful the skill has been"
   ],
   "qs": [
    "Is it important for everyone to have a specialised skill?",
    "Is it easier for children to learn new skills than adults?"
   ]
  },
  {
   "id": 5,
   "title": "A Person Who Loves Learning History",
   "task": "Describe a person you know who loves learning history",
   "say": [
    "Who this person is",
    "What they like about history",
    "How they learn it",
    "And explain why you think they find it interesting"
   ],
   "qs": [
    "Do you think people should learn ancient history before modern history?",
    "Is it important to learn how people in the past lived their lives?"
   ]
  },
  {
   "id": 6,
   "title": "A Person Good at Making Things by Hand",
   "task": "Describe a person who is good at making things by hand",
   "say": [
    "Who this person is",
    "What he/she makes",
    "What materials or tools he/she uses",
    "And explain why you think this person is skilled"
   ],
   "qs": [
    "Does art, like music or theatre, have an impact on society?",
    "What impact can artistic buildings have on society?"
   ]
  },
  {
   "id": 7,
   "title": "A Person You Know Who Loves Taking Photos",
   "task": "Describe a person you know who really likes taking photos",
   "say": [
    "Who the person is",
    "When and how you got to know them",
    "Where they take photos",
    "And explain how you feel about them"
   ],
   "qs": [
    "When do people like taking photos?",
    "What are the downsides of constantly taking photos while travelling?"
   ]
  },
  {
   "id": 8,
   "title": "A Very Organised Person You Know",
   "task": "Describe a person you know who is very organised",
   "say": [
    "Who this person is",
    "What this person does to stay organised",
    "When you have noticed this quality",
    "And explain why you admire it"
   ],
   "qs": [
    "Is it important for managers to be well organised?",
    "What can people do to become more organised?"
   ]
  },
  {
   "id": 9,
   "title": "A Happy Person You Know",
   "task": "Describe a happy person you know",
   "say": [
    "Who this person is",
    "What they are like",
    "How they show their happiness",
    "And explain why you think they are happy"
   ],
   "qs": [
    "Do you think doing a job you enjoy is more important than other factors?",
    "When do you think people are happiest?"
   ]
  },
  {
   "id": 10,
   "title": "A Person Who Did Something Difficult and Was Successful",
   "task": "Describe a person you know who did something difficult and was successful",
   "say": [
    "Who this person is",
    "What they did",
    "Why it was difficult",
    "And explain how you feel about their achievement"
   ],
   "qs": [
    "Is it important to challenge yourself?",
    "What types of challenges do people face today?"
   ]
  },
  {
   "id": 11,
   "title": "A Popular Person You Know",
   "task": "Describe a popular person you know",
   "say": [
    "Who this person is",
    "What kind of person they are",
    "When you see them",
    "And explain why you think they are popular"
   ],
   "qs": [
    "Why do people want to be popular?",
    "Is it easier to become popular nowadays?"
   ]
  },
  {
   "id": 12,
   "title": "A Successful Sportsperson You Admire",
   "task": "Describe a successful sportsperson you admire",
   "say": [
    "Who he/she is",
    "What you know about him/her",
    "What he/she is like",
    "What achievements they have made",
    "And explain why you admire them"
   ],
   "qs": [
    "Why are there so few top athletes?",
    "Is it easy to identify children’s talents at an early age?"
   ]
  },
  {
   "id": 13,
   "title": "Someone Older Than You Whom You Admire",
   "task": "Describe someone who is older than you that you admire",
   "say": [
    "Who this person is",
    "How you knew this person",
    "What kinds of things you like to do together",
    "And explain how you feel about this person"
   ],
   "qs": [
    "Why is there a generation gap between young and old?",
    "Has the quality of life for older people improved compared to the past?"
   ]
  },
  {
   "id": 14,
   "title": "A Way/Change That Helps You Save a Lot of Time",
   "task": "Describe a way/change that helps you save a lot of time",
   "say": [
    "What it is",
    "How you implement it",
    "How difficult it is",
    "And explain how you feel about it"
   ],
   "qs": [
    "What can schools do to help students learn time management?",
    "Is it necessary for children to learn time management?"
   ]
  },
  {
   "id": 15,
   "title": "An Impressive Lesson or Course",
   "task": "Describe a lesson or class that you found impressive",
   "say": [
    "What the lesson was about",
    "Who taught it",
    "When and where you had it",
    "And explain why you found it impressive"
   ],
   "qs": [
    "Do you think it is important for people to keep learning throughout their lives?",
    "What are the benefits of learning from experience rather than from books?"
   ]
  },
  {
   "id": 16,
   "title": "A Gift You Would Like to Buy for a Friend",
   "task": "Describe a gift you would like to buy for a friend",
   "say": [
    "What the gift is",
    "Who you would give it to",
    "Why you want to buy this gift",
    "And explain whether it would be difficult to buy this gift"
   ],
   "qs": [
    "Is it easier to buy gifts for older or younger people?",
    "What are the advantages of giving handmade gifts?"
   ]
  },
  {
   "id": 17,
   "title": "A Piece of Technology That You Didn’t Know How to Use",
   "task": "Describe a piece of technology that you didn’t know how to use (e.g. a computer, a smartphone, etc.)",
   "say": [
    "What it was",
    "Why you didn’t know how to use it",
    "Whether you learned to use it at last",
    "And explain how you felt about it"
   ],
   "qs": [
    "Do you think AI will replace us in companies?",
    "Do you think it is good to use technology in education?",
    "Are there any disadvantages of using technology?"
   ]
  },
  {
   "id": 18,
   "title": "A Book You Enjoyed Reading and That Made You Happy",
   "task": "Describe a book you enjoyed reading and that made you happy",
   "say": [
    "What kind of book it was",
    "What it was about",
    "Why you read it",
    "And explain why it made you happy"
   ],
   "qs": [
    "How can parents help children develop a love of reading?",
    "Why do some people prefer watching movies to reading books?",
    "Do you think people today read less than before? Why?"
   ]
  },
  {
   "id": 19,
   "title": "A Building You Like",
   "task": "Describe a building you like",
   "say": [
    "Where it is",
    "What it looks like",
    "What it is used for",
    "And explain why you like it"
   ],
   "qs": [
    "What impact can artistic buildings have on society?",
    "Do you think people’s sense of aesthetics is influenced by their culture?"
   ]
  },
  {
   "id": 20,
   "title": "A Movie You Did Not Like",
   "task": "Describe a movie you did not enjoy",
   "say": [
    "What the movie was",
    "When and where you watched it",
    "Why you did not like it",
    "And explain how you felt after watching it"
   ],
   "qs": [
    "What kinds of movies are most popular in your country?",
    "Do you think watching movies is a good way to learn about a culture?"
   ]
  },
  {
   "id": 21,
   "title": "An Enjoyable Evening with Friends",
   "task": "Describe an enjoyable evening you had with your friends",
   "say": [
    "When and where it was",
    "What you did",
    "Who you spent the evening with",
    "And explain why it was enjoyable"
   ],
   "qs": [
    "What are the differences between young and old people’s leisure activities?",
    "What can people do to bring family members closer together?"
   ]
  },
  {
   "id": 22,
   "title": "A New Skill Learned as a Child",
   "task": "Describe a new skill you learned when you were a child",
   "say": [
    "What the skill was",
    "Who taught you this skill",
    "How you learned it",
    "And explain how you felt about learning it"
   ],
   "qs": [
    "Can a child learn skills from another child?",
    "Is it easier for children to learn new skills than adults?"
   ]
  },
  {
   "id": 23,
   "title": "Something Lost in a Public Place",
   "task": "Describe something you lost in a public place",
   "say": [
    "What it was",
    "Where you lost it",
    "What you did to find it",
    "And explain how you felt"
   ],
   "qs": [
    "Do you think that people are generally honest when they find lost things?",
    "Is it important to teach children about honesty?"
   ]
  },
  {
   "id": 24,
   "title": "An Impressive Party or Gathering",
   "task": "Describe a party or gathering that made a strong impression on you",
   "say": [
    "What occasion it was",
    "Who was there",
    "What happened",
    "And explain why it impressed you"
   ],
   "qs": [
    "What are the differences between young people’s and older people’s leisure activities?",
    "What can people do to bring family members closer together?"
   ]
  },
  {
   "id": 25,
   "title": "A Time When You Had to Listen to Something Uninteresting",
   "task": "Describe a time when someone talked about something you were not interested in but you kept listening",
   "say": [
    "Who the person was",
    "What they talked about",
    "Why you kept listening",
    "And explain how you felt"
   ],
   "qs": [
    "How can we tell if someone is listening carefully?",
    "What kind of topics do young people like to talk about?"
   ]
  },
  {
   "id": 26,
   "title": "Saving Money to Buy Something Special",
   "task": "Describe a time when you saved money to buy something special",
   "say": [
    "What the special thing was",
    "Why you wanted to buy it",
    "How you saved money for it",
    "And explain how you felt after buying it"
   ],
   "qs": [
    "Is it easier to spend money or save money?",
    "What kind of things do people usually save money for?"
   ]
  },
  {
   "id": 27,
   "title": "A Famous Person You Saw Being Interviewed",
   "task": "Describe a time you watched a famous person being interviewed",
   "say": [
    "Who the famous person was",
    "What the interview was about",
    "When and where you watched it",
    "And explain how you felt about it"
   ],
   "qs": [
    "Why do we need to attend interviews when applying for jobs?",
    "What should people do to prepare for a job interview?"
   ]
  },
  {
   "id": 28,
   "title": "A Time You Made an Important Decision and Were Happy with the Result",
   "task": "Describe a time when you made an important decision and were happy with the result",
   "say": [
    "What the decision was",
    "When you made it",
    "How you made the decision",
    "And explain why you were happy with the result"
   ],
   "qs": [
    "Is it important to be independent when making decisions?",
    "What are the advantages and disadvantages of making decisions quickly?"
   ]
  },
  {
   "id": 29,
   "title": "A Time You Received Good Service in a Shop",
   "task": "Describe a time when you received good service in a shop or store",
   "say": [
    "Where the shop is",
    "When you went there",
    "What service you received",
    "And explain how you felt about it"
   ],
   "qs": [
    "Can consumption drive economic growth?",
    "What are the advantages and disadvantages of online shopping?"
   ]
  },
  {
   "id": 30,
   "title": "An Activity You Do Regularly That Feels Like a Waste of Time",
   "task": "Describe an activity you do regularly that you think is a waste of time",
   "say": [
    "What it is",
    "When you usually do it",
    "Why you do it",
    "And explain why you think it is a waste of time"
   ],
   "qs": [
    "Is it good to have a daily routine?",
    "Why do some people refuse to follow rules?"
   ]
  },
  {
   "id": 31,
   "title": "A Short Trip You Often Take But Do Not Like",
   "task": "Describe a short trip you often take but do not like",
   "say": [
    "Where you go",
    "When you go there",
    "Why you go there",
    "And explain why you do not like the trip"
   ],
   "qs": [
    "Which is better for knowing a country: travelling or reading books about it?",
    "Who prefers travelling abroad, the young or the old?"
   ]
  },
  {
   "id": 32,
   "title": "A Time When You Helped Someone",
   "task": "Describe a time when you helped someone",
   "say": [
    "Where you helped him/her",
    "Why you helped",
    "How you helped",
    "And explain how you felt about it"
   ],
   "qs": [
    "Should children be taught to be kind to others?",
    "Should parents give children advice? Why?",
    "Should parents help their kids with their homework?"
   ]
  },
  {
   "id": 33,
   "title": "A Natural Place in Your City You Enjoy Visiting",
   "task": "Describe a natural place in your city that you enjoy visiting",
   "say": [
    "Where it is",
    "What it is like",
    "How often you go there",
    "And explain why you enjoy it"
   ],
   "qs": [
    "Which is more important, protecting the environment or developing the economy?",
    "Should cities have more natural spaces?"
   ]
  },
  {
   "id": 34,
   "title": "A City You Have Been to and Would Like to Visit Again",
   "task": "Describe a city you have been to and would like to visit again",
   "say": [
    "What city it is",
    "When you went there",
    "Why you went there",
    "And explain why you would like to visit it again"
   ],
   "qs": [
    "What are the advantages of living in a city?",
    "How have cities changed over the past few decades?"
   ]
  },
  {
   "id": 35,
   "title": "A Crowded Place You Visited",
   "task": "Describe a crowded place you went to",
   "say": [
    "Where it was",
    "When you went there",
    "Who you went with",
    "What you did there",
    "And how you felt about it"
   ],
   "qs": [
    "Do you think it is a good trend to have more and larger cities?",
    "Why do people go to crowded places?"
   ]
  },
  {
   "id": 36,
   "title": "A Noisy Place You Have Been To",
   "task": "Describe a noisy place you have been to",
   "say": [
    "Where it was",
    "When you went there",
    "What you did there",
    "And explain why you feel it is noisy"
   ],
   "qs": [
    "How can people consider others’ feelings when chatting in public?",
    "Which is exposed to more noise, the city or the countryside?"
   ]
  }
 ],
 "viDict": [
  [
   "màn hình",
   "screen"
  ],
  [
   "bấm",
   "click"
  ],
  [
   "nút",
   "button"
  ],
  [
   "trang",
   "page"
  ],
  [
   "thẻ",
   "tab"
  ],
  [
   "danh sách",
   "list"
  ],
  [
   "ô nhập",
   "field"
  ],
  [
   "bộ lọc",
   "filter"
  ],
  [
   "tìm kiếm",
   "search"
  ],
  [
   "lưu",
   "save"
  ],
  [
   "hủy",
   "cancel"
  ],
  [
   "xóa",
   "delete"
  ],
  [
   "sửa",
   "edit"
  ],
  [
   "cập nhật",
   "update"
  ],
  [
   "tạo",
   "create"
  ],
  [
   "mở",
   "open"
  ],
  [
   "đóng",
   "close"
  ],
  [
   "hiện",
   "show"
  ],
  [
   "cho xem",
   "show"
  ],
  [
   "ẩn",
   "hide"
  ],
  [
   "chọn",
   "select"
  ],
  [
   "thêm",
   "add"
  ],
  [
   "bỏ ra",
   "remove"
  ],
  [
   "kiểm tra",
   "check"
  ],
  [
   "kiểm thử",
   "test"
  ],
  [
   "lỗi phần mềm",
   "bug"
  ],
  [
   "vấn đề",
   "issue"
  ],
  [
   "tính năng",
   "feature"
  ],
  [
   "bản phát hành",
   "release"
  ],
  [
   "phiên bản",
   "version"
  ],
  [
   "hệ thống",
   "system"
  ],
  [
   "người dùng",
   "user"
  ],
  [
   "quản trị viên",
   "admin"
  ],
  [
   "vai trò",
   "role"
  ],
  [
   "quyền",
   "permission"
  ],
  [
   "dữ liệu",
   "data"
  ],
  [
   "báo cáo",
   "report"
  ],
  [
   "bảng điều khiển",
   "dashboard"
  ],
  [
   "cài đặt",
   "settings"
  ],
  [
   "trạng thái",
   "status"
  ],
  [
   "bản ghi",
   "record"
  ],
  [
   "ghi lại",
   "record"
  ],
  [
   "nhật ký hệ thống",
   "log"
  ],
  [
   "ghi chú",
   "note"
  ],
  [
   "việc cần làm",
   "task"
  ],
  [
   "hạn chót",
   "deadline"
  ],
  [
   "cuộc họp",
   "meeting"
  ],
  [
   "buổi demo",
   "demo"
  ],
  [
   "khách hàng",
   "client"
  ],
  [
   "nhóm",
   "team"
  ],
  [
   "lập trình viên",
   "developer"
  ],
  [
   "người kiểm thử",
   "tester"
  ],
  [
   "yêu cầu",
   "requirement"
  ],
  [
   "góp ý",
   "feedback"
  ],
  [
   "câu hỏi",
   "question"
  ],
  [
   "câu trả lời",
   "answer"
  ],
  [
   "lựa chọn",
   "option"
  ],
  [
   "thay đổi",
   "change"
  ],
  [
   "bước",
   "step"
  ],
  [
   "luồng",
   "flow"
  ],
  [
   "quy tắc",
   "rule"
  ],
  [
   "ví dụ",
   "example"
  ],
  [
   "giải pháp",
   "solution"
  ],
  [
   "kế hoạch",
   "plan"
  ],
  [
   "lịch",
   "schedule"
  ],
  [
   "lịch hẹn",
   "appointment"
  ],
  [
   "dời lịch",
   "reschedule"
  ],
  [
   "lời nhắc",
   "reminder"
  ],
  [
   "hóa đơn",
   "invoice"
  ],
  [
   "khoản thanh toán",
   "payment"
  ],
  [
   "số dư",
   "balance"
  ],
  [
   "tiền cọc",
   "deposit"
  ],
  [
   "hoàn tiền",
   "refund"
  ],
  [
   "tiền mặt",
   "cash"
  ],
  [
   "tiền dư",
   "credit"
  ],
  [
   "giá",
   "price"
  ],
  [
   "tổng",
   "total"
  ],
  [
   "số tiền",
   "amount"
  ],
  [
   "lý do",
   "reason"
  ],
  [
   "cảnh báo",
   "warning"
  ],
  [
   "tin nhắn",
   "message"
  ],
  [
   "email",
   "email"
  ],
  [
   "xác nhận",
   "confirm"
  ],
  [
   "duyệt",
   "approve"
  ],
  [
   "xem lại",
   "review"
  ],
  [
   "rà soát",
   "review"
  ],
  [
   "làm xong",
   "finish"
  ],
  [
   "bắt đầu",
   "start"
  ],
  [
   "sẵn sàng",
   "ready"
  ],
  [
   "xong",
   "done"
  ],
  [
   "trễ",
   "late"
  ],
  [
   "khẩn",
   "urgent"
  ],
  [
   "độ ưu tiên",
   "priority"
  ],
  [
   "sprint",
   "sprint"
  ],
  [
   "báo giá",
   "estimate"
  ],
  [
   "ước tính",
   "estimate"
  ],
  [
   "chi nhánh",
   "branch"
  ],
  [
   "phòng khám",
   "clinic"
  ],
  [
   "nhân viên",
   "staff"
  ],
  [
   "chủ",
   "owner"
  ],
  [
   "thú cưng",
   "pet"
  ],
  [
   "lượt khám",
   "visit"
  ],
  [
   "tồn kho",
   "stock"
  ],
  [
   "đơn hàng",
   "order"
  ],
  [
   "đặt hàng",
   "order"
  ],
  [
   "nhà cung cấp",
   "supplier"
  ],
  [
   "buổi sáng",
   "morning"
  ],
  [
   "buổi chiều",
   "afternoon"
  ],
  [
   "buổi tối",
   "evening"
  ],
  [
   "ban đêm",
   "night"
  ],
  [
   "hôm nay",
   "today"
  ],
  [
   "ngày mai",
   "tomorrow"
  ],
  [
   "hôm qua",
   "yesterday"
  ],
  [
   "tuần",
   "week"
  ],
  [
   "cuối tuần",
   "weekend"
  ],
  [
   "tháng",
   "month"
  ],
  [
   "năm",
   "year"
  ],
  [
   "thời gian",
   "time"
  ],
  [
   "giờ",
   "hour"
  ],
  [
   "phút",
   "minute"
  ],
  [
   "ngày",
   "day"
  ],
  [
   "gia đình",
   "family"
  ],
  [
   "bạn bè",
   "friend"
  ],
  [
   "nhà",
   "home"
  ],
  [
   "văn phòng",
   "office"
  ],
  [
   "cà phê",
   "coffee"
  ],
  [
   "đồ ăn",
   "food"
  ],
  [
   "bữa sáng",
   "breakfast"
  ],
  [
   "bữa trưa",
   "lunch"
  ],
  [
   "bữa tối",
   "dinner"
  ],
  [
   "nước",
   "water"
  ],
  [
   "thời tiết",
   "weather"
  ],
  [
   "mưa",
   "rain"
  ],
  [
   "nóng",
   "hot"
  ],
  [
   "lạnh",
   "cold"
  ],
  [
   "mệt",
   "tired"
  ],
  [
   "bận",
   "busy"
  ],
  [
   "rảnh",
   "free"
  ],
  [
   "vui",
   "happy"
  ],
  [
   "buồn",
   "sad"
  ],
  [
   "ốm",
   "sick"
  ],
  [
   "khỏe",
   "fine"
  ],
  [
   "ngủ",
   "sleep"
  ],
  [
   "thức dậy",
   "wake up"
  ],
  [
   "ăn",
   "eat"
  ],
  [
   "uống",
   "drink"
  ],
  [
   "nấu ăn",
   "cook"
  ],
  [
   "đi bộ",
   "walk"
  ],
  [
   "chạy",
   "run"
  ],
  [
   "lái xe",
   "drive"
  ],
  [
   "đi",
   "go"
  ],
  [
   "đến",
   "come"
  ],
  [
   "làm việc",
   "work"
  ],
  [
   "học",
   "learn"
  ],
  [
   "đọc",
   "read"
  ],
  [
   "viết",
   "write"
  ],
  [
   "nghe",
   "listen"
  ],
  [
   "nói",
   "say"
  ],
  [
   "trò chuyện",
   "talk"
  ],
  [
   "gọi điện",
   "call"
  ],
  [
   "xem",
   "watch"
  ],
  [
   "chơi",
   "play"
  ],
  [
   "thích",
   "like"
  ],
  [
   "yêu",
   "love"
  ],
  [
   "rất thích",
   "love"
  ],
  [
   "muốn",
   "want"
  ],
  [
   "cần",
   "need"
  ],
  [
   "cảm thấy",
   "feel"
  ],
  [
   "nghĩ",
   "think"
  ],
  [
   "biết",
   "know"
  ],
  [
   "hiểu",
   "understand"
  ],
  [
   "nhớ",
   "remember"
  ],
  [
   "quên",
   "forget"
  ],
  [
   "giúp",
   "help"
  ],
  [
   "thử",
   "try"
  ],
  [
   "mua",
   "buy"
  ],
  [
   "trả tiền",
   "pay"
  ],
  [
   "đi du lịch",
   "travel"
  ],
  [
   "chuyến đi",
   "trip"
  ],
  [
   "kỳ nghỉ",
   "vacation"
  ],
  [
   "phim",
   "movie"
  ],
  [
   "âm nhạc",
   "music"
  ],
  [
   "sách",
   "book"
  ],
  [
   "đặt",
   "book"
  ],
  [
   "điện thoại",
   "phone"
  ],
  [
   "ô tô",
   "car"
  ],
  [
   "xe đạp",
   "bicycle"
  ],
  [
   "xe máy",
   "motorbike"
  ],
  [
   "đường phố",
   "street"
  ],
  [
   "thành phố",
   "city"
  ],
  [
   "đất nước",
   "country"
  ],
  [
   "tiền",
   "money"
  ],
  [
   "công việc",
   "work"
  ],
  [
   "cuộc sống",
   "life"
  ],
  [
   "tốt",
   "good"
  ],
  [
   "tệ",
   "bad"
  ],
  [
   "dễ",
   "easy"
  ],
  [
   "khó",
   "difficult"
  ],
  [
   "mới",
   "new"
  ],
  [
   "cũ",
   "old"
  ],
  [
   "to",
   "big"
  ],
  [
   "nhỏ",
   "small"
  ],
  [
   "nhanh",
   "fast"
  ],
  [
   "chậm",
   "slow"
  ],
  [
   "sớm",
   "early"
  ],
  [
   "thường xuyên",
   "usually"
  ],
  [
   "thường thường",
   "usually"
  ],
  [
   "thỉnh thoảng",
   "sometimes"
  ],
  [
   "tôi",
   "I"
  ],
  [
   "bạn",
   "you"
  ],
  [
   "chúng tôi",
   "we"
  ],
  [
   "họ",
   "they"
  ],
  [
   "nó",
   "it"
  ],
  [
   "cái này",
   "this"
  ],
  [
   "cái đó",
   "that"
  ],
  [
   "những cái này",
   "these"
  ],
  [
   "những cái đó",
   "those"
  ],
  [
   "của tôi",
   "my"
  ],
  [
   "của bạn",
   "your"
  ],
  [
   "của chúng tôi",
   "our"
  ],
  [
   "một",
   "a"
  ],
  [
   "và",
   "and"
  ],
  [
   "nhưng",
   "but"
  ],
  [
   "hoặc",
   "or"
  ],
  [
   "nên",
   "so"
  ],
  [
   "vì",
   "because"
  ],
  [
   "nếu",
   "if"
  ],
  [
   "khi",
   "when"
  ],
  [
   "sau khi",
   "after"
  ],
  [
   "trước khi",
   "before"
  ],
  [
   "sau đó",
   "after that"
  ],
  [
   "với",
   "with"
  ],
  [
   "không có",
   "without"
  ],
  [
   "cho",
   "for"
  ],
  [
   "trong",
   "in"
  ],
  [
   "để",
   "to"
  ],
  [
   "từ",
   "from"
  ],
  [
   "trên",
   "on"
  ],
  [
   "vào",
   "on"
  ],
  [
   "tại",
   "at"
  ],
  [
   "lúc",
   "when"
  ],
  [
   "trước",
   "by"
  ],
  [
   "bởi",
   "by"
  ],
  [
   "về",
   "about"
  ],
  [
   "của",
   "of"
  ],
  [
   "có thể",
   "can"
  ],
  [
   "sẽ",
   "will"
  ],
  [
   "phải",
   "must"
  ],
  [
   "có",
   "have"
  ],
  [
   "đã",
   "already"
  ],
  [
   "làm",
   "do"
  ],
  [
   "là",
   "be"
  ],
  [
   "thì",
   "be"
  ],
  [
   "không",
   "not"
  ],
  [
   "ở đó",
   "there"
  ],
  [
   "ở đây",
   "here"
  ],
  [
   "cái gì",
   "what"
  ],
  [
   "cái nào",
   "which"
  ],
  [
   "thế nào",
   "how"
  ],
  [
   "hợp đồng",
   "contract"
  ],
  [
   "bảng giá",
   "price list"
  ],
  [
   "giảm giá",
   "discount"
  ],
  [
   "dùng thử",
   "trial"
  ],
  [
   "hỗ trợ",
   "support"
  ],
  [
   "liên hệ",
   "contact"
  ],
  [
   "tài khoản",
   "account"
  ],
  [
   "đăng nhập",
   "log in"
  ],
  [
   "mật khẩu",
   "password"
  ],
  [
   "lỗi",
   "error"
  ],
  [
   "ảnh chụp màn hình",
   "screenshot"
  ],
  [
   "máy in",
   "printer"
  ],
  [
   "sập",
   "crash"
  ],
  [
   "bản sao lưu",
   "backup"
  ],
  [
   "bảo mật",
   "security"
  ],
  [
   "nhập",
   "import"
  ],
  [
   "xuất",
   "export"
  ],
  [
   "tệp",
   "file"
  ],
  [
   "định dạng",
   "format"
  ],
  [
   "hướng dẫn",
   "guide"
  ],
  [
   "đào tạo",
   "training"
  ],
  [
   "buổi",
   "session"
  ],
  [
   "slide trình bày",
   "slides"
  ],
  [
   "bản ghi hình",
   "recording"
  ],
  [
   "video",
   "video"
  ],
  [
   "lời mời họp",
   "invite"
  ],
  [
   "trùng lịch",
   "conflict"
  ],
  [
   "chương trình họp",
   "agenda"
  ],
  [
   "ticket công việc",
   "ticket"
  ],
  [
   "kịch bản kiểm thử",
   "test case"
  ],
  [
   "user story",
   "user story"
  ],
  [
   "phạm vi",
   "scope"
  ],
  [
   "rủi ro",
   "risk"
  ],
  [
   "việc đang chặn",
   "blocker"
  ],
  [
   "bàn giao",
   "hand over"
  ],
  [
   "làm thay",
   "cover"
  ],
  [
   "nghỉ phép",
   "leave"
  ],
  [
   "vắc-xin",
   "vaccine"
  ],
  [
   "chip định danh",
   "microchip"
  ],
  [
   "chuồng",
   "cage"
  ],
  [
   "khu nội trú",
   "ward"
  ],
  [
   "nhập viện",
   "admission"
  ],
  [
   "xuất viện",
   "discharge"
  ],
  [
   "đơn thuốc",
   "prescription"
  ],
  [
   "lượt kê lại",
   "refill"
  ],
  [
   "liều",
   "dose"
  ],
  [
   "xét nghiệm",
   "lab"
  ],
  [
   "kết quả",
   "result"
  ],
  [
   "lịch sử",
   "history"
  ],
  [
   "bản tóm tắt",
   "summary"
  ],
  [
   "chữ ký",
   "signature"
  ],
  [
   "biên lai",
   "receipt"
  ],
  [
   "bản sao kê",
   "statement"
  ],
  [
   "doanh thu",
   "revenue"
  ],
  [
   "nợ",
   "debt"
  ],
  [
   "điều chỉnh",
   "adjustment"
  ],
  [
   "chuyển",
   "transfer"
  ],
  [
   "ngân hàng",
   "bank"
  ],
  [
   "ngân sách",
   "budget"
  ],
  [
   "kinh doanh",
   "sales"
  ],
  [
   "doanh số",
   "sales"
  ],
  [
   "quản lý",
   "manager"
  ],
  [
   "lễ tân",
   "receptionist"
  ],
  [
   "điều dưỡng",
   "nurse"
  ],
  [
   "bác sĩ thú y",
   "vet"
  ],
  [
   "cách xử lý tạm",
   "workaround"
  ],
  [
   "triển khai",
   "deploy"
  ],
  [
   "máy chủ",
   "server"
  ],
  [
   "trả lời",
   "answer"
  ],
  [
   "đúng tiến độ",
   "on track"
  ],
  [
   "tiến độ",
   "progress"
  ],
  [
   "mục tiêu",
   "goal"
  ],
  [
   "quyết định",
   "decide"
  ],
  [
   "đồng ý",
   "agree"
  ],
  [
   "không đồng ý",
   "disagree"
  ],
  [
   "đề xuất",
   "suggest"
  ],
  [
   "giải thích",
   "explain"
  ],
  [
   "nhắc lại",
   "repeat"
  ],
  [
   "làm rõ",
   "clarify"
  ],
  [
   "quê",
   "hometown"
  ],
  [
   "căn hộ",
   "apartment"
  ],
  [
   "hàng xóm",
   "neighbor"
  ],
  [
   "giao thông",
   "traffic"
  ],
  [
   "kẹt xe",
   "traffic jam"
  ],
  [
   "xe buýt",
   "bus"
  ],
  [
   "sân bay",
   "airport"
  ],
  [
   "khách sạn",
   "hotel"
  ],
  [
   "biển",
   "beach"
  ],
  [
   "núi",
   "mountain"
  ],
  [
   "sông",
   "river"
  ],
  [
   "công viên",
   "park"
  ],
  [
   "chợ",
   "market"
  ],
  [
   "siêu thị",
   "supermarket"
  ],
  [
   "nhà hàng",
   "restaurant"
  ],
  [
   "thực đơn",
   "menu"
  ],
  [
   "món ăn",
   "food"
  ],
  [
   "cơm",
   "rice"
  ],
  [
   "gạo",
   "rice"
  ],
  [
   "canh",
   "soup"
  ],
  [
   "súp",
   "soup"
  ],
  [
   "gà",
   "chicken"
  ],
  [
   "thịt heo",
   "pork"
  ],
  [
   "cá",
   "fish"
  ],
  [
   "rau",
   "vegetables"
  ],
  [
   "trái cây",
   "fruit"
  ],
  [
   "món tráng miệng",
   "dessert"
  ],
  [
   "đường",
   "sugar"
  ],
  [
   "trà",
   "tea"
  ],
  [
   "nước ép",
   "juice"
  ],
  [
   "sữa",
   "milk"
  ],
  [
   "sinh nhật",
   "birthday"
  ],
  [
   "bữa tiệc",
   "party"
  ],
  [
   "quà",
   "gift"
  ],
  [
   "đám cưới",
   "wedding"
  ],
  [
   "lễ hội",
   "festival"
  ],
  [
   "anh",
   "you"
  ],
  [
   "em trai",
   "younger brother"
  ],
  [
   "chị",
   "you"
  ],
  [
   "em gái",
   "younger sister"
  ],
  [
   "bố",
   "father"
  ],
  [
   "mẹ",
   "mother"
  ],
  [
   "con",
   "child"
  ],
  [
   "trẻ em",
   "kids"
  ],
  [
   "anh chị em họ",
   "cousin"
  ],
  [
   "sở thích",
   "hobby"
  ],
  [
   "thể thao",
   "sports"
  ],
  [
   "bơi lội",
   "swimming"
  ],
  [
   "phòng tập",
   "gym"
  ],
  [
   "bài hát",
   "song"
  ],
  [
   "ảnh",
   "photo"
  ],
  [
   "quần áo",
   "clothes"
  ],
  [
   "giày",
   "shoes"
  ],
  [
   "mùa",
   "season"
  ],
  [
   "mùa hè",
   "summer"
  ],
  [
   "mùa đông",
   "winter"
  ],
  [
   "nắng",
   "sunny"
  ],
  [
   "nhiều mây",
   "cloudy"
  ],
  [
   "yên tĩnh",
   "quiet"
  ],
  [
   "ồn",
   "noisy"
  ],
  [
   "đông đúc",
   "crowded"
  ],
  [
   "sạch",
   "clean"
  ],
  [
   "rẻ",
   "cheap"
  ],
  [
   "đắt",
   "expensive"
  ],
  [
   "đẹp",
   "beautiful"
  ],
  [
   "thú vị",
   "interesting"
  ],
  [
   "chán",
   "bored"
  ],
  [
   "buồn cười",
   "funny"
  ],
  [
   "tốt bụng",
   "kind"
  ],
  [
   "lịch sự",
   "polite"
  ],
  [
   "thân thiện",
   "friendly"
  ],
  [
   "thói quen",
   "habit"
  ],
  [
   "thư giãn",
   "relaxed"
  ],
  [
   "tận hưởng",
   "enjoy"
  ],
  [
   "ở lại",
   "stay"
  ],
  [
   "ăn mừng",
   "celebrate"
  ],
  [
   "thích hơn",
   "prefer"
  ],
  [
   "đã đi",
   "went"
  ],
  [
   "đã đến",
   "came"
  ],
  [
   "đã có",
   "had"
  ],
  [
   "đã làm",
   "did"
  ],
  [
   "đã làm ra",
   "made"
  ],
  [
   "đã nhận",
   "got"
  ],
  [
   "đã lấy",
   "took"
  ],
  [
   "đã thấy",
   "saw"
  ],
  [
   "đã nói",
   "said"
  ],
  [
   "đã kể",
   "told"
  ],
  [
   "đã đưa",
   "gave"
  ],
  [
   "đã tìm thấy",
   "found"
  ],
  [
   "đã nghĩ",
   "thought"
  ],
  [
   "đã biết",
   "knew"
  ],
  [
   "đã mua",
   "bought"
  ],
  [
   "đã mang",
   "brought"
  ],
  [
   "đã gửi",
   "sent"
  ],
  [
   "đã tiêu",
   "spent"
  ],
  [
   "đã gặp",
   "met"
  ],
  [
   "đã rời",
   "left"
  ],
  [
   "đã giữ",
   "kept"
  ],
  [
   "đã cảm thấy",
   "felt"
  ],
  [
   "đã bắt đầu",
   "began"
  ],
  [
   "đã viết",
   "wrote"
  ],
  [
   "đã lái",
   "drove"
  ],
  [
   "đã ăn",
   "ate"
  ],
  [
   "đã uống",
   "drank"
  ],
  [
   "đã ngủ",
   "slept"
  ],
  [
   "đã chạy",
   "ran"
  ],
  [
   "đã rồi",
   "already"
  ],
  [
   "vẫn",
   "still"
  ],
  [
   "chưa",
   "not yet"
  ],
  [
   "vừa mới",
   "just"
  ],
  [
   "cũng",
   "also"
  ],
  [
   "chỉ",
   "only"
  ],
  [
   "có lẽ",
   "maybe"
  ],
  [
   "thật sự",
   "really"
  ],
  [
   "rất",
   "very"
  ],
  [
   "quá",
   "very"
  ],
  [
   "đủ",
   "enough"
  ],
  [
   "lại",
   "again"
  ],
  [
   "chẳng bao lâu",
   "soon"
  ],
  [
   "sau",
   "later"
  ],
  [
   "cách đây",
   "ago"
  ],
  [
   "từ khi",
   "since"
  ],
  [
   "cho đến khi",
   "until"
  ],
  [
   "trong suốt",
   "during"
  ],
  [
   "trong khi",
   "while"
  ],
  [
   "gần như",
   "almost"
  ],
  [
   "nếu không thì",
   "otherwise"
  ],
  [
   "thay vào đó",
   "instead"
  ],
  [
   "thay vì",
   "instead of"
  ],
  [
   "tự động",
   "automatically"
  ],
  [
   "bằng tay",
   "manually"
  ],
  [
   "điều kiện",
   "condition"
  ],
  [
   "mục đích",
   "purpose"
  ],
  [
   "lợi ích",
   "benefit"
  ],
  [
   "khác biệt",
   "difference"
  ],
  [
   "so sánh",
   "compare"
  ],
  [
   "bao gồm",
   "include"
  ],
  [
   "loại trừ",
   "exclude"
  ],
  [
   "phụ thuộc vào",
   "depend on"
  ],
  [
   "xảy ra",
   "happen"
  ],
  [
   "xuất hiện",
   "appear"
  ],
  [
   "biến mất",
   "disappear"
  ],
  [
   "cho phép",
   "allow"
  ],
  [
   "ngăn chặn",
   "prevent"
  ],
  [
   "bắt buộc",
   "require"
  ],
  [
   "không bắt buộc",
   "optional"
  ],
  [
   "mặc định",
   "default"
  ],
  [
   "giới hạn",
   "limit"
  ],
  [
   "dưới",
   "under"
  ],
  [
   "tối đa",
   "at most"
  ],
  [
   "ít nhất",
   "at least"
  ],
  [
   "chính xác",
   "correct"
  ],
  [
   "đúng",
   "right"
  ],
  [
   "sai",
   "wrong"
  ],
  [
   "trống",
   "empty"
  ],
  [
   "có sẵn",
   "available"
  ],
  [
   "bị khóa",
   "locked"
  ],
  [
   "nhìn thấy được",
   "visible"
  ],
  [
   "bị ẩn",
   "hidden"
  ],
  [
   "riêng",
   "separate"
  ],
  [
   "giống",
   "the same"
  ],
  [
   "tương tự",
   "similar"
  ],
  [
   "đơn giản",
   "simple"
  ],
  [
   "phức tạp",
   "complicated"
  ],
  [
   "rõ ràng",
   "clear"
  ],
  [
   "khó hiểu",
   "confusing"
  ],
  [
   "an toàn",
   "safe"
  ],
  [
   "từng bước",
   "step by step"
  ],
  [
   "tóm lại",
   "in short"
  ],
  [
   "điều này nghĩa là",
   "this means"
  ],
  [
   "kết quả là",
   "as a result"
  ],
  [
   "trước hết",
   "first"
  ],
  [
   "cuối cùng",
   "finally"
  ],
  [
   "ý kiến",
   "opinion"
  ],
  [
   "ý tưởng",
   "idea"
  ],
  [
   "ý",
   "point"
  ],
  [
   "luận điểm",
   "point"
  ],
  [
   "mối lo",
   "concern"
  ],
  [
   "lo lắng",
   "worried"
  ],
  [
   "đồng ý với",
   "agree with"
  ],
  [
   "không đồng ý với",
   "disagree with"
  ],
  [
   "quan trọng",
   "important"
  ],
  [
   "thảo luận",
   "discuss"
  ],
  [
   "biên bản họp",
   "minutes"
  ],
  [
   "việc cần làm sau họp",
   "action item"
  ],
  [
   "theo dõi",
   "follow up"
  ],
  [
   "hoãn",
   "postpone"
  ],
  [
   "tham dự",
   "join"
  ],
  [
   "tham gia",
   "join"
  ],
  [
   "trình bày",
   "present"
  ],
  [
   "chia sẻ màn hình",
   "share screen"
  ],
  [
   "tắt tiếng",
   "mute"
  ],
  [
   "bật tiếng",
   "unmute"
  ],
  [
   "ngắt lời",
   "interrupt"
  ],
  [
   "xin lỗi ngắt lời",
   "sorry to interrupt"
  ],
  [
   "cứ nói đi",
   "go ahead"
  ],
  [
   "nhân tiện",
   "by the way"
  ],
  [
   "dù sao",
   "anyway"
  ],
  [
   "thật ra",
   "actually"
  ],
  [
   "theo tôi",
   "in my opinion"
  ],
  [
   "thật lòng mà nói",
   "to be honest"
  ],
  [
   "hợp lý",
   "that makes sense"
  ],
  [
   "ý hay",
   "good point"
  ],
  [
   "cũng phải",
   "fair enough"
  ],
  [
   "tiêu đề",
   "subject"
  ],
  [
   "đính kèm",
   "attach"
  ],
  [
   "tệp đính kèm",
   "attachment"
  ],
  [
   "chuyển tiếp",
   "forward"
  ],
  [
   "trả lời tất cả",
   "reply all"
  ],
  [
   "trân trọng",
   "regards"
  ],
  [
   "thông báo",
   "let know"
  ],
  [
   "báo gấp",
   "short notice"
  ],
  [
   "sự xác nhận",
   "confirmation"
  ],
  [
   "sự phê duyệt",
   "approval"
  ],
  [
   "từ chối",
   "refuse"
  ],
  [
   "mong đợi",
   "expected"
  ],
  [
   "thực tế",
   "actual"
  ],
  [
   "các bước",
   "steps"
  ],
  [
   "trình duyệt",
   "browser"
  ],
  [
   "tải lại",
   "refresh"
  ],
  [
   "nguyên nhân",
   "cause"
  ],
  [
   "đã đưa lên",
   "live"
  ],
  [
   "danh sách việc chờ",
   "backlog"
  ],
  [
   "việc giao hàng",
   "delivery"
  ],
  [
   "chất lượng",
   "quality"
  ],
  [
   "sự kiên nhẫn",
   "patience"
  ],
  [
   "xin lỗi",
   "sorry"
  ],
  [
   "sự bất tiện",
   "inconvenience"
  ],
  [
   "sớm nhất có thể",
   "as soon as possible"
  ],
  [
   "báo tôi biết",
   "let me know"
  ],
  [
   "cảm ơn trước",
   "thanks in advance"
  ],
  [
   "mong chờ",
   "look forward to"
  ],
  [
   "thay mặt",
   "on behalf of"
  ],
  [
   "theo như",
   "according to"
  ],
  [
   "về việc",
   "regarding"
  ],
  [
   "chi tiết",
   "detail"
  ],
  [
   "tổng quan",
   "overview"
  ],
  [
   "tài liệu",
   "document"
  ],
  [
   "mẫu",
   "template"
  ],
  [
   "danh sách kiểm tra",
   "checklist"
  ],
  [
   "chính sách",
   "policy"
  ],
  [
   "quy trình",
   "process"
  ],
  [
   "chịu trách nhiệm",
   "responsible"
  ],
  [
   "kích thước màn hình",
   "screen size"
  ],
  [
   "bố cục",
   "layout"
  ],
  [
   "cột",
   "column"
  ],
  [
   "dòng",
   "row"
  ],
  [
   "bảng",
   "table"
  ],
  [
   "biểu đồ",
   "chart"
  ],
  [
   "biểu tượng",
   "icon"
  ],
  [
   "thanh bên",
   "sidebar"
  ],
  [
   "đầu trang",
   "header"
  ],
  [
   "thanh thông báo",
   "banner"
  ],
  [
   "cửa sổ bật lên",
   "popup"
  ],
  [
   "biểu mẫu",
   "form"
  ],
  [
   "ô đánh dấu",
   "checkbox"
  ],
  [
   "danh sách thả xuống",
   "dropdown"
  ],
  [
   "công tắc bật tắt",
   "toggle"
  ],
  [
   "kéo",
   "drag"
  ],
  [
   "thả",
   "drop"
  ],
  [
   "cuộn",
   "scroll"
  ],
  [
   "rê chuột",
   "hover"
  ],
  [
   "chạm",
   "tap"
  ],
  [
   "gõ",
   "type"
  ],
  [
   "tải lên",
   "upload"
  ],
  [
   "tải xuống",
   "download"
  ],
  [
   "đồng bộ",
   "sync"
  ],
  [
   "mẫu tin nhắn",
   "message template"
  ],
  [
   "kênh",
   "channel"
  ],
  [
   "đường dẫn",
   "link"
  ],
  [
   "mã",
   "code"
  ],
  [
   "số",
   "number"
  ],
  [
   "số lượng",
   "quantity"
  ],
  [
   "đơn vị",
   "unit"
  ],
  [
   "phần trăm",
   "percent"
  ],
  [
   "hằng ngày",
   "every day"
  ],
  [
   "hằng tuần",
   "every week"
  ],
  [
   "hằng tháng",
   "monthly"
  ],
  [
   "hằng năm",
   "yearly"
  ],
  [
   "nhật ký kiểm soát",
   "audit log"
  ],
  [
   "quyền truy cập",
   "access"
  ],
  [
   "lần lượt từng người",
   "round the table"
  ],
  [
   "lượt",
   "turn"
  ],
  [
   "tách",
   "split"
  ],
  [
   "lộ trình thời gian",
   "timeline"
  ],
  [
   "mốc",
   "milestone"
  ],
  [
   "buổi khởi động",
   "kick-off"
  ],
  [
   "họp rút kinh nghiệm",
   "retrospective"
  ],
  [
   "diễn ra tốt",
   "went well"
  ],
  [
   "cải thiện",
   "improve"
  ],
  [
   "chốt",
   "freeze"
  ],
  [
   "vội vàng",
   "rushed"
  ],
  [
   "hỏi thăm tiến độ",
   "check in"
  ],
  [
   "cập nhật lại với nhau",
   "catch up"
  ],
  [
   "thống nhất",
   "align"
  ],
  [
   "đồng thuận",
   "consensus"
  ],
  [
   "biểu quyết",
   "vote"
  ],
  [
   "phương án khác",
   "alternative"
  ],
  [
   "đánh đổi",
   "trade-off"
  ],
  [
   "ưu và nhược",
   "pros and cons"
  ],
  [
   "tác động",
   "impact"
  ],
  [
   "công sức",
   "effort"
  ],
  [
   "năng lực  của team",
   "capacity"
  ],
  [
   "khối lượng việc",
   "workload"
  ],
  [
   "làm thêm giờ",
   "work overtime"
  ],
  [
   "đúng lịch",
   "on schedule"
  ],
  [
   "chậm tiến độ",
   "behind schedule"
  ],
  [
   "vượt tiến độ",
   "ahead of schedule"
  ],
  [
   "hết giờ",
   "out of time"
  ],
  [
   "câu hỏi cuối",
   "last question"
  ],
  [
   "cùng hiểu một ý",
   "same page"
  ],
  [
   "ghi chép",
   "take notes"
  ],
  [
   "giao việc",
   "assign"
  ],
  [
   "xung phong",
   "volunteer"
  ],
  [
   "phụ trách",
   "be in charge of"
  ],
  [
   "người đầu mối",
   "contact person"
  ],
  [
   "bên liên quan",
   "stakeholder"
  ],
  [
   "người tài trợ dự án",
   "sponsor"
  ],
  [
   "đồng đội",
   "teammate"
  ],
  [
   "đồng nghiệp",
   "colleague"
  ],
  [
   "người mới",
   "newcomer"
  ],
  [
   "chào đón",
   "welcome"
  ],
  [
   "giới thiệu",
   "introduce"
  ],
  [
   "hội nhập người mới",
   "onboarding"
  ],
  [
   "sự cố",
   "incident"
  ],
  [
   "mất dịch vụ",
   "outage"
  ],
  [
   "đang lỗi",
   "failing"
  ],
  [
   "ngừng chạy",
   "down"
  ],
  [
   "cổng",
   "gateway"
  ],
  [
   "làm lại được",
   "reproduce"
  ],
  [
   "ghi lỗi",
   "log a bug"
  ],
  [
   "mức nghiêm trọng",
   "severity"
  ],
  [
   "nghiêm trọng",
   "critical"
  ],
  [
   "nguyên nhân gốc",
   "root cause"
  ],
  [
   "bản sửa gấp",
   "hotfix"
  ],
  [
   "quay lại bản cũ",
   "rollback"
  ],
  [
   "thời gian ngừng",
   "downtime"
  ],
  [
   "bảo trì",
   "maintenance"
  ],
  [
   "đưa vào dùng thật",
   "go live"
  ],
  [
   "ngày chạy thật",
   "go-live date"
  ],
  [
   "trang thử nghiệm",
   "test site"
  ],
  [
   "môi trường thật",
   "production"
  ],
  [
   "đạt",
   "passed"
  ],
  [
   "không đạt",
   "failed"
  ],
  [
   "ngoại trừ",
   "except"
  ],
  [
   "nghiệm thu",
   "acceptance"
  ],
  [
   "ký duyệt",
   "sign off"
  ],
  [
   "sẵn sàng để test",
   "ready for testing"
  ],
  [
   "lỗi quay lại",
   "regression"
  ],
  [
   "ổn định",
   "stable"
  ],
  [
   "tạm thời",
   "temporary"
  ],
  [
   "lâu dài",
   "permanent"
  ],
  [
   "bị ảnh hưởng",
   "affected"
  ],
  [
   "ảnh hưởng tới người dùng",
   "impact on users"
  ],
  [
   "trang tình trạng",
   "status page"
  ],
  [
   "thời gian ước tính",
   "estimated time"
  ],
  [
   "đã giải quyết",
   "resolved"
  ],
  [
   "họp phân tích sau sự cố",
   "post-mortem"
  ],
  [
   "chuỗi",
   "chain"
  ],
  [
   "chăm sóc khách hàng",
   "client success"
  ],
  [
   "gia hạn hợp đồng",
   "renewal"
  ],
  [
   "ngày hóa đơn",
   "invoice date"
  ],
  [
   "ngày đến hạn",
   "due date"
  ],
  [
   "quá hạn",
   "overdue"
  ],
  [
   "điều khoản thanh toán",
   "payment terms"
  ],
  [
   "thời gian dùng thử",
   "trial period"
  ],
  [
   "gói thuê bao",
   "subscription"
  ],
  [
   "giấy phép",
   "license"
  ],
  [
   "yêu cầu tính năng",
   "feature request"
  ],
  [
   "lộ trình sản phẩm",
   "roadmap"
  ],
  [
   "đối thủ",
   "competitor"
  ],
  [
   "tăng trưởng",
   "growth"
  ],
  [
   "chỉ tiêu",
   "target"
  ],
  [
   "thông tin hữu ích",
   "insight"
  ],
  [
   "xu hướng",
   "trend"
  ],
  [
   "tăng",
   "increase"
  ],
  [
   "giảm",
   "reduce"
  ],
  [
   "giữ nguyên",
   "stay the same"
  ],
  [
   "so với",
   "compared to"
  ],
  [
   "tháng trước",
   "last month"
  ],
  [
   "quý này",
   "this quarter"
  ],
  [
   "mỗi tháng",
   "per month"
  ],
  [
   "trung bình",
   "on average"
  ],
  [
   "hài lòng",
   "satisfied"
  ],
  [
   "phàn nàn",
   "complain"
  ],
  [
   "kỳ vọng",
   "expectation"
  ],
  [
   "sự tin tưởng",
   "trust"
  ],
  [
   "mối quan hệ",
   "relationship"
  ],
  [
   "ngắn hạn",
   "short-term"
  ],
  [
   "đôi bên cùng có lợi",
   "win-win"
  ],
  [
   "công bằng mà nói",
   "to be fair"
  ],
  [
   "mặt khác",
   "on the other hand"
  ],
  [
   "nói cách khác",
   "in other words"
  ],
  [
   "vấn đề là",
   "the thing is"
  ],
  [
   "để tôi nghĩ",
   "let me think"
  ],
  [
   "biết vậy tốt quá",
   "good to know"
  ],
  [
   "không sao đâu",
   "no worries"
  ],
  [
   "nghe được đó",
   "sounds good"
  ],
  [
   "tôi không chắc",
   "I'm not sure"
  ],
  [
   "tôi sẽ tìm hiểu",
   "I'll find out"
  ],
  [
   "cứ báo tôi nhé",
   "keep me posted"
  ],
  [
   "cứ từ từ",
   "take your time"
  ],
  [
   "phòng khi",
   "just in case"
  ],
  [
   "theo tôi biết",
   "as far as I know"
  ],
  [
   "nếu tôi không nhầm",
   "if I'm not wrong"
  ],
  [
   "nói ngắn gọn",
   "long story short"
  ],
  [
   "cho đến giờ",
   "so far"
  ],
  [
   "lúc này",
   "at the moment"
  ],
  [
   "tùy",
   "it depends"
  ],
  [
   "đằng nào cũng được",
   "either way"
  ],
  [
   "cuối ngày",
   "end of the day"
  ],
  [
   "việc đầu tiên sáng mai",
   "first thing tomorrow"
  ],
  [
   "chúc một ngày tốt lành",
   "have a nice day"
  ],
  [
   "khu phố",
   "neighborhood"
  ],
  [
   "đi lại hằng ngày",
   "commute"
  ],
  [
   "giờ cao điểm",
   "rush hour"
  ],
  [
   "đi uống cà phê",
   "grab a coffee"
  ],
  [
   "đi dạo",
   "go for a walk"
  ],
  [
   "thức khuya",
   "stay up late"
  ],
  [
   "ngủ nướng",
   "sleep in"
  ],
  [
   "ngày nghỉ",
   "holiday"
  ],
  [
   "cuối tuần dài",
   "long weekend"
  ],
  [
   "nghỉ ngơi tại chỗ",
   "staycation"
  ],
  [
   "ngắm cảnh",
   "sightseeing"
  ],
  [
   "quà lưu niệm",
   "souvenir"
  ],
  [
   "món địa phương",
   "local food"
  ],
  [
   "đồ ăn đường phố",
   "street food"
  ],
  [
   "cay",
   "spicy"
  ],
  [
   "ngọt",
   "sweet"
  ],
  [
   "mặn",
   "salty"
  ],
  [
   "chua",
   "sour"
  ],
  [
   "ngon",
   "delicious"
  ],
  [
   "tự làm ở nhà",
   "homemade"
  ],
  [
   "công thức nấu ăn",
   "recipe"
  ],
  [
   "nguyên liệu",
   "ingredient"
  ],
  [
   "đồ tạp hóa",
   "grocery"
  ],
  [
   "việc nhà",
   "housework"
  ],
  [
   "giặt giũ",
   "laundry"
  ],
  [
   "cây",
   "plant"
  ],
  [
   "vườn",
   "garden"
  ],
  [
   "dắt chó đi dạo",
   "walk the dog"
  ],
  [
   "thể lực",
   "fitness"
  ],
  [
   "giãn cơ",
   "stretch"
  ],
  [
   "căng thẳng",
   "stressed"
  ],
  [
   "yên bình",
   "peaceful"
  ],
  [
   "hào hứng",
   "excited"
  ],
  [
   "mệt mỏi",
   "tired"
  ],
  [
   "tuyệt vời",
   "great"
  ],
  [
   "kinh khủng",
   "terrible"
  ],
  [
   "dự báo thời tiết",
   "weather forecast"
  ],
  [
   "ẩm",
   "humid"
  ],
  [
   "se lạnh",
   "chilly"
  ],
  [
   "mưa to",
   "heavy rain"
  ],
  [
   "chuyển mùa",
   "season change"
  ],
  [
   "tuổi thơ",
   "childhood"
  ],
  [
   "kỷ niệm",
   "memory"
  ],
  [
   "ước mơ",
   "dream"
  ],
  [
   "lên kế hoạch trước",
   "plan ahead"
  ],
  [
   "tiết kiệm tiền",
   "save money"
  ],
  [
   "podcast",
   "podcast"
  ],
  [
   "phim bộ",
   "series"
  ],
  [
   "tập phim",
   "episode"
  ],
  [
   "mạng xã hội",
   "social media"
  ],
  [
   "tin tức",
   "news"
  ],
  [
   "nhóm cùng sở thích",
   "hobby group"
  ],
  [
   "bởi vì",
   "because"
  ],
  [
   "tại vì",
   "because"
  ],
  [
   "do",
   "because"
  ],
  [
   "cho nên",
   "so"
  ],
  [
   "vì vậy",
   "so"
  ],
  [
   "vì thế",
   "so"
  ],
  [
   "nhưng mà",
   "but"
  ],
  [
   "mà",
   "but"
  ],
  [
   "cùng với",
   "and"
  ],
  [
   "hay là",
   "or"
  ],
  [
   "tới khi",
   "until"
  ],
  [
   "mặc dù",
   "although"
  ],
  [
   "dù",
   "although"
  ],
  [
   "thực ra",
   "actually"
  ],
  [
   "tất nhiên",
   "of course"
  ],
  [
   "dĩ nhiên",
   "of course"
  ],
  [
   "chắc là",
   "maybe"
  ],
  [
   "chắc",
   "maybe"
  ],
  [
   "hình như",
   "it seems"
  ],
  [
   "thực sự",
   "really"
  ],
  [
   "lắm",
   "very"
  ],
  [
   "hơi",
   "a bit"
  ],
  [
   "khá",
   "quite"
  ],
  [
   "nữa",
   "more"
  ],
  [
   "vẫn còn",
   "still"
  ],
  [
   "sắp",
   "soon"
  ],
  [
   "đang",
   "now"
  ],
  [
   "luôn luôn",
   "always"
  ],
  [
   "lúc nào cũng",
   "always"
  ],
  [
   "thường",
   "usually"
  ],
  [
   "đôi khi",
   "sometimes"
  ],
  [
   "hiếm khi",
   "rarely"
  ],
  [
   "không bao giờ",
   "never"
  ],
  [
   "một lần nữa",
   "again"
  ],
  [
   "cùng nhau",
   "together"
  ],
  [
   "một mình",
   "alone"
  ],
  [
   "chẳng hạn",
   "for example"
  ],
  [
   "nói chung",
   "in general"
  ],
  [
   "đặc biệt là",
   "especially"
  ],
  [
   "ngoài ra",
   "also"
  ],
  [
   "của bọn tôi",
   "our"
  ],
  [
   "mình",
   "I"
  ],
  [
   "em",
   "I"
  ],
  [
   "bọn tôi",
   "we"
  ],
  [
   "tụi mình",
   "we"
  ],
  [
   "bọn họ",
   "they"
  ],
  [
   "anh ấy",
   "he"
  ],
  [
   "ông ấy",
   "he"
  ],
  [
   "cô ấy",
   "she"
  ],
  [
   "chị ấy",
   "she"
  ],
  [
   "bà ấy",
   "she"
  ],
  [
   "ai đó",
   "someone"
  ],
  [
   "mọi người",
   "everyone"
  ],
  [
   "điều này",
   "this"
  ],
  [
   "điều đó",
   "that"
  ],
  [
   "mọi thứ",
   "everything"
  ],
  [
   "tất cả mọi thứ",
   "everything"
  ],
  [
   "không có gì",
   "nothing"
  ],
  [
   "gì",
   "what"
  ],
  [
   "tại sao",
   "why"
  ],
  [
   "sao",
   "why"
  ],
  [
   "vì sao",
   "why"
  ],
  [
   "như thế nào",
   "how"
  ],
  [
   "làm sao",
   "how"
  ],
  [
   "ở đâu",
   "where"
  ],
  [
   "đâu",
   "where"
  ],
  [
   "bao giờ",
   "when"
  ],
  [
   "khi nào",
   "when"
  ],
  [
   "lúc nào",
   "when"
  ],
  [
   "bao nhiêu",
   "how many"
  ],
  [
   "bao lâu",
   "how long"
  ],
  [
   "ai",
   "who"
  ],
  [
   "vâng",
   "yes"
  ],
  [
   "dạ",
   "yes"
  ],
  [
   "ừ",
   "yes"
  ],
  [
   "đúng rồi",
   "yes"
  ],
  [
   "không phải",
   "no"
  ],
  [
   "được rồi",
   "okay"
  ],
  [
   "ok",
   "okay"
  ],
  [
   "ổn",
   "okay"
  ],
  [
   "hôm kia",
   "the day before yesterday"
  ],
  [
   "ngày kia",
   "the day after tomorrow"
  ],
  [
   "sáng nay",
   "this morning"
  ],
  [
   "chiều nay",
   "this afternoon"
  ],
  [
   "tối nay",
   "tonight"
  ],
  [
   "tối qua",
   "last night"
  ],
  [
   "đêm qua",
   "last night"
  ],
  [
   "sáng mai",
   "tomorrow morning"
  ],
  [
   "tuần này",
   "this week"
  ],
  [
   "tuần trước",
   "last week"
  ],
  [
   "tuần rồi",
   "last week"
  ],
  [
   "tuần sau",
   "next week"
  ],
  [
   "tuần tới",
   "next week"
  ],
  [
   "tháng này",
   "this month"
  ],
  [
   "tháng sau",
   "next month"
  ],
  [
   "tháng tới",
   "next month"
  ],
  [
   "năm nay",
   "this year"
  ],
  [
   "năm ngoái",
   "last year"
  ],
  [
   "năm trước",
   "last year"
  ],
  [
   "năm sau",
   "next year"
  ],
  [
   "năm tới",
   "next year"
  ],
  [
   "cuối tuần này",
   "this weekend"
  ],
  [
   "cuối tuần trước",
   "last weekend"
  ],
  [
   "đầu tuần",
   "early this week"
  ],
  [
   "cuối tháng",
   "end of the month"
  ],
  [
   "sáng",
   "morning"
  ],
  [
   "buổi trưa",
   "noon"
  ],
  [
   "trưa",
   "noon"
  ],
  [
   "chiều",
   "afternoon"
  ],
  [
   "tối",
   "evening"
  ],
  [
   "đêm",
   "night"
  ],
  [
   "nửa đêm",
   "midnight"
  ],
  [
   "giờ ăn trưa",
   "lunchtime"
  ],
  [
   "bây giờ",
   "now"
  ],
  [
   "hiện tại",
   "now"
  ],
  [
   "lúc nãy",
   "a moment ago"
  ],
  [
   "vừa nãy",
   "a moment ago"
  ],
  [
   "hồi nãy",
   "a moment ago"
  ],
  [
   "lát nữa",
   "later"
  ],
  [
   "chút nữa",
   "later"
  ],
  [
   "tí nữa",
   "later"
  ],
  [
   "muộn",
   "late"
  ],
  [
   "đúng giờ",
   "on time"
  ],
  [
   "kịp",
   "in time"
  ],
  [
   "kịp giờ",
   "in time"
  ],
  [
   "trễ hạn",
   "late"
  ],
  [
   "deadline",
   "deadline"
  ],
  [
   "gần đây",
   "nearby"
  ],
  [
   "dạo này",
   "recently"
  ],
  [
   "dạo gần đây",
   "recently"
  ],
  [
   "trước đây",
   "before"
  ],
  [
   "ngày xưa",
   "before"
  ],
  [
   "hồi trước",
   "before"
  ],
  [
   "sau này",
   "in the future"
  ],
  [
   "trong tương lai",
   "in the future"
  ],
  [
   "mỗi ngày",
   "every day"
  ],
  [
   "hàng ngày",
   "every day"
  ],
  [
   "mỗi tuần",
   "every week"
  ],
  [
   "mỗi sáng",
   "every morning"
  ],
  [
   "cả ngày",
   "all day"
  ],
  [
   "cả tuần",
   "all week"
  ],
  [
   "nửa ngày",
   "half a day"
  ],
  [
   "một ngày",
   "one day"
  ],
  [
   "hai ngày",
   "two days"
  ],
  [
   "vài ngày",
   "a few days"
  ],
  [
   "mấy ngày",
   "a few days"
  ],
  [
   "một tuần",
   "one week"
  ],
  [
   "một tiếng",
   "one hour"
  ],
  [
   "nửa tiếng",
   "half an hour"
  ],
  [
   "mười lăm phút",
   "fifteen minutes"
  ],
  [
   "vài phút",
   "a few minutes"
  ],
  [
   "mấy phút",
   "a few minutes"
  ],
  [
   "một lúc",
   "a while"
  ],
  [
   "một lát",
   "a while"
  ],
  [
   "lâu",
   "long"
  ],
  [
   "lâu rồi",
   "a long time"
  ],
  [
   "tiếng",
   "hour"
  ],
  [
   "giây",
   "second"
  ],
  [
   "thứ hai",
   "Monday"
  ],
  [
   "thứ ba",
   "Tuesday"
  ],
  [
   "thứ tư",
   "Wednesday"
  ],
  [
   "thứ năm",
   "Thursday"
  ],
  [
   "thứ sáu",
   "Friday"
  ],
  [
   "thứ bảy",
   "Saturday"
  ],
  [
   "chủ nhật",
   "Sunday"
  ],
  [
   "ngày lễ",
   "holiday"
  ],
  [
   "ngày làm việc",
   "working day"
  ],
  [
   "tết",
   "Lunar New Year"
  ],
  [
   "giáng sinh",
   "Christmas"
  ],
  [
   "noel",
   "Christmas"
  ],
  [
   "rất mệt",
   "very tired"
  ],
  [
   "mệt lắm",
   "very tired"
  ],
  [
   "kiệt sức",
   "exhausted"
  ],
  [
   "đuối",
   "exhausted"
  ],
  [
   "buồn ngủ",
   "sleepy"
  ],
  [
   "khỏe mạnh",
   "healthy"
  ],
  [
   "bệnh",
   "sick"
  ],
  [
   "bị bệnh",
   "sick"
  ],
  [
   "đau đầu",
   "headache"
  ],
  [
   "nhức đầu",
   "headache"
  ],
  [
   "đau bụng",
   "stomachache"
  ],
  [
   "sốt",
   "fever"
  ],
  [
   "bị sốt",
   "fever"
  ],
  [
   "cảm",
   "a cold"
  ],
  [
   "bị cảm",
   "a cold"
  ],
  [
   "cảm cúm",
   "a cold"
  ],
  [
   "ho",
   "cough"
  ],
  [
   "đau",
   "hurt"
  ],
  [
   "hạnh phúc",
   "happy"
  ],
  [
   "vui vẻ",
   "cheerful"
  ],
  [
   "háo hức",
   "excited"
  ],
  [
   "phấn khích",
   "excited"
  ],
  [
   "lo",
   "take care of"
  ],
  [
   "áp lực",
   "stressed"
  ],
  [
   "stress",
   "stressed"
  ],
  [
   "bực",
   "annoyed"
  ],
  [
   "bực mình",
   "annoyed"
  ],
  [
   "khó chịu",
   "annoyed"
  ],
  [
   "tức",
   "angry"
  ],
  [
   "tức giận",
   "angry"
  ],
  [
   "giận",
   "angry"
  ],
  [
   "sợ",
   "afraid"
  ],
  [
   "ngại",
   "shy"
  ],
  [
   "mắc cỡ",
   "shy"
  ],
  [
   "xấu hổ",
   "shy"
  ],
  [
   "buồn chán",
   "bored"
  ],
  [
   "chán nản",
   "down"
  ],
  [
   "thất vọng",
   "disappointed"
  ],
  [
   "ngạc nhiên",
   "surprised"
  ],
  [
   "bất ngờ",
   "surprised"
  ],
  [
   "bối rối",
   "confused"
  ],
  [
   "rối",
   "confused"
  ],
  [
   "hồi hộp",
   "nervous"
  ],
  [
   "tự tin",
   "confident"
  ],
  [
   "bình tĩnh",
   "calm"
  ],
  [
   "thoải mái",
   "comfortable"
  ],
  [
   "tự hào",
   "proud"
  ],
  [
   "biết ơn",
   "grateful"
  ],
  [
   "cô đơn",
   "lonely"
  ],
  [
   "bận rộn",
   "busy"
  ],
  [
   "rảnh rỗi",
   "free"
  ],
  [
   "đói",
   "hungry"
  ],
  [
   "đói bụng",
   "hungry"
  ],
  [
   "khát",
   "thirsty"
  ],
  [
   "khát nước",
   "thirsty"
  ],
  [
   "no",
   "full"
  ],
  [
   "tốt hơn",
   "better"
  ],
  [
   "đỡ hơn",
   "better"
  ],
  [
   "tệ hơn",
   "worse"
  ],
  [
   "bình thường",
   "normal"
  ],
  [
   "tâm trạng",
   "mood"
  ],
  [
   "cảm giác",
   "feeling"
  ],
  [
   "năng lượng",
   "energy"
  ],
  [
   "có động lực",
   "motivated"
  ],
  [
   "mất tập trung",
   "distracted"
  ],
  [
   "tập trung",
   "focus"
  ],
  [
   "quá tải",
   "overloaded"
  ],
  [
   "nhẹ nhõm",
   "relieved"
  ],
  [
   "trải qua",
   "go through"
  ],
  [
   "ở",
   "stay"
  ],
  [
   "sống",
   "live"
  ],
  [
   "tới",
   "come"
  ],
  [
   "về nhà",
   "go home"
  ],
  [
   "quay lại",
   "come back"
  ],
  [
   "trở lại",
   "come back"
  ],
  [
   "rời",
   "leave"
  ],
  [
   "rời đi",
   "leave"
  ],
  [
   "đi làm",
   "go to work"
  ],
  [
   "tan làm",
   "finish work"
  ],
  [
   "tan ca",
   "finish work"
  ],
  [
   "hết giờ làm",
   "finish work"
  ],
  [
   "đi học",
   "go to school"
  ],
  [
   "đi ngủ",
   "go to bed"
  ],
  [
   "dậy",
   "wake up"
  ],
  [
   "ngủ dậy",
   "get up"
  ],
  [
   "ăn sáng",
   "have breakfast"
  ],
  [
   "ăn trưa",
   "have lunch"
  ],
  [
   "ăn tối",
   "have dinner"
  ],
  [
   "nấu",
   "cook"
  ],
  [
   "tắm",
   "take a shower"
  ],
  [
   "rửa",
   "wash"
  ],
  [
   "dọn dẹp",
   "clean"
  ],
  [
   "dọn",
   "clean"
  ],
  [
   "giặt đồ",
   "do the laundry"
  ],
  [
   "mặc",
   "wear"
  ],
  [
   "thay đồ",
   "get changed"
  ],
  [
   "chạy bộ",
   "jog"
  ],
  [
   "tập thể dục",
   "exercise"
  ],
  [
   "tập gym",
   "exercise"
  ],
  [
   "bơi",
   "swim"
  ],
  [
   "chạy xe",
   "ride a motorbike"
  ],
  [
   "đi xe máy",
   "ride a motorbike"
  ],
  [
   "đi xe buýt",
   "take the bus"
  ],
  [
   "đặt xe",
   "book a ride"
  ],
  [
   "gọi xe",
   "book a ride"
  ],
  [
   "ngồi",
   "sit"
  ],
  [
   "đứng",
   "stand"
  ],
  [
   "nằm",
   "lie down"
  ],
  [
   "nghỉ",
   "rest"
  ],
  [
   "nghỉ ngơi",
   "rest"
  ],
  [
   "nghỉ giải lao",
   "take a break"
  ],
  [
   "xem phim",
   "watch a movie"
  ],
  [
   "nghe nhạc",
   "listen to music"
  ],
  [
   "nói chuyện",
   "talk"
  ],
  [
   "kể",
   "tell"
  ],
  [
   "hỏi",
   "ask"
  ],
  [
   "gọi",
   "call"
  ],
  [
   "nhắn",
   "text"
  ],
  [
   "nhắn tin",
   "text"
  ],
  [
   "gửi",
   "send"
  ],
  [
   "nhận",
   "receive"
  ],
  [
   "đưa",
   "give"
  ],
  [
   "lấy",
   "take"
  ],
  [
   "mang",
   "bring"
  ],
  [
   "đem",
   "bring"
  ],
  [
   "cầm",
   "hold"
  ],
  [
   "giữ",
   "hold"
  ],
  [
   "bật",
   "turn on"
  ],
  [
   "tắt",
   "turn off"
  ],
  [
   "kết thúc",
   "finish"
  ],
  [
   "dừng",
   "stop"
  ],
  [
   "ngừng",
   "stop"
  ],
  [
   "tiếp tục",
   "continue"
  ],
  [
   "cố",
   "try hard"
  ],
  [
   "cố gắng",
   "try hard"
  ],
  [
   "dạy",
   "teach"
  ],
  [
   "luyện",
   "practice"
  ],
  [
   "luyện tập",
   "practice"
  ],
  [
   "ôn",
   "review"
  ],
  [
   "ôn lại",
   "review"
  ],
  [
   "không hiểu",
   "don't understand"
  ],
  [
   "tin",
   "believe"
  ],
  [
   "thấy",
   "see"
  ],
  [
   "nhìn thấy",
   "see"
  ],
  [
   "nhìn",
   "look"
  ],
  [
   "tìm",
   "look for"
  ],
  [
   "tìm thấy",
   "find"
  ],
  [
   "tìm ra",
   "find"
  ],
  [
   "mất",
   "lose"
  ],
  [
   "làm mất",
   "lose"
  ],
  [
   "chờ",
   "wait"
  ],
  [
   "đợi",
   "wait"
  ],
  [
   "gặp",
   "meet"
  ],
  [
   "thăm",
   "visit"
  ],
  [
   "ghé",
   "visit"
  ],
  [
   "ghé thăm",
   "visit"
  ],
  [
   "giúp đỡ",
   "help"
  ],
  [
   "mê",
   "love"
  ],
  [
   "ghét",
   "hate"
  ],
  [
   "hứa",
   "promise"
  ],
  [
   "cảm ơn",
   "thank you"
  ],
  [
   "chúc mừng",
   "congratulations"
  ],
  [
   "bán",
   "sell"
  ],
  [
   "thanh toán",
   "pay"
  ],
  [
   "tiêu",
   "spend"
  ],
  [
   "tiêu tiền",
   "spend"
  ],
  [
   "xài",
   "spend"
  ],
  [
   "tiết kiệm",
   "save money"
  ],
  [
   "mượn",
   "borrow"
  ],
  [
   "cho mượn",
   "lend"
  ],
  [
   "thuê",
   "rent"
  ],
  [
   "sửa chữa",
   "fix"
  ],
  [
   "làm hỏng",
   "break"
  ],
  [
   "hỏng",
   "broken"
  ],
  [
   "chuẩn bị",
   "prepare"
  ],
  [
   "sắp xếp",
   "arrange"
  ],
  [
   "lên kế hoạch",
   "plan"
  ],
  [
   "đặt chỗ",
   "book"
  ],
  [
   "đặt lịch",
   "book"
  ],
  [
   "hủy bỏ",
   "cancel"
  ],
  [
   "dời",
   "postpone"
  ],
  [
   "lùi lịch",
   "postpone"
  ],
  [
   "đổi",
   "change"
  ],
  [
   "thay",
   "replace"
  ],
  [
   "bớt",
   "reduce"
  ],
  [
   "check",
   "check"
  ],
  [
   "nhắc",
   "remind"
  ],
  [
   "nhắc nhở",
   "remind"
  ],
  [
   "báo",
   "let know"
  ],
  [
   "mô tả",
   "describe"
  ],
  [
   "chỉ cho",
   "show"
  ],
  [
   "chia sẻ",
   "share"
  ],
  [
   "bàn",
   "table"
  ],
  [
   "trao đổi",
   "discuss"
  ],
  [
   "đề nghị",
   "suggest"
  ],
  [
   "xử lý",
   "handle"
  ],
  [
   "giải quyết",
   "handle"
  ],
  [
   "làm thêm",
   "work overtime"
  ],
  [
   "tăng ca",
   "overtime"
  ],
  [
   "làm ở nhà",
   "work from home"
  ],
  [
   "làm từ xa",
   "work from home"
  ],
  [
   "xin nghỉ",
   "take a day off"
  ],
  [
   "đi công tác",
   "go on a business trip"
  ],
  [
   "họp",
   "have a meeting"
  ],
  [
   "thuyết trình",
   "present"
  ],
  [
   "demo",
   "demo"
  ],
  [
   "lưu lại",
   "save"
  ],
  [
   "tải về",
   "download"
  ],
  [
   "đăng xuất",
   "log out"
  ],
  [
   "cài",
   "install"
  ],
  [
   "sửa lỗi",
   "fix the bug"
  ],
  [
   "gặp lỗi",
   "get an error"
  ],
  [
   "bị lỗi",
   "get an error"
  ],
  [
   "chạy thử",
   "test"
  ],
  [
   "test",
   "test"
  ],
  [
   "hoàn thành",
   "complete"
  ],
  [
   "giao",
   "hand over"
  ],
  [
   "nộp",
   "submit"
  ],
  [
   "phê duyệt",
   "approve"
  ],
  [
   "từ chối duyệt",
   "reject"
  ],
  [
   "ưu tiên",
   "prioritize"
  ],
  [
   "bị trễ",
   "be late"
  ],
  [
   "kịp làm",
   "get it done in time"
  ],
  [
   "lo cho",
   "take care of"
  ],
  [
   "chăm sóc",
   "take care of"
  ],
  [
   "nuôi",
   "raise"
  ],
  [
   "đón",
   "pick up"
  ],
  [
   "đưa đi",
   "take"
  ],
  [
   "chở",
   "take"
  ],
  [
   "dẫn",
   "lead"
  ],
  [
   "di chuyển",
   "move"
  ],
  [
   "chuyển nhà",
   "move house"
  ],
  [
   "đi chơi",
   "go out"
  ],
  [
   "đi mua sắm",
   "go shopping"
  ],
  [
   "đi chợ",
   "go shopping"
  ],
  [
   "đi ăn",
   "eat out"
  ],
  [
   "đi cà phê",
   "go for coffee"
  ],
  [
   "ở nhà",
   "stay home"
  ],
  [
   "tắc đường",
   "traffic jam"
  ],
  [
   "cười",
   "laugh"
  ],
  [
   "khóc",
   "cry"
  ],
  [
   "la",
   "scold"
  ],
  [
   "mắng",
   "scold"
  ],
  [
   "cãi nhau",
   "argue"
  ],
  [
   "khen",
   "praise"
  ],
  [
   "than phiền",
   "complain"
  ],
  [
   "lo lắng về",
   "worry about"
  ],
  [
   "quan tâm",
   "care"
  ],
  [
   "mong",
   "hope"
  ],
  [
   "hy vọng",
   "hope"
  ],
  [
   "ước",
   "wish"
  ],
  [
   "thắng",
   "win"
  ],
  [
   "thua",
   "lose"
  ],
  [
   "thành công",
   "succeed"
  ],
  [
   "thất bại",
   "fail"
  ],
  [
   "bỏ cuộc",
   "give up"
  ],
  [
   "hiểu lầm",
   "misunderstand"
  ],
  [
   "nhầm",
   "mix up"
  ],
  [
   "nhầm lẫn",
   "mix up"
  ],
  [
   "đoán",
   "guess"
  ],
  [
   "nhận ra",
   "realize"
  ],
  [
   "để ý",
   "notice"
  ],
  [
   "chú ý",
   "pay attention"
  ],
  [
   "tránh",
   "avoid"
  ],
  [
   "thử lại",
   "try again"
  ],
  [
   "làm lại",
   "redo"
  ],
  [
   "nói lại",
   "say again"
  ],
  [
   "nói chậm lại",
   "speak slowly"
  ],
  [
   "dài",
   "long"
  ],
  [
   "ngắn",
   "short"
  ],
  [
   "lớn",
   "big"
  ],
  [
   "bé",
   "small"
  ],
  [
   "cao",
   "tall"
  ],
  [
   "thấp",
   "short"
  ],
  [
   "nhiều",
   "a lot of"
  ],
  [
   "ít",
   "a little"
  ],
  [
   "thiếu",
   "missing"
  ],
  [
   "dở",
   "bad"
  ],
  [
   "kém",
   "bad"
  ],
  [
   "hay",
   "interesting"
  ],
  [
   "tuyệt",
   "great"
  ],
  [
   "xấu",
   "ugly"
  ],
  [
   "trẻ",
   "young"
  ],
  [
   "già",
   "old"
  ],
  [
   "rõ",
   "clear"
  ],
  [
   "cần thiết",
   "necessary"
  ],
  [
   "gấp",
   "urgent"
  ],
  [
   "khẩn cấp",
   "urgent"
  ],
  [
   "hữu ích",
   "useful"
  ],
  [
   "có ích",
   "useful"
  ],
  [
   "tiện",
   "convenient"
  ],
  [
   "tiện lợi",
   "convenient"
  ],
  [
   "bất tiện",
   "inconvenient"
  ],
  [
   "mắc",
   "expensive"
  ],
  [
   "miễn phí",
   "free"
  ],
  [
   "đông",
   "crowded"
  ],
  [
   "vắng",
   "quiet"
  ],
  [
   "ồn ào",
   "noisy"
  ],
  [
   "bẩn",
   "dirty"
  ],
  [
   "dơ",
   "dirty"
  ],
  [
   "gần",
   "near"
  ],
  [
   "xa",
   "far"
  ],
  [
   "đầy",
   "full"
  ],
  [
   "nguy hiểm",
   "dangerous"
  ],
  [
   "khác",
   "different"
  ],
  [
   "giống nhau",
   "similar"
  ],
  [
   "đặc biệt",
   "special"
  ],
  [
   "phổ biến",
   "popular"
  ],
  [
   "đầy đủ",
   "complete"
  ],
  [
   "hiệu quả",
   "effective"
  ],
  [
   "chuyên nghiệp",
   "professional"
  ],
  [
   "dễ thương",
   "cute"
  ],
  [
   "đáng yêu",
   "cute"
  ],
  [
   "hài hước",
   "funny"
  ],
  [
   "nghiêm túc",
   "serious"
  ],
  [
   "chăm chỉ",
   "hard-working"
  ],
  [
   "lười",
   "lazy"
  ],
  [
   "cẩn thận",
   "careful"
  ],
  [
   "kiên nhẫn",
   "patient"
  ],
  [
   "thông minh",
   "smart"
  ],
  [
   "giỏi",
   "good at"
  ],
  [
   "mạnh",
   "strong"
  ],
  [
   "yếu",
   "weak"
  ],
  [
   "đắng",
   "bitter"
  ],
  [
   "nóng bức",
   "hot and humid"
  ],
  [
   "oi bức",
   "hot and humid"
  ],
  [
   "mát",
   "cool"
  ],
  [
   "mát mẻ",
   "cool"
  ],
  [
   "ấm",
   "warm"
  ],
  [
   "ấm áp",
   "warm"
  ],
  [
   "khô",
   "dry"
  ],
  [
   "sáng sủa",
   "bright"
  ],
  [
   "tối tăm",
   "dark"
  ],
  [
   "sẵn có",
   "available"
  ],
  [
   "hết",
   "all"
  ],
  [
   "bị hỏng",
   "broken"
  ],
  [
   "chậm trễ",
   "delayed"
  ],
  [
   "chính thức",
   "official"
  ],
  [
   "riêng tư",
   "private"
  ],
  [
   "công khai",
   "public"
  ],
  [
   "nhiều việc",
   "a lot of work"
  ],
  [
   "nhiều người",
   "many people"
  ],
  [
   "nhiều lần",
   "many times"
  ],
  [
   "nhiều thứ",
   "many things"
  ],
  [
   "nhiều thời gian",
   "a lot of time"
  ],
  [
   "ít thời gian",
   "little time"
  ],
  [
   "không có thời gian",
   "no time"
  ],
  [
   "một chút",
   "a little"
  ],
  [
   "một ít",
   "a little"
  ],
  [
   "chút xíu",
   "a little"
  ],
  [
   "tí",
   "a little"
  ],
  [
   "một vài",
   "a few"
  ],
  [
   "vài",
   "a few"
  ],
  [
   "mấy",
   "a few"
  ],
  [
   "tất cả",
   "all"
  ],
  [
   "cả hai",
   "both"
  ],
  [
   "mỗi",
   "each"
  ],
  [
   "từng",
   "each"
  ],
  [
   "một nửa",
   "half"
  ],
  [
   "phần lớn",
   "most"
  ],
  [
   "hầu hết",
   "most"
  ],
  [
   "một số",
   "some"
  ],
  [
   "không ai",
   "nobody"
  ],
  [
   "hơn",
   "more than"
  ],
  [
   "ít hơn",
   "less than"
  ],
  [
   "khoảng",
   "about"
  ],
  [
   "tầm",
   "about"
  ],
  [
   "chừng",
   "about"
  ],
  [
   "nhiều nhất",
   "at most"
  ],
  [
   "lần đầu",
   "the first time"
  ],
  [
   "lần đầu tiên",
   "the first time"
  ],
  [
   "lần cuối",
   "the last time"
  ],
  [
   "lần sau",
   "next time"
  ],
  [
   "một lần",
   "once"
  ],
  [
   "hai lần",
   "twice"
  ],
  [
   "cái đầu tiên",
   "first"
  ],
  [
   "đầu tiên",
   "first"
  ],
  [
   "tiếp theo",
   "next"
  ],
  [
   "trước tiên",
   "first"
  ],
  [
   "hai",
   "two"
  ],
  [
   "ba",
   "father"
  ],
  [
   "bốn",
   "four"
  ],
  [
   "sáu",
   "six"
  ],
  [
   "bảy",
   "seven"
  ],
  [
   "tám",
   "eight"
  ],
  [
   "chín",
   "nine"
  ],
  [
   "mười",
   "ten"
  ],
  [
   "hai mươi",
   "twenty"
  ],
  [
   "một trăm",
   "one hundred"
  ],
  [
   "một nghìn",
   "one thousand"
  ],
  [
   "một ngàn",
   "one thousand"
  ],
  [
   "một triệu",
   "one million"
  ],
  [
   "một ngày dài",
   "a long day"
  ],
  [
   "ngày bận rộn",
   "a busy day"
  ],
  [
   "việc",
   "work"
  ],
  [
   "nhiệm vụ",
   "task"
  ],
  [
   "đầu việc",
   "task"
  ],
  [
   "dự án",
   "project"
  ],
  [
   "buổi họp",
   "meeting"
  ],
  [
   "họp nhóm",
   "team meeting"
  ],
  [
   "họp với khách",
   "client meeting"
  ],
  [
   "họp khách hàng",
   "client meeting"
  ],
  [
   "họp online",
   "online meeting"
  ],
  [
   "họp trực tuyến",
   "online meeting"
  ],
  [
   "lịch làm việc",
   "schedule"
  ],
  [
   "lịch họp",
   "meeting schedule"
  ],
  [
   "bài thuyết trình",
   "presentation"
  ],
  [
   "slide",
   "presentation"
  ],
  [
   "phản hồi",
   "feedback"
  ],
  [
   "feedback",
   "feedback"
  ],
  [
   "bug",
   "bug"
  ],
  [
   "cách giải quyết",
   "solution"
  ],
  [
   "ứng dụng",
   "app"
  ],
  [
   "app",
   "app"
  ],
  [
   "máy tính",
   "computer"
  ],
  [
   "mạng",
   "internet"
  ],
  [
   "internet",
   "internet"
  ],
  [
   "wifi",
   "internet"
  ],
  [
   "thư",
   "email"
  ],
  [
   "cuộc gọi",
   "call"
  ],
  [
   "sếp",
   "manager"
  ],
  [
   "team",
   "team"
  ],
  [
   "khách",
   "client"
  ],
  [
   "đối tác",
   "partner"
  ],
  [
   "dev",
   "developer"
  ],
  [
   "công ty",
   "company"
  ],
  [
   "phòng họp",
   "meeting room"
  ],
  [
   "bàn làm việc",
   "desk"
  ],
  [
   "lương",
   "salary"
  ],
  [
   "giờ làm việc",
   "working hours"
  ],
  [
   "ngày phép",
   "day off"
  ],
  [
   "buổi phỏng vấn",
   "interview"
  ],
  [
   "kinh nghiệm",
   "experience"
  ],
  [
   "kỹ năng",
   "skill"
  ],
  [
   "trách nhiệm",
   "responsibility"
  ],
  [
   "cơ hội",
   "opportunity"
  ],
  [
   "chi phí",
   "cost"
  ],
  [
   "hạn",
   "deadline"
  ],
  [
   "ưu tiên cao",
   "high priority"
  ],
  [
   "việc gấp",
   "urgent task"
  ],
  [
   "xong rồi",
   "done"
  ],
  [
   "chưa xong",
   "not done yet"
  ],
  [
   "đang làm",
   "in progress"
  ],
  [
   "đang chờ",
   "waiting"
  ],
  [
   "bị chặn",
   "blocked"
  ],
  [
   "bị kẹt",
   "blocked"
  ],
  [
   "đúng hạn",
   "on time"
  ],
  [
   "không kịp",
   "can't make it in time"
  ],
  [
   "có kịp không",
   "can we make it in time"
  ],
  [
   "để tôi kiểm tra",
   "let me check"
  ],
  [
   "để tôi xem lại",
   "let me take a look"
  ],
  [
   "để tôi hỏi lại",
   "let me ask again"
  ],
  [
   "tôi sẽ báo lại",
   "I'll get back to you"
  ],
  [
   "tôi chưa rõ",
   "I'm not sure"
  ],
  [
   "ý bạn là gì",
   "what do you mean"
  ],
  [
   "bạn nói lại được không",
   "could you say that again"
  ],
  [
   "nói chậm lại giúp tôi",
   "please speak more slowly"
  ],
  [
   "tôi hiểu rồi",
   "I see"
  ],
  [
   "tôi đồng ý",
   "I agree"
  ],
  [
   "tôi nghĩ là",
   "I think"
  ],
  [
   "không vấn đề gì",
   "no problem"
  ],
  [
   "không sao",
   "no problem"
  ],
  [
   "chờ một chút",
   "one moment"
  ],
  [
   "đợi chút",
   "one moment"
  ],
  [
   "xin lỗi vì đến trễ",
   "sorry I'm late"
  ],
  [
   "cảm ơn đã chờ",
   "thanks for waiting"
  ],
  [
   "hẹn gặp lại",
   "see you"
  ],
  [
   "chúc cuối tuần vui vẻ",
   "have a nice weekend"
  ],
  [
   "cha",
   "father"
  ],
  [
   "má",
   "mother"
  ],
  [
   "bố mẹ",
   "parents"
  ],
  [
   "ba mẹ",
   "parents"
  ],
  [
   "anh trai",
   "older brother"
  ],
  [
   "chị gái",
   "older sister"
  ],
  [
   "anh chị em",
   "siblings"
  ],
  [
   "con cái",
   "child"
  ],
  [
   "con trai",
   "son"
  ],
  [
   "con gái",
   "daughter"
  ],
  [
   "chồng",
   "husband"
  ],
  [
   "vợ",
   "wife"
  ],
  [
   "ông",
   "grandfather"
  ],
  [
   "bà",
   "grandmother"
  ],
  [
   "ông bà",
   "grandparents"
  ],
  [
   "họ hàng",
   "relatives"
  ],
  [
   "bạn thân",
   "best friend"
  ],
  [
   "người yêu",
   "partner"
  ],
  [
   "người lạ",
   "stranger"
  ],
  [
   "em bé",
   "baby"
  ],
  [
   "trẻ con",
   "kids"
  ],
  [
   "người lớn",
   "adult"
  ],
  [
   "đàn ông",
   "man"
  ],
  [
   "phụ nữ",
   "woman"
  ],
  [
   "con chó",
   "dog"
  ],
  [
   "chó",
   "dog"
  ],
  [
   "con mèo",
   "cat"
  ],
  [
   "mèo",
   "cat"
  ],
  [
   "bữa ăn",
   "meal"
  ],
  [
   "phở",
   "pho"
  ],
  [
   "bún",
   "rice noodles"
  ],
  [
   "mì",
   "noodles"
  ],
  [
   "bánh mì",
   "bread"
  ],
  [
   "thịt",
   "meat"
  ],
  [
   "thịt gà",
   "chicken"
  ],
  [
   "thịt bò",
   "beef"
  ],
  [
   "bò",
   "beef"
  ],
  [
   "thịt lợn",
   "pork"
  ],
  [
   "tôm",
   "shrimp"
  ],
  [
   "trứng",
   "egg"
  ],
  [
   "hoa quả",
   "fruit"
  ],
  [
   "đồ ăn vặt",
   "snack"
  ],
  [
   "bánh ngọt",
   "cake"
  ],
  [
   "nước lọc",
   "water"
  ],
  [
   "trà sữa",
   "milk tea"
  ],
  [
   "bia",
   "beer"
  ],
  [
   "đá",
   "ice"
  ],
  [
   "muối",
   "salt"
  ],
  [
   "quán ăn",
   "restaurant"
  ],
  [
   "quán cà phê",
   "coffee shop"
  ],
  [
   "gọi món",
   "order"
  ],
  [
   "mang về",
   "take away"
  ],
  [
   "giao đồ ăn",
   "food delivery"
  ],
  [
   "đặt đồ ăn",
   "food delivery"
  ],
  [
   "tính tiền",
   "the bill"
  ],
  [
   "chung cư",
   "apartment"
  ],
  [
   "phòng",
   "room"
  ],
  [
   "phòng ngủ",
   "bedroom"
  ],
  [
   "nhà bếp",
   "kitchen"
  ],
  [
   "bếp",
   "kitchen"
  ],
  [
   "phòng tắm",
   "bathroom"
  ],
  [
   "cửa",
   "door"
  ],
  [
   "cửa sổ",
   "window"
  ],
  [
   "giường",
   "bed"
  ],
  [
   "ghế",
   "chair"
  ],
  [
   "tủ lạnh",
   "fridge"
  ],
  [
   "máy lạnh",
   "air conditioner"
  ],
  [
   "điều hòa",
   "air conditioner"
  ],
  [
   "quạt",
   "fan"
  ],
  [
   "đèn",
   "light"
  ],
  [
   "chìa khóa",
   "key"
  ],
  [
   "con đường",
   "road"
  ],
  [
   "ngã tư",
   "intersection"
  ],
  [
   "quê nhà",
   "hometown"
  ],
  [
   "nước ngoài",
   "abroad"
  ],
  [
   "cửa hàng",
   "shop"
  ],
  [
   "tiệm",
   "shop"
  ],
  [
   "trung tâm thương mại",
   "mall"
  ],
  [
   "bệnh viện",
   "hospital"
  ],
  [
   "nhà thuốc",
   "pharmacy"
  ],
  [
   "trường",
   "school"
  ],
  [
   "trường học",
   "school"
  ],
  [
   "phòng gym",
   "gym"
  ],
  [
   "ga tàu",
   "station"
  ],
  [
   "nhà ga",
   "station"
  ],
  [
   "bến xe",
   "bus station"
  ],
  [
   "bãi biển",
   "beach"
  ],
  [
   "xe hơi",
   "car"
  ],
  [
   "taxi",
   "taxi"
  ],
  [
   "máy bay",
   "plane"
  ],
  [
   "tàu",
   "train"
  ],
  [
   "tàu hỏa",
   "train"
  ],
  [
   "vé",
   "ticket"
  ],
  [
   "hành lý",
   "luggage"
  ],
  [
   "bên trái",
   "left"
  ],
  [
   "bên phải",
   "right"
  ],
  [
   "thẳng",
   "straight"
  ],
  [
   "phía trước",
   "in front of"
  ],
  [
   "phía sau",
   "behind"
  ],
  [
   "đằng sau",
   "behind"
  ],
  [
   "bên cạnh",
   "next to"
  ],
  [
   "bên trong",
   "inside"
  ],
  [
   "bên ngoài",
   "outside"
  ],
  [
   "giữa",
   "between"
  ],
  [
   "đối diện",
   "opposite"
  ],
  [
   "thẻ ngân hàng",
   "card"
  ],
  [
   "chuyển khoản",
   "bank transfer"
  ],
  [
   "khuyến mãi",
   "discount"
  ],
  [
   "đồ",
   "clothes"
  ],
  [
   "áo",
   "shirt"
  ],
  [
   "quần",
   "pants"
  ],
  [
   "túi",
   "bag"
  ],
  [
   "cặp",
   "bag"
  ],
  [
   "ví",
   "wallet"
  ],
  [
   "kính",
   "glasses"
  ],
  [
   "đồng hồ",
   "watch"
  ],
  [
   "sạc",
   "charger"
  ],
  [
   "cục sạc",
   "charger"
  ],
  [
   "tai nghe",
   "headphones"
  ],
  [
   "món quà",
   "gift"
  ],
  [
   "đồ dùng",
   "things"
  ],
  [
   "thuốc",
   "medicine"
  ],
  [
   "trời mưa",
   "it's raining"
  ],
  [
   "trời nắng",
   "sunny"
  ],
  [
   "trời lạnh",
   "it's cold"
  ],
  [
   "trời nóng",
   "it's hot"
  ],
  [
   "gió",
   "wind"
  ],
  [
   "bão",
   "storm"
  ],
  [
   "mùa mưa",
   "rainy season"
  ],
  [
   "nhạc",
   "music"
  ],
  [
   "trò chơi",
   "game"
  ],
  [
   "game",
   "game"
  ],
  [
   "bóng đá",
   "football"
  ],
  [
   "du lịch",
   "travel"
  ],
  [
   "chụp ảnh",
   "take photos"
  ],
  [
   "vẽ",
   "draw"
  ],
  [
   "hát",
   "sing"
  ],
  [
   "nhảy",
   "dance"
  ],
  [
   "sức khỏe",
   "health"
  ],
  [
   "giấc ngủ",
   "sleep"
  ],
  [
   "tiếng anh",
   "English"
  ],
  [
   "tiếng việt",
   "Vietnamese"
  ],
  [
   "từ vựng",
   "vocabulary"
  ],
  [
   "ngữ pháp",
   "grammar"
  ],
  [
   "phát âm",
   "pronunciation"
  ],
  [
   "bài học",
   "lesson"
  ],
  [
   "bài tập",
   "exercise"
  ],
  [
   "kỳ thi",
   "test"
  ],
  [
   "bài kiểm tra",
   "test"
  ],
  [
   "chứng chỉ",
   "certificate"
  ],
  [
   "hôm nay tôi mệt",
   "I'm tired today"
  ],
  [
   "tôi bận quá",
   "I'm so busy"
  ],
  [
   "tôi khỏe",
   "I'm fine"
  ],
  [
   "tôi ổn",
   "I'm okay"
  ],
  [
   "không tệ",
   "not bad"
  ],
  [
   "cũng được",
   "not bad"
  ],
  [
   "bình thường thôi",
   "just normal"
  ],
  [
   "tôi có nhiều việc",
   "I have a lot of work"
  ],
  [
   "tôi phải làm thêm",
   "I have to work overtime"
  ],
  [
   "tôi ngủ không đủ",
   "I didn't sleep enough"
  ],
  [
   "tôi ngủ muộn",
   "I slept late"
  ],
  [
   "tôi dậy sớm",
   "I got up early"
  ],
  [
   "tôi đến muộn",
   "I was late"
  ],
  [
   "tôi có một cuộc họp",
   "I have a meeting"
  ],
  [
   "tôi vừa họp xong",
   "I just finished a meeting"
  ],
  [
   "tôi đang làm",
   "I'm working on it"
  ],
  [
   "tôi sắp xong",
   "I'm almost done"
  ],
  [
   "tôi xong rồi",
   "I'm done"
  ],
  [
   "tôi quên mất",
   "I forgot"
  ],
  [
   "tôi không biết",
   "I don't know"
  ],
  [
   "tôi nghĩ vậy",
   "I think so"
  ],
  [
   "tôi hy vọng vậy",
   "I hope so"
  ],
  [
   "tôi rất vui",
   "I'm very happy"
  ],
  [
   "tôi hơi lo",
   "I'm a bit worried"
  ],
  [
   "nghe hay đấy",
   "sounds good"
  ],
  [
   "nghe hay",
   "sounds good"
  ],
  [
   "thú vị đấy",
   "that's interesting"
  ],
  [
   "tiếc quá",
   "that's a pity"
  ],
  [
   "không may",
   "unfortunately"
  ],
  [
   "xui là",
   "unfortunately"
  ],
  [
   "may mắn là",
   "luckily"
  ],
  [
   "may là",
   "luckily"
  ],
  [
   "nói thật là",
   "to be honest"
  ],
  [
   "nói ngắn gọn là",
   "in short"
  ],
  [
   "như tôi đã nói",
   "as I said"
  ],
  [
   "lúc đầu",
   "at first"
  ],
  [
   "rồi sau đó",
   "then"
  ],
  [
   "cuối cùng thì",
   "in the end"
  ],
  [
   "trong lúc đó",
   "meanwhile"
  ],
  [
   "ngay lập tức",
   "right away"
  ],
  [
   "ngay",
   "right away"
  ],
  [
   "từ từ",
   "slowly"
  ],
  [
   "càng sớm càng tốt",
   "as soon as possible"
  ],
  [
   "tùy vào",
   "it depends on"
  ],
  [
   "đi thôi",
   "let's go"
  ],
  [
   "để xem",
   "let's see"
  ],
  [
   "thế thôi",
   "that's all"
  ],
  [
   "vậy thôi",
   "that's all"
  ],
  [
   "mệt lả",
   "exhausted"
  ],
  [
   "mệt nhoài",
   "exhausted"
  ],
  [
   "mệt rã rời",
   "exhausted"
  ],
  [
   "mệt xỉu",
   "exhausted"
  ],
  [
   "oải",
   "exhausted"
  ],
  [
   "uể oải",
   "tired"
  ],
  [
   "lừ đừ",
   "tired"
  ],
  [
   "vất vả",
   "difficult"
  ],
  [
   "cực",
   "difficult"
  ],
  [
   "cực khổ",
   "difficult"
  ],
  [
   "dài dằng dặc",
   "long"
  ],
  [
   "lâu lắc",
   "long"
  ],
  [
   "ngắn gọn",
   "short"
  ],
  [
   "chóng",
   "fast"
  ],
  [
   "lẹ",
   "fast"
  ],
  [
   "mau",
   "fast"
  ],
  [
   "từ từ thôi",
   "slow"
  ],
  [
   "thong thả",
   "slow"
  ],
  [
   "bự",
   "big"
  ],
  [
   "to lớn",
   "big"
  ],
  [
   "khổng lồ",
   "big"
  ],
  [
   "xíu",
   "small"
  ],
  [
   "tí hon",
   "small"
  ],
  [
   "ngon lành",
   "delicious"
  ],
  [
   "ngon tuyệt",
   "delicious"
  ],
  [
   "đỉnh",
   "great"
  ],
  [
   "xịn",
   "great"
  ],
  [
   "tuyệt cú mèo",
   "great"
  ],
  [
   "dở tệ",
   "bad"
  ],
  [
   "tệ hại",
   "bad"
  ],
  [
   "rắc rối",
   "complicated"
  ],
  [
   "lằng nhằng",
   "complicated"
  ],
  [
   "dễ dàng",
   "easy"
  ],
  [
   "dễ ợt",
   "easy"
  ],
  [
   "khó khăn",
   "difficult"
  ],
  [
   "gian nan",
   "difficult"
  ],
  [
   "quan trọng lắm",
   "important"
  ],
  [
   "hệ trọng",
   "important"
  ],
  [
   "cấp bách",
   "urgent"
  ],
  [
   "vui sướng",
   "happy"
  ],
  [
   "sung sướng",
   "happy"
  ],
  [
   "buồn bã",
   "sad"
  ],
  [
   "buồn rầu",
   "sad"
  ],
  [
   "lo âu",
   "take care of"
  ],
  [
   "bồn chồn",
   "take care of"
  ],
  [
   "cáu",
   "annoyed"
  ],
  [
   "cáu kỉnh",
   "annoyed"
  ],
  [
   "quạu",
   "annoyed"
  ],
  [
   "nổi giận",
   "angry"
  ],
  [
   "nổi điên",
   "angry"
  ],
  [
   "ngán",
   "bored"
  ],
  [
   "chán ngấy",
   "bored"
  ],
  [
   "phát ngán",
   "bored"
  ],
  [
   "bất ngờ quá",
   "surprised"
  ],
  [
   "rối trí",
   "confused"
  ],
  [
   "lú",
   "confused"
  ],
  [
   "bận bịu",
   "busy"
  ],
  [
   "bận tối mắt",
   "busy"
  ],
  [
   "ngập việc",
   "busy"
  ],
  [
   "rảnh rang",
   "free"
  ],
  [
   "ốm yếu",
   "sick"
  ],
  [
   "bệnh hoạn",
   "sick"
  ],
  [
   "khỏe re",
   "fine"
  ],
  [
   "khỏe khoắn",
   "fine"
  ],
  [
   "bắt tay vào",
   "start"
  ],
  [
   "khởi động",
   "start"
  ],
  [
   "hoàn tất",
   "complete"
  ],
  [
   "xong xuôi",
   "complete"
  ],
  [
   "ngưng lại",
   "stop"
  ],
  [
   "thôi",
   "stop"
  ],
  [
   "tiếp tục làm",
   "continue"
  ],
  [
   "làm tiếp",
   "continue"
  ],
  [
   "ráng",
   "try hard"
  ],
  [
   "gắng",
   "try hard"
  ],
  [
   "cố sức",
   "try hard"
  ],
  [
   "hiểu ra",
   "understand"
  ],
  [
   "suy nghĩ",
   "think"
  ],
  [
   "ngó",
   "watch"
  ],
  [
   "coi",
   "watch"
  ],
  [
   "kiếm",
   "look for"
  ],
  [
   "chờ đợi",
   "wait"
  ],
  [
   "gặp gỡ",
   "meet"
  ],
  [
   "gặp mặt",
   "meet"
  ],
  [
   "phụ",
   "help"
  ],
  [
   "phụ giúp",
   "help"
  ],
  [
   "cần phải",
   "need"
  ],
  [
   "ưng",
   "like"
  ],
  [
   "khoái",
   "like"
  ],
  [
   "mê tít",
   "like"
  ],
  [
   "sắm",
   "buy"
  ],
  [
   "trả",
   "pay"
  ],
  [
   "sửa lại",
   "edit"
  ],
  [
   "chỉnh",
   "edit"
  ],
  [
   "chỉnh sửa",
   "edit"
  ],
  [
   "hoãn lại",
   "postpone"
  ],
  [
   "huỷ",
   "cancel"
  ],
  [
   "huỷ bỏ",
   "cancel"
  ],
  [
   "rà lại",
   "check"
  ],
  [
   "báo cho",
   "let know"
  ],
  [
   "thông báo cho",
   "let know"
  ],
  [
   "nhờ",
   "ask"
  ],
  [
   "bàn bạc",
   "discuss"
  ],
  [
   "bàn luận",
   "discuss"
  ],
  [
   "đi ngủ sớm",
   "go to bed"
  ],
  [
   "về tới nhà",
   "about"
  ],
  [
   "về đến nhà",
   "about"
  ],
  [
   "tới nơi",
   "come"
  ],
  [
   "đến nơi",
   "come"
  ],
  [
   "đi họp",
   "have a meeting"
  ],
  [
   "meeting",
   "meeting"
  ],
  [
   "cuộc meeting",
   "meeting"
  ],
  [
   "task",
   "task"
  ],
  [
   "sếp lớn",
   "manager"
  ],
  [
   "khách hàng lớn",
   "client"
  ],
  [
   "giờ này",
   "now"
  ],
  [
   "hiện nay",
   "now"
  ],
  [
   "ban nãy",
   "a moment ago"
  ],
  [
   "mai",
   "tomorrow"
  ],
  [
   "qua",
   "yesterday"
  ],
  [
   "bữa qua",
   "yesterday"
  ],
  [
   "bữa nay",
   "today"
  ],
  [
   "tuần rồi đó",
   "last week"
  ],
  [
   "đôi lúc",
   "sometimes"
  ],
  [
   "có lúc",
   "sometimes"
  ],
  [
   "có khi",
   "sometimes"
  ],
  [
   "hoặc là",
   "or"
  ],
  [
   "là vì",
   "because"
  ],
  [
   "thế nên",
   "so"
  ],
  [
   "do đó",
   "so"
  ],
  [
   "vậy nên",
   "so"
  ],
  [
   "tuy nhiên",
   "but"
  ],
  [
   "có điều",
   "but"
  ],
  [
   "tuy",
   "although"
  ],
  [
   "tuy là",
   "although"
  ],
  [
   "cực kỳ",
   "very"
  ],
  [
   "vô cùng",
   "very"
  ],
  [
   "siêu",
   "very"
  ],
  [
   "khá là",
   "quite"
  ],
  [
   "một xíu",
   "a little"
  ],
  [
   "chút chút",
   "a little"
  ],
  [
   "tí xíu",
   "a little"
  ],
  [
   "cả đống",
   "a lot of"
  ],
  [
   "hàng đống",
   "a lot of"
  ],
  [
   "bao nhiêu là",
   "a lot of"
  ],
  [
   "vô số",
   "a lot of"
  ],
  [
   "nhiều việc quá",
   "a lot of work"
  ],
  [
   "cả đống việc",
   "a lot of work"
  ],
  [
   "ngập đầu việc",
   "a lot of work"
  ],
  [
   "câu chuyện người dùng",
   "user story"
  ],
  [
   "đội lập trình",
   "dev team"
  ],
  [
   "trình diễn sản phẩm",
   "demo"
  ],
  [
   "đòi hỏi cao",
   "demanding"
  ],
  [
   "cộng tác",
   "collaborate"
  ],
  [
   "sự tập trung",
   "concentration"
  ],
  [
   "làm nửa ở nhà nửa văn phòng",
   "hybrid"
  ],
  [
   "đặc tả",
   "spec"
  ],
  [
   "chuẩn bị buổi demo",
   "prepare a demo"
  ],
  [
   "danh sách việc của sản phẩm",
   "product backlog"
  ],
  [
   "công cụ",
   "tool"
  ],
  [
   "buổi demo cho khách",
   "client demo"
  ],
  [
   "phương án dự phòng",
   "backup"
  ],
  [
   "phát wi-fi từ điện thoại",
   "hotspot"
  ],
  [
   "dẫn buổi demo",
   "lead a demo"
  ],
  [
   "lĩnh vực nghiệp vụ",
   "domain"
  ],
  [
   "chia nhỏ việc",
   "break into small steps"
  ],
  [
   "hỏi sớm",
   "ask questions early"
  ],
  [
   "kỹ năng dùng được ở nhiều việc",
   "transferable skill"
  ],
  [
   "làm tới nơi tới chốn",
   "follow-through"
  ],
  [
   "bản phác giao diện",
   "wireframe"
  ],
  [
   "sơ đồ luồng",
   "flowchart"
  ],
  [
   "xả hơi sau giờ làm",
   "unwind"
  ],
  [
   "cập nhật ticket/đầu việc",
   "update a ticket"
  ],
  [
   "chuyển qua lại giữa nhiều việc",
   "context-switching"
  ],
  [
   "câu hỏi của khách",
   "client question"
  ],
  [
   "đợt phát hành phần mềm",
   "release"
  ],
  [
   "lên kế hoạch tuần",
   "plan my week"
  ],
  [
   "chủ đề đời sống",
   ""
  ],
  [
   "lướt màn hình",
   "scrolling"
  ],
  [
   "bảng tính",
   "spreadsheet"
  ],
  [
   "tự động hóa",
   "automate"
  ],
  [
   "đề nghị thêm tính năng",
   "feature request"
  ],
  [
   "vấn đề cần giải quyết",
   "problem to solve"
  ],
  [
   "buổi họp khởi động dự án",
   "kick-off meeting"
  ],
  [
   "khung chat trong cuộc họp online",
   "chat"
  ],
  [
   "phòng tài chính",
   "Finance"
  ],
  [
   "danh bạ",
   "contact list"
  ],
  [
   "đồng nghiệp cũ",
   "ex-colleague"
  ],
  [
   "được thăng chức",
   "get promoted"
  ],
  [
   "tiệc tất niên",
   "year-end party"
  ],
  [
   "gọi video",
   "video call"
  ],
  [
   "ngành",
   "field"
  ],
  [
   "chuyến công tác",
   "business trip"
  ],
  [
   "buổi làm việc với khách",
   "workshop"
  ],
  [
   "như một dự án",
   "like a project"
  ],
  [
   "thứ bắt buộc phải có",
   "must-have"
  ],
  [
   "liệt kê",
   "list"
  ],
  [
   "đánh giá",
   "review"
  ],
  [
   "góc làm việc",
   "work corner"
  ],
  [
   "phòng làm việc ở nhà",
   "home office"
  ],
  [
   "nạp lại năng lượng",
   "recharge"
  ],
  [
   "làm việc từ xa",
   "remote work"
  ],
  [
   "yêu cầu thay đổi",
   "change request"
  ],
  [
   "dự phòng",
   "spare"
  ],
  [
   "dữ liệu cá nhân",
   "personal data"
  ],
  [
   "trên đám mây",
   "in the cloud"
  ],
  [
   "lịch sử phiên bản",
   "version history"
  ],
  [
   "nhóm chat của team",
   "team chat"
  ],
  [
   "thư mục",
   "folder"
  ],
  [
   "đặt tên file",
   "name files"
  ],
  [
   "cụm từ",
   "phrase"
  ],
  [
   "giữ cho đơn giản",
   "keep it simple"
  ],
  [
   "phân rã",
   "break down"
  ],
  [
   "quy tắc nghiệp vụ",
   "business rule"
  ],
  [
   "ngày đầu đi làm",
   "first day at a new job"
  ],
  [
   "ý chính",
   "key points"
  ],
  [
   "thiệp chia tay",
   "goodbye card"
  ],
  [
   "nghĩ kỹ từ đầu tới cuối",
   "think through"
  ],
  [
   "bản phác",
   "sketch"
  ],
  [
   "giấy nhớ",
   "sticky note"
  ],
  [
   "buổi làm việc nhóm",
   "workshop"
  ],
  [
   "đặt hàng trực tuyến",
   "order online"
  ],
  [
   "họp dài",
   "long meeting"
  ],
  [
   "động lực",
   "motivation"
  ],
  [
   "in",
   "print"
  ],
  [
   "tài liệu trực tuyến",
   "online document"
  ],
  [
   "dùng thử miễn phí",
   "free trial"
  ],
  [
   "đăng ký",
   "sign up"
  ],
  [
   "luồng đăng ký",
   "sign-up flow"
  ],
  [
   "dựa trên",
   "based on"
  ],
  [
   "giải quyết vấn đề",
   "solve a problem"
  ],
  [
   "thời điểm",
   "timing"
  ],
  [
   "quét",
   "scan"
  ],
  [
   "ấn tượng đầu",
   "first impression"
  ],
  [
   "chính sách đổi trả",
   "return policy"
  ],
  [
   "trường hợp kiểm thử",
   "test cases"
  ],
  [
   "trả bằng thẻ",
   "pay by card"
  ]
 ],
 "fixRules": [
  {
   "id": "L01",
   "name": "There have a … → There is a …",
   "re": "\\bthere (?:have|has) (a|an|one)\\b",
   "to": "there is $1",
   "kind": "fix",
   "why": "Nói \"có một cái gì đó\" thì dùng *There is a…*, không dùng *have* (have là \"ai đó có\").",
   "src": "[Người Việt] · [PEU] mục *there is*",
   "map": {}
  },
  {
   "id": "L02",
   "name": "There have … → There are …",
   "re": "\\bthere (?:have|has)\\b",
   "to": "there are",
   "kind": "fix",
   "why": "\"Có nhiều cái\" thì dùng *There are…*; *have* chỉ dùng khi nói ai đó có gì.",
   "src": "[Người Việt] · [PEU] mục *there is*",
   "map": {}
  },
  {
   "id": "L03",
   "name": "It have → It has",
   "re": "(?<!does )(?<!did )(?<!can )(?<!will )(?<!would )(?<!should )(?<!could )(?<!must )(?<!may )(?<!to )\\b(it|he|she) have\\b",
   "to": "$1 has",
   "kind": "fix",
   "why": "Sau *he / she / it* thì *have* đổi thành *has*.",
   "src": "[EGP] A1 present simple · [Lỗi của bạn]",
   "map": {}
  },
  {
   "id": "L04",
   "name": "She don't → She doesn't",
   "re": "\\b(he|she|it) (?:don't|do not)\\b",
   "to": "$1 doesn't",
   "kind": "fix",
   "why": "Phủ định với *he / she / it* dùng *doesn't*, không dùng *don't*.",
   "src": "[EGP] A1 present simple negative",
   "map": {}
  },
  {
   "id": "L05",
   "name": "He go / She do → He goes / She does",
   "re": "(?<!does )(?<!did )(?<!can )(?<!will )(?<!would )(?<!should )(?<!could )(?<!must )(?<!to )(?<!let )\\b(he|she) (go|do)\\b",
   "to": "$1 $2es",
   "kind": "fix",
   "why": "Sau *he / she*, động từ thêm *-s* (*go → goes*, *do → does*).",
   "src": "[EGP] A1 present simple 3rd person",
   "map": {}
  },
  {
   "id": "L06",
   "name": "He want / She need → He wants / She needs",
   "re": "(?<!does )(?<!did )(?<!can )(?<!will )(?<!would )(?<!should )(?<!could )(?<!must )(?<!to )(?<!let )\\b(he|she) (want|need|work|like|know|use|make|show|send|check|help|think|see|call|ask|book|pay|say)\\b",
   "to": "$1 $2s",
   "kind": "fix",
   "why": "Sau *he / she*, động từ thêm *-s* (*want → wants*).",
   "src": "[EGP] A1 present simple 3rd person",
   "map": {}
  },
  {
   "id": "L07",
   "name": "can to see → can see",
   "re": "\\b(can|could|should|will|would|must|may|might) to (\\w+)",
   "to": "$1 $2",
   "kind": "fix",
   "why": "Sau *can, will, should…* dùng động từ nguyên mẫu, không có *to*.",
   "src": "[EGP] A1 modals · [PEU] mục *modal verbs*",
   "map": {}
  },
  {
   "id": "L08",
   "name": "can able to → can",
   "re": "\\b(can|could) able to\\b",
   "to": "$1",
   "kind": "fix",
   "why": "*can* đã là \"có thể\", không cần thêm *able to*.",
   "src": "[Người Việt] · [PEU] mục *can / be able to*",
   "map": {}
  },
  {
   "id": "L09",
   "name": "didn't went → didn't go",
   "re": "\\b(didn't|did not|doesn't|does not|don't|do not|did) (went|saw|came|had|made|said|took|got|knew|sent|found|gave|told|bought|thought|wrote|left|met|paid|began|forgot)\\b",
   "to": "$1 {2}",
   "kind": "fix",
   "why": "Sau *did / didn't* thì động từ để nguyên mẫu, vì *did* đã chỉ quá khứ rồi.",
   "src": "[EGP] A2 past simple negative · [PEU] mục *do*",
   "map": {
    "went": "go",
    "saw": "see",
    "came": "come",
    "had": "have",
    "made": "make",
    "said": "say",
    "took": "take",
    "got": "get",
    "knew": "know",
    "sent": "send",
    "found": "find",
    "gave": "give",
    "told": "tell",
    "bought": "buy",
    "thought": "think",
    "wrote": "write",
    "left": "leave",
    "met": "meet",
    "paid": "pay",
    "began": "begin",
    "forgot": "forget"
   }
  },
  {
   "id": "L10",
   "name": "didn't checked → didn't check (gợi ý)",
   "re": "\\b(?:didn't|did not) (\\w+ed)\\b",
   "to": "",
   "kind": "hint",
   "why": "Sau *didn't* dùng động từ nguyên mẫu, bỏ *-ed* (*didn't check*, không phải *didn't checked*).",
   "src": "[EGP] A2 past simple negative",
   "map": {}
  },
  {
   "id": "L11",
   "name": "to checked → to check (gợi ý)",
   "re": "\\bto (\\w{2,}[^e\\s]ed)\\b",
   "to": "",
   "kind": "hint",
   "why": "Sau *to* dùng động từ nguyên mẫu (*to check*), không thêm *-ed*.",
   "src": "[EGP] A1 *want to + infinitive*",
   "map": {}
  },
  {
   "id": "L12",
   "name": "I am agree → I agree",
   "re": "\\b(i|we|they|you) (?:am|are|'m|'re) agree\\b",
   "to": "$1 agree",
   "kind": "fix",
   "why": "*agree* đã là động từ (\"đồng ý\"), không cần *am / are* phía trước.",
   "src": "[Người Việt] · [PEU] mục lỗi *agree*",
   "map": {}
  },
  {
   "id": "L13",
   "name": "I am work here (gợi ý)",
   "re": "\\b(?:i am|i'm|we are|they are) (work|live|want|need|like|know|think|understand|use)\\b",
   "to": "",
   "kind": "hint",
   "why": "Hoặc bỏ *am / are* (*I work here*), hoặc thêm *-ing* nếu đang diễn ra (*I am working*). Không dùng *am* + động từ nguyên mẫu.",
   "src": "[EGP] A1 present simple / present continuous · [Người Việt]",
   "map": {}
  },
  {
   "id": "L14",
   "name": "I very like → I really like",
   "re": "\\b(i|we|they|you) very (like|love|want|enjoy|need)\\b",
   "to": "$1 really $2",
   "kind": "fix",
   "why": "*very* không đứng trước động từ. Muốn nói \"rất thích\" thì dùng *really like* (hoặc *like … very much*).",
   "src": "[PEU] mục *very* · [Người Việt]",
   "map": {}
  },
  {
   "id": "L15",
   "name": "more better → better",
   "re": "\\bmore (better|worse|easier|faster|bigger|cheaper|higher|lower|smaller|simpler|quicker)\\b",
   "to": "$1",
   "kind": "fix",
   "why": "*better, easier…* đã là \"hơn\" rồi, không thêm *more*.",
   "src": "[EGP] A2 comparatives",
   "map": {}
  },
  {
   "id": "L16",
   "name": "more easy → easier",
   "re": "\\bmore (easy|fast|cheap|big|small|high|low|quick|simple|busy|late|early)\\b",
   "to": "{1}",
   "kind": "fix",
   "why": "Tính từ ngắn so sánh bằng cách thêm *-er* (*easy → easier*), không dùng *more*.",
   "src": "[EGP] A2 comparatives",
   "map": {
    "easy": "easier",
    "fast": "faster",
    "cheap": "cheaper",
    "big": "bigger",
    "small": "smaller",
    "high": "higher",
    "low": "lower",
    "quick": "quicker",
    "simple": "simpler",
    "busy": "busier",
    "late": "later",
    "early": "earlier"
   }
  },
  {
   "id": "L17",
   "name": "discuss about → discuss",
   "re": "\\bdiscuss(es|ed|ing)? about\\b",
   "to": "discuss$1",
   "kind": "fix",
   "why": "*discuss* đã có nghĩa \"bàn về\", không cần *about*.",
   "src": "[PEU] mục *discuss*",
   "map": {}
  },
  {
   "id": "L18",
   "name": "return back → return",
   "re": "\\breturn(s|ed|ing)? back\\b",
   "to": "return$1",
   "kind": "fix",
   "why": "*return* đã là \"quay lại / trả lại\", thêm *back* là thừa.",
   "src": "[PEU] mục từ thừa",
   "map": {}
  },
  {
   "id": "L19",
   "name": "repeat again → repeat",
   "re": "\\brepeat(s|ed|ing)? again\\b",
   "to": "repeat$1",
   "kind": "fix",
   "why": "*repeat* đã là \"nói / làm lại\", không cần *again*.",
   "src": "[PEU] mục từ thừa",
   "map": {}
  },
  {
   "id": "L20",
   "name": "explain me → explain to me",
   "re": "\\bexplain (me|us|him|her|them)\\b",
   "to": "explain to $1",
   "kind": "fix",
   "why": "Sau *explain* phải có *to* trước người nghe: *explain to me*.",
   "src": "[PEU] mục *explain*",
   "map": {}
  },
  {
   "id": "L21",
   "name": "a invoice → an invoice",
   "re": "\\ba (?!eu|one\\b|once\\b|uni|use)([aeiou]\\w*)",
   "to": "an $1",
   "kind": "fix",
   "why": "Trước từ bắt đầu bằng âm *a, e, i, o, u* thì dùng *an* (*an invoice*); riêng *a user, a unit, a one-time…* vẫn dùng *a* vì đọc là \"giu\", \"oăn\".",
   "src": "[EGP] A1 articles · [PEU] mục *a / an*",
   "map": {}
  },
  {
   "id": "L22",
   "name": "two invoice → two invoices",
   "re": "\\b(two|three|four|five|six|seven|eight|nine|ten|many|several|all the) (invoice|task|item|user|client|day|week|month|step|file|report|button|screen|tab|payment|order|pet|owner|reminder|filter)\\b",
   "to": "$1 $2s",
   "kind": "fix",
   "why": "Nhiều hơn một thì danh từ thêm *-s* (*two invoices*).",
   "src": "[EGP] A1 plural nouns · [Người Việt] (tiếng Việt không đổi danh từ số nhiều)",
   "map": {}
  },
  {
   "id": "L23",
   "name": "people is → people are",
   "re": "\\bpeople (is|was)\\b",
   "to": "people {1}",
   "kind": "fix",
   "why": "*people* là số nhiều (\"nhiều người\"), nên dùng *are / were*.",
   "src": "[EGP] A1 plural nouns · [PEU] mục *people*",
   "map": {
    "is": "are",
    "was": "were"
   }
  },
  {
   "id": "L24",
   "name": "informations → information",
   "re": "\\b(information|advice|feedback|equipment|software|knowledge|staff)s\\b",
   "to": "$1",
   "kind": "fix",
   "why": "*information, feedback, software, staff…* không thêm *-s*, dù nghĩa là nhiều.",
   "src": "[EGP] A2 uncountable nouns · [PEU] mục *uncountable nouns*",
   "map": {}
  },
  {
   "id": "L25",
   "name": "the same with → the same as",
   "re": "\\bthe same with\\b",
   "to": "the same as",
   "kind": "fix",
   "why": "\"Giống như\" là *the same as*, không phải *the same with*.",
   "src": "[PEU] mục *same*",
   "map": {}
  },
  {
   "id": "L26",
   "name": "since 3 days → for 3 days",
   "re": "\\bsince (\\d+|two|three|four|five|a few|many) (days|weeks|months|years|hours)\\b",
   "to": "for $1 $2",
   "kind": "fix",
   "why": "Nói **khoảng thời gian** (3 ngày) dùng *for*; *since* đi với **mốc** (since Monday).",
   "src": "[EGP] A2 *for / since* · [PEU] mục *since / for*",
   "map": {}
  },
  {
   "id": "L27",
   "name": "according to me → in my opinion",
   "re": "\\baccording to me\\b",
   "to": "in my opinion",
   "kind": "fix",
   "why": "*according to* dùng cho người khác hoặc tài liệu; nói ý mình thì dùng *in my opinion* hoặc *I think*.",
   "src": "[PEU] mục *according to*",
   "map": {}
  },
  {
   "id": "L28",
   "name": "let me to check → let me check",
   "re": "\\blet (me|us|him|her|them) to (\\w+)",
   "to": "let $1 $2",
   "kind": "fix",
   "why": "Sau *let me / let us* dùng động từ nguyên mẫu, không có *to*.",
   "src": "[EGP] A2 *let + object + infinitive*",
   "map": {}
  },
  {
   "id": "L29",
   "name": "it's depend on → it depends on",
   "re": "\\b(?:it's|it is) depend(?:s|ing)? on\\b",
   "to": "it depends on",
   "kind": "fix",
   "why": "\"Tùy vào\" là *it depends on*; *depend* là động từ nên không dùng với *is*.",
   "src": "[PEU] mục *depend*",
   "map": {}
  },
  {
   "id": "L30",
   "name": "Có từ chỉ quá khứ nhưng động từ ở hiện tại (gợi ý)",
   "re": "\\b(?:yesterday|last (?:week|month|year|night|time))\\b[^.?!]*\\b(?:i|we|they|he|she) (go|do|have|check|send|make|see|meet|work|talk|call|fix|test)\\b",
   "to": "",
   "kind": "hint",
   "why": "Có *yesterday / last week…* là chuyện đã qua, nên dùng quá khứ (*went, checked, sent…*).",
   "src": "[EGP] A2 past simple",
   "map": {}
  },
  {
   "id": "L31",
   "name": "Câu hỏi chưa đảo trợ động từ (gợi ý)",
   "re": "^(?:you|we|they|he|she|it) (?:can|will|should|could) [^.?!]*\\?",
   "to": "",
   "kind": "hint",
   "why": "Câu hỏi thì đưa *can / will…* lên đầu: *Can you see it?* (nói *You can see it?* chỉ khi ngạc nhiên).",
   "src": "[EGP] A1 questions with modals",
   "map": {}
  },
  {
   "id": "N:2026-12-23-du-lieu-thu-loai:1",
   "name": "Không nói \"married with\"",
   "re": "\\bmarried with\\b",
   "to": "married to",
   "kind": "fix",
   "why": "\"cưới ai\" là *married to* (người), không dùng *with*.",
   "src": "[PEU] mục *marry* · dữ liệu thử 2026-12-23",
   "map": {}
  }
 ],
 "demoKit": {
  "phrases": [
   {
    "sit": "Kiểm tra màn hình trước khi bắt đầu",
    "en": "Can everyone see my screen clearly?",
    "vi": "Mọi người có thấy rõ màn hình của tôi không?"
   },
   {
    "sit": "Chuyển sang màn hình / tính năng tiếp theo",
    "en": "Now, let's move to the next feature: [tên tính năng].",
    "vi": "Bây giờ, hãy chuyển sang tính năng tiếp theo: [...]."
   },
   {
    "sit": "Hướng sự chú ý của khách vào 1 điểm trên màn hình",
    "en": "Please look at the top right / bottom of this card.",
    "vi": "Vui lòng nhìn vào góc trên bên phải / dưới đáy thẻ này."
   },
   {
    "sit": "Khi đang bấm/nhập dữ liệu trên màn hình",
    "en": "Give me one second, let me type a quick example here.",
    "vi": "Đợi tôi 1 giây, để tôi gõ nhanh một ví dụ vào đây."
   },
   {
    "sit": "Hỏi xác nhận lại ý khách (Re-confirm)",
    "en": "Just to re-confirm with you: do you want to keep it this way?",
    "vi": "Để xác nhận lại với bạn: bạn có muốn giữ theo cách này không?"
   },
   {
    "sit": "Ghi nhận yêu cầu mới phát sinh",
    "en": "Got it. I will note this down and update it for you.",
    "vi": "Đã rõ. Tôi sẽ ghi chú lại điểm này và cập nhật cho bạn."
   }
  ],
  "rescue": [
   {
    "en": "Give me one second, let me open this screen.",
    "vi": "Đợi tôi 1 giây để tôi mở màn hình này."
   },
   {
    "en": "Sorry, could you say that again, please?",
    "vi": "Xin lỗi, bạn có thể nói lại câu đó được không?"
   },
   {
    "en": "Just to be sure, do you mean [từ khóa]?",
    "vi": "Để chắc chắn, ý bạn là [...] phải không?"
   },
   {
    "en": "That's a good point. Let me note this down and check with our dev team right after the meeting.",
    "vi": "Điểm này rất hay. Để tôi ghi chú lại và kiểm tra với team Dev ngay sau buổi họp nhé."
   },
   {
    "en": "That covers all the main updates today. Do you have any questions or feedback on these flows?",
    "vi": "Đó là toàn bộ các cập nhật chính hôm nay. Bạn có câu hỏi hay phản hồi nào về các luồng này không?"
   }
  ],
  "chang": {
   "1": {
    "words": [
     {
      "en": "Schedule",
      "qr": "SKE-dju-ồ",
      "ipa": "",
      "vi": "Lịch hẹn"
     },
     {
      "en": "Reschedule",
      "qr": "ri-SKE-dju-ồ",
      "ipa": "",
      "vi": "Dời lịch hẹn"
     },
     {
      "en": "Status",
      "qr": "STAY-tờs",
      "ipa": "",
      "vi": "Trạng thái"
     },
     {
      "en": "Arrived",
      "qr": "ờ-RAIVD",
      "ipa": "",
      "vi": "Đã đến"
     },
     {
      "en": "Roster",
      "qr": "ROS-tờ",
      "ipa": "",
      "vi": "Lịch phân ca trực"
     },
     {
      "en": "Vitals",
      "qr": "VAI-tồlz",
      "ipa": "",
      "vi": "Chỉ số sinh hiệu"
     },
     {
      "en": "Prescription",
      "qr": "pri-SKRIP-shần",
      "ipa": "",
      "vi": "Đơn thuốc"
     },
     {
      "en": "Prescribe",
      "qr": "pri-SKRAIB",
      "ipa": "",
      "vi": "Kê đơn thuốc"
     },
     {
      "en": "Reminder",
      "qr": "ri-MAIN-đờ",
      "ipa": "",
      "vi": "Lời nhắc / Nhắc hẹn"
     },
     {
      "en": "Summary",
      "qr": "SUM-ờ-ri",
      "ipa": "",
      "vi": "Bản tóm tắt"
     },
     {
      "en": "Procedure",
      "qr": "prờ-SI-dờ",
      "ipa": "",
      "vi": "Thủ thuật"
     },
     {
      "en": "Estimate",
      "qr": "ES-ti-mệt",
      "ipa": "",
      "vi": "Bảng báo giá / Dự toán"
     },
     {
      "en": "Deposit",
      "qr": "đì-PO-zịt",
      "ipa": "",
      "vi": "Tiền đặt cọc"
     },
     {
      "en": "Prepayment",
      "qr": "pri-PAY-mần",
      "ipa": "",
      "vi": "Khoản trả trước"
     },
     {
      "en": "Signature",
      "qr": "SIG-nơ-chờ",
      "ipa": "",
      "vi": "Chữ ký"
     }
    ],
    "qa": [
     {
      "q": "How do Move and drag-and-drop work together now?",
      "en": "Drag-and-drop works within the current view. And as we confirmed with you, we keep Move so staff can switch from this month to another month and drop the appointment easily.",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Kéo-thả dùng trong màn hình đang xem. Và như đã chốt với bạn, chúng tôi giữ tính năng Move để nhân viên chuyển từ tháng này sang tháng khác và thả lịch hẹn dễ dàng.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Can staff still book a vet on their day off, or is it blocked completely?",
      "en": "Right now, it shows a warning and requires a reason to save. Do you prefer this warning with a reason, or should we block it 100%?",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Hiện tại hệ thống hiện cảnh báo và bắt buộc nhập lý do mới lưu được. Bạn thích cảnh báo kèm lý do như thế này, hay chặn cứng 100%?",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Why does the Problems card still show when the pet has no active problems?",
      "en": "Labs, Rx, and Reminders hide when empty. We keep Problems visible so the vet can click it to add a new problem quickly. Would you like to keep it visible or hide it too?",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Các thẻ Labs, Rx, Reminders sẽ tự ẩn khi trống. Chúng tôi giữ thẻ Problems để bác sĩ có thể bấm vào thêm nhanh vấn đề mới. Bạn muốn giữ nguyên hay ẩn luôn?",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "When I click Prescribe, does it notify the client or ask for confirmation?",
      "en": "Right now, one click adds the drug straight to Draft charges with no popup and no client message. Do you want a confirmation popup, or is one-click good?",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Hiện tại bấm 1 lần là thêm thuốc thẳng vào Draft charges, không có popup và không nhắn cho khách. Bạn có muốn thêm hộp xác nhận hay 1-click như vậy là tốt rồi?",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "If the vet doesn't sign the note today, what happens?",
      "en": "The client can still pay normally. The unsigned note stays in the vet's Needs you task list on the Dashboard, and turns red (overdue) after 24 hours.",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Khách vẫn thanh toán bình thường. Bệnh án chưa ký sẽ nằm trong danh sách việc Needs you trên Dashboard của bác sĩ và chuyển màu đỏ (quá hạn) sau 24 giờ.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "When I click Collect payment on the top bar, which patient does it open?",
      "en": "Currently, it opens the unpaid invoices list so reception can search or pick the patient. If you are inside a visit or estimate, it collects for that patient directly.",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Hiện tại trên topbar nó mở danh sách hóa đơn chưa thanh toán để lễ tân chọn bệnh nhân. Còn nếu bấm bên trong ca khám hoặc báo giá thì nó thu đúng bệnh nhân đó.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "When we collect the deposit on the Estimate, does it create an invoice immediately?",
      "en": "No. It saves as a Prepayment on the Estimate first. Later, at discharge, the system automatically deducts that deposit from the final invoice.",
      "long": "",
      "rescue": "",
      "qr": "",
      "vi": "Không. Nó được lưu thành Prepayment (Khoản trả trước) gắn với Báo giá trước. Sau đó lúc xuất viện, hệ thống tự động trừ tiền cọc đó vào hóa đơn cuối.",
      "qvi": "",
      "warn": ""
     }
    ]
   },
   "2": {
    "words": [
     {
      "en": "Invoice",
      "qr": "IN-voiz",
      "ipa": "",
      "vi": "Hóa đơn (khoản khách phải trả)"
     },
     {
      "en": "Payment",
      "qr": "PAY-mần",
      "ipa": "",
      "vi": "Khoản thanh toán (lần thu tiền)"
     },
     {
      "en": "Balance / Balance due",
      "qr": "BA-lầnz đju",
      "ipa": "",
      "vi": "Số dư / Số tiền còn nợ"
     },
     {
      "en": "Overpayment",
      "qr": "âu-vờ-PAY-mần",
      "ipa": "",
      "vi": "Tiền khách trả dư"
     },
     {
      "en": "Cash tendered",
      "qr": "kash TEN-đờđ",
      "ipa": "",
      "vi": "Tiền mặt khách đưa"
     },
     {
      "en": "Change",
      "qr": "CHEINDJ",
      "ipa": "",
      "vi": "Tiền thối lại"
     },
     {
      "en": "Account credit",
      "qr": "ờ-KAUNT KRE-địt",
      "ipa": "",
      "vi": "Tiền dư / Tiền cọc giữ trong tài khoản khách"
     },
     {
      "en": "Prepayment / Deposit",
      "qr": "pri-PAY-mần / đì-PO-zịt",
      "ipa": "",
      "vi": "Khoản trả trước / Tiền đặt cọc"
     },
     {
      "en": "Reverse (a payment)",
      "qr": "rì-VỚS",
      "ipa": "",
      "vi": "Đảo giao dịch thanh toán (khi thu nhầm)"
     },
     {
      "en": "Refund (credit)",
      "qr": "RI-făn / rì-FĂN",
      "ipa": "",
      "vi": "Hoàn trả lại tiền credit cho khách"
     },
     {
      "en": "Adjust balance",
      "qr": "ờ-DJỚST BA-lầnz",
      "ipa": "",
      "vi": "Điều chỉnh số dư (thiện chí, xóa nợ, số dư đầu kỳ)"
     },
     {
      "en": "Statement",
      "qr": "STEIT-mần",
      "ipa": "",
      "vi": "Bản sao kê tài khoản gửi khách"
     },
     {
      "en": "Walk-in / Counter sale",
      "qr": "WÓK-in / KAUN-tờ seil",
      "ipa": "",
      "vi": "Khách vãng lai / Bán lẻ tại quầy"
     },
     {
      "en": "Unmatched payment",
      "qr": "ăn-MÁTCHT PAY-mần",
      "ipa": "",
      "vi": "Giao dịch chuyển khoản chưa khớp hóa đơn"
     },
     {
      "en": "Revenue",
      "qr": "RE-vơ-nju",
      "ipa": "",
      "vi": "Doanh thu"
     },
     {
      "en": "Audit log",
      "qr": "O-địt log",
      "ipa": "",
      "vi": "Nhật ký kiểm toán (lịch sử hủy, đảo, hoàn)"
     }
    ],
    "qa": [
     {
      "q": "Can staff edit or delete a payment if they make a mistake?",
      "en": "No. For accounting safety, we never delete or edit recorded payments. Instead, staff must reverse the payment with a reason, and the system logs everything.",
      "long": "",
      "rescue": "",
      "qr": "accounting safety [ờ-KAUN-ting SEIF-ti] · delete [đì-LIT] · recorded [rì-KO-địđ] · instead [in-STEĐ] · reverse [rì-VỚS] · reason [RI-zần]",
      "vi": "Không. Để an toàn sổ sách, chúng tôi không bao giờ xóa hay sửa khoản thu đã ghi. Thay vào đó, nhân viên phải đảo (reverse) khoản thu kèm lý do, và hệ thống ghi nhật ký toàn bộ.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "What happens if a client pays more cash than the invoice total?",
      "en": "The invoice only records the exact amount due. For the extra cash, staff can either give change back (by default) or keep it as account credit for the client.",
      "long": "",
      "rescue": "",
      "qr": "invoice [IN-voiz] · exact amount due [ig-ZÁKT ờ-MAUNT đju] · either [AI-đờ] · change [CHEINDJ] · default [đì-PHÔN] · account credit [ờ-KAUNT KRE-địt]",
      "vi": "Hóa đơn chỉ ghi nhận đúng số tiền còn nợ. Với phần tiền dư, nhân viên có thể thối lại tiền thừa (mặc định) hoặc giữ làm credit cho khách.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Does a prepayment or deposit count towards daily revenue?",
      "en": "No. A deposit is only client credit, not revenue. It goes into the Daily cash report as cash in, but Revenue only counts real service and retail invoices.",
      "long": "",
      "rescue": "",
      "qr": "deposit [đì-PO-zịt] · client credit [KLAI-ần KRE-địt] · revenue [RE-vơ-nju] · report [rì-PO:T] · service [SƠ-vịs] · retail [RI-teil]",
      "vi": "Không. Tiền cọc chỉ là credit của khách, không phải doanh thu. Nó vẫn vào Báo cáo thu chi là tiền thực thu, nhưng Doanh thu chỉ tính các hóa đơn dịch vụ và bán lẻ thật.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Can receptionists reverse a payment or adjust a client's balance?",
      "en": "No, receptionists cannot see those buttons. Only Hospital Admins can reverse payments or adjust balances up to 500,000 VND. Anything above 500k requires a Business Owner.",
      "long": "",
      "rescue": "",
      "qr": "receptionists [rì-SÉP-shần-ists] · reverse [rì-VỚS] · adjust balances [ờ-DJỚST BA-lần-sịz] · above [ờ-BỚV] · requires [rì-QUAI-ờz] · owner [ÂU-nờ]",
      "vi": "Không, lễ tân không thấy các nút đó. Chỉ Hospital Admin mới được đảo thanh toán hoặc điều chỉnh số dư tối đa 500.000đ. Trên 500k bắt buộc cần Business Owner (Chủ doanh nghiệp).",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Can staff reverse an online gateway payment back to cash?",
      "en": "No, because the money already went into the bank account. Staff can only transfer that payment to another invoice or keep it as client credit.",
      "long": "",
      "rescue": "",
      "qr": "already [ô-RE-đi] · bank account [băngk ờ-KAUNT] · transfer [tranz-PHƠ] · another invoice [ờ-NA-đờ IN-voiz]",
      "vi": "Không, vì tiền đã thực sự vào tài khoản ngân hàng. Nhân viên chỉ có thể chuyển khoản thanh toán đó sang hóa đơn khác hoặc giữ làm credit cho khách.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "What if a client scans a QR code to pay after the invoice was already paid in cash?",
      "en": "The money is never lost. For a registered client, the extra payment automatically becomes account credit. For a walk-in client, it goes to Unmatched payments for staff to review.",
      "long": "",
      "rescue": "",
      "qr": "registered [RE-djis-tờđ] · automatically [o-tơ-MA-ti-cờ-li] · walk-in [WÓK-in] · unmatched [ăn-MÁTCHT] · review [rì-VJU]",
      "vi": "Tiền không bao giờ bị mất dấu. Với khách có hồ sơ, khoản trả dư tự động thành account credit. Với khách vãng lai, nó vào tab Giao dịch chưa khớp (Unmatched) để nhân viên xử lý.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "When a client pays multiple invoices at once, how does it show in Financial Activity?",
      "en": "Just like IDEXX Neo, it groups them into one single Payment row showing Payment on INV-A, INV-B with the breakdown details.",
      "long": "",
      "rescue": "",
      "qr": "groups [grups] · single [SING-gồ] · row [râu] · breakdown details [BREIK-đaun ĐI-teilz]",
      "vi": "Giống hệt IDEXX Neo, hệ thống gộp thành 1 dòng Thanh toán duy nhất hiển thị Payment on INV-A, INV-B kèm chi tiết phân bổ cho từng hóa đơn.",
      "qvi": "",
      "warn": ""
     }
    ]
   },
   "3": {
    "words": [
     {
      "en": "Boarding",
      "qr": "BO-đing",
      "ipa": "/ˈbɔːrdɪŋ/",
      "vi": "Lưu trú (gửi thú)"
     },
     {
      "en": "Booking",
      "qr": "BÚ-king",
      "ipa": "/ˈbʊkɪŋ/",
      "vi": "Lượt đặt lịch"
     },
     {
      "en": "Sidebar",
      "qr": "SAIĐ-ba",
      "ipa": "/ˈsaɪdbɑːr/",
      "vi": "Thanh menu bên trái"
     },
     {
      "en": "Overdue",
      "qr": "âu-vờ-ĐJU",
      "ipa": "/ˌoʊvərˈduː/",
      "vi": "Quá hạn"
     },
     {
      "en": "Banner",
      "qr": "BA-nờ",
      "ipa": "/ˈbænər/",
      "vi": "Thanh thông báo"
     },
     {
      "en": "Extend",
      "qr": "ík-STENĐ",
      "ipa": "/ɪkˈstɛnd/",
      "vi": "Gia hạn"
     },
     {
      "en": "Check out",
      "qr": "chek AO",
      "ipa": "/ˌtʃɛk ˈaʊt/",
      "vi": "Trả thú, kết thúc lưu trú"
     },
     {
      "en": "Stay",
      "qr": "STÂY",
      "ipa": "/steɪ/",
      "vi": "Đợt lưu trú"
     },
     {
      "en": "Horizontal",
      "qr": "ho-rì-ZON-tồ",
      "ipa": "/ˌhɔːrəˈzɑːntl/",
      "vi": "Nằm ngang"
     },
     {
      "en": "Weight",
      "qr": "UẾT",
      "ipa": "/weɪt/",
      "vi": "Cân nặng"
     },
     {
      "en": "Behavior",
      "qr": "bì-HÂY-vi-ờ",
      "ipa": "/bɪˈheɪvjər/",
      "vi": "Tính cách, hành vi"
     },
     {
      "en": "Belongings",
      "qr": "bì-LONG-ingz",
      "ipa": "/bɪˈlɔːŋɪŋz/",
      "vi": "Đồ chủ mang theo"
     },
     {
      "en": "Daily update",
      "qr": "ĐÂY-li ẮP-đêyt",
      "ipa": "/ˈdeɪli ˈʌpdeɪt/",
      "vi": "Tin cập nhật hằng ngày"
     },
     {
      "en": "Deposit",
      "qr": "đì-PO-zịt",
      "ipa": "/dɪˈpɑːzɪt/",
      "vi": "Tiền cọc"
     },
     {
      "en": "Consistent",
      "qr": "cần-SÍS-tần",
      "ipa": "/kənˈsɪstənt/",
      "vi": "Giống nhau, đồng nhất"
     },
     {
      "en": "Cage",
      "qr": "KÂYDJ",
      "ipa": "",
      "vi": "Chuồng"
     },
     {
      "en": "Due out",
      "qr": "đju AUT",
      "ipa": "",
      "vi": "Giờ phải trả bé"
     }
    ],
    "qa": [
     {
      "q": "Where can I see pets that stay too long?",
      "en": "On the Bookings screen. The overdue banner shows them in one line, with Extend and Check-out buttons.",
      "long": "",
      "rescue": "",
      "qr": "overdue [âu-vờ-ĐJU] /ˌoʊvərˈduː/ · banner [BA-nờ] /ˈbænər/",
      "vi": "Ở màn Bookings. Thanh cảnh báo quá hạn hiện trên một dòng, kèm nút Gia hạn và Check-out.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Can staff send photos to the owner?",
      "en": "Yes. In Stay Management, click Send to owner. Staff send daily updates with photos by Zalo, WhatsApp, SMS or email.",
      "long": "",
      "rescue": "",
      "qr": "daily updates [ĐÂY-li ẮP-đêyts] /ˈdeɪli ˈʌpdeɪts/",
      "vi": "Có. Ở Quản lý lưu trú, bấm Send to owner. Nhân viên gửi tin hằng ngày kèm ảnh qua Zalo, WhatsApp, SMS hoặc email.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "How do I message only one owner?",
      "en": "Click More, then Message owner.",
      "long": "",
      "rescue": "",
      "qr": "message [MÉ-sịdj] /ˈmɛsɪdʒ/ · owner [ÂU-nờ] /ˈoʊnər/",
      "vi": "Bấm More, rồi Message owner.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Where do staff see the cage and check-out time?",
      "en": "Click a pet on the top bar. The header shows weight, behavior, cage and check-out time.",
      "long": "",
      "rescue": "",
      "qr": "header [HE-đờ] /ˈhɛdər/ · cage [kêydj] /keɪdʒ/",
      "vi": "Bấm một bé trên dải ngang phía trên. Đầu trang hiện cân nặng, tính cách, chuồng và giờ check-out.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Is check-out payment the same as in Billing?",
      "en": "Yes. Boarding uses the same Collect Payment form as Billing, so cash change and deposits work the same way.",
      "long": "",
      "rescue": "",
      "qr": "same [xêym] /seɪm/ · deposits [đì-PO-zịts] /dɪˈpɑːzɪts/",
      "vi": "Có. Boarding dùng chung form Thu tiền với Billing, nên tiền thối và tiền cọc hoạt động như nhau.",
      "qvi": "",
      "warn": "Kịch bản ghi phần này chưa kiểm tra trên prod: chạy thử trước khi nói."
     },
     {
      "q": "Where can I extend an overdue stay?",
      "en": "Right on the banner. Click Extend.",
      "long": "The overdue banner is now one line. At the end of the line, there are two buttons: Extend and Check out.",
      "rescue": "",
      "qr": "right on the banner [rait on đờ BÉ-nờ] · one line [wăn LAIN]",
      "vi": "Ngay trên thanh cảnh báo, bấm Gia hạn. · Thanh cảnh báo quá hạn giờ chỉ một dòng. Cuối dòng có hai nút: Gia hạn và Check-out.",
      "qvi": "Gia hạn lượt lưu trú quá hạn ở đâu?",
      "warn": ""
     },
     {
      "q": "Is check-out payment different from normal billing?",
      "en": "No, it's the same form.",
      "long": "No. Check-out uses the same Collect Payment form as Billing, so change and prepayments work the same way.",
      "rescue": "",
      "qr": "different [ĐÍ-phơ-rần] · the same form [đờ sêim PHOM]",
      "vi": "Không, cùng một form. · Check-out dùng đúng form Thu tiền của Billing, nên tiền thối và tiền trả trước chạy giống hệt.",
      "qvi": "Thu tiền lúc check-out có khác thu tiền bình thường không?",
      "warn": ""
     },
     {
      "q": "How can I see which pets leave today?",
      "en": "Look at the bar at the top.",
      "long": "In Stay Management, pets are in a horizontal bar at the top. They are grouped: Waiting to send, To collect or Leaving today, and Arriving.",
      "rescue": "",
      "qr": "leave today [liv tờ-ĐÂY] · grouped [grupt]",
      "vi": "Nhìn dải trên cùng. · Trong Quản lý lưu trú, các bé nằm trên dải ngang phía trên, chia nhóm: Chờ gửi, Chờ đón / Về hôm nay, Sắp đến.",
      "qvi": "Xem bé nào về hôm nay ở đâu?",
      "warn": ""
     },
     {
      "q": "Can the owner pay the deposit with a QR code?",
      "en": "Yes, staff can send a QR payment link in the chat.",
      "long": "",
      "rescue": "Let me check the latest version and confirm with you after the meeting.",
      "qr": "pay the deposit [pây đờ đì-PO-zịt] · QR payment link [kju-A PÂY-mần link] · latest version [LÂY-tịst VƠ-zhần]",
      "vi": "Được, nhân viên gửi link QR trong khung chat. · Để tôi kiểm tra bản mới nhất và xác nhận với anh/chị sau buổi họp.",
      "qvi": "Chủ trả cọc bằng mã QR được không?",
      "warn": "kịch bản ghi phần này chưa kiểm tra trên bản thật"
     }
    ]
   },
   "4": {
    "words": [
     {
      "en": "Inventory",
      "qr": "IN-vần-to-ri",
      "ipa": "/ˈɪnvənˌtɔːri/",
      "vi": "Kho"
     },
     {
      "en": "Stock",
      "qr": "STÓK",
      "ipa": "/stɑːk/",
      "vi": "Hàng tồn"
     },
     {
      "en": "Purchasing",
      "qr": "PƠ-chơ-sing",
      "ipa": "/ˈpɝːtʃəsɪŋ/",
      "vi": "Mua hàng"
     },
     {
      "en": "Column",
      "qr": "KO-lầm",
      "ipa": "/ˈkɑːləm/",
      "vi": "Cột"
     },
     {
      "en": "On hand",
      "qr": "on HEND",
      "ipa": "/ɑːn ˈhænd/",
      "vi": "Đang có trong kho"
     },
     {
      "en": "Usable",
      "qr": "JU-zơ-bồ",
      "ipa": "/ˈjuːzəbəl/",
      "vi": "Dùng được"
     },
     {
      "en": "Expired",
      "qr": "ík-SPAI-ờđ",
      "ipa": "/ɪkˈspaɪərd/",
      "vi": "Hết hạn"
     },
     {
      "en": "Suggested order",
      "qr": "sờ-DJÉS-tịđ O-đờ",
      "ipa": "/səˈdʒɛstɪd ˈɔːrdər/",
      "vi": "Đề xuất đặt hàng"
     },
     {
      "en": "Purchase order (PO)",
      "qr": "PƠ-chợs O-đờ",
      "ipa": "/ˈpɝːtʃəs ˈɔːrdər/",
      "vi": "Đơn mua hàng"
     },
     {
      "en": "Approval",
      "qr": "ờ-PRU-vồ",
      "ipa": "/əˈpruːvəl/",
      "vi": "Duyệt"
     },
     {
      "en": "Notification",
      "qr": "nâu-ti-phi-KÂY-shần",
      "ipa": "/ˌnoʊtəfəˈkeɪʃən/",
      "vi": "Thông báo"
     },
     {
      "en": "Lot number",
      "qr": "lot NĂM-bờ",
      "ipa": "/lɑːt ˈnʌmbər/",
      "vi": "Số lô"
     },
     {
      "en": "Expiry date",
      "qr": "ík-SPAI-ờ-ri đêyt",
      "ipa": "/ɪkˈspaɪəri deɪt/",
      "vi": "Hạn dùng"
     },
     {
      "en": "Unit cost",
      "qr": "JU-nịt kost",
      "ipa": "/ˈjuːnɪt kɔːst/",
      "vi": "Giá vốn một đơn vị"
     },
     {
      "en": "Deduct",
      "qr": "đì-ĐẮKT",
      "ipa": "/dɪˈdʌkt/",
      "vi": "Trừ (kho)"
     },
     {
      "en": "Movement",
      "qr": "MUV-mần",
      "ipa": "/ˈmuːvmənt/",
      "vi": "Biến động kho"
     },
     {
      "en": "Minimum (Min)",
      "qr": "MÍ-ni-mầm",
      "ipa": "",
      "vi": "Mức tối thiểu"
     },
     {
      "en": "Lot",
      "qr": "LOT",
      "ipa": "",
      "vi": "Lô hàng"
     },
     {
      "en": "Supplier",
      "qr": "sờ-PLAI-ờ",
      "ipa": "",
      "vi": "Nhà cung cấp"
     },
     {
      "en": "Approve",
      "qr": "ờ-PRUV",
      "ipa": "",
      "vi": "Duyệt"
     },
     {
      "en": "Receive delivery",
      "qr": "rì-SIV đì-LÍ-vờ-ri",
      "ipa": "",
      "vi": "Nhận hàng"
     }
    ],
    "qa": [
     {
      "q": "Why can't I see the Usable column?",
      "en": "It is hidden at first. Click the three dots and add it. Usable stock excludes expired lots.",
      "long": "",
      "rescue": "",
      "qr": "hidden [HÍ-đần] /ˈhɪdn/ · excludes [ík-SKLUĐZ] /ɪkˈskluːdz/",
      "vi": "Cột này ẩn lúc đầu. Bấm dấu ba chấm để thêm. Tồn dùng được đã trừ lô hết hạn.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Why is this item not in Suggested orders?",
      "en": "It shows only when stock is below the minimum. If stock equals the minimum, tick Show planning.",
      "long": "",
      "rescue": "",
      "qr": "below [bì-LÂU] /bɪˈloʊ/ · minimum [MI-ni-mầm] /ˈmɪnɪməm/",
      "vi": "Món chỉ hiện khi tồn dưới mức tối thiểu. Nếu tồn bằng mức tối thiểu, tick Show planning.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Who approves a purchase order?",
      "en": "The manager. The system sends a task and a notification. Clicking the notification opens that PO.",
      "long": "",
      "rescue": "",
      "qr": "approves [ờ-PRUVZ] /əˈpruːvz/ · notification [nâu-ti-phi-KÂY-shần] /ˌnoʊtəfəˈkeɪʃən/",
      "vi": "Quản lý. Hệ thống gửi công việc và thông báo. Bấm vào thông báo là mở đúng đơn đó.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "What if the new cost is higher?",
      "en": "The system shows a red warning and creates a task to review the selling price.",
      "long": "",
      "rescue": "",
      "qr": "warning [UO-ning] /ˈwɔːrnɪŋ/ · selling price [SÉ-ling prais] /ˈsɛlɪŋ praɪs/",
      "vi": "Hệ thống hiện cảnh báo đỏ và tạo việc nhắc xem lại giá bán.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "What if an invoice can't deduct stock?",
      "en": "It goes to the Not deducted list with the reason. Staff fix it and mark it done.",
      "long": "",
      "rescue": "",
      "qr": "deducted [đì-ĐẮK-tịđ] /dɪˈdʌktɪd/ · reason [RI-zần] /ˈriːzən/",
      "vi": "Lần bán đó vào danh sách Chưa trừ kho kèm lý do. Nhân viên xử lý rồi đánh dấu xong.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Why can't I see all the columns?",
      "en": "We show only the key columns.",
      "long": "Before, there were 11 columns, so it was hard to read. Now we show only the key columns. Click the three dots to add more, like Usable.",
      "rescue": "",
      "qr": "all the columns [ol đờ KO-lầmz] · three dots [thri ĐOTS]",
      "vi": "Chúng tôi chỉ hiện các cột chính. · Trước có 11 cột, khó đọc. Giờ chỉ hiện cột chính. Bấm dấu ba chấm để thêm cột, như Dùng được.",
      "qvi": "Sao tôi không thấy hết các cột?",
      "warn": ""
     },
     {
      "q": "What does Usable mean?",
      "en": "Stock you can really use.",
      "long": "Usable is the stock you can really use. It excludes expired lots.",
      "rescue": "",
      "qr": "really use [RIA-li juz] · excludes [ík-SKLUĐZ]",
      "vi": "Số hàng thật sự dùng được. · Là tồn kho dùng được thật, đã trừ các lô hết hạn.",
      "qvi": "Dùng được nghĩa là gì?",
      "warn": ""
     },
     {
      "q": "What if the supplier price goes up?",
      "en": "The system shows a red warning.",
      "long": "When staff receive the goods, they enter the unit cost. If it is higher than before, the system shows a red warning and creates a task to review the selling price.",
      "rescue": "",
      "qr": "supplier price goes up [sờ-PLAI-ờ prais gâuz ẮP] · selling price [SÉ-ling prais]",
      "vi": "Hệ thống hiện cảnh báo đỏ. · Lúc nhận hàng, nhân viên nhập giá vốn. Nếu cao hơn trước, hệ thống cảnh báo đỏ và tạo việc xem lại giá bán.",
      "qvi": "Nhà cung cấp tăng giá thì sao?",
      "warn": ""
     },
     {
      "q": "What happens if we sell an item with no stock?",
      "en": "It goes to the Not deducted list.",
      "long": "There are no silent errors. The sale goes to the Not deducted list with the reason. Staff fix it and click Mark done.",
      "rescue": "",
      "qr": "no stock [nâu STÓK] · silent errors [SAI-lần É-rờz] · mark done [ma:k ĐĂN]",
      "vi": "Nó vào danh sách Chưa trừ kho. · Không còn lỗi im lặng. Lần bán đó vào danh sách Chưa trừ kho kèm lý do. Nhân viên xử lý rồi bấm Đánh dấu xong.",
      "qvi": "Bán món hết hàng thì sao?",
      "warn": ""
     },
     {
      "q": "Does the system use expired lots?",
      "en": "No, never.",
      "long": "No. Each sale uses the nearest valid lot. And every movement shows On hand after.",
      "rescue": "",
      "qr": "never [NÉ-vờ] · nearest valid lot [NIA-rịst VÉ-lịđ lot]",
      "vi": "Không bao giờ. · Mỗi lần bán dùng lô còn hạn gần nhất, và mỗi dòng biến động hiện Tồn sau.",
      "qvi": "Hệ thống có dùng lô hết hạn không?",
      "warn": ""
     }
    ]
   },
   "5": {
    "words": [
     {
      "en": "Task",
      "qr": "TÁSK",
      "ipa": "",
      "vi": "Việc cần làm của nhân viên"
     },
     {
      "en": "Reminder",
      "qr": "rì-MAIN-đờ",
      "ipa": "",
      "vi": "Nhắc lịch gửi chủ nuôi"
     },
     {
      "en": "Revisit",
      "qr": "ri-VÍ-zịt",
      "ipa": "",
      "vi": "Tái khám"
     },
     {
      "en": "Suggested day",
      "qr": "sờ-DJÉS-tịđ đây",
      "ipa": "",
      "vi": "Ngày đề xuất (tái khám)"
     },
     {
      "en": "Assign / Assignee",
      "qr": "ờ-SAIN / ờ-sai-NI",
      "ipa": "",
      "vi": "Giao việc / Người được giao"
     },
     {
      "en": "Due / Overdue",
      "qr": "đju / âu-vờ-ĐJU",
      "ipa": "",
      "vi": "Đến hạn / Quá hạn"
     },
     {
      "en": "Urgent",
      "qr": "Ơ-djần",
      "ipa": "",
      "vi": "Khẩn"
     },
     {
      "en": "Stage",
      "qr": "STÂYDJ",
      "ipa": "",
      "vi": "Giai đoạn (Backlog, Đang làm, Xong…)"
     },
     {
      "en": "Message template",
      "qr": "MÉ-sịdj TÉM-plịt",
      "ipa": "",
      "vi": "Mẫu tin nhắn"
     },
     {
      "en": "Send plan",
      "qr": "send plen",
      "ipa": "",
      "vi": "Lịch gửi tin của một loại nhắc"
     },
     {
      "en": "Reopen",
      "qr": "ri-ÂU-pần",
      "ipa": "",
      "vi": "Mở lại (việc đã xong / đã hủy)"
     },
     {
      "en": "Follow up",
      "qr": "PHO-lâu ắp",
      "ipa": "",
      "vi": "Theo dõi, gọi lại cho khách"
     }
    ],
    "qa": [
     {
      "q": "Can staff delete a task by mistake?",
      "en": "No. A task is never deleted, only cancelled. A done or cancelled task is locked until someone reopens it.",
      "long": "",
      "rescue": "",
      "qr": "never deleted [NE-vờ đì-LI-tịđ] · cancelled [KAN-sồđ] · locked [lókt] · reopens [ri-ÂU-pầnz]",
      "vi": "Không. Task không bao giờ bị xóa, chỉ bị hủy. Task đã xong hoặc đã hủy bị khóa cho tới khi có người mở lại.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Who gets the revisit reminder if the vet forgets to set a day?",
      "en": "Reception gets a task to ask the owner to book. When the owner books, the task closes by itself.",
      "long": "",
      "rescue": "",
      "qr": "reception [rì-SÉP-shần] · book [búk] · closes by itself [KLÂU-zịz bai ịt-SELF]",
      "vi": "Lễ tân nhận việc hỏi chủ nuôi đặt lịch. Khi chủ nuôi đặt lịch xong, việc đó tự đóng.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Which channels can a reminder use?",
      "en": "Every channel the owner uses with the clinic, like Zalo, WhatsApp, SMS or email.",
      "long": "",
      "rescue": "",
      "qr": "channel [CHA-nồ] · clinic [KLI-nik]",
      "vi": "Mọi kênh mà khách đang dùng với phòng khám, như Zalo, WhatsApp, SMS hoặc email.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "Can a nurse manage client reminders?",
      "en": "Yes. Nurses can now add, edit, close and delete client reminders.",
      "long": "",
      "rescue": "",
      "qr": "nurses [NƠ-sịz] · edit [É-địt] · delete [đì-LIT]",
      "vi": "Có. Điều dưỡng giờ thêm, sửa, đóng và xóa được nhắc khách.",
      "qvi": "",
      "warn": ""
     },
     {
      "q": "What if the CS team does not exist in a branch?",
      "en": "Then the reminder goes back to the vet. Please create a CS team in Settings for each clinic.",
      "long": "",
      "rescue": "",
      "qr": "goes back [gâuz bák] · create [kri-ÂYT] · Settings [SÉ-tingz]",
      "vi": "Khi đó nhắc lịch quay về bác sĩ. Vui lòng tạo team CS trong Cài đặt cho từng phòng khám.",
      "qvi": "",
      "warn": ""
     }
    ]
   }
  }
 },
 "kho": [
  [
   "s:c0:0",
   "Mở đầu buổi Demo",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:0",
   "1. Mở đầu buổi Demo (Opening — 30 giây)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:1",
   "1.1. Nhãn trạng thái bằng chữ trên thẻ lịch (Status Chips)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:2",
   "1.2. Menu thẻ lịch, nút Reschedule & Giữ tính năng Move sang tháng khác (Hover Card, Reschedule & Move — Đã chốt với khách)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:3",
   "1.3. Kiểm tra lịch trực của Bác sĩ (Vet Roster Check)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:4",
   "1.4. Chuông thông báo & Phòng chờ (Notifications & Waiting Room)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:5",
   "2.1 & 2.2. Bố cục Header mới & 5 Thẻ tóm tắt (Header & 5 Summary Cards)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:6",
   "2.3. Thẻ Chỉ số Sinh hiệu (Collapsible Vitals Card)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:7",
   "3.1. Tab History & Results (Bỏ cột Source, bấm cả dòng)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:8",
   "3.2. Tab Rx — Kê lại đơn thuốc 1 chạm (1-Click Prescribe)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:9",
   "3.3. Tab Reminders — Cột Status, Xem ngày gửi & Xóa kèm lý do",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:10",
   "4. Bước 3: Ghi chú khám bệnh & AI (Note & AI Scribe)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:11",
   "5. Bước 4: Tồn kho (ⓘ), Xét nghiệm (Lab), An toàn thuốc & Sơ đồ răng (Dental)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:12",
   "6.1 & 6.4. Câu hỏi Tái khám (Revisit?) & Chuyển thanh toán TRƯỚC khi Ký Note",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:13",
   "6.3. Danh sách 3 việc của Bác sĩ (Personal Task List trên Dashboard)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:14",
   "8.1 & 6.4. Lễ tân Thu tiền trên Topbar & Xác nhận lịch Tái khám",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:15",
   "6.2. Bác sĩ Ký Note sau khi đã thu tiền & Tự sinh Client Summary",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:16",
   "7.1. Nhập thông tin Nội trú TRƯỚC khi tạo Báo giá (Inpatient Stay before Estimate)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:17",
   "7.2. Gửi Báo giá, Chặn chữ ký rỗng & Thu tiền cọc (Send, Signature & Prepayment)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c1:18",
   "7.3. Thêm điều trị lùi giờ trong Nội trú (IPD Past-Time Treatment)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:0",
   "1. Mở đầu phần trình bày (Opening — Giới thiệu đợt Audit Invoice & Payment)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:1",
   "2.1. Nhập \"Tiền khách đưa\" & Tính tiền thối (Cash Tendered & Change) hoặc Giữ làm Credit (Keep as Credit)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:2",
   "2.2. Khách vãng lai (Walk-in Counter Sales) & Bố cục bán lẻ mới",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:3",
   "2.3. Tiền cọc (Prepayment) ghi rõ phương thức & Không làm giảm Doanh thu",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:4",
   "3.1. Đảo thanh toán khi thu nhầm (Reverse Payment)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:5",
   "3.2. Hoàn trả tiền Credit cho khách (Refund Credit)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:6",
   "4. Nhóm B4: Điều chỉnh số dư (Adjust Balance & 500k Approval Limit)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:7",
   "5.1. Tab Lịch sử (History), Gộp dòng như IDEXX & Popup xem nhanh Client/Pet",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:8",
   "5.2. Bản Sao kê (Statement) theo mẫu IDEXX & Trạng thái \"Đã gửi lần cuối\"",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c2:9",
   "5.3. Đối soát Thu chi cuối ngày (Daily Cash Report), Nhật ký kiểm toán (Audit Log) & Cột Nguồn (Origin)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c3:0",
   "3.1. Menu con ở Sidebar & Màn Đặt lịch (Bookings)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c3:1",
   "3.2. Quản lý lưu trú (Stay Management): Dải Pet ngang & Chăm sóc",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c3:2",
   "3.3. Tiền cọc qua Link/QR & Check-out bằng form Billing chuẩn",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c4:0",
   "4.1. Tồn kho (Inventory → Stock) & Đề xuất đặt hàng (Suggested orders)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c4:1",
   "4.2. Duyệt PO bằng Task & Nhận hàng có cảnh báo lệch giá",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c4:2",
   "4.3. Trừ kho theo Invoice & Danh sách \"Chưa trừ kho\" (Not deducted)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c5:0",
   "5.1. Một menu chung Tasks & Reminders & 4 kiểu xem",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c5:1",
   "5.2. Một nút New cho cả Task và Reminder & Cài đặt mẫu tin (Setup)",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c5:2",
   "5.3. Nhắc tái khám giao team CS & Nhắc tự động",
   "bước demo",
   "1",
   1
  ],
  [
   "s:c5:3",
   "5.4. Bảng Kanban, Lịch gửi tin & Khóa việc đã xong",
   "bước demo",
   "1",
   1
  ],
  [
   "q:1",
   "How are you today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:2",
   "Did you sleep well last night?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:3",
   "What are your plans for today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:4",
   "What do you have for breakfast?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:5",
   "Did you have a good weekend?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:6",
   "How's the weather outside?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:7",
   "Do you need any help with that?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:8",
   "What time is it?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:9",
   "Are you feeling okay?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:10",
   "What did you do yesterday?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:11",
   "Have you finished your homework / tasks?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:12",
   "Have you read any good books recently?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:13",
   "What's your favorite TV show?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:14",
   "What are you having for lunch?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:15",
   "How was work / school today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:16",
   "Do you have any hobbies?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:17",
   "What's your favorite food?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:18",
   "Are you going out tonight?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:19",
   "Do you have any plans for the weekend?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:20",
   "What time do you usually go to bed?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:21",
   "Do you prefer tea or coffee?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:22",
   "Did you exercise today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:23",
   "What's your favorite movie?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:24",
   "Have you seen the latest news?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:25",
   "Do you like to cook?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:26",
   "How do you usually spend your evenings?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:27",
   "Are you a morning person or a night owl?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:28",
   "What's your favorite season?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:29",
   "Do you have any pets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:30",
   "What's your favorite sport?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:31",
   "Did you call your family recently?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:32",
   "What's your favorite song?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:33",
   "Are you reading any interesting articles?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:34",
   "How do you commute to work / school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:35",
   "Do you have any travel plans?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:36",
   "How do you relax after a long day?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:37",
   "What's your favorite holiday destination?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:38",
   "Are you learning anything new?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:39",
   "How often do you exercise?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:40",
   "What's your favorite way to spend a day off?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:101",
   "What do you do, work or study?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:102",
   "Do you prefer studying alone or with others?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:103",
   "Would you like to use a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:104",
   "In what conditions would you use a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:105",
   "When was the first time you used a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:106",
   "What would your life be like without computers or tablets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:107",
   "In what conditions would it be difficult for you to use a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:108",
   "Do you often get new opportunities?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:109",
   "Do you like taking on new opportunities?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:110",
   "Should people try as many different things as they can?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:111",
   "Did you have any opportunities to take part in new activities as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:112",
   "When you feel tired, do you still go out with your friends?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:113",
   "What do you do when you feel tired?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:114",
   "When would you feel tired?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:115",
   "Do you often feel tired?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:116",
   "Do you think childhood is boring or adulthood is boring?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:117",
   "What do you do when you feel bored?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:118",
   "When would you feel bored?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:119",
   "Do you often feel bored?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:120",
   "Do you often forget people's names?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:121",
   "How do you feel when people can't remember your name?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:122",
   "How do you remember people's names?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:123",
   "Is it easy for you to remember people's names?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:124",
   "How important are friends to you?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:125",
   "Do you prefer to spend time with one friend or with a group of friends?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:126",
   "What do you usually do with your friends?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:127",
   "Where do you often meet each other?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:128",
   "Do you have a friend you have known for a long time?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:129",
   "Do you like to travel?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:130",
   "Where have you travelled to recently?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:131",
   "Do you prefer domestic or international travel?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:132",
   "What do you look for when you travel?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:133",
   "Do you like where you live?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:134",
   "What kind of home do you want in the future?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:135",
   "Where is your hometown?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:136",
   "Do you want to live in your hometown in the future?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:137",
   "Do you like the area you live in?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:138",
   "What would you change about the area you live in?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:139",
   "Have you ever lost your keys?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:140",
   "Will you post on social media if you lose your item?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:141",
   "Have you ever lost things?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:142",
   "Do you report to the police when finding something lost by others? Why?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:143",
   "What will you do if you find something lost by others?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:144",
   "Where do you usually keep things you need?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:145",
   "Would you keep old things for a long time? Why?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:146",
   "Have you ever collected anything as a hobby?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:147",
   "Do you have a lot of possessions?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:148",
   "What did you do to show your politeness as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:149",
   "On what occasions should we be polite?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:150",
   "Do you think being polite is very important?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:151",
   "How did you learn to be polite as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:152",
   "Is there anything you miss about your secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:153",
   "What was your favourite subject at secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:154",
   "Were there any subjects that you found difficult at secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:155",
   "Do you remember your first day at secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:156",
   "Do you carry paper and pens with you when you go out?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:157",
   "Do people still keep handwritten letters today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:158",
   "Do you still write physical letters?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:159",
   "What did you like to do with paper as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:160",
   "Have you made any crafts with paper?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:161",
   "Do people in your country like planting vegetables?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:162",
   "Were there any kind of fruits and vegetables you disliked as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:163",
   "What kind of fruits and vegetables do you dislike?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:164",
   "Where do you usually buy fruit and vegetables?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:165",
   "How often do you eat fruit and vegetables?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:166",
   "Did you recycle when you were a kid?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:167",
   "Is waste sorting common in your country?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:168",
   "How do you recycle things like paper and plastic?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:169",
   "What do you do when you see rubbish on the street?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:170",
   "Have you ever bought something because of an advertisement?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:171",
   "Do you often see advertisements when you are on your phone or computer?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:172",
   "What kind of advertising do you like?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:173",
   "Do you like advertisements?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:174",
   "Do you see a lot of advertising on trains or other transport?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:175",
   "Is there an advertisement that made an impression on you when you were a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:176",
   "Which do you prefer, fashionable shoes or comfortable shoes?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:177",
   "How much money do you usually spend on shoes?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:178",
   "Have you ever bought shoes online?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:179",
   "Do you like buying shoes? How often?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:180",
   "Do you like street markets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:181",
   "Have you ever been to a street market?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:182",
   "What do you like about street markets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "q:183",
   "Do you prefer shopping in street markets or in supermarkets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1
  ],
  [
   "t:1",
   "Introducing Yourself",
   "chủ đề xã giao",
   "3",
   1
  ],
  [
   "t:2",
   "Family",
   "chủ đề xã giao",
   "3",
   1
  ],
  [
   "t:3",
   "Friends",
   "chủ đề xã giao",
   "3",
   1
  ],
  [
   "t:4",
   "Weather",
   "chủ đề xã giao",
   "3",
   2
  ],
  [
   "t:5",
   "Shopping",
   "chủ đề xã giao",
   "3",
   2
  ],
  [
   "t:6",
   "Hobbies",
   "chủ đề xã giao",
   "3",
   2
  ],
  [
   "t:7",
   "Food & Drinks",
   "chủ đề xã giao",
   "3",
   2
  ],
  [
   "w:accuracy",
   "accuracy",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:invoice",
   "invoice",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:payment",
   "payment",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:compare",
   "compare",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:missing accounting features",
   "missing accounting features",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:delete",
   "delete",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:mistake",
   "mistake",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:reverse",
   "reverse",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:full audit log",
   "full audit log",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:recorded",
   "recorded",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:finish",
   "finish",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:cash",
   "cash",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:before",
   "before",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:track",
   "track",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:calculate",
   "calculate",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:registered client",
   "registered client",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:notes",
   "notes",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:unused credit",
   "unused credit",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:back",
   "back",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:period filters",
   "period filters",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:also",
   "also",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:note",
   "note",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:panel",
   "panel",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:third",
   "third",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:revenue",
   "revenue",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:method",
   "method",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:daily",
   "daily",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:bank transfer",
   "bank transfer",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:credit balance",
   "credit balance",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:card",
   "card",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:history",
   "history",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:screen",
   "screen",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:statement",
   "statement",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:generate",
   "generate",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:unpaid invoice",
   "unpaid invoice",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:directly",
   "directly",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:usable",
   "usable",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:open",
   "open",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:suggested",
   "suggested",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:due date",
   "due date",
   "thẻ từ",
   "7",
   1
  ],
  [
   "w:7 days in advance",
   "7 days in advance",
   "thẻ từ",
   "7",
   1
  ],
  [
   "p:0",
   "Let me open the Suggested orders screen.",
   "câu ngắn",
   "3",
   1
  ],
  [
   "p:1",
   "This task is past its due date.",
   "câu ngắn",
   "3",
   1
  ],
  [
   "p:2",
   "The owner gets a reminder 7 days in advance.",
   "câu ngắn",
   "3",
   1
  ],
  [
   "p:3",
   "The vet can add a Suggested day for the revisit.",
   "câu ngắn",
   "3",
   1
  ],
  [
   "j:2026-11-10-entry-01",
   "Tuần làm việc năng suất & Cân bằng cuộc sống",
   "nhật ký",
   "6",
   1
  ],
  [
   "j:2026-11-17-entry-02",
   "Một ngày làm việc Hybrid năng suất & Tiệc nhỏ cùng Team",
   "nhật ký",
   "6",
   1
  ],
  [
   "j:2026-12-02-entry-04",
   "Rà soát nghiệp vụ dự án & Chuyện hay quên lịch gần đây",
   "nhật ký",
   "6",
   1
  ],
  [
   "r:adlc-phases",
   "ADLC: Build with agents. Lead with intent.",
   "bài đọc",
   "7",
   1
  ],
  [
   "n:Yes. You can refund part of the credit.",
   "Yes. You can refund part of the credit.",
   "mục nạp (hỏi-đáp)",
   "2",
   1
  ],
  [
   "n:partial refund",
   "partial refund",
   "mục nạp (từ vựng)",
   "7",
   1
  ],
  [
   "n:part of the amount",
   "part of the amount",
   "mục nạp (từ vựng)",
   "7",
   1
  ],
  [
   "n:follow up",
   "follow up",
   "mục nạp (từ vựng)",
   "7",
   1
  ],
  [
   "n:Let me ___ first.",
   "Let me ___ first.",
   "mục nạp (cấu trúc câu)",
   "3",
   1
  ],
  [
   "n:I'm still working on ___.",
   "I'm still working on ___.",
   "mục nạp (cấu trúc câu)",
   "3",
   1
  ],
  [
   "n:She is married to a doctor",
   "She is married to a doctor",
   "mục nạp (ngữ pháp)",
   "4",
   1
  ],
  [
   "n:I'm working on the report now",
   "I'm working on the report now",
   "mục nạp (ngữ pháp)",
   "4",
   1
  ]
 ]
};
