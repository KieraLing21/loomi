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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "an-uong"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "thoi-tiet"
   ]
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
   "terms": [],
   "topics": [
    "cong-viec-hang-ngay"
   ]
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
   "terms": [],
   "topics": [
    "chung"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "cong-viec-hang-ngay"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "an-uong"
   ]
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
   "terms": [],
   "topics": [
    "cong-viec-hang-ngay"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "an-uong"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "an-uong"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "an-uong"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "thoi-tiet"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "gia-dinh"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   "terms": [],
   "topics": [
    "hoc-tap"
   ]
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
   "terms": [],
   "topics": [
    "di-lai-du-lich"
   ]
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
   "terms": [],
   "topics": [
    "di-lai-du-lich"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "di-lai-du-lich"
   ]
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
   "terms": [],
   "topics": [
    "hoc-tap"
   ]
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
   "terms": [],
   "topics": [
    "suc-khoe-mot-ngay"
   ]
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
   "terms": [],
   "topics": [
    "so-thich"
   ]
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "cong-viec-hang-ngay"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay",
    "so-thich"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay",
    "so-thich"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay",
    "so-thich"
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
   ],
   "topics": [
    "suc-khoe-mot-ngay",
    "so-thich"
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
   ],
   "topics": [
    "gioi-thieu"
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
   ],
   "topics": [
    "gioi-thieu"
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
   ],
   "topics": [
    "gioi-thieu"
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
   ],
   "topics": [
    "gioi-thieu"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "di-lai-du-lich"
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
   ],
   "topics": [
    "di-lai-du-lich"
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
   ],
   "topics": [
    "di-lai-du-lich"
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
   ],
   "topics": [
    "di-lai-du-lich"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "chung"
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
   ],
   "topics": [
    "chung"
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
   ],
   "topics": [
    "chung"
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
   ],
   "topics": [
    "chung"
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
   ],
   "topics": [
    "chung"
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
   ],
   "topics": [
    "so-thich"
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
   ],
   "topics": [
    "so-thich"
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
   ],
   "topics": [
    "so-thich"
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
   ],
   "topics": [
    "so-thich"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "ban-be"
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
   ],
   "topics": [
    "ban-be"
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
   "terms": [],
   "topics": [
    "ban-be"
   ]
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "hoc-tap"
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
   ],
   "topics": [
    "an-uong"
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
   ],
   "topics": [
    "an-uong"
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
   ],
   "topics": [
    "an-uong"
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
   ],
   "topics": [
    "an-uong"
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
   ],
   "topics": [
    "an-uong"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "nha-cua"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "mua-sam"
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
   ],
   "topics": [
    "chung"
   ],
   "ma": "MC001–MC010"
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
   ],
   "topics": [
    "demo"
   ],
   "ma": "MC011–MC020"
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
   ],
   "topics": [
    "chung"
   ],
   "ma": "MC021–MC030"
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
   ],
   "topics": [
    "chung"
   ],
   "ma": "MC031–MC040"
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
   ],
   "topics": [
    "khach-hoi",
    "bao-tien-do"
   ],
   "ma": "MC041–MC052"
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
   ],
   "topics": [
    "bao-tien-do"
   ],
   "ma": "MC053–MC064"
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
   ],
   "topics": [
    "giai-thich-tinh-nang"
   ],
   "ma": "MC065–MC076"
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
   ],
   "topics": [
    "hop"
   ],
   "ma": "MC077–MC088"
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
   1,
   ""
  ],
  [
   "s:c1:0",
   "1. Mở đầu buổi Demo (Opening — 30 giây)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:1",
   "1.1. Nhãn trạng thái bằng chữ trên thẻ lịch (Status Chips)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:2",
   "1.2. Menu thẻ lịch, nút Reschedule & Giữ tính năng Move sang tháng khác (Hover Card, Reschedule & Move — Đã chốt với khách)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:3",
   "1.3. Kiểm tra lịch trực của Bác sĩ (Vet Roster Check)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:4",
   "1.4. Chuông thông báo & Phòng chờ (Notifications & Waiting Room)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:5",
   "2.1 & 2.2. Bố cục Header mới & 5 Thẻ tóm tắt (Header & 5 Summary Cards)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:6",
   "2.3. Thẻ Chỉ số Sinh hiệu (Collapsible Vitals Card)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:7",
   "3.1. Tab History & Results (Bỏ cột Source, bấm cả dòng)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:8",
   "3.2. Tab Rx — Kê lại đơn thuốc 1 chạm (1-Click Prescribe)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:9",
   "3.3. Tab Reminders — Cột Status, Xem ngày gửi & Xóa kèm lý do",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:10",
   "4. Bước 3: Ghi chú khám bệnh & AI (Note & AI Scribe)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:11",
   "5. Bước 4: Tồn kho (ⓘ), Xét nghiệm (Lab), An toàn thuốc & Sơ đồ răng (Dental)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:12",
   "6.1 & 6.4. Câu hỏi Tái khám (Revisit?) & Chuyển thanh toán TRƯỚC khi Ký Note",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:13",
   "6.3. Danh sách 3 việc của Bác sĩ (Personal Task List trên Dashboard)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:14",
   "8.1 & 6.4. Lễ tân Thu tiền trên Topbar & Xác nhận lịch Tái khám",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:15",
   "6.2. Bác sĩ Ký Note sau khi đã thu tiền & Tự sinh Client Summary",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:16",
   "7.1. Nhập thông tin Nội trú TRƯỚC khi tạo Báo giá (Inpatient Stay before Estimate)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:17",
   "7.2. Gửi Báo giá, Chặn chữ ký rỗng & Thu tiền cọc (Send, Signature & Prepayment)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c1:18",
   "7.3. Thêm điều trị lùi giờ trong Nội trú (IPD Past-Time Treatment)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:0",
   "1. Mở đầu phần trình bày (Opening — Giới thiệu đợt Audit Invoice & Payment)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:1",
   "2.1. Nhập \"Tiền khách đưa\" & Tính tiền thối (Cash Tendered & Change) hoặc Giữ làm Credit (Keep as Credit)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:2",
   "2.2. Khách vãng lai (Walk-in Counter Sales) & Bố cục bán lẻ mới",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:3",
   "2.3. Tiền cọc (Prepayment) ghi rõ phương thức & Không làm giảm Doanh thu",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:4",
   "3.1. Đảo thanh toán khi thu nhầm (Reverse Payment)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:5",
   "3.2. Hoàn trả tiền Credit cho khách (Refund Credit)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:6",
   "4. Nhóm B4: Điều chỉnh số dư (Adjust Balance & 500k Approval Limit)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:7",
   "5.1. Tab Lịch sử (History), Gộp dòng như IDEXX & Popup xem nhanh Client/Pet",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:8",
   "5.2. Bản Sao kê (Statement) theo mẫu IDEXX & Trạng thái \"Đã gửi lần cuối\"",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c2:9",
   "5.3. Đối soát Thu chi cuối ngày (Daily Cash Report), Nhật ký kiểm toán (Audit Log) & Cột Nguồn (Origin)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c3:0",
   "3.1. Menu con ở Sidebar & Màn Đặt lịch (Bookings)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c3:1",
   "3.2. Quản lý lưu trú (Stay Management): Dải Pet ngang & Chăm sóc",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c3:2",
   "3.3. Tiền cọc qua Link/QR & Check-out bằng form Billing chuẩn",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c4:0",
   "4.1. Tồn kho (Inventory → Stock) & Đề xuất đặt hàng (Suggested orders)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c4:1",
   "4.2. Duyệt PO bằng Task & Nhận hàng có cảnh báo lệch giá",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c4:2",
   "4.3. Trừ kho theo Invoice & Danh sách \"Chưa trừ kho\" (Not deducted)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c5:0",
   "5.1. Một menu chung Tasks & Reminders & 4 kiểu xem",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c5:1",
   "5.2. Một nút New cho cả Task và Reminder & Cài đặt mẫu tin (Setup)",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c5:2",
   "5.3. Nhắc tái khám giao team CS & Nhắc tự động",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "s:c5:3",
   "5.4. Bảng Kanban, Lịch gửi tin & Khóa việc đã xong",
   "bước demo",
   "1",
   1,
   ""
  ],
  [
   "q:1",
   "How are you today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:2",
   "Did you sleep well last night?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:3",
   "What are your plans for today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:4",
   "What do you have for breakfast?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:5",
   "Did you have a good weekend?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:6",
   "How's the weather outside?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "thoi-tiet"
  ],
  [
   "q:7",
   "Do you need any help with that?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:8",
   "What time is it?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "chung"
  ],
  [
   "q:9",
   "Are you feeling okay?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:10",
   "What did you do yesterday?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:11",
   "Have you finished your homework / tasks?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:12",
   "Have you read any good books recently?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:13",
   "What's your favorite TV show?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:14",
   "What are you having for lunch?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:15",
   "How was work / school today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:16",
   "Do you have any hobbies?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:17",
   "What's your favorite food?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:18",
   "Are you going out tonight?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:19",
   "Do you have any plans for the weekend?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:20",
   "What time do you usually go to bed?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:21",
   "Do you prefer tea or coffee?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:22",
   "Did you exercise today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:23",
   "What's your favorite movie?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:24",
   "Have you seen the latest news?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:25",
   "Do you like to cook?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:26",
   "How do you usually spend your evenings?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:27",
   "Are you a morning person or a night owl?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:28",
   "What's your favorite season?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "thoi-tiet"
  ],
  [
   "q:29",
   "Do you have any pets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:30",
   "What's your favorite sport?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:31",
   "Did you call your family recently?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "gia-dinh"
  ],
  [
   "q:32",
   "What's your favorite song?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:33",
   "Are you reading any interesting articles?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:34",
   "How do you commute to work / school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:35",
   "Do you have any travel plans?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:36",
   "How do you relax after a long day?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:37",
   "What's your favorite holiday destination?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:38",
   "Are you learning anything new?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:39",
   "How often do you exercise?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:40",
   "What's your favorite way to spend a day off?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:101",
   "What do you do, work or study?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:102",
   "Do you prefer studying alone or with others?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:103",
   "Would you like to use a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:104",
   "In what conditions would you use a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:105",
   "When was the first time you used a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:106",
   "What would your life be like without computers or tablets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:107",
   "In what conditions would it be difficult for you to use a computer or tablet?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "q:108",
   "Do you often get new opportunities?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:109",
   "Do you like taking on new opportunities?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:110",
   "Should people try as many different things as they can?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:111",
   "Did you have any opportunities to take part in new activities as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:112",
   "When you feel tired, do you still go out with your friends?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:113",
   "What do you do when you feel tired?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:114",
   "When would you feel tired?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:115",
   "Do you often feel tired?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay"
  ],
  [
   "q:116",
   "Do you think childhood is boring or adulthood is boring?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay so-thich"
  ],
  [
   "q:117",
   "What do you do when you feel bored?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay so-thich"
  ],
  [
   "q:118",
   "When would you feel bored?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay so-thich"
  ],
  [
   "q:119",
   "Do you often feel bored?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "suc-khoe-mot-ngay so-thich"
  ],
  [
   "q:120",
   "Do you often forget people's names?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "gioi-thieu"
  ],
  [
   "q:121",
   "How do you feel when people can't remember your name?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "gioi-thieu"
  ],
  [
   "q:122",
   "How do you remember people's names?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "gioi-thieu"
  ],
  [
   "q:123",
   "Is it easy for you to remember people's names?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "gioi-thieu"
  ],
  [
   "q:124",
   "How important are friends to you?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:125",
   "Do you prefer to spend time with one friend or with a group of friends?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:126",
   "What do you usually do with your friends?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:127",
   "Where do you often meet each other?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:128",
   "Do you have a friend you have known for a long time?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:129",
   "Do you like to travel?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:130",
   "Where have you travelled to recently?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:131",
   "Do you prefer domestic or international travel?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:132",
   "What do you look for when you travel?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "di-lai-du-lich"
  ],
  [
   "q:133",
   "Do you like where you live?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:134",
   "What kind of home do you want in the future?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:135",
   "Where is your hometown?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:136",
   "Do you want to live in your hometown in the future?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:137",
   "Do you like the area you live in?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:138",
   "What would you change about the area you live in?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:139",
   "Have you ever lost your keys?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "chung"
  ],
  [
   "q:140",
   "Will you post on social media if you lose your item?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "chung"
  ],
  [
   "q:141",
   "Have you ever lost things?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "chung"
  ],
  [
   "q:142",
   "Do you report to the police when finding something lost by others? Why?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "chung"
  ],
  [
   "q:143",
   "What will you do if you find something lost by others?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "chung"
  ],
  [
   "q:144",
   "Where do you usually keep things you need?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:145",
   "Would you keep old things for a long time? Why?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:146",
   "Have you ever collected anything as a hobby?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:147",
   "Do you have a lot of possessions?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "so-thich"
  ],
  [
   "q:148",
   "What did you do to show your politeness as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:149",
   "On what occasions should we be polite?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:150",
   "Do you think being polite is very important?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:151",
   "How did you learn to be polite as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "ban-be"
  ],
  [
   "q:152",
   "Is there anything you miss about your secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:153",
   "What was your favourite subject at secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:154",
   "Were there any subjects that you found difficult at secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:155",
   "Do you remember your first day at secondary school?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:156",
   "Do you carry paper and pens with you when you go out?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:157",
   "Do people still keep handwritten letters today?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:158",
   "Do you still write physical letters?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:159",
   "What did you like to do with paper as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:160",
   "Have you made any crafts with paper?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "hoc-tap"
  ],
  [
   "q:161",
   "Do people in your country like planting vegetables?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:162",
   "Were there any kind of fruits and vegetables you disliked as a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:163",
   "What kind of fruits and vegetables do you dislike?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:164",
   "Where do you usually buy fruit and vegetables?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:165",
   "How often do you eat fruit and vegetables?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "an-uong"
  ],
  [
   "q:166",
   "Did you recycle when you were a kid?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:167",
   "Is waste sorting common in your country?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:168",
   "How do you recycle things like paper and plastic?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:169",
   "What do you do when you see rubbish on the street?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "nha-cua"
  ],
  [
   "q:170",
   "Have you ever bought something because of an advertisement?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:171",
   "Do you often see advertisements when you are on your phone or computer?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:172",
   "What kind of advertising do you like?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:173",
   "Do you like advertisements?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:174",
   "Do you see a lot of advertising on trains or other transport?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:175",
   "Is there an advertisement that made an impression on you when you were a child?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:176",
   "Which do you prefer, fashionable shoes or comfortable shoes?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:177",
   "How much money do you usually spend on shoes?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:178",
   "Have you ever bought shoes online?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:179",
   "Do you like buying shoes? How often?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:180",
   "Do you like street markets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:181",
   "Have you ever been to a street market?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:182",
   "What do you like about street markets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "q:183",
   "Do you prefer shopping in street markets or in supermarkets?",
   "thẻ câu hỏi 3 mức",
   "3",
   1,
   "mua-sam"
  ],
  [
   "t:1",
   "Introducing Yourself",
   "chủ đề xã giao",
   "3",
   1,
   ""
  ],
  [
   "t:2",
   "Family",
   "chủ đề xã giao",
   "3",
   1,
   ""
  ],
  [
   "t:3",
   "Friends",
   "chủ đề xã giao",
   "3",
   1,
   ""
  ],
  [
   "t:4",
   "Weather",
   "chủ đề xã giao",
   "3",
   2,
   ""
  ],
  [
   "t:5",
   "Shopping",
   "chủ đề xã giao",
   "3",
   2,
   ""
  ],
  [
   "t:6",
   "Hobbies",
   "chủ đề xã giao",
   "3",
   2,
   ""
  ],
  [
   "t:7",
   "Food & Drinks",
   "chủ đề xã giao",
   "3",
   2,
   ""
  ],
  [
   "w:accuracy",
   "accuracy",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:invoice",
   "invoice",
   "thẻ từ",
   "7",
   1,
   "demo-hoa-don"
  ],
  [
   "w:payment",
   "payment",
   "thẻ từ",
   "7",
   1,
   "demo-hoa-don"
  ],
  [
   "w:compare",
   "compare",
   "thẻ từ",
   "7",
   1,
   "giai-thich-tinh-nang"
  ],
  [
   "w:missing accounting features",
   "missing accounting features",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:delete",
   "delete",
   "thẻ từ",
   "7",
   1,
   "giai-thich-tinh-nang"
  ],
  [
   "w:mistake",
   "mistake",
   "thẻ từ",
   "7",
   1,
   "hoc-tap"
  ],
  [
   "w:reverse",
   "reverse",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:full audit log",
   "full audit log",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:recorded",
   "recorded",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:finish",
   "finish",
   "thẻ từ",
   "7",
   1,
   "bao-tien-do"
  ],
  [
   "w:cash",
   "cash",
   "thẻ từ",
   "7",
   1,
   "demo-hoa-don"
  ],
  [
   "w:before",
   "before",
   "thẻ từ",
   "7",
   1,
   "chung"
  ],
  [
   "w:track",
   "track",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:calculate",
   "calculate",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:registered client",
   "registered client",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:notes",
   "notes",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:unused credit",
   "unused credit",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:back",
   "back",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:period filters",
   "period filters",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:also",
   "also",
   "thẻ từ",
   "7",
   1,
   "chung"
  ],
  [
   "w:note",
   "note",
   "thẻ từ",
   "7",
   1,
   "cong-viec-hang-ngay"
  ],
  [
   "w:panel",
   "panel",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:third",
   "third",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:revenue",
   "revenue",
   "thẻ từ",
   "7",
   1,
   "demo-hoa-don"
  ],
  [
   "w:method",
   "method",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:daily",
   "daily",
   "thẻ từ",
   "7",
   1,
   "giai-thich-tinh-nang"
  ],
  [
   "w:bank transfer",
   "bank transfer",
   "thẻ từ",
   "7",
   1,
   "mua-sam"
  ],
  [
   "w:credit balance",
   "credit balance",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:card",
   "card",
   "thẻ từ",
   "7",
   1,
   "mua-sam"
  ],
  [
   "w:history",
   "history",
   "thẻ từ",
   "7",
   1,
   "demo-lich-hen"
  ],
  [
   "w:screen",
   "screen",
   "thẻ từ",
   "7",
   1,
   "giai-thich-tinh-nang"
  ],
  [
   "w:statement",
   "statement",
   "thẻ từ",
   "7",
   1,
   "demo-hoa-don"
  ],
  [
   "w:generate",
   "generate",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:unpaid invoice",
   "unpaid invoice",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:directly",
   "directly",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:usable",
   "usable",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:open",
   "open",
   "thẻ từ",
   "7",
   1,
   "giai-thich-tinh-nang"
  ],
  [
   "w:suggested",
   "suggested",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "w:due date",
   "due date",
   "thẻ từ",
   "7",
   1,
   "demo-hoa-don"
  ],
  [
   "w:7 days in advance",
   "7 days in advance",
   "thẻ từ",
   "7",
   1,
   ""
  ],
  [
   "p:0",
   "Let me open the Suggested orders screen.",
   "câu ngắn",
   "3",
   1,
   ""
  ],
  [
   "p:1",
   "This task is past its due date.",
   "câu ngắn",
   "3",
   1,
   ""
  ],
  [
   "p:2",
   "The owner gets a reminder 7 days in advance.",
   "câu ngắn",
   "3",
   1,
   ""
  ],
  [
   "p:3",
   "The vet can add a Suggested day for the revisit.",
   "câu ngắn",
   "3",
   1,
   ""
  ],
  [
   "j:2026-11-10-entry-01",
   "Tuần làm việc năng suất & Cân bằng cuộc sống",
   "nhật ký",
   "6",
   1,
   ""
  ],
  [
   "j:2026-11-17-entry-02",
   "Một ngày làm việc Hybrid năng suất & Tiệc nhỏ cùng Team",
   "nhật ký",
   "6",
   1,
   ""
  ],
  [
   "j:2026-12-02-entry-04",
   "Rà soát nghiệp vụ dự án & Chuyện hay quên lịch gần đây",
   "nhật ký",
   "6",
   1,
   ""
  ],
  [
   "r:adlc-phases",
   "ADLC: Build with agents. Lead with intent.",
   "bài đọc",
   "7",
   1,
   ""
  ],
  [
   "n:Yes. You can refund part of the credit.",
   "Yes. You can refund part of the credit.",
   "mục nạp (hỏi-đáp)",
   "2",
   1,
   ""
  ],
  [
   "n:partial refund",
   "partial refund",
   "mục nạp (từ vựng)",
   "7",
   1,
   ""
  ],
  [
   "n:part of the amount",
   "part of the amount",
   "mục nạp (từ vựng)",
   "7",
   1,
   ""
  ],
  [
   "n:follow up",
   "follow up",
   "mục nạp (từ vựng)",
   "7",
   1,
   ""
  ],
  [
   "n:Let me ___ first.",
   "Let me ___ first.",
   "mục nạp (cấu trúc câu)",
   "3",
   1,
   ""
  ],
  [
   "n:I'm still working on ___.",
   "I'm still working on ___.",
   "mục nạp (cấu trúc câu)",
   "3",
   1,
   ""
  ],
  [
   "n:She is married to a doctor",
   "She is married to a doctor",
   "mục nạp (ngữ pháp)",
   "4",
   1,
   ""
  ],
  [
   "n:I'm working on the report now",
   "I'm working on the report now",
   "mục nạp (ngữ pháp)",
   "4",
   1,
   ""
  ]
 ],
 "chuDe": [
  {
   "id": "gioi-thieu",
   "name": "Giới thiệu bản thân",
   "en": "Introducing Yourself",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "gia-dinh",
   "name": "Gia đình",
   "en": "Family",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "ban-be",
   "name": "Bạn bè",
   "en": "Friends",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "thoi-tiet",
   "name": "Thời tiết",
   "en": "Weather",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "mua-sam",
   "name": "Mua sắm",
   "en": "Shopping",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "so-thich",
   "name": "Sở thích, giải trí & cuối tuần",
   "en": "Hobbies, Entertainment & Weekends",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "an-uong",
   "name": "Ăn uống",
   "en": "Food & Drinks",
   "gd": 1,
   "nhom": "Giao tiếp",
   "parent": ""
  },
  {
   "id": "suc-khoe-mot-ngay",
   "name": "Sức khỏe & một ngày",
   "en": "Health & My Day",
   "gd": 1,
   "nhom": "Hằng ngày",
   "parent": ""
  },
  {
   "id": "di-lai-du-lich",
   "name": "Đi lại & du lịch",
   "en": "Getting Around & Travel",
   "gd": 2,
   "nhom": "Hằng ngày",
   "parent": ""
  },
  {
   "id": "nha-cua",
   "name": "Nhà cửa & nơi sống",
   "en": "Home & Where I Live",
   "gd": 2,
   "nhom": "Hằng ngày",
   "parent": ""
  },
  {
   "id": "hoc-tap",
   "name": "Học tập & phát triển bản thân",
   "en": "Learning & Self-growth",
   "gd": 2,
   "nhom": "Hằng ngày",
   "parent": ""
  },
  {
   "id": "cong-viec-hang-ngay",
   "name": "Công việc hằng ngày",
   "en": "My Workday",
   "gd": 1,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "demo",
   "name": "Demo phần mềm cho khách",
   "en": "Software Demo",
   "gd": 1,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "khach-hoi",
   "name": "Trả lời câu hỏi của khách",
   "en": "Customer Questions",
   "gd": 1,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "giai-thich-tinh-nang",
   "name": "Giải thích tính năng",
   "en": "Explaining a Feature",
   "gd": 3,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "hop",
   "name": "Họp & nêu ý kiến",
   "en": "Meetings",
   "gd": 3,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "bao-tien-do",
   "name": "Báo tiến độ & xác nhận yêu cầu",
   "en": "Progress Updates",
   "gd": 1,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "su-co",
   "name": "Sự cố, báo lỗi & phát hành",
   "en": "Issues & Releases",
   "gd": 3,
   "nhom": "Công việc",
   "parent": ""
  },
  {
   "id": "chung",
   "name": "Dùng chung mọi chủ đề",
   "en": "(any topic)",
   "gd": 1,
   "nhom": "Chung",
   "parent": ""
  },
  {
   "id": "demo-lich-hen",
   "name": "Demo · Schedule & Consultation",
   "en": "Schedule & Consultation",
   "gd": 1,
   "nhom": "Công việc",
   "parent": "demo"
  },
  {
   "id": "demo-hoa-don",
   "name": "Demo · Invoice & Payment Audit",
   "en": "Invoice & Payment Audit",
   "gd": 1,
   "nhom": "Công việc",
   "parent": "demo"
  },
  {
   "id": "demo-luu-tru",
   "name": "Demo · Boarding",
   "en": "Boarding",
   "gd": 1,
   "nhom": "Công việc",
   "parent": "demo"
  },
  {
   "id": "demo-kho",
   "name": "Demo · Inventory & Purchasing",
   "en": "Inventory & Purchasing",
   "gd": 1,
   "nhom": "Công việc",
   "parent": "demo"
  },
  {
   "id": "demo-nhac-viec",
   "name": "Demo · Tasks & Reminders Audit",
   "en": "Tasks & Reminders Audit",
   "gd": 1,
   "nhom": "Công việc",
   "parent": "demo"
  }
 ],
 "topicWords": [
  [
   "screen",
   "màn hình",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "click",
   "bấm",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "button",
   "nút",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "page",
   "trang",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "tab",
   "thẻ (tab)",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "list",
   "danh sách",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "field",
   "ô nhập",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "filter",
   "bộ lọc",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "search",
   "tìm kiếm",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "save",
   "lưu",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "cancel",
   "hủy",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "delete",
   "xóa",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "edit",
   "sửa",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "update",
   "cập nhật",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "create",
   "tạo",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "open",
   "mở",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "close",
   "đóng",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "show",
   "hiện, cho xem",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "hide",
   "ẩn",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "select",
   "chọn",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "add",
   "thêm",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "remove",
   "bỏ ra",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "check",
   "kiểm tra",
   "su-co",
   1
  ],
  [
   "test",
   "kiểm thử",
   "su-co",
   1
  ],
  [
   "fix",
   "sửa (lỗi)",
   "su-co",
   1
  ],
  [
   "bug",
   "lỗi phần mềm",
   "su-co",
   1
  ],
  [
   "issue",
   "vấn đề",
   "su-co",
   1
  ],
  [
   "feature",
   "tính năng",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "release",
   "bản phát hành",
   "su-co",
   1
  ],
  [
   "version",
   "phiên bản",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "system",
   "hệ thống",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "user",
   "người dùng",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "admin",
   "quản trị viên",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "role",
   "vai trò",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "permission",
   "quyền",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "data",
   "dữ liệu",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "report",
   "báo cáo",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "dashboard",
   "bảng điều khiển",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "settings",
   "cài đặt",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "status",
   "trạng thái",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "record",
   "bản ghi, ghi lại",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "log",
   "nhật ký hệ thống",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "note",
   "ghi chú",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "task",
   "việc cần làm",
   "bao-tien-do",
   1
  ],
  [
   "deadline",
   "hạn chót",
   "bao-tien-do",
   1
  ],
  [
   "meeting",
   "cuộc họp",
   "hop",
   1
  ],
  [
   "demo",
   "buổi demo",
   "demo",
   1
  ],
  [
   "client",
   "khách hàng",
   "khach-hoi",
   1
  ],
  [
   "team",
   "nhóm",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "developer",
   "lập trình viên",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "tester",
   "người kiểm thử",
   "su-co",
   1
  ],
  [
   "requirement",
   "yêu cầu",
   "khach-hoi",
   1
  ],
  [
   "feedback",
   "góp ý",
   "khach-hoi",
   1
  ],
  [
   "question",
   "câu hỏi",
   "khach-hoi",
   1
  ],
  [
   "answer",
   "câu trả lời",
   "khach-hoi",
   1
  ],
  [
   "option",
   "lựa chọn",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "change",
   "thay đổi",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "step",
   "bước",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "flow",
   "luồng",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "rule",
   "quy tắc",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "example",
   "ví dụ",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "problem",
   "vấn đề",
   "su-co",
   1
  ],
  [
   "solution",
   "giải pháp",
   "su-co",
   1
  ],
  [
   "plan",
   "kế hoạch",
   "hop",
   1
  ],
  [
   "schedule",
   "lịch",
   "demo-lich-hen",
   1
  ],
  [
   "appointment",
   "lịch hẹn",
   "demo-lich-hen",
   1
  ],
  [
   "reschedule",
   "dời lịch",
   "demo-lich-hen",
   1
  ],
  [
   "reminder",
   "lời nhắc",
   "demo-nhac-viec",
   1
  ],
  [
   "invoice",
   "hóa đơn",
   "demo-hoa-don",
   1
  ],
  [
   "payment",
   "khoản thanh toán",
   "demo-hoa-don",
   1
  ],
  [
   "balance",
   "số dư",
   "demo-hoa-don",
   1
  ],
  [
   "deposit",
   "tiền cọc",
   "demo-hoa-don",
   1
  ],
  [
   "refund",
   "hoàn tiền",
   "demo-hoa-don",
   1
  ],
  [
   "cash",
   "tiền mặt",
   "demo-hoa-don",
   1
  ],
  [
   "credit",
   "tiền dư (credit)",
   "demo-hoa-don",
   1
  ],
  [
   "price",
   "giá",
   "demo-hoa-don",
   1
  ],
  [
   "total",
   "tổng",
   "demo-hoa-don",
   1
  ],
  [
   "amount",
   "số tiền",
   "demo-hoa-don",
   1
  ],
  [
   "reason",
   "lý do",
   "demo",
   1
  ],
  [
   "warning",
   "cảnh báo",
   "su-co",
   1
  ],
  [
   "message",
   "tin nhắn",
   "bao-tien-do",
   1
  ],
  [
   "email",
   "email",
   "bao-tien-do",
   1
  ],
  [
   "confirm",
   "xác nhận",
   "bao-tien-do",
   1
  ],
  [
   "approve",
   "duyệt",
   "bao-tien-do",
   1
  ],
  [
   "review",
   "xem lại, rà soát",
   "bao-tien-do",
   1
  ],
  [
   "finish",
   "làm xong",
   "bao-tien-do",
   1
  ],
  [
   "start",
   "bắt đầu",
   "bao-tien-do",
   1
  ],
  [
   "ready",
   "sẵn sàng",
   "bao-tien-do",
   1
  ],
  [
   "done",
   "xong",
   "bao-tien-do",
   1
  ],
  [
   "late",
   "trễ",
   "bao-tien-do",
   1
  ],
  [
   "urgent",
   "khẩn",
   "bao-tien-do",
   1
  ],
  [
   "priority",
   "độ ưu tiên",
   "bao-tien-do",
   1
  ],
  [
   "sprint",
   "sprint (chu kỳ làm việc)",
   "bao-tien-do",
   1
  ],
  [
   "estimate",
   "báo giá, ước tính",
   "demo-hoa-don",
   1
  ],
  [
   "branch",
   "chi nhánh",
   "demo",
   1
  ],
  [
   "clinic",
   "phòng khám",
   "demo",
   1
  ],
  [
   "staff",
   "nhân viên",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "owner",
   "chủ (chủ nuôi, chủ doanh nghiệp)",
   "demo",
   1
  ],
  [
   "pet",
   "thú cưng",
   "demo",
   1
  ],
  [
   "visit",
   "lượt khám",
   "demo-lich-hen",
   1
  ],
  [
   "stock",
   "tồn kho",
   "demo-kho",
   1
  ],
  [
   "order",
   "đơn hàng, đặt hàng",
   "demo-kho",
   1
  ],
  [
   "supplier",
   "nhà cung cấp",
   "demo-kho",
   1
  ],
  [
   "morning",
   "buổi sáng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "afternoon",
   "buổi chiều",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "evening",
   "buổi tối",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "night",
   "ban đêm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "today",
   "hôm nay",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "tomorrow",
   "ngày mai",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "yesterday",
   "hôm qua",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "week",
   "tuần",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "weekend",
   "cuối tuần",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "month",
   "tháng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "year",
   "năm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "time",
   "thời gian",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "hour",
   "giờ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "minute",
   "phút",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "day",
   "ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "family",
   "gia đình",
   "gia-dinh",
   1
  ],
  [
   "friend",
   "bạn bè",
   "ban-be",
   1
  ],
  [
   "home",
   "nhà",
   "gia-dinh",
   1
  ],
  [
   "office",
   "văn phòng",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "coffee",
   "cà phê",
   "an-uong",
   1
  ],
  [
   "food",
   "đồ ăn",
   "an-uong",
   1
  ],
  [
   "breakfast",
   "bữa sáng",
   "an-uong",
   1
  ],
  [
   "lunch",
   "bữa trưa",
   "an-uong",
   1
  ],
  [
   "dinner",
   "bữa tối",
   "an-uong",
   1
  ],
  [
   "water",
   "nước",
   "an-uong",
   1
  ],
  [
   "weather",
   "thời tiết",
   "thoi-tiet",
   1
  ],
  [
   "rain",
   "mưa",
   "thoi-tiet",
   1
  ],
  [
   "hot",
   "nóng",
   "thoi-tiet",
   1
  ],
  [
   "cold",
   "lạnh",
   "thoi-tiet",
   1
  ],
  [
   "tired",
   "mệt",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "busy",
   "bận",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "free",
   "rảnh",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "happy",
   "vui",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "sad",
   "buồn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "sick",
   "ốm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "healthy",
   "khỏe",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "sleep",
   "ngủ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "wake up",
   "thức dậy",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "eat",
   "ăn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "drink",
   "uống",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "cook",
   "nấu ăn",
   "an-uong",
   1
  ],
  [
   "walk",
   "đi bộ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "run",
   "chạy",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "drive",
   "lái xe",
   "di-lai-du-lich",
   1
  ],
  [
   "go",
   "đi",
   "chung",
   1
  ],
  [
   "come",
   "đến",
   "chung",
   1
  ],
  [
   "work",
   "làm việc",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "study",
   "học",
   "hoc-tap",
   1
  ],
  [
   "learn",
   "học (cái mới)",
   "hoc-tap",
   1
  ],
  [
   "read",
   "đọc",
   "hoc-tap",
   1
  ],
  [
   "write",
   "viết",
   "hoc-tap",
   1
  ],
  [
   "listen",
   "nghe",
   "hoc-tap",
   1
  ],
  [
   "speak",
   "nói",
   "hoc-tap",
   1
  ],
  [
   "talk",
   "trò chuyện",
   "chung",
   1
  ],
  [
   "call",
   "gọi điện",
   "chung",
   1
  ],
  [
   "watch",
   "xem",
   "so-thich",
   1
  ],
  [
   "play",
   "chơi",
   "so-thich",
   1
  ],
  [
   "like",
   "thích",
   "so-thich",
   1
  ],
  [
   "love",
   "yêu, rất thích",
   "so-thich",
   1
  ],
  [
   "want",
   "muốn",
   "chung",
   1
  ],
  [
   "need",
   "cần",
   "chung",
   1
  ],
  [
   "feel",
   "cảm thấy",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "think",
   "nghĩ",
   "chung",
   1
  ],
  [
   "know",
   "biết",
   "chung",
   1
  ],
  [
   "understand",
   "hiểu",
   "hoc-tap",
   1
  ],
  [
   "remember",
   "nhớ",
   "hoc-tap",
   1
  ],
  [
   "forget",
   "quên",
   "hoc-tap",
   1
  ],
  [
   "help",
   "giúp",
   "chung",
   1
  ],
  [
   "try",
   "thử",
   "hoc-tap",
   1
  ],
  [
   "buy",
   "mua",
   "mua-sam",
   1
  ],
  [
   "pay",
   "trả tiền",
   "mua-sam",
   1
  ],
  [
   "travel",
   "đi du lịch",
   "di-lai-du-lich",
   1
  ],
  [
   "trip",
   "chuyến đi",
   "di-lai-du-lich",
   1
  ],
  [
   "holiday",
   "kỳ nghỉ",
   "di-lai-du-lich",
   1
  ],
  [
   "movie",
   "phim",
   "so-thich",
   1
  ],
  [
   "music",
   "âm nhạc",
   "so-thich",
   1
  ],
  [
   "book",
   "sách, đặt (lịch)",
   "so-thich",
   1
  ],
  [
   "phone",
   "điện thoại",
   "so-thich",
   1
  ],
  [
   "car",
   "ô tô",
   "di-lai-du-lich",
   1
  ],
  [
   "bike",
   "xe đạp, xe máy",
   "di-lai-du-lich",
   1
  ],
  [
   "street",
   "đường phố",
   "di-lai-du-lich",
   1
  ],
  [
   "city",
   "thành phố",
   "di-lai-du-lich",
   1
  ],
  [
   "country",
   "đất nước",
   "di-lai-du-lich",
   1
  ],
  [
   "money",
   "tiền",
   "mua-sam",
   1
  ],
  [
   "job",
   "công việc",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "life",
   "cuộc sống",
   "gioi-thieu",
   1
  ],
  [
   "good",
   "tốt",
   "gioi-thieu",
   1
  ],
  [
   "bad",
   "tệ",
   "gioi-thieu",
   1
  ],
  [
   "easy",
   "dễ",
   "chung",
   1
  ],
  [
   "difficult",
   "khó",
   "chung",
   1
  ],
  [
   "new",
   "mới",
   "gioi-thieu",
   1
  ],
  [
   "old",
   "cũ",
   "gioi-thieu",
   1
  ],
  [
   "big",
   "to",
   "chung",
   1
  ],
  [
   "small",
   "nhỏ",
   "chung",
   1
  ],
  [
   "fast",
   "nhanh",
   "chung",
   1
  ],
  [
   "slow",
   "chậm",
   "chung",
   1
  ],
  [
   "early",
   "sớm",
   "chung",
   1
  ],
  [
   "often",
   "thường xuyên",
   "chung",
   1
  ],
  [
   "usually",
   "thường thường",
   "chung",
   1
  ],
  [
   "sometimes",
   "thỉnh thoảng",
   "chung",
   1
  ],
  [
   "I",
   "tôi",
   "chung",
   1
  ],
  [
   "you",
   "bạn",
   "chung",
   1
  ],
  [
   "we",
   "chúng tôi",
   "chung",
   1
  ],
  [
   "they",
   "họ",
   "chung",
   1
  ],
  [
   "it",
   "nó",
   "chung",
   1
  ],
  [
   "this",
   "cái này",
   "chung",
   1
  ],
  [
   "that",
   "cái đó",
   "chung",
   1
  ],
  [
   "these",
   "những cái này",
   "chung",
   1
  ],
  [
   "those",
   "những cái đó",
   "chung",
   1
  ],
  [
   "my",
   "của tôi",
   "chung",
   1
  ],
  [
   "your",
   "của bạn",
   "chung",
   1
  ],
  [
   "our",
   "của chúng tôi",
   "chung",
   1
  ],
  [
   "the",
   "(mạo từ xác định)",
   "chung",
   1
  ],
  [
   "a",
   "một",
   "chung",
   1
  ],
  [
   "and",
   "và",
   "chung",
   1
  ],
  [
   "but",
   "nhưng",
   "chung",
   1
  ],
  [
   "or",
   "hoặc",
   "chung",
   1
  ],
  [
   "so",
   "nên",
   "chung",
   1
  ],
  [
   "because",
   "vì",
   "chung",
   1
  ],
  [
   "if",
   "nếu",
   "chung",
   1
  ],
  [
   "when",
   "khi",
   "chung",
   1
  ],
  [
   "after",
   "sau khi",
   "chung",
   1
  ],
  [
   "before",
   "trước khi",
   "chung",
   1
  ],
  [
   "then",
   "sau đó",
   "chung",
   1
  ],
  [
   "with",
   "với",
   "chung",
   1
  ],
  [
   "without",
   "không có",
   "chung",
   1
  ],
  [
   "for",
   "cho, trong (thời gian)",
   "chung",
   1
  ],
  [
   "to",
   "đến, để",
   "chung",
   1
  ],
  [
   "from",
   "từ",
   "chung",
   1
  ],
  [
   "in",
   "trong",
   "chung",
   1
  ],
  [
   "on",
   "trên, vào (ngày)",
   "chung",
   1
  ],
  [
   "at",
   "tại, lúc",
   "chung",
   1
  ],
  [
   "by",
   "trước (hạn), bởi",
   "chung",
   1
  ],
  [
   "about",
   "về",
   "chung",
   1
  ],
  [
   "of",
   "của",
   "chung",
   1
  ],
  [
   "can",
   "có thể",
   "chung",
   1
  ],
  [
   "could",
   "có thể (lịch sự)",
   "chung",
   1
  ],
  [
   "will",
   "sẽ",
   "chung",
   1
  ],
  [
   "would",
   "sẽ (lịch sự)",
   "chung",
   1
  ],
  [
   "should",
   "nên",
   "chung",
   1
  ],
  [
   "must",
   "phải",
   "chung",
   1
  ],
  [
   "have",
   "có, đã (làm)",
   "chung",
   1
  ],
  [
   "do",
   "làm",
   "chung",
   1
  ],
  [
   "be",
   "là, thì",
   "chung",
   1
  ],
  [
   "not",
   "không",
   "chung",
   1
  ],
  [
   "there",
   "ở đó, có",
   "chung",
   1
  ],
  [
   "here",
   "ở đây",
   "chung",
   1
  ],
  [
   "what",
   "cái gì",
   "chung",
   1
  ],
  [
   "which",
   "cái nào",
   "chung",
   1
  ],
  [
   "how",
   "thế nào",
   "chung",
   1
  ],
  [
   "contract",
   "hợp đồng",
   "khach-hoi",
   2
  ],
  [
   "price list",
   "bảng giá",
   "khach-hoi",
   2
  ],
  [
   "discount",
   "giảm giá",
   "khach-hoi",
   2
  ],
  [
   "trial",
   "dùng thử",
   "khach-hoi",
   2
  ],
  [
   "support",
   "hỗ trợ",
   "khach-hoi",
   2
  ],
  [
   "contact",
   "liên hệ",
   "khach-hoi",
   2
  ],
  [
   "account",
   "tài khoản",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "log in",
   "đăng nhập",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "password",
   "mật khẩu",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "error",
   "lỗi",
   "su-co",
   2
  ],
  [
   "screenshot",
   "ảnh chụp màn hình",
   "su-co",
   2
  ],
  [
   "printer",
   "máy in",
   "su-co",
   2
  ],
  [
   "crash",
   "sập (phần mềm)",
   "su-co",
   2
  ],
  [
   "backup",
   "bản sao lưu",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "security",
   "bảo mật",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "import",
   "nhập (dữ liệu)",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "export",
   "xuất (dữ liệu)",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "file",
   "tệp",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "format",
   "định dạng",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "guide",
   "hướng dẫn",
   "giai-thich-tinh-nang",
   2
  ],
  [
   "training",
   "đào tạo",
   "cong-viec-hang-ngay",
   2
  ],
  [
   "session",
   "buổi",
   "hop",
   2
  ],
  [
   "slides",
   "slide trình bày",
   "hop",
   2
  ],
  [
   "recording",
   "bản ghi hình",
   "hop",
   2
  ],
  [
   "video",
   "video",
   "cong-viec-hang-ngay",
   2
  ],
  [
   "calendar",
   "lịch",
   "hop",
   2
  ],
  [
   "invite",
   "lời mời họp",
   "hop",
   2
  ],
  [
   "conflict",
   "trùng lịch",
   "hop",
   2
  ],
  [
   "agenda",
   "chương trình họp",
   "hop",
   2
  ],
  [
   "ticket",
   "ticket công việc",
   "bao-tien-do",
   2
  ],
  [
   "test case",
   "kịch bản kiểm thử",
   "su-co",
   2
  ],
  [
   "user story",
   "user story",
   "bao-tien-do",
   2
  ],
  [
   "scope",
   "phạm vi",
   "hop",
   2
  ],
  [
   "risk",
   "rủi ro",
   "hop",
   2
  ],
  [
   "blocker",
   "việc đang chặn",
   "bao-tien-do",
   2
  ],
  [
   "handover",
   "bàn giao",
   "bao-tien-do",
   2
  ],
  [
   "cover",
   "làm thay",
   "bao-tien-do",
   2
  ],
  [
   "leave",
   "nghỉ phép",
   "bao-tien-do",
   2
  ],
  [
   "vaccine",
   "vắc-xin",
   "demo-lich-hen",
   2
  ],
  [
   "microchip",
   "chip định danh",
   "demo-lich-hen",
   2
  ],
  [
   "cage",
   "chuồng",
   "demo-luu-tru",
   2
  ],
  [
   "ward",
   "khu nội trú",
   "demo-luu-tru",
   2
  ],
  [
   "admission",
   "nhập viện",
   "demo-luu-tru",
   2
  ],
  [
   "discharge",
   "xuất viện",
   "demo-luu-tru",
   2
  ],
  [
   "prescription",
   "đơn thuốc",
   "demo-nhac-viec",
   2
  ],
  [
   "refill",
   "lượt kê lại",
   "demo-nhac-viec",
   2
  ],
  [
   "dose",
   "liều",
   "demo-nhac-viec",
   2
  ],
  [
   "lab",
   "xét nghiệm",
   "demo-nhac-viec",
   2
  ],
  [
   "result",
   "kết quả",
   "demo-nhac-viec",
   2
  ],
  [
   "history",
   "lịch sử",
   "demo-lich-hen",
   2
  ],
  [
   "summary",
   "bản tóm tắt",
   "bao-tien-do",
   2
  ],
  [
   "signature",
   "chữ ký",
   "demo-hoa-don",
   2
  ],
  [
   "receipt",
   "biên lai",
   "demo-hoa-don",
   2
  ],
  [
   "statement",
   "bản sao kê",
   "demo-hoa-don",
   2
  ],
  [
   "revenue",
   "doanh thu",
   "demo-hoa-don",
   2
  ],
  [
   "debt",
   "nợ",
   "demo-hoa-don",
   2
  ],
  [
   "adjustment",
   "điều chỉnh",
   "demo-hoa-don",
   2
  ],
  [
   "transfer",
   "chuyển",
   "demo-hoa-don",
   2
  ],
  [
   "bank",
   "ngân hàng",
   "demo-hoa-don",
   2
  ],
  [
   "budget",
   "ngân sách",
   "demo-hoa-don",
   2
  ],
  [
   "sales",
   "kinh doanh, doanh số",
   "khach-hoi",
   2
  ],
  [
   "manager",
   "quản lý",
   "demo",
   2
  ],
  [
   "receptionist",
   "lễ tân",
   "demo-lich-hen",
   2
  ],
  [
   "nurse",
   "điều dưỡng",
   "demo",
   2
  ],
  [
   "vet",
   "bác sĩ thú y",
   "demo-lich-hen",
   2
  ],
  [
   "customer",
   "khách hàng",
   "khach-hoi",
   2
  ],
  [
   "workaround",
   "cách xử lý tạm",
   "su-co",
   2
  ],
  [
   "deploy",
   "triển khai",
   "su-co",
   2
  ],
  [
   "server",
   "máy chủ",
   "su-co",
   2
  ],
  [
   "reply",
   "trả lời",
   "khach-hoi",
   2
  ],
  [
   "request",
   "yêu cầu",
   "khach-hoi",
   2
  ],
  [
   "on track",
   "đúng tiến độ",
   "bao-tien-do",
   2
  ],
  [
   "delay",
   "trễ",
   "bao-tien-do",
   2
  ],
  [
   "progress",
   "tiến độ",
   "bao-tien-do",
   2
  ],
  [
   "goal",
   "mục tiêu",
   "hop",
   2
  ],
  [
   "decision",
   "quyết định",
   "hop",
   2
  ],
  [
   "agree",
   "đồng ý",
   "hop",
   2
  ],
  [
   "disagree",
   "không đồng ý",
   "hop",
   2
  ],
  [
   "suggest",
   "đề xuất",
   "hop",
   2
  ],
  [
   "explain",
   "giải thích",
   "hop",
   2
  ],
  [
   "repeat",
   "nhắc lại",
   "hop",
   2
  ],
  [
   "clarify",
   "làm rõ",
   "hop",
   2
  ],
  [
   "hometown",
   "quê",
   "nha-cua",
   2
  ],
  [
   "apartment",
   "căn hộ",
   "nha-cua",
   2
  ],
  [
   "neighbor",
   "hàng xóm",
   "nha-cua",
   2
  ],
  [
   "traffic",
   "giao thông, kẹt xe",
   "di-lai-du-lich",
   2
  ],
  [
   "bus",
   "xe buýt",
   "di-lai-du-lich",
   2
  ],
  [
   "motorbike",
   "xe máy",
   "di-lai-du-lich",
   2
  ],
  [
   "airport",
   "sân bay",
   "di-lai-du-lich",
   2
  ],
  [
   "hotel",
   "khách sạn",
   "di-lai-du-lich",
   2
  ],
  [
   "beach",
   "biển",
   "di-lai-du-lich",
   2
  ],
  [
   "mountain",
   "núi",
   "di-lai-du-lich",
   2
  ],
  [
   "river",
   "sông",
   "di-lai-du-lich",
   2
  ],
  [
   "park",
   "công viên",
   "nha-cua",
   2
  ],
  [
   "market",
   "chợ",
   "mua-sam",
   2
  ],
  [
   "supermarket",
   "siêu thị",
   "mua-sam",
   2
  ],
  [
   "restaurant",
   "nhà hàng",
   "an-uong",
   2
  ],
  [
   "menu",
   "thực đơn",
   "an-uong",
   2
  ],
  [
   "dish",
   "món ăn",
   "an-uong",
   2
  ],
  [
   "rice",
   "cơm, gạo",
   "an-uong",
   2
  ],
  [
   "soup",
   "canh, súp",
   "an-uong",
   2
  ],
  [
   "chicken",
   "gà",
   "an-uong",
   2
  ],
  [
   "pork",
   "thịt heo",
   "an-uong",
   2
  ],
  [
   "fish",
   "cá",
   "an-uong",
   2
  ],
  [
   "vegetable",
   "rau",
   "an-uong",
   2
  ],
  [
   "fruit",
   "trái cây",
   "an-uong",
   2
  ],
  [
   "dessert",
   "món tráng miệng",
   "an-uong",
   2
  ],
  [
   "sugar",
   "đường",
   "an-uong",
   2
  ],
  [
   "tea",
   "trà",
   "an-uong",
   2
  ],
  [
   "juice",
   "nước ép",
   "an-uong",
   2
  ],
  [
   "milk",
   "sữa",
   "an-uong",
   2
  ],
  [
   "birthday",
   "sinh nhật",
   "ban-be",
   2
  ],
  [
   "party",
   "bữa tiệc",
   "ban-be",
   2
  ],
  [
   "gift",
   "quà",
   "mua-sam",
   2
  ],
  [
   "wedding",
   "đám cưới",
   "so-thich",
   2
  ],
  [
   "festival",
   "lễ hội",
   "so-thich",
   2
  ],
  [
   "brother",
   "anh/em trai",
   "gia-dinh",
   2
  ],
  [
   "sister",
   "chị/em gái",
   "gia-dinh",
   2
  ],
  [
   "parent",
   "bố/mẹ",
   "gia-dinh",
   2
  ],
  [
   "child",
   "con, trẻ em",
   "gia-dinh",
   2
  ],
  [
   "cousin",
   "anh chị em họ",
   "gia-dinh",
   2
  ],
  [
   "hobby",
   "sở thích",
   "so-thich",
   2
  ],
  [
   "sport",
   "thể thao",
   "so-thich",
   2
  ],
  [
   "swimming",
   "bơi lội",
   "so-thich",
   2
  ],
  [
   "gym",
   "phòng tập",
   "so-thich",
   2
  ],
  [
   "song",
   "bài hát",
   "so-thich",
   2
  ],
  [
   "photo",
   "ảnh",
   "so-thich",
   2
  ],
  [
   "clothes",
   "quần áo",
   "mua-sam",
   2
  ],
  [
   "shoes",
   "giày",
   "mua-sam",
   2
  ],
  [
   "season",
   "mùa",
   "thoi-tiet",
   2
  ],
  [
   "summer",
   "mùa hè",
   "thoi-tiet",
   2
  ],
  [
   "winter",
   "mùa đông",
   "thoi-tiet",
   2
  ],
  [
   "sunny",
   "nắng",
   "thoi-tiet",
   2
  ],
  [
   "cloudy",
   "nhiều mây",
   "thoi-tiet",
   2
  ],
  [
   "quiet",
   "yên tĩnh",
   "nha-cua",
   2
  ],
  [
   "noisy",
   "ồn",
   "nha-cua",
   2
  ],
  [
   "crowded",
   "đông đúc",
   "nha-cua",
   2
  ],
  [
   "clean",
   "sạch",
   "nha-cua",
   2
  ],
  [
   "cheap",
   "rẻ",
   "mua-sam",
   2
  ],
  [
   "expensive",
   "đắt",
   "mua-sam",
   2
  ],
  [
   "beautiful",
   "đẹp",
   "so-thich",
   2
  ],
  [
   "interesting",
   "thú vị",
   "so-thich",
   2
  ],
  [
   "boring",
   "chán",
   "so-thich",
   2
  ],
  [
   "funny",
   "vui, buồn cười",
   "ban-be",
   2
  ],
  [
   "kind",
   "tốt bụng",
   "ban-be",
   2
  ],
  [
   "polite",
   "lịch sự",
   "ban-be",
   2
  ],
  [
   "friendly",
   "thân thiện",
   "ban-be",
   2
  ],
  [
   "habit",
   "thói quen",
   "hoc-tap",
   2
  ],
  [
   "relax",
   "thư giãn",
   "so-thich",
   2
  ],
  [
   "enjoy",
   "tận hưởng",
   "so-thich",
   2
  ],
  [
   "stay",
   "ở lại",
   "nha-cua",
   2
  ],
  [
   "move",
   "chuyển (nhà)",
   "nha-cua",
   2
  ],
  [
   "celebrate",
   "ăn mừng",
   "ban-be",
   2
  ],
  [
   "prefer",
   "thích hơn",
   "so-thich",
   2
  ],
  [
   "went",
   "đã đi (go)",
   "chung",
   2
  ],
  [
   "came",
   "đã đến (come)",
   "chung",
   2
  ],
  [
   "had",
   "đã có (have)",
   "chung",
   2
  ],
  [
   "did",
   "đã làm (do)",
   "chung",
   2
  ],
  [
   "made",
   "đã làm ra (make)",
   "chung",
   2
  ],
  [
   "got",
   "đã nhận (get)",
   "chung",
   2
  ],
  [
   "took",
   "đã lấy (take)",
   "chung",
   2
  ],
  [
   "saw",
   "đã thấy (see)",
   "chung",
   2
  ],
  [
   "said",
   "đã nói (say)",
   "chung",
   2
  ],
  [
   "told",
   "đã kể (tell)",
   "chung",
   2
  ],
  [
   "gave",
   "đã đưa (give)",
   "chung",
   2
  ],
  [
   "found",
   "đã tìm thấy (find)",
   "chung",
   2
  ],
  [
   "thought",
   "đã nghĩ (think)",
   "chung",
   2
  ],
  [
   "knew",
   "đã biết (know)",
   "chung",
   2
  ],
  [
   "bought",
   "đã mua (buy)",
   "chung",
   2
  ],
  [
   "brought",
   "đã mang (bring)",
   "chung",
   2
  ],
  [
   "sent",
   "đã gửi (send)",
   "chung",
   2
  ],
  [
   "spent",
   "đã tiêu (spend)",
   "chung",
   2
  ],
  [
   "met",
   "đã gặp (meet)",
   "chung",
   2
  ],
  [
   "left",
   "đã rời (leave)",
   "chung",
   2
  ],
  [
   "kept",
   "đã giữ (keep)",
   "chung",
   2
  ],
  [
   "felt",
   "đã cảm thấy (feel)",
   "chung",
   2
  ],
  [
   "began",
   "đã bắt đầu (begin)",
   "chung",
   2
  ],
  [
   "wrote",
   "đã viết (write)",
   "chung",
   2
  ],
  [
   "spoke",
   "đã nói (speak)",
   "chung",
   2
  ],
  [
   "drove",
   "đã lái (drive)",
   "chung",
   2
  ],
  [
   "ate",
   "đã ăn (eat)",
   "chung",
   2
  ],
  [
   "drank",
   "đã uống (drink)",
   "chung",
   2
  ],
  [
   "slept",
   "đã ngủ (sleep)",
   "chung",
   2
  ],
  [
   "ran",
   "đã chạy (run)",
   "chung",
   2
  ],
  [
   "already",
   "đã rồi",
   "chung",
   2
  ],
  [
   "still",
   "vẫn",
   "chung",
   2
  ],
  [
   "yet",
   "chưa",
   "chung",
   2
  ],
  [
   "just",
   "vừa mới",
   "chung",
   2
  ],
  [
   "also",
   "cũng",
   "chung",
   2
  ],
  [
   "only",
   "chỉ",
   "chung",
   2
  ],
  [
   "maybe",
   "có lẽ",
   "chung",
   2
  ],
  [
   "really",
   "thật sự",
   "chung",
   2
  ],
  [
   "very",
   "rất",
   "chung",
   2
  ],
  [
   "too",
   "quá, cũng",
   "chung",
   2
  ],
  [
   "enough",
   "đủ",
   "chung",
   2
  ],
  [
   "again",
   "lại",
   "chung",
   2
  ],
  [
   "soon",
   "sớm, chẳng bao lâu",
   "chung",
   2
  ],
  [
   "later",
   "sau",
   "chung",
   2
  ],
  [
   "ago",
   "cách đây",
   "chung",
   2
  ],
  [
   "since",
   "từ khi",
   "chung",
   2
  ],
  [
   "until",
   "cho đến khi",
   "chung",
   2
  ],
  [
   "during",
   "trong suốt",
   "chung",
   2
  ],
  [
   "while",
   "trong khi",
   "chung",
   2
  ],
  [
   "almost",
   "gần như",
   "chung",
   2
  ],
  [
   "because of",
   "vì (danh từ)",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "otherwise",
   "nếu không thì",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "instead",
   "thay vào đó",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "instead of",
   "thay vì",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "automatically",
   "tự động",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "manually",
   "bằng tay",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "condition",
   "điều kiện",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "purpose",
   "mục đích",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "benefit",
   "lợi ích",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "difference",
   "khác biệt",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "compare",
   "so sánh",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "include",
   "bao gồm",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "exclude",
   "loại trừ",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "depend on",
   "phụ thuộc vào",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "happen",
   "xảy ra",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "appear",
   "xuất hiện",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "disappear",
   "biến mất",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "allow",
   "cho phép",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "prevent",
   "ngăn chặn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "require",
   "yêu cầu, bắt buộc",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "optional",
   "không bắt buộc",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "required",
   "bắt buộc",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "default",
   "mặc định",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "limit",
   "giới hạn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "above",
   "trên (mức)",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "below",
   "dưới (mức)",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "up to",
   "tối đa",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "at least",
   "ít nhất",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "exactly",
   "chính xác",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "correct",
   "đúng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "incorrect",
   "sai",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "empty",
   "trống",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "available",
   "có sẵn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "locked",
   "bị khóa",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "visible",
   "nhìn thấy được",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "hidden",
   "bị ẩn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "separate",
   "riêng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "same",
   "giống",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "similar",
   "tương tự",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "simple",
   "đơn giản",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "complex",
   "phức tạp",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "clear",
   "rõ ràng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "confusing",
   "khó hiểu",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "safe",
   "an toàn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "risky",
   "rủi ro",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "quick",
   "nhanh",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "step by step",
   "từng bước",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "in short",
   "tóm lại",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "for example",
   "ví dụ",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "this means",
   "điều này nghĩa là",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "as a result",
   "kết quả là",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "first of all",
   "trước hết",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "finally",
   "cuối cùng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "opinion",
   "ý kiến",
   "hop",
   3
  ],
  [
   "suggestion",
   "đề xuất",
   "hop",
   3
  ],
  [
   "idea",
   "ý tưởng",
   "hop",
   3
  ],
  [
   "point",
   "ý, luận điểm",
   "hop",
   3
  ],
  [
   "concern",
   "mối lo",
   "hop",
   3
  ],
  [
   "worried",
   "lo lắng",
   "hop",
   3
  ],
  [
   "agree with",
   "đồng ý với",
   "hop",
   3
  ],
  [
   "disagree with",
   "không đồng ý với",
   "hop",
   3
  ],
  [
   "important",
   "quan trọng",
   "hop",
   3
  ],
  [
   "decide",
   "quyết định",
   "hop",
   3
  ],
  [
   "discuss",
   "thảo luận",
   "hop",
   3
  ],
  [
   "minutes",
   "biên bản họp",
   "hop",
   3
  ],
  [
   "action item",
   "việc cần làm sau họp",
   "hop",
   3
  ],
  [
   "follow up",
   "theo dõi",
   "hop",
   3
  ],
  [
   "postpone",
   "hoãn",
   "hop",
   3
  ],
  [
   "attend",
   "tham dự",
   "hop",
   3
  ],
  [
   "join",
   "tham gia",
   "hop",
   3
  ],
  [
   "present",
   "trình bày",
   "hop",
   3
  ],
  [
   "share screen",
   "chia sẻ màn hình",
   "hop",
   3
  ],
  [
   "mute",
   "tắt tiếng",
   "hop",
   3
  ],
  [
   "unmute",
   "bật tiếng",
   "hop",
   3
  ],
  [
   "interrupt",
   "ngắt lời",
   "hop",
   3
  ],
  [
   "sorry to interrupt",
   "xin lỗi ngắt lời",
   "hop",
   3
  ],
  [
   "go ahead",
   "cứ nói đi",
   "hop",
   3
  ],
  [
   "by the way",
   "nhân tiện",
   "hop",
   3
  ],
  [
   "anyway",
   "dù sao",
   "hop",
   3
  ],
  [
   "actually",
   "thật ra",
   "hop",
   3
  ],
  [
   "in my opinion",
   "theo tôi",
   "hop",
   3
  ],
  [
   "to be honest",
   "thật lòng mà nói",
   "hop",
   3
  ],
  [
   "that makes sense",
   "hợp lý",
   "hop",
   3
  ],
  [
   "good point",
   "ý hay",
   "hop",
   3
  ],
  [
   "fair enough",
   "cũng phải",
   "hop",
   3
  ],
  [
   "subject",
   "tiêu đề",
   "bao-tien-do",
   3
  ],
  [
   "attach",
   "đính kèm",
   "bao-tien-do",
   3
  ],
  [
   "attachment",
   "tệp đính kèm",
   "bao-tien-do",
   3
  ],
  [
   "forward",
   "chuyển tiếp",
   "bao-tien-do",
   3
  ],
  [
   "reply all",
   "trả lời tất cả",
   "bao-tien-do",
   3
  ],
  [
   "regards",
   "trân trọng",
   "bao-tien-do",
   3
  ],
  [
   "notice",
   "thông báo",
   "bao-tien-do",
   3
  ],
  [
   "short notice",
   "báo gấp",
   "bao-tien-do",
   3
  ],
  [
   "confirmation",
   "sự xác nhận",
   "bao-tien-do",
   3
  ],
  [
   "approval",
   "sự phê duyệt",
   "bao-tien-do",
   3
  ],
  [
   "reject",
   "từ chối",
   "bao-tien-do",
   3
  ],
  [
   "expected",
   "mong đợi",
   "su-co",
   3
  ],
  [
   "actual",
   "thực tế",
   "su-co",
   3
  ],
  [
   "steps",
   "các bước",
   "su-co",
   3
  ],
  [
   "browser",
   "trình duyệt",
   "su-co",
   3
  ],
  [
   "refresh",
   "tải lại",
   "su-co",
   3
  ],
  [
   "cause",
   "nguyên nhân",
   "su-co",
   3
  ],
  [
   "live",
   "đã đưa lên (bản thật)",
   "su-co",
   3
  ],
  [
   "backlog",
   "danh sách việc chờ",
   "bao-tien-do",
   3
  ],
  [
   "deliver",
   "bàn giao",
   "bao-tien-do",
   3
  ],
  [
   "delivery",
   "việc giao hàng",
   "bao-tien-do",
   3
  ],
  [
   "quality",
   "chất lượng",
   "bao-tien-do",
   3
  ],
  [
   "patience",
   "sự kiên nhẫn",
   "bao-tien-do",
   3
  ],
  [
   "appreciate",
   "trân trọng",
   "bao-tien-do",
   3
  ],
  [
   "apologize",
   "xin lỗi",
   "bao-tien-do",
   3
  ],
  [
   "inconvenience",
   "sự bất tiện",
   "bao-tien-do",
   3
  ],
  [
   "as soon as possible",
   "sớm nhất có thể",
   "bao-tien-do",
   3
  ],
  [
   "let me know",
   "báo tôi biết",
   "bao-tien-do",
   3
  ],
  [
   "thanks in advance",
   "cảm ơn trước",
   "bao-tien-do",
   3
  ],
  [
   "looking forward to",
   "mong chờ",
   "bao-tien-do",
   3
  ],
  [
   "on behalf of",
   "thay mặt",
   "bao-tien-do",
   3
  ],
  [
   "according to",
   "theo như",
   "bao-tien-do",
   3
  ],
  [
   "regarding",
   "về việc",
   "bao-tien-do",
   3
  ],
  [
   "detail",
   "chi tiết",
   "bao-tien-do",
   3
  ],
  [
   "overview",
   "tổng quan",
   "bao-tien-do",
   3
  ],
  [
   "document",
   "tài liệu",
   "bao-tien-do",
   3
  ],
  [
   "template",
   "mẫu",
   "bao-tien-do",
   3
  ],
  [
   "checklist",
   "danh sách kiểm tra",
   "bao-tien-do",
   3
  ],
  [
   "policy",
   "chính sách",
   "bao-tien-do",
   3
  ],
  [
   "process",
   "quy trình",
   "bao-tien-do",
   3
  ],
  [
   "responsible",
   "chịu trách nhiệm",
   "bao-tien-do",
   3
  ],
  [
   "screen size",
   "kích thước màn hình",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "layout",
   "bố cục",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "column",
   "cột",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "row",
   "dòng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "table",
   "bảng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "chart",
   "biểu đồ",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "icon",
   "biểu tượng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "sidebar",
   "thanh bên",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "header",
   "đầu trang",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "banner",
   "thanh thông báo",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "popup",
   "cửa sổ bật lên",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "form",
   "biểu mẫu",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "checkbox",
   "ô đánh dấu",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "dropdown",
   "danh sách thả xuống",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "toggle",
   "công tắc bật tắt",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "drag",
   "kéo",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "drop",
   "thả",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "scroll",
   "cuộn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "hover",
   "rê chuột",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "tap",
   "chạm",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "type",
   "gõ",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "upload",
   "tải lên",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "download",
   "tải xuống",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "sync",
   "đồng bộ",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "notification",
   "thông báo",
   "demo-nhac-viec",
   3
  ],
  [
   "alert",
   "cảnh báo",
   "demo-nhac-viec",
   3
  ],
  [
   "message template",
   "mẫu tin nhắn",
   "demo-nhac-viec",
   3
  ],
  [
   "channel",
   "kênh",
   "demo-nhac-viec",
   3
  ],
  [
   "link",
   "đường dẫn",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "code",
   "mã",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "number",
   "số",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "quantity",
   "số lượng",
   "demo-kho",
   3
  ],
  [
   "unit",
   "đơn vị",
   "demo-kho",
   3
  ],
  [
   "percent",
   "phần trăm",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "daily",
   "hằng ngày",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "weekly",
   "hằng tuần",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "monthly",
   "hằng tháng",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "yearly",
   "hằng năm",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "audit log",
   "nhật ký kiểm soát",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "access",
   "quyền truy cập",
   "giai-thich-tinh-nang",
   3
  ],
  [
   "round the table",
   "lần lượt từng người",
   "hop",
   4
  ],
  [
   "turn",
   "lượt",
   "hop",
   4
  ],
  [
   "split",
   "tách",
   "hop",
   4
  ],
  [
   "board",
   "bảng (công việc)",
   "bao-tien-do",
   4
  ],
  [
   "timeline",
   "lộ trình thời gian",
   "bao-tien-do",
   4
  ],
  [
   "milestone",
   "mốc",
   "bao-tien-do",
   4
  ],
  [
   "kick-off",
   "buổi khởi động",
   "hop",
   4
  ],
  [
   "retrospective",
   "họp rút kinh nghiệm",
   "hop",
   4
  ],
  [
   "went well",
   "diễn ra tốt",
   "hop",
   4
  ],
  [
   "improve",
   "cải thiện",
   "hop",
   4
  ],
  [
   "freeze",
   "chốt (không đổi nữa)",
   "hop",
   4
  ],
  [
   "rushed",
   "vội vàng",
   "hop",
   4
  ],
  [
   "check in",
   "hỏi thăm tiến độ",
   "hop",
   4
  ],
  [
   "catch up",
   "cập nhật lại với nhau",
   "hop",
   4
  ],
  [
   "align",
   "thống nhất",
   "hop",
   4
  ],
  [
   "consensus",
   "đồng thuận",
   "hop",
   4
  ],
  [
   "vote",
   "biểu quyết",
   "hop",
   4
  ],
  [
   "proposal",
   "đề xuất",
   "hop",
   4
  ],
  [
   "alternative",
   "phương án khác",
   "hop",
   4
  ],
  [
   "trade-off",
   "đánh đổi",
   "hop",
   4
  ],
  [
   "pros and cons",
   "ưu và nhược",
   "hop",
   4
  ],
  [
   "impact",
   "tác động",
   "hop",
   4
  ],
  [
   "effort",
   "công sức",
   "hop",
   4
  ],
  [
   "capacity",
   "năng lực (thời gian) của team",
   "hop",
   4
  ],
  [
   "workload",
   "khối lượng việc",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "overtime",
   "làm thêm giờ",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "on schedule",
   "đúng lịch",
   "bao-tien-do",
   4
  ],
  [
   "behind schedule",
   "chậm tiến độ",
   "bao-tien-do",
   4
  ],
  [
   "ahead of schedule",
   "vượt tiến độ",
   "bao-tien-do",
   4
  ],
  [
   "out of time",
   "hết giờ",
   "hop",
   4
  ],
  [
   "last question",
   "câu hỏi cuối",
   "hop",
   4
  ],
  [
   "same page",
   "cùng hiểu một ý",
   "hop",
   4
  ],
  [
   "take notes",
   "ghi chép",
   "hop",
   4
  ],
  [
   "action items",
   "việc cần làm sau họp",
   "hop",
   4
  ],
  [
   "assign",
   "giao việc",
   "hop",
   4
  ],
  [
   "volunteer",
   "xung phong",
   "hop",
   4
  ],
  [
   "in charge of",
   "phụ trách",
   "hop",
   4
  ],
  [
   "contact person",
   "người đầu mối",
   "hop",
   4
  ],
  [
   "stakeholder",
   "bên liên quan",
   "hop",
   4
  ],
  [
   "sponsor",
   "người tài trợ dự án",
   "hop",
   4
  ],
  [
   "teammate",
   "đồng đội",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "colleague",
   "đồng nghiệp",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "newcomer",
   "người mới",
   "gioi-thieu",
   4
  ],
  [
   "welcome",
   "chào đón",
   "gioi-thieu",
   4
  ],
  [
   "introduce",
   "giới thiệu",
   "gioi-thieu",
   4
  ],
  [
   "onboarding",
   "hội nhập người mới",
   "gioi-thieu",
   4
  ],
  [
   "incident",
   "sự cố",
   "su-co",
   4
  ],
  [
   "outage",
   "mất dịch vụ",
   "su-co",
   4
  ],
  [
   "failing",
   "đang lỗi",
   "su-co",
   4
  ],
  [
   "down",
   "ngừng chạy",
   "su-co",
   4
  ],
  [
   "gateway",
   "cổng (thanh toán)",
   "su-co",
   4
  ],
  [
   "reproduce",
   "làm lại được (lỗi)",
   "su-co",
   4
  ],
  [
   "log a bug",
   "ghi lỗi",
   "su-co",
   4
  ],
  [
   "severity",
   "mức nghiêm trọng",
   "su-co",
   4
  ],
  [
   "critical",
   "nghiêm trọng",
   "su-co",
   4
  ],
  [
   "minor",
   "nhỏ",
   "su-co",
   4
  ],
  [
   "root cause",
   "nguyên nhân gốc",
   "su-co",
   4
  ],
  [
   "hotfix",
   "bản sửa gấp",
   "su-co",
   4
  ],
  [
   "rollback",
   "quay lại bản cũ",
   "su-co",
   4
  ],
  [
   "downtime",
   "thời gian ngừng",
   "su-co",
   4
  ],
  [
   "maintenance",
   "bảo trì",
   "su-co",
   4
  ],
  [
   "go live",
   "đưa vào dùng thật",
   "su-co",
   4
  ],
  [
   "go-live date",
   "ngày chạy thật",
   "su-co",
   4
  ],
  [
   "test site",
   "trang thử nghiệm",
   "su-co",
   4
  ],
  [
   "production",
   "môi trường thật",
   "su-co",
   4
  ],
  [
   "passed",
   "đạt",
   "su-co",
   4
  ],
  [
   "failed",
   "không đạt",
   "su-co",
   4
  ],
  [
   "except",
   "ngoại trừ",
   "su-co",
   4
  ],
  [
   "acceptance",
   "nghiệm thu",
   "su-co",
   4
  ],
  [
   "sign off",
   "ký duyệt",
   "su-co",
   4
  ],
  [
   "ready for testing",
   "sẵn sàng để test",
   "su-co",
   4
  ],
  [
   "regression",
   "lỗi quay lại",
   "su-co",
   4
  ],
  [
   "monitor",
   "theo dõi",
   "su-co",
   4
  ],
  [
   "stable",
   "ổn định",
   "su-co",
   4
  ],
  [
   "temporary",
   "tạm thời",
   "su-co",
   4
  ],
  [
   "permanent",
   "lâu dài",
   "su-co",
   4
  ],
  [
   "affected",
   "bị ảnh hưởng",
   "su-co",
   4
  ],
  [
   "impact on users",
   "ảnh hưởng tới người dùng",
   "su-co",
   4
  ],
  [
   "status page",
   "trang tình trạng",
   "su-co",
   4
  ],
  [
   "estimated time",
   "thời gian ước tính",
   "su-co",
   4
  ],
  [
   "resolved",
   "đã giải quyết",
   "su-co",
   4
  ],
  [
   "post-mortem",
   "họp phân tích sau sự cố",
   "su-co",
   4
  ],
  [
   "chain",
   "chuỗi",
   "khach-hoi",
   4
  ],
  [
   "client success",
   "chăm sóc khách hàng",
   "khach-hoi",
   4
  ],
  [
   "renewal",
   "gia hạn hợp đồng",
   "khach-hoi",
   4
  ],
  [
   "quote",
   "báo giá",
   "khach-hoi",
   4
  ],
  [
   "invoice date",
   "ngày hóa đơn",
   "demo-hoa-don",
   4
  ],
  [
   "due date",
   "ngày đến hạn",
   "demo-hoa-don",
   4
  ],
  [
   "overdue",
   "quá hạn",
   "demo-hoa-don",
   4
  ],
  [
   "payment terms",
   "điều khoản thanh toán",
   "demo-hoa-don",
   4
  ],
  [
   "trial period",
   "thời gian dùng thử",
   "khach-hoi",
   4
  ],
  [
   "subscription",
   "gói thuê bao",
   "khach-hoi",
   4
  ],
  [
   "license",
   "giấy phép",
   "khach-hoi",
   4
  ],
  [
   "feature request",
   "yêu cầu tính năng",
   "khach-hoi",
   4
  ],
  [
   "roadmap",
   "lộ trình sản phẩm",
   "khach-hoi",
   4
  ],
  [
   "competitor",
   "đối thủ",
   "khach-hoi",
   4
  ],
  [
   "growth",
   "tăng trưởng",
   "khach-hoi",
   4
  ],
  [
   "target",
   "chỉ tiêu",
   "khach-hoi",
   4
  ],
  [
   "insight",
   "thông tin hữu ích",
   "khach-hoi",
   4
  ],
  [
   "trend",
   "xu hướng",
   "khach-hoi",
   4
  ],
  [
   "increase",
   "tăng",
   "khach-hoi",
   4
  ],
  [
   "decrease",
   "giảm",
   "khach-hoi",
   4
  ],
  [
   "stay the same",
   "giữ nguyên",
   "khach-hoi",
   4
  ],
  [
   "compared to",
   "so với",
   "khach-hoi",
   4
  ],
  [
   "last month",
   "tháng trước",
   "khach-hoi",
   4
  ],
  [
   "this quarter",
   "quý này",
   "khach-hoi",
   4
  ],
  [
   "per month",
   "mỗi tháng",
   "khach-hoi",
   4
  ],
  [
   "on average",
   "trung bình",
   "khach-hoi",
   4
  ],
  [
   "satisfied",
   "hài lòng",
   "khach-hoi",
   4
  ],
  [
   "complaint",
   "phàn nàn",
   "khach-hoi",
   4
  ],
  [
   "expectation",
   "kỳ vọng",
   "khach-hoi",
   4
  ],
  [
   "trust",
   "sự tin tưởng",
   "khach-hoi",
   4
  ],
  [
   "relationship",
   "mối quan hệ",
   "khach-hoi",
   4
  ],
  [
   "long-term",
   "lâu dài",
   "khach-hoi",
   4
  ],
  [
   "short-term",
   "ngắn hạn",
   "khach-hoi",
   4
  ],
  [
   "win-win",
   "đôi bên cùng có lợi",
   "khach-hoi",
   4
  ],
  [
   "to be fair",
   "công bằng mà nói",
   "chung",
   4
  ],
  [
   "on the other hand",
   "mặt khác",
   "chung",
   4
  ],
  [
   "in other words",
   "nói cách khác",
   "chung",
   4
  ],
  [
   "the thing is",
   "vấn đề là",
   "chung",
   4
  ],
  [
   "let me think",
   "để tôi nghĩ",
   "chung",
   4
  ],
  [
   "good to know",
   "biết vậy tốt quá",
   "chung",
   4
  ],
  [
   "no worries",
   "không sao đâu",
   "chung",
   4
  ],
  [
   "sounds good",
   "nghe được đó",
   "chung",
   4
  ],
  [
   "makes sense",
   "hợp lý",
   "chung",
   4
  ],
  [
   "I'm not sure",
   "tôi không chắc",
   "chung",
   4
  ],
  [
   "I'll find out",
   "tôi sẽ tìm hiểu",
   "chung",
   4
  ],
  [
   "keep me posted",
   "cứ báo tôi nhé",
   "chung",
   4
  ],
  [
   "take your time",
   "cứ từ từ",
   "chung",
   4
  ],
  [
   "just in case",
   "phòng khi",
   "chung",
   4
  ],
  [
   "as far as I know",
   "theo tôi biết",
   "chung",
   4
  ],
  [
   "if I'm not wrong",
   "nếu tôi không nhầm",
   "chung",
   4
  ],
  [
   "long story short",
   "nói ngắn gọn",
   "chung",
   4
  ],
  [
   "for now",
   "tạm thời",
   "chung",
   4
  ],
  [
   "so far",
   "cho đến giờ",
   "chung",
   4
  ],
  [
   "at the moment",
   "lúc này",
   "chung",
   4
  ],
  [
   "it depends",
   "tùy",
   "chung",
   4
  ],
  [
   "either way",
   "đằng nào cũng được",
   "chung",
   4
  ],
  [
   "by the end of the day",
   "cuối ngày",
   "chung",
   4
  ],
  [
   "first thing tomorrow",
   "việc đầu tiên sáng mai",
   "chung",
   4
  ],
  [
   "have a good one",
   "chúc một ngày tốt lành",
   "chung",
   4
  ],
  [
   "neighborhood",
   "khu phố",
   "nha-cua",
   4
  ],
  [
   "commute",
   "đi lại hằng ngày",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "rush hour",
   "giờ cao điểm",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "traffic jam",
   "kẹt xe",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "grab a coffee",
   "đi uống cà phê",
   "ban-be",
   4
  ],
  [
   "take a walk",
   "đi dạo",
   "so-thich",
   4
  ],
  [
   "stay up late",
   "thức khuya",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "sleep in",
   "ngủ nướng",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "day off",
   "ngày nghỉ",
   "cong-viec-hang-ngay",
   4
  ],
  [
   "long weekend",
   "cuối tuần dài",
   "di-lai-du-lich",
   4
  ],
  [
   "staycation",
   "nghỉ ngơi tại chỗ",
   "di-lai-du-lich",
   4
  ],
  [
   "sightseeing",
   "ngắm cảnh",
   "di-lai-du-lich",
   4
  ],
  [
   "souvenir",
   "quà lưu niệm",
   "mua-sam",
   4
  ],
  [
   "local food",
   "món địa phương",
   "an-uong",
   4
  ],
  [
   "street food",
   "đồ ăn đường phố",
   "an-uong",
   4
  ],
  [
   "spicy",
   "cay",
   "an-uong",
   4
  ],
  [
   "sweet",
   "ngọt",
   "an-uong",
   4
  ],
  [
   "salty",
   "mặn",
   "an-uong",
   4
  ],
  [
   "sour",
   "chua",
   "an-uong",
   4
  ],
  [
   "delicious",
   "ngon",
   "an-uong",
   4
  ],
  [
   "homemade",
   "tự làm ở nhà",
   "an-uong",
   4
  ],
  [
   "recipe",
   "công thức nấu ăn",
   "an-uong",
   4
  ],
  [
   "ingredient",
   "nguyên liệu",
   "an-uong",
   4
  ],
  [
   "grocery",
   "đồ tạp hóa",
   "mua-sam",
   4
  ],
  [
   "housework",
   "việc nhà",
   "nha-cua",
   4
  ],
  [
   "laundry",
   "giặt giũ",
   "nha-cua",
   4
  ],
  [
   "plant",
   "cây",
   "nha-cua",
   4
  ],
  [
   "garden",
   "vườn",
   "nha-cua",
   4
  ],
  [
   "walk the dog",
   "dắt chó đi dạo",
   "nha-cua",
   4
  ],
  [
   "fitness",
   "thể lực",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "stretch",
   "giãn cơ",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "stress",
   "căng thẳng",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "relaxing",
   "thư giãn",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "peaceful",
   "yên bình",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "exciting",
   "hào hứng",
   "so-thich",
   4
  ],
  [
   "tiring",
   "mệt mỏi",
   "suc-khoe-mot-ngay",
   4
  ],
  [
   "amazing",
   "tuyệt vời",
   "so-thich",
   4
  ],
  [
   "terrible",
   "kinh khủng",
   "so-thich",
   4
  ],
  [
   "weather forecast",
   "dự báo thời tiết",
   "thoi-tiet",
   4
  ],
  [
   "humid",
   "ẩm",
   "thoi-tiet",
   4
  ],
  [
   "chilly",
   "se lạnh",
   "thoi-tiet",
   4
  ],
  [
   "heavy rain",
   "mưa to",
   "thoi-tiet",
   4
  ],
  [
   "sunshine",
   "nắng",
   "thoi-tiet",
   4
  ],
  [
   "season change",
   "chuyển mùa",
   "thoi-tiet",
   4
  ],
  [
   "childhood",
   "tuổi thơ",
   "gia-dinh",
   4
  ],
  [
   "memory",
   "kỷ niệm",
   "gia-dinh",
   4
  ],
  [
   "dream",
   "ước mơ",
   "hoc-tap",
   4
  ],
  [
   "plan ahead",
   "lên kế hoạch trước",
   "hoc-tap",
   4
  ],
  [
   "save money",
   "tiết kiệm tiền",
   "mua-sam",
   4
  ],
  [
   "podcast",
   "podcast",
   "hoc-tap",
   4
  ],
  [
   "series",
   "phim bộ",
   "so-thich",
   4
  ],
  [
   "episode",
   "tập phim",
   "so-thich",
   4
  ],
  [
   "social media",
   "mạng xã hội",
   "so-thich",
   4
  ],
  [
   "news",
   "tin tức",
   "hoc-tap",
   4
  ],
  [
   "hobby group",
   "nhóm cùng sở thích",
   "so-thich",
   4
  ],
  [
   "name",
   "tên",
   "gioi-thieu",
   1
  ],
  [
   "age",
   "tuổi",
   "gioi-thieu",
   1
  ],
  [
   "address",
   "địa chỉ",
   "gioi-thieu",
   1
  ],
  [
   "born",
   "được sinh ra",
   "gioi-thieu",
   1
  ],
  [
   "married",
   "đã kết hôn",
   "gioi-thieu",
   1
  ],
  [
   "single",
   "độc thân",
   "gioi-thieu",
   1
  ],
  [
   "personality",
   "tính cách",
   "gioi-thieu",
   1
  ],
  [
   "hello",
   "xin chào",
   "gioi-thieu",
   1
  ],
  [
   "goodbye",
   "tạm biệt",
   "gioi-thieu",
   1
  ],
  [
   "mom",
   "mẹ",
   "gia-dinh",
   1
  ],
  [
   "dad",
   "bố",
   "gia-dinh",
   1
  ],
  [
   "aunt",
   "cô, dì",
   "gia-dinh",
   1
  ],
  [
   "uncle",
   "chú, bác",
   "gia-dinh",
   1
  ],
  [
   "twin",
   "sinh đôi",
   "gia-dinh",
   1
  ],
  [
   "couple",
   "cặp đôi, vợ chồng",
   "gia-dinh",
   1
  ],
  [
   "grandparent",
   "ông bà",
   "gia-dinh",
   1
  ],
  [
   "chat",
   "tán gẫu",
   "ban-be",
   1
  ],
  [
   "joke",
   "chuyện đùa",
   "ban-be",
   1
  ],
  [
   "guest",
   "khách (mời)",
   "ban-be",
   1
  ],
  [
   "invitation",
   "lời mời",
   "ban-be",
   1
  ],
  [
   "greet",
   "chào hỏi",
   "ban-be",
   1
  ],
  [
   "fun",
   "niềm vui, vui",
   "ban-be",
   1
  ],
  [
   "snow",
   "tuyết",
   "thoi-tiet",
   1
  ],
  [
   "cloud",
   "mây",
   "thoi-tiet",
   1
  ],
  [
   "sun",
   "mặt trời",
   "thoi-tiet",
   1
  ],
  [
   "temperature",
   "nhiệt độ",
   "thoi-tiet",
   1
  ],
  [
   "wet",
   "ướt",
   "thoi-tiet",
   1
  ],
  [
   "umbrella",
   "cái ô",
   "thoi-tiet",
   1
  ],
  [
   "spring",
   "mùa xuân",
   "thoi-tiet",
   1
  ],
  [
   "fall",
   "mùa thu, ngã",
   "thoi-tiet",
   1
  ],
  [
   "climate",
   "khí hậu",
   "thoi-tiet",
   1
  ],
  [
   "store",
   "cửa hàng",
   "mua-sam",
   1
  ],
  [
   "sale",
   "đợt giảm giá",
   "mua-sam",
   1
  ],
  [
   "pair",
   "đôi",
   "mua-sam",
   1
  ],
  [
   "jacket",
   "áo khoác",
   "mua-sam",
   1
  ],
  [
   "dress",
   "váy",
   "mua-sam",
   1
  ],
  [
   "jeans",
   "quần jean",
   "mua-sam",
   1
  ],
  [
   "sneaker",
   "giày thể thao",
   "mua-sam",
   1
  ],
  [
   "coat",
   "áo khoác dài",
   "mua-sam",
   1
  ],
  [
   "hat",
   "mũ",
   "mua-sam",
   1
  ],
  [
   "size",
   "cỡ",
   "mua-sam",
   1
  ],
  [
   "concert",
   "buổi hòa nhạc",
   "so-thich",
   1
  ],
  [
   "guitar",
   "đàn guitar",
   "so-thich",
   1
  ],
  [
   "piano",
   "đàn piano",
   "so-thich",
   1
  ],
  [
   "camera",
   "máy ảnh",
   "so-thich",
   1
  ],
  [
   "soccer",
   "bóng đá",
   "so-thich",
   1
  ],
  [
   "tennis",
   "quần vợt",
   "so-thich",
   1
  ],
  [
   "hike",
   "đi bộ đường dài",
   "so-thich",
   1
  ],
  [
   "camping",
   "cắm trại",
   "so-thich",
   1
  ],
  [
   "museum",
   "bảo tàng",
   "so-thich",
   1
  ],
  [
   "painting",
   "tranh, vẽ tranh",
   "so-thich",
   1
  ],
  [
   "cafe",
   "quán cà phê",
   "an-uong",
   1
  ],
  [
   "chef",
   "đầu bếp",
   "an-uong",
   1
  ],
  [
   "salad",
   "món trộn",
   "an-uong",
   1
  ],
  [
   "sandwich",
   "bánh mì kẹp",
   "an-uong",
   1
  ],
  [
   "cheese",
   "phô mai",
   "an-uong",
   1
  ],
  [
   "potato",
   "khoai tây",
   "an-uong",
   1
  ],
  [
   "tomato",
   "cà chua",
   "an-uong",
   1
  ],
  [
   "plate",
   "đĩa",
   "an-uong",
   1
  ],
  [
   "bowl",
   "bát",
   "an-uong",
   1
  ],
  [
   "cup",
   "cốc, tách",
   "an-uong",
   1
  ],
  [
   "spoon",
   "thìa",
   "an-uong",
   1
  ],
  [
   "knife",
   "dao",
   "an-uong",
   1
  ],
  [
   "waiter",
   "bồi bàn",
   "an-uong",
   1
  ],
  [
   "taste",
   "vị, nếm",
   "an-uong",
   1
  ],
  [
   "fresh",
   "tươi",
   "an-uong",
   1
  ],
  [
   "body",
   "cơ thể",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "head",
   "đầu",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "eye",
   "mắt",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "tooth",
   "răng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "stomach",
   "bụng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "pain",
   "cơn đau",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "ill",
   "ốm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "flu",
   "cảm cúm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "doctor",
   "bác sĩ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "dentist",
   "nha sĩ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "routine",
   "thói quen hằng ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "asleep",
   "đang ngủ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "flight",
   "chuyến bay",
   "di-lai-du-lich",
   1
  ],
  [
   "passport",
   "hộ chiếu",
   "di-lai-du-lich",
   1
  ],
  [
   "map",
   "bản đồ",
   "di-lai-du-lich",
   1
  ],
  [
   "tourist",
   "khách du lịch",
   "di-lai-du-lich",
   1
  ],
  [
   "tour",
   "chuyến tham quan",
   "di-lai-du-lich",
   1
  ],
  [
   "passenger",
   "hành khách",
   "di-lai-du-lich",
   1
  ],
  [
   "driver",
   "tài xế",
   "di-lai-du-lich",
   1
  ],
  [
   "subway",
   "tàu điện ngầm",
   "di-lai-du-lich",
   1
  ],
  [
   "route",
   "lộ trình",
   "di-lai-du-lich",
   1
  ],
  [
   "direction",
   "hướng",
   "di-lai-du-lich",
   1
  ],
  [
   "arrive",
   "đến nơi",
   "di-lai-du-lich",
   1
  ],
  [
   "island",
   "hòn đảo",
   "di-lai-du-lich",
   1
  ],
  [
   "lake",
   "hồ",
   "di-lai-du-lich",
   1
  ],
  [
   "sea",
   "biển",
   "di-lai-du-lich",
   1
  ],
  [
   "floor",
   "sàn, tầng",
   "nha-cua",
   1
  ],
  [
   "wall",
   "tường",
   "nha-cua",
   1
  ],
  [
   "upstairs",
   "tầng trên",
   "nha-cua",
   1
  ],
  [
   "downstairs",
   "tầng dưới",
   "nha-cua",
   1
  ],
  [
   "furniture",
   "đồ nội thất",
   "nha-cua",
   1
  ],
  [
   "lamp",
   "đèn bàn",
   "nha-cua",
   1
  ],
  [
   "towel",
   "khăn tắm",
   "nha-cua",
   1
  ],
  [
   "building",
   "tòa nhà",
   "nha-cua",
   1
  ],
  [
   "town",
   "thị trấn",
   "nha-cua",
   1
  ],
  [
   "village",
   "làng",
   "nha-cua",
   1
  ],
  [
   "trash",
   "rác",
   "nha-cua",
   1
  ],
  [
   "yard",
   "sân",
   "nha-cua",
   1
  ],
  [
   "class",
   "lớp học",
   "hoc-tap",
   1
  ],
  [
   "teacher",
   "giáo viên",
   "hoc-tap",
   1
  ],
  [
   "student",
   "học viên",
   "hoc-tap",
   1
  ],
  [
   "exam",
   "kỳ thi",
   "hoc-tap",
   1
  ],
  [
   "homework",
   "bài tập về nhà",
   "hoc-tap",
   1
  ],
  [
   "dictionary",
   "từ điển",
   "hoc-tap",
   1
  ],
  [
   "sentence",
   "câu",
   "hoc-tap",
   1
  ],
  [
   "word",
   "từ",
   "hoc-tap",
   1
  ],
  [
   "mistake",
   "lỗi sai",
   "hoc-tap",
   1
  ],
  [
   "spell",
   "đánh vần",
   "hoc-tap",
   1
  ],
  [
   "pronounce",
   "phát âm",
   "hoc-tap",
   1
  ],
  [
   "meaning",
   "nghĩa",
   "hoc-tap",
   1
  ],
  [
   "level",
   "trình độ",
   "hoc-tap",
   1
  ],
  [
   "boss",
   "sếp",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "employee",
   "nhân viên",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "career",
   "sự nghiệp",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "conference",
   "hội nghị",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "laptop",
   "máy tính xách tay",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "assistant",
   "trợ lý",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "department",
   "phòng ban",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "earn",
   "kiếm (tiền)",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "business",
   "kinh doanh",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "device",
   "thiết bị",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "website",
   "trang web",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "smartphone",
   "điện thoại thông minh",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "program",
   "chương trình",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "profile",
   "hồ sơ",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "print",
   "in",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "tablet",
   "máy tính bảng",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "connect",
   "kết nối",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "information",
   "thông tin",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "instruction",
   "hướng dẫn",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "control",
   "điều khiển",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "offer",
   "đề nghị, ưu đãi",
   "khach-hoi",
   1
  ],
  [
   "deal",
   "thỏa thuận",
   "khach-hoi",
   1
  ],
  [
   "provide",
   "cung cấp",
   "khach-hoi",
   1
  ],
  [
   "service",
   "dịch vụ",
   "khach-hoi",
   1
  ],
  [
   "product",
   "sản phẩm",
   "khach-hoi",
   1
  ],
  [
   "recommend",
   "gợi ý",
   "khach-hoi",
   1
  ],
  [
   "response",
   "phản hồi",
   "khach-hoi",
   1
  ],
  [
   "discussion",
   "cuộc thảo luận",
   "hop",
   1
  ],
  [
   "mention",
   "nhắc tới",
   "hop",
   1
  ],
  [
   "consider",
   "cân nhắc",
   "hop",
   1
  ],
  [
   "comment",
   "nhận xét",
   "hop",
   1
  ],
  [
   "choice",
   "sự lựa chọn",
   "hop",
   1
  ],
  [
   "chance",
   "cơ hội",
   "hop",
   1
  ],
  [
   "reach",
   "đạt tới",
   "bao-tien-do",
   1
  ],
  [
   "immediately",
   "ngay lập tức",
   "bao-tien-do",
   1
  ],
  [
   "probably",
   "có lẽ",
   "bao-tien-do",
   1
  ],
  [
   "expect",
   "mong đợi, dự kiến",
   "bao-tien-do",
   1
  ],
  [
   "trouble",
   "rắc rối",
   "su-co",
   1
  ],
  [
   "repair",
   "sửa chữa",
   "su-co",
   1
  ],
  [
   "solve",
   "giải quyết",
   "su-co",
   1
  ],
  [
   "lock",
   "khóa",
   "su-co",
   1
  ],
  [
   "lost",
   "bị mất",
   "su-co",
   1
  ],
  [
   "danger",
   "nguy hiểm",
   "su-co",
   1
  ],
  [
   "something",
   "cái gì đó",
   "chung",
   1
  ],
  [
   "anything",
   "bất cứ thứ gì",
   "chung",
   1
  ],
  [
   "everybody",
   "mọi người",
   "chung",
   1
  ],
  [
   "everywhere",
   "khắp nơi",
   "chung",
   1
  ],
  [
   "ever",
   "từng",
   "chung",
   1
  ],
  [
   "even",
   "thậm chí",
   "chung",
   1
  ],
  [
   "however",
   "tuy nhiên",
   "chung",
   1
  ],
  [
   "another",
   "cái khác",
   "chung",
   1
  ],
  [
   "else",
   "khác",
   "chung",
   1
  ],
  [
   "own",
   "của riêng",
   "chung",
   1
  ],
  [
   "might",
   "có thể (không chắc)",
   "chung",
   1
  ],
  [
   "have to",
   "phải",
   "chung",
   1
  ],
  [
   "used to",
   "đã từng",
   "chung",
   1
  ],
  [
   "perhaps",
   "có lẽ",
   "chung",
   1
  ],
  [
   "although",
   "mặc dù",
   "chung",
   1
  ],
  [
   "of course",
   "tất nhiên",
   "chung",
   1
  ],
  [
   "it seems",
   "hình như",
   "chung",
   1
  ],
  [
   "a bit",
   "hơi",
   "chung",
   1
  ],
  [
   "quite",
   "khá",
   "chung",
   1
  ],
  [
   "more",
   "nữa",
   "chung",
   1
  ],
  [
   "not yet",
   "chưa",
   "chung",
   1
  ],
  [
   "now",
   "đang",
   "chung",
   1
  ],
  [
   "always",
   "luôn luôn",
   "chung",
   1
  ],
  [
   "rarely",
   "hiếm khi",
   "chung",
   1
  ],
  [
   "never",
   "không bao giờ",
   "chung",
   1
  ],
  [
   "together",
   "cùng nhau",
   "chung",
   1
  ],
  [
   "alone",
   "một mình",
   "chung",
   1
  ],
  [
   "in general",
   "nói chung",
   "chung",
   1
  ],
  [
   "especially",
   "đặc biệt là",
   "chung",
   1
  ],
  [
   "he",
   "anh ấy",
   "chung",
   1
  ],
  [
   "she",
   "cô ấy",
   "chung",
   1
  ],
  [
   "someone",
   "ai đó",
   "chung",
   1
  ],
  [
   "everyone",
   "mọi người",
   "chung",
   1
  ],
  [
   "everything",
   "mọi thứ",
   "chung",
   1
  ],
  [
   "nothing",
   "không có gì",
   "chung",
   1
  ],
  [
   "why",
   "tại sao",
   "chung",
   1
  ],
  [
   "where",
   "ở đâu",
   "chung",
   1
  ],
  [
   "how many",
   "bao nhiêu",
   "chung",
   1
  ],
  [
   "how long",
   "bao lâu",
   "chung",
   1
  ],
  [
   "who",
   "ai",
   "chung",
   1
  ],
  [
   "yes",
   "vâng",
   "chung",
   1
  ],
  [
   "no",
   "không phải",
   "chung",
   1
  ],
  [
   "okay",
   "được rồi",
   "chung",
   1
  ],
  [
   "right",
   "đúng",
   "chung",
   1
  ],
  [
   "wrong",
   "sai",
   "chung",
   1
  ],
  [
   "the day before yesterday",
   "hôm kia",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "the day after tomorrow",
   "ngày kia",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "this morning",
   "sáng nay",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "this afternoon",
   "chiều nay",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "tonight",
   "tối nay",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "last night",
   "tối qua",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "tomorrow morning",
   "sáng mai",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "this week",
   "tuần này",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "last week",
   "tuần trước",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "next week",
   "tuần sau",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "this month",
   "tháng này",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "next month",
   "tháng sau",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "this year",
   "năm nay",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "last year",
   "năm ngoái",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "next year",
   "năm sau",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "this weekend",
   "cuối tuần này",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "last weekend",
   "cuối tuần trước",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "early this week",
   "đầu tuần",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "end of the day",
   "cuối ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "end of the month",
   "cuối tháng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "noon",
   "buổi trưa",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "midnight",
   "nửa đêm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "lunchtime",
   "giờ ăn trưa",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "a moment ago",
   "lúc nãy",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "on time",
   "đúng giờ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "in time",
   "kịp",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "recently",
   "gần đây",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "in the future",
   "sau này",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "every day",
   "mỗi ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "every week",
   "mỗi tuần",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "every morning",
   "mỗi sáng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "all day",
   "cả ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "all week",
   "cả tuần",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "half a day",
   "nửa ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "one day",
   "một ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "two days",
   "hai ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "a few days",
   "vài ngày",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "one week",
   "một tuần",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "one hour",
   "một tiếng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "half an hour",
   "nửa tiếng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "fifteen minutes",
   "mười lăm phút",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "a few minutes",
   "vài phút",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "a while",
   "một lúc",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "long",
   "lâu",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "a long time",
   "lâu rồi",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "second",
   "giây",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Monday",
   "thứ hai",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Tuesday",
   "thứ ba",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Wednesday",
   "thứ tư",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Thursday",
   "thứ năm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Friday",
   "thứ sáu",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Saturday",
   "thứ bảy",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Sunday",
   "chủ nhật",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "working day",
   "ngày làm việc",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Lunar New Year",
   "tết",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "Christmas",
   "giáng sinh",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "vacation",
   "kỳ nghỉ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "very tired",
   "rất mệt",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "exhausted",
   "kiệt sức",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "sleepy",
   "buồn ngủ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "fine",
   "khỏe",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "headache",
   "đau đầu",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "stomachache",
   "đau bụng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "fever",
   "sốt",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "a cold",
   "cảm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "cough",
   "ho",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "hurt",
   "đau",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "cheerful",
   "vui vẻ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "excited",
   "hào hứng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "stressed",
   "căng thẳng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "annoyed",
   "bực",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "angry",
   "tức",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "afraid",
   "sợ",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "shy",
   "ngại",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "bored",
   "chán",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "disappointed",
   "thất vọng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "surprised",
   "ngạc nhiên",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "confused",
   "bối rối",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "nervous",
   "hồi hộp",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "confident",
   "tự tin",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "calm",
   "bình tĩnh",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "comfortable",
   "thoải mái",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "relaxed",
   "thư giãn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "proud",
   "tự hào",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "grateful",
   "biết ơn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "miss",
   "nhớ (ai đó)",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "lonely",
   "cô đơn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "hungry",
   "đói",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "thirsty",
   "khát",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "full",
   "no",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "better",
   "tốt hơn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "worse",
   "tệ hơn",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "normal",
   "bình thường",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "mood",
   "tâm trạng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "feeling",
   "cảm giác",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "energy",
   "năng lượng",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "motivated",
   "có động lực",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "distracted",
   "mất tập trung",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "focus",
   "tập trung",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "overloaded",
   "quá tải",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "relieved",
   "nhẹ nhõm",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "go through",
   "trải qua",
   "chung",
   1
  ],
  [
   "go home",
   "về nhà",
   "chung",
   1
  ],
  [
   "come back",
   "quay lại",
   "chung",
   1
  ],
  [
   "go to work",
   "đi làm",
   "chung",
   1
  ],
  [
   "finish work",
   "tan làm",
   "chung",
   1
  ],
  [
   "go to school",
   "đi học",
   "chung",
   1
  ],
  [
   "go to bed",
   "đi ngủ",
   "chung",
   1
  ],
  [
   "get up",
   "ngủ dậy",
   "chung",
   1
  ],
  [
   "have breakfast",
   "ăn sáng",
   "chung",
   1
  ],
  [
   "have lunch",
   "ăn trưa",
   "chung",
   1
  ],
  [
   "have dinner",
   "ăn tối",
   "chung",
   1
  ],
  [
   "take a shower",
   "tắm",
   "chung",
   1
  ],
  [
   "wash",
   "rửa",
   "chung",
   1
  ],
  [
   "do the laundry",
   "giặt đồ",
   "chung",
   1
  ],
  [
   "wear",
   "mặc",
   "chung",
   1
  ],
  [
   "get changed",
   "thay đồ",
   "chung",
   1
  ],
  [
   "jog",
   "chạy bộ",
   "chung",
   1
  ],
  [
   "exercise",
   "tập thể dục",
   "chung",
   1
  ],
  [
   "swim",
   "bơi",
   "chung",
   1
  ],
  [
   "ride a motorbike",
   "chạy xe",
   "chung",
   1
  ],
  [
   "take the bus",
   "đi xe buýt",
   "chung",
   1
  ],
  [
   "book a ride",
   "đặt xe",
   "chung",
   1
  ],
  [
   "sit",
   "ngồi",
   "chung",
   1
  ],
  [
   "stand",
   "đứng",
   "chung",
   1
  ],
  [
   "lie down",
   "nằm",
   "chung",
   1
  ],
  [
   "rest",
   "nghỉ",
   "chung",
   1
  ],
  [
   "take a break",
   "nghỉ giải lao",
   "chung",
   1
  ],
  [
   "watch a movie",
   "xem phim",
   "chung",
   1
  ],
  [
   "listen to music",
   "nghe nhạc",
   "chung",
   1
  ],
  [
   "say",
   "nói",
   "chung",
   1
  ],
  [
   "tell",
   "kể",
   "chung",
   1
  ],
  [
   "ask",
   "hỏi",
   "chung",
   1
  ],
  [
   "text",
   "nhắn",
   "chung",
   1
  ],
  [
   "send",
   "gửi",
   "chung",
   1
  ],
  [
   "receive",
   "nhận",
   "chung",
   1
  ],
  [
   "give",
   "đưa",
   "chung",
   1
  ],
  [
   "take",
   "lấy",
   "chung",
   1
  ],
  [
   "bring",
   "mang",
   "chung",
   1
  ],
  [
   "hold",
   "cầm",
   "chung",
   1
  ],
  [
   "put",
   "đặt",
   "chung",
   1
  ],
  [
   "turn on",
   "bật",
   "chung",
   1
  ],
  [
   "turn off",
   "tắt",
   "chung",
   1
  ],
  [
   "stop",
   "dừng",
   "chung",
   1
  ],
  [
   "continue",
   "tiếp tục",
   "chung",
   1
  ],
  [
   "try hard",
   "cố",
   "chung",
   1
  ],
  [
   "teach",
   "dạy",
   "chung",
   1
  ],
  [
   "practice",
   "luyện",
   "chung",
   1
  ],
  [
   "don't understand",
   "không hiểu",
   "chung",
   1
  ],
  [
   "believe",
   "tin",
   "chung",
   1
  ],
  [
   "see",
   "thấy",
   "chung",
   1
  ],
  [
   "look",
   "nhìn",
   "chung",
   1
  ],
  [
   "look for",
   "tìm",
   "chung",
   1
  ],
  [
   "find",
   "tìm thấy",
   "chung",
   1
  ],
  [
   "lose",
   "mất",
   "chung",
   1
  ],
  [
   "wait",
   "chờ",
   "chung",
   1
  ],
  [
   "meet",
   "gặp",
   "chung",
   1
  ],
  [
   "hate",
   "ghét",
   "chung",
   1
  ],
  [
   "refuse",
   "từ chối",
   "chung",
   1
  ],
  [
   "promise",
   "hứa",
   "chung",
   1
  ],
  [
   "sorry",
   "xin lỗi",
   "chung",
   1
  ],
  [
   "thank you",
   "cảm ơn",
   "chung",
   1
  ],
  [
   "congratulations",
   "chúc mừng",
   "chung",
   1
  ],
  [
   "sell",
   "bán",
   "chung",
   1
  ],
  [
   "spend",
   "tiêu",
   "chung",
   1
  ],
  [
   "borrow",
   "mượn",
   "chung",
   1
  ],
  [
   "lend",
   "cho mượn",
   "chung",
   1
  ],
  [
   "rent",
   "thuê",
   "chung",
   1
  ],
  [
   "break",
   "làm hỏng",
   "chung",
   1
  ],
  [
   "prepare",
   "chuẩn bị",
   "chung",
   1
  ],
  [
   "arrange",
   "sắp xếp",
   "chung",
   1
  ],
  [
   "replace",
   "thay",
   "chung",
   1
  ],
  [
   "reduce",
   "bớt",
   "chung",
   1
  ],
  [
   "remind",
   "nhắc",
   "chung",
   1
  ],
  [
   "let know",
   "báo",
   "chung",
   1
  ],
  [
   "describe",
   "mô tả",
   "chung",
   1
  ],
  [
   "share",
   "chia sẻ",
   "chung",
   1
  ],
  [
   "give feedback",
   "góp ý",
   "chung",
   1
  ],
  [
   "handle",
   "xử lý",
   "chung",
   1
  ],
  [
   "work overtime",
   "làm thêm",
   "chung",
   1
  ],
  [
   "work from home",
   "làm ở nhà",
   "chung",
   1
  ],
  [
   "take a day off",
   "xin nghỉ",
   "chung",
   1
  ],
  [
   "go on a business trip",
   "đi công tác",
   "chung",
   1
  ],
  [
   "have a meeting",
   "họp",
   "chung",
   1
  ],
  [
   "log out",
   "đăng xuất",
   "chung",
   1
  ],
  [
   "install",
   "cài",
   "chung",
   1
  ],
  [
   "fix the bug",
   "sửa lỗi",
   "chung",
   1
  ],
  [
   "get an error",
   "gặp lỗi",
   "chung",
   1
  ],
  [
   "complete",
   "hoàn thành",
   "chung",
   1
  ],
  [
   "hand over",
   "giao",
   "chung",
   1
  ],
  [
   "submit",
   "nộp",
   "chung",
   1
  ],
  [
   "manage",
   "quản lý",
   "chung",
   1
  ],
  [
   "be in charge of",
   "phụ trách",
   "chung",
   1
  ],
  [
   "prioritize",
   "ưu tiên",
   "chung",
   1
  ],
  [
   "be late",
   "bị trễ",
   "chung",
   1
  ],
  [
   "get it done in time",
   "kịp làm",
   "chung",
   1
  ],
  [
   "take care of",
   "lo",
   "chung",
   1
  ],
  [
   "raise",
   "nuôi",
   "chung",
   1
  ],
  [
   "pick up",
   "đón",
   "chung",
   1
  ],
  [
   "lead",
   "dẫn",
   "chung",
   1
  ],
  [
   "move house",
   "chuyển nhà",
   "chung",
   1
  ],
  [
   "go out",
   "đi chơi",
   "chung",
   1
  ],
  [
   "go for a walk",
   "đi dạo",
   "chung",
   1
  ],
  [
   "go shopping",
   "đi mua sắm",
   "chung",
   1
  ],
  [
   "eat out",
   "đi ăn",
   "chung",
   1
  ],
  [
   "go for coffee",
   "đi cà phê",
   "chung",
   1
  ],
  [
   "stay home",
   "ở nhà",
   "chung",
   1
  ],
  [
   "laugh",
   "cười",
   "chung",
   1
  ],
  [
   "cry",
   "khóc",
   "chung",
   1
  ],
  [
   "scold",
   "la",
   "chung",
   1
  ],
  [
   "argue",
   "cãi nhau",
   "chung",
   1
  ],
  [
   "praise",
   "khen",
   "chung",
   1
  ],
  [
   "complain",
   "phàn nàn",
   "chung",
   1
  ],
  [
   "worry about",
   "lo lắng về",
   "chung",
   1
  ],
  [
   "care",
   "quan tâm",
   "chung",
   1
  ],
  [
   "hope",
   "mong",
   "chung",
   1
  ],
  [
   "look forward to",
   "mong chờ",
   "chung",
   1
  ],
  [
   "wish",
   "ước",
   "chung",
   1
  ],
  [
   "win",
   "thắng",
   "chung",
   1
  ],
  [
   "succeed",
   "thành công",
   "chung",
   1
  ],
  [
   "fail",
   "thất bại",
   "chung",
   1
  ],
  [
   "give up",
   "bỏ cuộc",
   "chung",
   1
  ],
  [
   "misunderstand",
   "hiểu lầm",
   "chung",
   1
  ],
  [
   "mix up",
   "nhầm",
   "chung",
   1
  ],
  [
   "guess",
   "đoán",
   "chung",
   1
  ],
  [
   "realize",
   "nhận ra",
   "chung",
   1
  ],
  [
   "pay attention",
   "chú ý",
   "chung",
   1
  ],
  [
   "avoid",
   "tránh",
   "chung",
   1
  ],
  [
   "try again",
   "thử lại",
   "chung",
   1
  ],
  [
   "redo",
   "làm lại",
   "chung",
   1
  ],
  [
   "say again",
   "nói lại",
   "chung",
   1
  ],
  [
   "speak slowly",
   "nói chậm lại",
   "chung",
   1
  ],
  [
   "short",
   "ngắn",
   "chung",
   1
  ],
  [
   "tall",
   "cao",
   "chung",
   1
  ],
  [
   "a lot of",
   "nhiều",
   "chung",
   1
  ],
  [
   "a little",
   "ít",
   "chung",
   1
  ],
  [
   "missing",
   "thiếu",
   "chung",
   1
  ],
  [
   "great",
   "tuyệt",
   "chung",
   1
  ],
  [
   "ugly",
   "xấu",
   "chung",
   1
  ],
  [
   "young",
   "trẻ",
   "chung",
   1
  ],
  [
   "complicated",
   "phức tạp",
   "chung",
   1
  ],
  [
   "necessary",
   "cần thiết",
   "chung",
   1
  ],
  [
   "useful",
   "hữu ích",
   "chung",
   1
  ],
  [
   "convenient",
   "tiện",
   "chung",
   1
  ],
  [
   "inconvenient",
   "bất tiện",
   "chung",
   1
  ],
  [
   "dirty",
   "bẩn",
   "chung",
   1
  ],
  [
   "near",
   "gần",
   "chung",
   1
  ],
  [
   "far",
   "xa",
   "chung",
   1
  ],
  [
   "dangerous",
   "nguy hiểm",
   "chung",
   1
  ],
  [
   "the same",
   "giống",
   "chung",
   1
  ],
  [
   "different",
   "khác",
   "chung",
   1
  ],
  [
   "special",
   "đặc biệt",
   "chung",
   1
  ],
  [
   "popular",
   "phổ biến",
   "chung",
   1
  ],
  [
   "effective",
   "hiệu quả",
   "chung",
   1
  ],
  [
   "professional",
   "chuyên nghiệp",
   "chung",
   1
  ],
  [
   "cute",
   "dễ thương",
   "chung",
   1
  ],
  [
   "serious",
   "nghiêm túc",
   "chung",
   1
  ],
  [
   "hard-working",
   "chăm chỉ",
   "chung",
   1
  ],
  [
   "lazy",
   "lười",
   "chung",
   1
  ],
  [
   "careful",
   "cẩn thận",
   "chung",
   1
  ],
  [
   "patient",
   "kiên nhẫn",
   "chung",
   1
  ],
  [
   "smart",
   "thông minh",
   "chung",
   1
  ],
  [
   "good at",
   "giỏi",
   "chung",
   1
  ],
  [
   "strong",
   "mạnh",
   "chung",
   1
  ],
  [
   "weak",
   "yếu",
   "chung",
   1
  ],
  [
   "bitter",
   "đắng",
   "chung",
   1
  ],
  [
   "hot and humid",
   "nóng bức",
   "chung",
   1
  ],
  [
   "cool",
   "mát",
   "chung",
   1
  ],
  [
   "warm",
   "ấm",
   "chung",
   1
  ],
  [
   "dry",
   "khô",
   "chung",
   1
  ],
  [
   "bright",
   "sáng sủa",
   "chung",
   1
  ],
  [
   "dark",
   "tối tăm",
   "chung",
   1
  ],
  [
   "out of",
   "hết",
   "chung",
   1
  ],
  [
   "broken",
   "hỏng",
   "chung",
   1
  ],
  [
   "delayed",
   "chậm trễ",
   "chung",
   1
  ],
  [
   "official",
   "chính thức",
   "chung",
   1
  ],
  [
   "private",
   "riêng tư",
   "chung",
   1
  ],
  [
   "public",
   "công khai",
   "chung",
   1
  ],
  [
   "a lot of work",
   "nhiều việc",
   "chung",
   1
  ],
  [
   "many people",
   "nhiều người",
   "chung",
   1
  ],
  [
   "many times",
   "nhiều lần",
   "chung",
   1
  ],
  [
   "many things",
   "nhiều thứ",
   "chung",
   1
  ],
  [
   "a lot of time",
   "nhiều thời gian",
   "chung",
   1
  ],
  [
   "little time",
   "ít thời gian",
   "chung",
   1
  ],
  [
   "no time",
   "không có thời gian",
   "chung",
   1
  ],
  [
   "a few",
   "một vài",
   "chung",
   1
  ],
  [
   "all",
   "tất cả",
   "chung",
   1
  ],
  [
   "both",
   "cả hai",
   "chung",
   1
  ],
  [
   "each",
   "mỗi",
   "chung",
   1
  ],
  [
   "half",
   "một nửa",
   "chung",
   1
  ],
  [
   "most",
   "phần lớn",
   "chung",
   1
  ],
  [
   "some",
   "một số",
   "chung",
   1
  ],
  [
   "nobody",
   "không ai",
   "chung",
   1
  ],
  [
   "more than",
   "hơn",
   "chung",
   1
  ],
  [
   "less than",
   "ít hơn",
   "chung",
   1
  ],
  [
   "at most",
   "nhiều nhất",
   "chung",
   1
  ],
  [
   "the first time",
   "lần đầu",
   "chung",
   1
  ],
  [
   "the last time",
   "lần cuối",
   "chung",
   1
  ],
  [
   "next time",
   "lần sau",
   "chung",
   1
  ],
  [
   "once",
   "một lần",
   "chung",
   1
  ],
  [
   "twice",
   "hai lần",
   "chung",
   1
  ],
  [
   "first",
   "cái đầu tiên",
   "chung",
   1
  ],
  [
   "next",
   "tiếp theo",
   "chung",
   1
  ],
  [
   "two",
   "hai",
   "chung",
   1
  ],
  [
   "three",
   "ba",
   "chung",
   1
  ],
  [
   "four",
   "bốn",
   "chung",
   1
  ],
  [
   "six",
   "sáu",
   "chung",
   1
  ],
  [
   "seven",
   "bảy",
   "chung",
   1
  ],
  [
   "eight",
   "tám",
   "chung",
   1
  ],
  [
   "nine",
   "chín",
   "chung",
   1
  ],
  [
   "ten",
   "mười",
   "chung",
   1
  ],
  [
   "twenty",
   "hai mươi",
   "chung",
   1
  ],
  [
   "one hundred",
   "một trăm",
   "chung",
   1
  ],
  [
   "one thousand",
   "một nghìn",
   "chung",
   1
  ],
  [
   "one million",
   "một triệu",
   "chung",
   1
  ],
  [
   "a long day",
   "một ngày dài",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "a busy day",
   "ngày bận rộn",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "project",
   "dự án",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "team meeting",
   "họp nhóm",
   "hop",
   1
  ],
  [
   "client meeting",
   "họp với khách",
   "hop",
   1
  ],
  [
   "online meeting",
   "họp online",
   "hop",
   1
  ],
  [
   "meeting schedule",
   "lịch họp",
   "hop",
   1
  ],
  [
   "presentation",
   "bài thuyết trình",
   "hop",
   1
  ],
  [
   "app",
   "ứng dụng",
   "giai-thich-tinh-nang",
   1
  ],
  [
   "computer",
   "máy tính",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "internet",
   "mạng",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "partner",
   "đối tác",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "company",
   "công ty",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "meeting room",
   "phòng họp",
   "hop",
   1
  ],
  [
   "desk",
   "bàn làm việc",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "salary",
   "lương",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "working hours",
   "giờ làm việc",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "interview",
   "buổi phỏng vấn",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "experience",
   "kinh nghiệm",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "skill",
   "kỹ năng",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "responsibility",
   "trách nhiệm",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "opportunity",
   "cơ hội",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "cost",
   "chi phí",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "high priority",
   "ưu tiên cao",
   "bao-tien-do",
   1
  ],
  [
   "urgent task",
   "việc gấp",
   "bao-tien-do",
   1
  ],
  [
   "not done yet",
   "chưa xong",
   "bao-tien-do",
   1
  ],
  [
   "in progress",
   "đang làm",
   "bao-tien-do",
   1
  ],
  [
   "waiting",
   "đang chờ",
   "bao-tien-do",
   1
  ],
  [
   "blocked",
   "bị chặn",
   "bao-tien-do",
   1
  ],
  [
   "can't make it in time",
   "không kịp",
   "bao-tien-do",
   1
  ],
  [
   "can we make it in time",
   "có kịp không",
   "bao-tien-do",
   1
  ],
  [
   "let me check",
   "để tôi kiểm tra",
   "khach-hoi",
   1
  ],
  [
   "let me take a look",
   "để tôi xem lại",
   "khach-hoi",
   1
  ],
  [
   "let me ask again",
   "để tôi hỏi lại",
   "khach-hoi",
   1
  ],
  [
   "I'll get back to you",
   "tôi sẽ báo lại",
   "khach-hoi",
   1
  ],
  [
   "what do you mean",
   "ý bạn là gì",
   "khach-hoi",
   1
  ],
  [
   "could you say that again",
   "bạn nói lại được không",
   "khach-hoi",
   1
  ],
  [
   "please speak more slowly",
   "nói chậm lại giúp tôi",
   "khach-hoi",
   1
  ],
  [
   "I see",
   "tôi hiểu rồi",
   "khach-hoi",
   1
  ],
  [
   "I agree",
   "tôi đồng ý",
   "hop",
   1
  ],
  [
   "I think",
   "tôi nghĩ là",
   "hop",
   1
  ],
  [
   "no problem",
   "không vấn đề gì",
   "khach-hoi",
   1
  ],
  [
   "one moment",
   "chờ một chút",
   "khach-hoi",
   1
  ],
  [
   "sorry I'm late",
   "xin lỗi vì đến trễ",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "thanks for waiting",
   "cảm ơn đã chờ",
   "khach-hoi",
   1
  ],
  [
   "see you",
   "hẹn gặp lại",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "have a nice weekend",
   "chúc cuối tuần vui vẻ",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "have a nice day",
   "chúc một ngày tốt lành",
   "cong-viec-hang-ngay",
   1
  ],
  [
   "father",
   "bố",
   "gia-dinh",
   1
  ],
  [
   "mother",
   "mẹ",
   "gia-dinh",
   1
  ],
  [
   "parents",
   "bố mẹ",
   "gia-dinh",
   1
  ],
  [
   "older brother",
   "anh trai",
   "gia-dinh",
   1
  ],
  [
   "older sister",
   "chị gái",
   "gia-dinh",
   1
  ],
  [
   "younger brother",
   "em trai",
   "gia-dinh",
   1
  ],
  [
   "younger sister",
   "em gái",
   "gia-dinh",
   1
  ],
  [
   "siblings",
   "anh chị em",
   "gia-dinh",
   1
  ],
  [
   "son",
   "con trai",
   "gia-dinh",
   1
  ],
  [
   "daughter",
   "con gái",
   "gia-dinh",
   1
  ],
  [
   "husband",
   "chồng",
   "gia-dinh",
   1
  ],
  [
   "wife",
   "vợ",
   "gia-dinh",
   1
  ],
  [
   "grandfather",
   "ông",
   "gia-dinh",
   1
  ],
  [
   "grandmother",
   "bà",
   "gia-dinh",
   1
  ],
  [
   "grandparents",
   "ông bà",
   "gia-dinh",
   1
  ],
  [
   "relatives",
   "họ hàng",
   "gia-dinh",
   1
  ],
  [
   "best friend",
   "bạn thân",
   "gia-dinh",
   1
  ],
  [
   "stranger",
   "người lạ",
   "gia-dinh",
   1
  ],
  [
   "baby",
   "em bé",
   "gia-dinh",
   1
  ],
  [
   "kids",
   "trẻ con",
   "gia-dinh",
   1
  ],
  [
   "adult",
   "người lớn",
   "gia-dinh",
   1
  ],
  [
   "man",
   "đàn ông",
   "gia-dinh",
   1
  ],
  [
   "woman",
   "phụ nữ",
   "gia-dinh",
   1
  ],
  [
   "dog",
   "con chó",
   "gia-dinh",
   1
  ],
  [
   "cat",
   "con mèo",
   "gia-dinh",
   1
  ],
  [
   "meal",
   "bữa ăn",
   "an-uong",
   1
  ],
  [
   "pho",
   "phở",
   "an-uong",
   1
  ],
  [
   "rice noodles",
   "bún",
   "an-uong",
   1
  ],
  [
   "noodles",
   "mì",
   "an-uong",
   1
  ],
  [
   "bread",
   "bánh mì",
   "an-uong",
   1
  ],
  [
   "meat",
   "thịt",
   "an-uong",
   1
  ],
  [
   "beef",
   "thịt bò",
   "an-uong",
   1
  ],
  [
   "shrimp",
   "tôm",
   "an-uong",
   1
  ],
  [
   "egg",
   "trứng",
   "an-uong",
   1
  ],
  [
   "vegetables",
   "rau",
   "an-uong",
   1
  ],
  [
   "snack",
   "đồ ăn vặt",
   "an-uong",
   1
  ],
  [
   "cake",
   "bánh ngọt",
   "an-uong",
   1
  ],
  [
   "milk tea",
   "trà sữa",
   "an-uong",
   1
  ],
  [
   "beer",
   "bia",
   "an-uong",
   1
  ],
  [
   "ice",
   "đá",
   "an-uong",
   1
  ],
  [
   "salt",
   "muối",
   "an-uong",
   1
  ],
  [
   "coffee shop",
   "quán cà phê",
   "an-uong",
   1
  ],
  [
   "take away",
   "mang về",
   "an-uong",
   1
  ],
  [
   "food delivery",
   "giao đồ ăn",
   "an-uong",
   1
  ],
  [
   "the bill",
   "tính tiền",
   "an-uong",
   1
  ],
  [
   "room",
   "phòng",
   "nha-cua",
   1
  ],
  [
   "bedroom",
   "phòng ngủ",
   "nha-cua",
   1
  ],
  [
   "kitchen",
   "nhà bếp",
   "nha-cua",
   1
  ],
  [
   "bathroom",
   "phòng tắm",
   "nha-cua",
   1
  ],
  [
   "door",
   "cửa",
   "nha-cua",
   1
  ],
  [
   "window",
   "cửa sổ",
   "nha-cua",
   1
  ],
  [
   "bed",
   "giường",
   "nha-cua",
   1
  ],
  [
   "chair",
   "ghế",
   "nha-cua",
   1
  ],
  [
   "fridge",
   "tủ lạnh",
   "nha-cua",
   1
  ],
  [
   "air conditioner",
   "máy lạnh",
   "nha-cua",
   1
  ],
  [
   "fan",
   "quạt",
   "nha-cua",
   1
  ],
  [
   "light",
   "đèn",
   "nha-cua",
   1
  ],
  [
   "key",
   "chìa khóa",
   "nha-cua",
   1
  ],
  [
   "road",
   "con đường",
   "di-lai-du-lich",
   1
  ],
  [
   "intersection",
   "ngã tư",
   "di-lai-du-lich",
   1
  ],
  [
   "abroad",
   "nước ngoài",
   "di-lai-du-lich",
   1
  ],
  [
   "shop",
   "cửa hàng",
   "mua-sam",
   1
  ],
  [
   "mall",
   "trung tâm thương mại",
   "mua-sam",
   1
  ],
  [
   "hospital",
   "bệnh viện",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "pharmacy",
   "nhà thuốc",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "school",
   "trường",
   "hoc-tap",
   1
  ],
  [
   "station",
   "ga tàu",
   "di-lai-du-lich",
   1
  ],
  [
   "bus station",
   "bến xe",
   "di-lai-du-lich",
   1
  ],
  [
   "bicycle",
   "xe đạp",
   "di-lai-du-lich",
   1
  ],
  [
   "taxi",
   "taxi",
   "di-lai-du-lich",
   1
  ],
  [
   "plane",
   "máy bay",
   "di-lai-du-lich",
   1
  ],
  [
   "train",
   "tàu",
   "di-lai-du-lich",
   1
  ],
  [
   "luggage",
   "hành lý",
   "di-lai-du-lich",
   1
  ],
  [
   "straight",
   "thẳng",
   "di-lai-du-lich",
   1
  ],
  [
   "in front of",
   "phía trước",
   "di-lai-du-lich",
   1
  ],
  [
   "behind",
   "phía sau",
   "di-lai-du-lich",
   1
  ],
  [
   "next to",
   "bên cạnh",
   "di-lai-du-lich",
   1
  ],
  [
   "inside",
   "bên trong",
   "nha-cua",
   1
  ],
  [
   "outside",
   "bên ngoài",
   "nha-cua",
   1
  ],
  [
   "under",
   "dưới",
   "nha-cua",
   1
  ],
  [
   "between",
   "giữa",
   "nha-cua",
   1
  ],
  [
   "opposite",
   "đối diện",
   "di-lai-du-lich",
   1
  ],
  [
   "nearby",
   "gần đây (nơi chốn)",
   "di-lai-du-lich",
   1
  ],
  [
   "card",
   "thẻ ngân hàng",
   "mua-sam",
   1
  ],
  [
   "bank transfer",
   "chuyển khoản",
   "mua-sam",
   1
  ],
  [
   "shirt",
   "áo",
   "mua-sam",
   1
  ],
  [
   "pants",
   "quần",
   "mua-sam",
   1
  ],
  [
   "bag",
   "túi",
   "mua-sam",
   1
  ],
  [
   "wallet",
   "ví",
   "mua-sam",
   1
  ],
  [
   "glasses",
   "kính",
   "mua-sam",
   1
  ],
  [
   "charger",
   "sạc",
   "mua-sam",
   1
  ],
  [
   "headphones",
   "tai nghe",
   "mua-sam",
   1
  ],
  [
   "things",
   "đồ dùng",
   "mua-sam",
   1
  ],
  [
   "medicine",
   "thuốc",
   "mua-sam",
   1
  ],
  [
   "it's raining",
   "trời mưa",
   "thoi-tiet",
   1
  ],
  [
   "it's cold",
   "trời lạnh",
   "thoi-tiet",
   1
  ],
  [
   "it's hot",
   "trời nóng",
   "thoi-tiet",
   1
  ],
  [
   "wind",
   "gió",
   "thoi-tiet",
   1
  ],
  [
   "storm",
   "bão",
   "thoi-tiet",
   1
  ],
  [
   "rainy season",
   "mùa mưa",
   "thoi-tiet",
   1
  ],
  [
   "game",
   "trò chơi",
   "so-thich",
   1
  ],
  [
   "sports",
   "thể thao",
   "so-thich",
   1
  ],
  [
   "football",
   "bóng đá",
   "so-thich",
   1
  ],
  [
   "take photos",
   "chụp ảnh",
   "so-thich",
   1
  ],
  [
   "draw",
   "vẽ",
   "so-thich",
   1
  ],
  [
   "sing",
   "hát",
   "so-thich",
   1
  ],
  [
   "dance",
   "nhảy",
   "so-thich",
   1
  ],
  [
   "health",
   "sức khỏe",
   "suc-khoe-mot-ngay",
   1
  ],
  [
   "English",
   "tiếng anh",
   "hoc-tap",
   1
  ],
  [
   "Vietnamese",
   "tiếng việt",
   "hoc-tap",
   1
  ],
  [
   "vocabulary",
   "từ vựng",
   "hoc-tap",
   1
  ],
  [
   "grammar",
   "ngữ pháp",
   "hoc-tap",
   1
  ],
  [
   "pronunciation",
   "phát âm",
   "hoc-tap",
   1
  ],
  [
   "lesson",
   "bài học",
   "hoc-tap",
   1
  ],
  [
   "certificate",
   "chứng chỉ",
   "hoc-tap",
   1
  ],
  [
   "I'm tired today",
   "hôm nay tôi mệt",
   "chung",
   1
  ],
  [
   "I'm so busy",
   "tôi bận quá",
   "chung",
   1
  ],
  [
   "I'm fine",
   "tôi khỏe",
   "chung",
   1
  ],
  [
   "I'm okay",
   "tôi ổn",
   "chung",
   1
  ],
  [
   "not bad",
   "không tệ",
   "chung",
   1
  ],
  [
   "just normal",
   "bình thường thôi",
   "chung",
   1
  ],
  [
   "I have a lot of work",
   "tôi có nhiều việc",
   "chung",
   1
  ],
  [
   "I have to work overtime",
   "tôi phải làm thêm",
   "chung",
   1
  ],
  [
   "I didn't sleep enough",
   "tôi ngủ không đủ",
   "chung",
   1
  ],
  [
   "I slept late",
   "tôi ngủ muộn",
   "chung",
   1
  ],
  [
   "I got up early",
   "tôi dậy sớm",
   "chung",
   1
  ],
  [
   "I was late",
   "tôi đến muộn",
   "chung",
   1
  ],
  [
   "I have a meeting",
   "tôi có một cuộc họp",
   "chung",
   1
  ],
  [
   "I just finished a meeting",
   "tôi vừa họp xong",
   "chung",
   1
  ],
  [
   "I'm working on it",
   "tôi đang làm",
   "chung",
   1
  ],
  [
   "I'm almost done",
   "tôi sắp xong",
   "chung",
   1
  ],
  [
   "I'm done",
   "tôi xong rồi",
   "chung",
   1
  ],
  [
   "I forgot",
   "tôi quên mất",
   "chung",
   1
  ],
  [
   "I don't know",
   "tôi không biết",
   "chung",
   1
  ],
  [
   "I think so",
   "tôi nghĩ vậy",
   "chung",
   1
  ],
  [
   "I hope so",
   "tôi hy vọng vậy",
   "chung",
   1
  ],
  [
   "I'm very happy",
   "tôi rất vui",
   "chung",
   1
  ],
  [
   "I'm a bit worried",
   "tôi hơi lo",
   "chung",
   1
  ],
  [
   "that's interesting",
   "thú vị đấy",
   "chung",
   1
  ],
  [
   "that's a pity",
   "tiếc quá",
   "chung",
   1
  ],
  [
   "unfortunately",
   "không may",
   "chung",
   1
  ],
  [
   "luckily",
   "may mắn là",
   "chung",
   1
  ],
  [
   "as I said",
   "như tôi đã nói",
   "chung",
   1
  ],
  [
   "at first",
   "lúc đầu",
   "chung",
   1
  ],
  [
   "after that",
   "sau đó",
   "chung",
   1
  ],
  [
   "in the end",
   "cuối cùng thì",
   "chung",
   1
  ],
  [
   "meanwhile",
   "trong lúc đó",
   "chung",
   1
  ],
  [
   "right away",
   "ngay lập tức",
   "chung",
   1
  ],
  [
   "slowly",
   "từ từ",
   "chung",
   1
  ],
  [
   "it depends on",
   "tùy vào",
   "chung",
   1
  ],
  [
   "let's go",
   "đi thôi",
   "chung",
   1
  ],
  [
   "let's see",
   "để xem",
   "chung",
   1
  ],
  [
   "that's all",
   "thế thôi",
   "chung",
   1
  ]
 ],
 "wordInfo": {
  "screen": {
   "pos": "n, v",
   "ipa": "/skriːn/",
   "collo": [
    "on the screen",
    "home screen",
    "main screen"
   ],
   "fam": [
    "screenshot"
   ]
  },
  "click": {
   "pos": "v, n",
   "ipa": "/klɪk/",
   "collo": [
    "click on",
    "click the button",
    "double-click"
   ],
   "diff": "click = chuột · tap = chạm trên điện thoại"
  },
  "button": {
   "pos": "n",
   "ipa": "/ˈbʌtn/",
   "collo": [
    "click the button",
    "Save button",
    "press a button"
   ]
  },
  "page": {
   "pos": "n",
   "ipa": "/peɪdʒ/",
   "collo": [
    "home page",
    "next page",
    "on this page"
   ],
   "diff": "page = trang trên web/app · screen = cả màn hình"
  },
  "tab": {
   "pos": "n",
   "ipa": "/tæb/",
   "collo": [
    "open a tab",
    "switch tabs",
    "the Payment tab"
   ]
  },
  "list": {
   "pos": "n, v",
   "ipa": "/lɪst/",
   "collo": [
    "a list of",
    "client list",
    "on the list"
   ]
  },
  "field": {
   "pos": "n",
   "ipa": "/fiːld/",
   "collo": [
    "required field",
    "fill in a field",
    "empty field"
   ]
  },
  "filter": {
   "pos": "n, v",
   "ipa": "/ˈfɪltər/",
   "collo": [
    "filter by date",
    "use a filter",
    "clear the filter"
   ],
   "diff": "filter = lọc bớt · search = tìm một thứ"
  },
  "search": {
   "pos": "n, v",
   "ipa": "/sɜːrtʃ/",
   "collo": [
    "search for",
    "search bar",
    "search by name"
   ],
   "diff": "search = thao tác tìm · find = tìm thấy",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "look for",
     "vi": "tìm",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "look for = đang tìm · find = tìm thấy",
     "collo": "look for a job · look for my keys"
    },
    {
     "kind": "dong-nghia",
     "en": "find",
     "vi": "tìm thấy",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/faɪnd/",
     "diff": "search = thao tác tìm · find = tìm thấy",
     "collo": "find a bug · find out"
    }
   ]
  },
  "save": {
   "pos": "v",
   "ipa": "/seɪv/",
   "collo": [
    "save changes",
    "save a file",
    "save time"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "lose",
     "vi": "mất",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/luːz/",
     "collo": "lose my phone · lose time"
    }
   ]
  },
  "cancel": {
   "pos": "v",
   "ipa": "/ˈkænsl/",
   "collo": [
    "cancel an appointment",
    "cancel the order",
    "cancel button"
   ],
   "fam": [
    "cancellation"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "confirm",
     "vi": "xác nhận",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/kənˈfɜːrm/",
     "collo": "confirm the date · confirm by email · please confirm"
    },
    {
     "kind": "trai-nghia",
     "en": "book",
     "vi": "sách, đặt (lịch)",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/bʊk/",
     "collo": "read a book · book an appointment"
    }
   ]
  },
  "delete": {
   "pos": "v",
   "ipa": "/dɪˈliːt/",
   "collo": [
    "delete a record",
    "delete a file",
    "can't delete"
   ],
   "fam": [
    "deletion"
   ],
   "diff": "delete = xóa hẳn · remove = bỏ ra (có thể còn ở chỗ khác)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "remove",
     "vi": "bỏ ra",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈmuːv/",
     "diff": "delete = xóa hẳn · remove = bỏ ra (có thể còn ở chỗ khác)",
     "collo": "remove an item · remove from the list"
    },
    {
     "kind": "trai-nghia",
     "en": "add",
     "vi": "thêm",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/æd/",
     "collo": "add a note · add to the list · add a new line"
    },
    {
     "kind": "trai-nghia",
     "en": "create",
     "vi": "tạo",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/kriˈeɪt/",
     "collo": "create an account · create an invoice · create a new record"
    }
   ]
  },
  "edit": {
   "pos": "v",
   "ipa": "/ˈedɪt/",
   "collo": [
    "edit a record",
    "edit the price",
    "edit mode"
   ],
   "fam": [
    "editor",
    "edition"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "change",
     "vi": "thay đổi",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃeɪndʒ/",
     "collo": "make a change · change the date · small change"
    },
    {
     "kind": "dong-nghia",
     "en": "update",
     "vi": "cập nhật",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/ʌpˈdeɪt/ (v) · /ˈʌpdeɪt/ (n)",
     "collo": "update the status · latest update · send an update"
    }
   ]
  },
  "update": {
   "pos": "v, n",
   "ipa": "/ʌpˈdeɪt/ (v) · /ˈʌpdeɪt/ (n)",
   "collo": [
    "update the status",
    "latest update",
    "send an update"
   ],
   "fam": [
    "updated"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "change",
     "vi": "thay đổi",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃeɪndʒ/",
     "collo": "make a change · change the date · small change"
    }
   ]
  },
  "create": {
   "pos": "v",
   "ipa": "/kriˈeɪt/",
   "collo": [
    "create an account",
    "create an invoice",
    "create a new record"
   ],
   "fam": [
    "creation",
    "creative"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "add",
     "vi": "thêm",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/æd/",
     "collo": "add a note · add to the list · add a new line"
    }
   ]
  },
  "open": {
   "pos": "adj, v",
   "ipa": "/ˈoʊpən/",
   "collo": [
    "open a file",
    "open the app",
    "open a tab"
   ],
   "fam": [
    "opening"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "close",
     "vi": "đóng",
     "dir": "vi-en",
     "pos": "v, n, adj, adv",
     "ipa": "/kloʊz/",
     "collo": "close the window · close a ticket · close the app"
    }
   ]
  },
  "close": {
   "pos": "v, n, adj, adv",
   "ipa": "/kloʊz/",
   "collo": [
    "close the window",
    "close a ticket",
    "close the app"
   ],
   "fam": [
    "closed"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "open",
     "vi": "mở",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/ˈoʊpən/",
     "collo": "open a file · open the app · open a tab"
    }
   ]
  },
  "show": {
   "pos": "v, n",
   "ipa": "/ʃoʊ/",
   "collo": [
    "show you",
    "show the details",
    "show a message"
   ],
   "diff": "show = cho xem · see = tự nhìn thấy",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "hide",
     "vi": "ẩn",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/haɪd/",
     "collo": "hide a column · hide the details"
    }
   ]
  },
  "hide": {
   "pos": "v",
   "ipa": "/haɪd/",
   "collo": [
    "hide a column",
    "hide the details"
   ],
   "fam": [
    "hidden"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "show",
     "vi": "hiện, cho xem",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ʃoʊ/",
     "diff": "show = cho xem · see = tự nhìn thấy",
     "collo": "show you · show the details · show a message"
    }
   ]
  },
  "select": {
   "pos": "v",
   "ipa": "/sɪˈlekt/",
   "collo": [
    "select a client",
    "select all",
    "select from the list"
   ],
   "fam": [
    "selection"
   ],
   "diff": "select = chọn trên màn hình · choose = chọn nói chung"
  },
  "add": {
   "pos": "v",
   "ipa": "/æd/",
   "collo": [
    "add a note",
    "add to the list",
    "add a new line"
   ],
   "fam": [
    "addition"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "remove",
     "vi": "bỏ ra",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈmuːv/",
     "collo": "remove an item · remove from the list"
    }
   ]
  },
  "remove": {
   "pos": "v",
   "ipa": "/rɪˈmuːv/",
   "collo": [
    "remove an item",
    "remove from the list"
   ],
   "fam": [
    "removal"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "add",
     "vi": "thêm",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/æd/",
     "collo": "add a note · add to the list · add a new line"
    }
   ]
  },
  "check": {
   "pos": "v, n",
   "ipa": "/tʃek/",
   "collo": [
    "check the data",
    "double-check",
    "check again"
   ],
   "fam": [
    "checklist"
   ],
   "diff": "check = xem nhanh · test = chạy thử có kịch bản",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "review",
     "vi": "xem lại, rà soát",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/rɪˈvjuː/",
     "collo": "review the data · code review · review again"
    }
   ]
  },
  "test": {
   "pos": "n, v",
   "ipa": "/test/",
   "collo": [
    "test a feature",
    "run a test",
    "test case"
   ],
   "fam": [
    "tester",
    "testing"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "try",
     "vi": "thử",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/traɪ/",
     "collo": "try to · try again · give it a try"
    }
   ]
  },
  "fix": {
   "pos": "v, n",
   "ipa": "/fɪks/",
   "collo": [
    "fix a bug",
    "fix the problem",
    "quick fix"
   ],
   "diff": "fix = sửa lỗi · edit = sửa nội dung",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "repair",
     "vi": "sửa chữa",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈper/",
     "collo": "repair the printer"
    },
    {
     "kind": "dong-nghia",
     "en": "solve",
     "vi": "giải quyết",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/sɑːlv/",
     "collo": "solve a problem"
    },
    {
     "kind": "trai-nghia",
     "en": "break",
     "vi": "làm hỏng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/breɪk/",
     "collo": "break the rules · take a break"
    }
   ]
  },
  "bug": {
   "pos": "n",
   "ipa": "/bʌɡ/",
   "collo": [
    "find a bug",
    "fix a bug",
    "report a bug"
   ],
   "diff": "bug = lỗi phần mềm · error = thông báo lỗi",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "error",
     "vi": "lỗi",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈerər/",
     "diff": "bug = lỗi phần mềm · error = thông báo lỗi",
     "collo": "error message · get an error · system error"
    },
    {
     "kind": "dong-nghia",
     "en": "issue",
     "vi": "vấn đề",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ˈɪʃuː/",
     "diff": "issue = nhẹ, lịch sự hơn problem",
     "collo": "have an issue · small issue · fix the issue"
    }
   ]
  },
  "issue": {
   "pos": "n, v",
   "ipa": "/ˈɪʃuː/",
   "collo": [
    "have an issue",
    "small issue",
    "fix the issue"
   ],
   "diff": "issue = nhẹ, lịch sự hơn problem",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "problem",
     "vi": "vấn đề",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈprɑːbləm/",
     "diff": "issue = nhẹ, lịch sự hơn problem",
     "collo": "have a problem · no problem · solve a problem"
    }
   ]
  },
  "feature": {
   "pos": "n, v",
   "ipa": "/ˈfiːtʃər/",
   "collo": [
    "new feature",
    "main feature",
    "feature request"
   ]
  },
  "release": {
   "pos": "v, n",
   "ipa": "/rɪˈliːs/",
   "collo": [
    "new release",
    "release date",
    "release notes"
   ]
  },
  "version": {
   "pos": "n",
   "ipa": "/ˈvɜːrʒn/",
   "collo": [
    "new version",
    "latest version",
    "old version"
   ]
  },
  "system": {
   "pos": "n",
   "ipa": "/ˈsɪstəm/",
   "collo": [
    "the system",
    "in the system",
    "system error"
   ]
  },
  "user": {
   "pos": "n",
   "ipa": "/ˈjuːzər/",
   "collo": [
    "new user",
    "user account",
    "end user"
   ],
   "fam": [
    "use",
    "useful"
   ],
   "diff": "user = người dùng app · customer = khách mua"
  },
  "admin": {
   "pos": "n",
   "ipa": "/ˈædmɪn/",
   "collo": [
    "admin account",
    "admin role",
    "ask the admin"
   ]
  },
  "role": {
   "pos": "n",
   "ipa": "/roʊl/",
   "collo": [
    "user role",
    "admin role",
    "change the role"
   ]
  },
  "permission": {
   "pos": "n",
   "ipa": "/pərˈmɪʃn/",
   "collo": [
    "have permission",
    "give permission",
    "no permission"
   ],
   "fam": [
    "permit"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "access",
     "vi": "quyền truy cập",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈækses/",
     "collo": "have access · give access · no access"
    }
   ]
  },
  "data": {
   "pos": "n",
   "ipa": "/ˈdeɪtə/",
   "collo": [
    "enter data",
    "client data",
    "data is saved"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "information",
     "vi": "thông tin",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˌɪnfərˈmeɪʃn/",
     "diff": "information không đếm được",
     "collo": "more information"
    }
   ]
  },
  "report": {
   "pos": "n, v",
   "ipa": "/rɪˈpɔːrt/",
   "collo": [
    "monthly report",
    "run a report",
    "send a report"
   ],
   "fam": [
    "reporter"
   ]
  },
  "dashboard": {
   "pos": "n",
   "ipa": "/ˈdæʃbɔːrd/",
   "collo": [
    "on the dashboard",
    "main dashboard"
   ]
  },
  "settings": {
   "pos": "n (số nhiều của setting)",
   "ipa": "/ˈsetɪŋz/",
   "collo": [
    "go to Settings",
    "change the settings",
    "default settings"
   ],
   "fam": [
    "set",
    "setting"
   ]
  },
  "status": {
   "pos": "n",
   "ipa": "/ˈsteɪtəs/",
   "collo": [
    "check the status",
    "change the status",
    "status is Paid"
   ]
  },
  "record": {
   "pos": "n, v",
   "ipa": "/ˈrekərd/ (n) · /rɪˈkɔːrd/ (v)",
   "collo": [
    "a client record",
    "create a record",
    "record a payment"
   ],
   "fam": [
    "recording"
   ]
  },
  "log": {
   "pos": "n, v",
   "ipa": "/lɔːɡ/",
   "collo": [
    "check the log",
    "log in",
    "audit log"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "record",
     "vi": "bản ghi, ghi lại",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈrekərd/ (n) · /rɪˈkɔːrd/ (v)",
     "collo": "a client record · create a record · record a payment"
    }
   ]
  },
  "note": {
   "pos": "n, v",
   "ipa": "/noʊt/",
   "collo": [
    "add a note",
    "take notes",
    "a short note"
   ]
  },
  "task": {
   "pos": "n",
   "ipa": "/tæsk/",
   "collo": [
    "a task",
    "daily task",
    "finish a task"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "job",
     "vi": "công việc",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/dʒɑːb/",
     "collo": "my job · new job · good job"
    }
   ]
  },
  "deadline": {
   "pos": "n",
   "ipa": "/ˈdedlaɪn/",
   "collo": [
    "meet the deadline",
    "miss the deadline",
    "tight deadline"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "due date",
     "vi": "ngày đến hạn",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/duː deɪt/",
     "collo": "the due date · before the due date"
    }
   ]
  },
  "meeting": {
   "pos": "n",
   "ipa": "/ˈmiːtɪŋ/",
   "collo": [
    "have a meeting",
    "team meeting",
    "in a meeting"
   ],
   "fam": [
    "meet"
   ]
  },
  "demo": {
   "pos": "n, v",
   "ipa": "/ˈdemoʊ/",
   "collo": [
    "give a demo",
    "product demo",
    "demo day"
   ],
   "fam": [
    "demonstrate"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "presentation",
     "vi": "bài thuyết trình",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˌpriːzenˈteɪʃn/",
     "collo": "give a presentation · prepare a presentation"
    }
   ]
  },
  "client": {
   "pos": "n",
   "ipa": "/ˈklaɪənt/",
   "collo": [
    "new client",
    "client meeting",
    "meet the client"
   ],
   "diff": "client = khách dùng dịch vụ lâu dài · customer = người mua",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "customer",
     "vi": "khách hàng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈkʌstəmər/",
     "diff": "client = khách dùng dịch vụ lâu dài · customer = người mua",
     "collo": "new customer · customer service · happy customer"
    }
   ]
  },
  "team": {
   "pos": "n",
   "ipa": "/tiːm/",
   "collo": [
    "my team",
    "team meeting",
    "on the team"
   ],
   "fam": [
    "teammate",
    "teamwork"
   ]
  },
  "developer": {
   "pos": "n",
   "ipa": "/dɪˈveləpər/",
   "collo": [
    "ask the developer",
    "senior developer"
   ],
   "fam": [
    "develop",
    "development"
   ]
  },
  "tester": {
   "pos": "n",
   "ipa": "/ˈtestər/",
   "collo": [
    "the tester",
    "ask the tester"
   ],
   "fam": [
    "test"
   ]
  },
  "requirement": {
   "pos": "n",
   "ipa": "/rɪˈkwaɪərmənt/",
   "collo": [
    "new requirement",
    "meet the requirements"
   ],
   "fam": [
    "require",
    "required"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "need",
     "vi": "cần",
     "dir": "vi-en",
     "pos": "v, n, modal v",
     "ipa": "/niːd/",
     "collo": "need to · need help · I need"
    }
   ]
  },
  "feedback": {
   "pos": "n",
   "ipa": "/ˈfiːdbæk/",
   "collo": [
    "give feedback",
    "get feedback",
    "good feedback"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "comment",
     "vi": "nhận xét",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈkɑːment/",
     "collo": "leave a comment · any comments?"
    }
   ]
  },
  "question": {
   "pos": "n, v",
   "ipa": "/ˈkwestʃən/",
   "collo": [
    "ask a question",
    "good question",
    "any questions"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "answer",
     "vi": "câu trả lời",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈænsər/",
     "diff": "answer = trả lời câu hỏi · reply = trả lời tin nhắn",
     "collo": "answer a question · the answer is"
    }
   ]
  },
  "answer": {
   "pos": "n, v",
   "ipa": "/ˈænsər/",
   "collo": [
    "answer a question",
    "the answer is"
   ],
   "diff": "answer = trả lời câu hỏi · reply = trả lời tin nhắn",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "reply",
     "vi": "trả lời",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈplaɪ/",
     "diff": "answer = trả lời câu hỏi · reply = trả lời tin nhắn",
     "collo": "reply to an email · quick reply · no reply"
    },
    {
     "kind": "trai-nghia",
     "en": "question",
     "vi": "câu hỏi",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ˈkwestʃən/",
     "collo": "ask a question · good question · any questions"
    },
    {
     "kind": "trai-nghia",
     "en": "ask",
     "vi": "hỏi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/æsk/",
     "collo": "ask a question · ask for help"
    }
   ]
  },
  "option": {
   "pos": "n",
   "ipa": "/ˈɑːpʃn/",
   "collo": [
    "an option",
    "choose an option",
    "another option"
   ],
   "fam": [
    "optional"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "choice",
     "vi": "sự lựa chọn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tʃɔɪs/",
     "collo": "make a choice · good choice"
    }
   ]
  },
  "change": {
   "pos": "v, n",
   "ipa": "/tʃeɪndʒ/",
   "collo": [
    "make a change",
    "change the date",
    "small change"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "update",
     "vi": "cập nhật",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ʌpˈdeɪt/ (v) · /ˈʌpdeɪt/ (n)",
     "collo": "update the status · latest update · send an update"
    }
   ]
  },
  "step": {
   "pos": "n, v",
   "ipa": "/step/",
   "collo": [
    "first step",
    "next step",
    "step by step"
   ]
  },
  "flow": {
   "pos": "v, n",
   "ipa": "/floʊ/",
   "collo": [
    "user flow",
    "the flow",
    "payment flow"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "process",
     "vi": "quy trình",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈprɑːses/",
     "diff": "process = quy trình · flow = luồng trên màn hình",
     "collo": "the process · payment process · process an order"
    }
   ]
  },
  "rule": {
   "pos": "n, v",
   "ipa": "/ruːl/",
   "collo": [
    "a rule",
    "follow the rule",
    "business rule"
   ]
  },
  "example": {
   "pos": "n",
   "ipa": "/ɪɡˈzæmpl/",
   "collo": [
    "for example",
    "give an example",
    "a good example"
   ]
  },
  "problem": {
   "pos": "n",
   "ipa": "/ˈprɑːbləm/",
   "collo": [
    "have a problem",
    "no problem",
    "solve a problem"
   ],
   "diff": "problem = nặng hơn issue",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "issue",
     "vi": "vấn đề",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈɪʃuː/",
     "diff": "problem = nặng hơn issue",
     "collo": "have an issue · small issue · fix the issue"
    },
    {
     "kind": "trai-nghia",
     "en": "solution",
     "vi": "giải pháp",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/səˈluːʃn/",
     "collo": "find a solution · a good solution"
    }
   ]
  },
  "solution": {
   "pos": "n",
   "ipa": "/səˈluːʃn/",
   "collo": [
    "find a solution",
    "a good solution"
   ],
   "fam": [
    "solve"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "answer",
     "vi": "câu trả lời",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈænsər/",
     "diff": "answer = trả lời câu hỏi · reply = trả lời tin nhắn",
     "collo": "answer a question · the answer is"
    },
    {
     "kind": "dong-nghia",
     "en": "fix",
     "vi": "sửa (lỗi)",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/fɪks/",
     "diff": "fix = sửa lỗi · edit = sửa nội dung",
     "collo": "fix a bug · fix the problem · quick fix"
    },
    {
     "kind": "trai-nghia",
     "en": "problem",
     "vi": "vấn đề",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈprɑːbləm/",
     "diff": "problem = nặng hơn issue",
     "collo": "have a problem · no problem · solve a problem"
    }
   ]
  },
  "plan": {
   "pos": "n, v",
   "ipa": "/plæn/",
   "collo": [
    "make a plan",
    "the plan is",
    "plan to"
   ],
   "fam": [
    "planning"
   ]
  },
  "schedule": {
   "pos": "n, v",
   "ipa": "/ˈskedʒuːl/",
   "collo": [
    "on schedule",
    "busy schedule",
    "schedule a meeting"
   ]
  },
  "appointment": {
   "pos": "n",
   "ipa": "/əˈpɔɪntmənt/",
   "collo": [
    "make an appointment",
    "book an appointment",
    "cancel an appointment"
   ],
   "fam": [
    "appoint"
   ],
   "diff": "appointment = lịch hẹn có giờ · meeting = cuộc họp"
  },
  "reschedule": {
   "pos": "v",
   "ipa": "/ˌriːˈskedʒuːl/",
   "collo": [
    "reschedule a meeting",
    "reschedule the appointment"
   ],
   "fam": [
    "schedule"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "move",
     "vi": "chuyển (nhà)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/muːv/",
     "collo": "move to a new house · move the meeting"
    }
   ]
  },
  "reminder": {
   "pos": "n",
   "ipa": "/rɪˈmaɪndər/",
   "collo": [
    "send a reminder",
    "set a reminder",
    "a quick reminder"
   ],
   "fam": [
    "remind"
   ]
  },
  "invoice": {
   "pos": "n, v",
   "ipa": "/ˈɪnvɔɪs/",
   "collo": [
    "create an invoice",
    "send an invoice",
    "pay an invoice"
   ],
   "diff": "invoice = hóa đơn công ty · bill = hóa đơn đời thường"
  },
  "payment": {
   "pos": "n",
   "ipa": "/ˈpeɪmənt/",
   "collo": [
    "make a payment",
    "take a payment",
    "payment method"
   ],
   "fam": [
    "pay"
   ]
  },
  "balance": {
   "pos": "n, v",
   "ipa": "/ˈbæləns/",
   "collo": [
    "check the balance",
    "the balance is"
   ]
  },
  "deposit": {
   "pos": "n, v",
   "ipa": "/dɪˈpɑːzɪt/",
   "collo": [
    "pay a deposit",
    "take a deposit"
   ]
  },
  "refund": {
   "pos": "n, v",
   "ipa": "/ˈriːfʌnd/ (n) · /rɪˈfʌnd/ (v)",
   "collo": [
    "get a refund",
    "give a refund",
    "full refund"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "payment",
     "vi": "khoản thanh toán",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈpeɪmənt/",
     "collo": "make a payment · take a payment · payment method"
    }
   ]
  },
  "cash": {
   "pos": "n",
   "ipa": "/kæʃ/",
   "collo": [
    "pay in cash",
    "cash payment"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "card",
     "vi": "thẻ ngân hàng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/kɑːrd/",
     "collo": "pay by card · credit card"
    }
   ]
  },
  "credit": {
   "pos": "n, v",
   "ipa": "/ˈkredɪt/",
   "collo": [
    "account credit",
    "use the credit"
   ]
  },
  "price": {
   "pos": "n, v",
   "ipa": "/praɪs/",
   "collo": [
    "the price is",
    "price list",
    "low price"
   ],
   "diff": "price = giá bán · cost = chi phí bỏ ra",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cost",
     "vi": "chi phí",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/kɔːst/",
     "diff": "price = giá bán · cost = chi phí bỏ ra",
     "collo": "the cost of · low cost"
    }
   ]
  },
  "total": {
   "pos": "adj, n, v",
   "ipa": "/ˈtoʊtl/",
   "collo": [
    "the total is",
    "in total",
    "total amount"
   ]
  },
  "amount": {
   "pos": "n, v",
   "ipa": "/əˈmaʊnt/",
   "collo": [
    "the amount",
    "a small amount",
    "total amount"
   ],
   "diff": "amount = số lượng không đếm được · number = đếm được"
  },
  "reason": {
   "pos": "n",
   "ipa": "/ˈriːzn/",
   "collo": [
    "the reason is",
    "for this reason",
    "a good reason"
   ],
   "fam": [
    "reasonable"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cause",
     "vi": "nguyên nhân",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/kɔːz/",
     "diff": "cause = gây ra (sự cố) · reason = lý do (giải thích)",
     "collo": "the cause of · root cause · cause a problem"
    }
   ]
  },
  "warning": {
   "pos": "n",
   "ipa": "/ˈwɔːrnɪŋ/",
   "collo": [
    "show a warning",
    "warning message"
   ],
   "fam": [
    "warn"
   ]
  },
  "message": {
   "pos": "n",
   "ipa": "/ˈmesɪdʒ/",
   "collo": [
    "send a message",
    "error message",
    "get a message"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "text",
     "vi": "nhắn",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/tekst/",
     "collo": "text me · send a text"
    }
   ]
  },
  "email": {
   "pos": "n, v",
   "ipa": "/ˈiːmeɪl/",
   "collo": [
    "send an email",
    "reply to an email",
    "by email"
   ]
  },
  "confirm": {
   "pos": "v",
   "ipa": "/kənˈfɜːrm/",
   "collo": [
    "confirm the date",
    "confirm by email",
    "please confirm"
   ],
   "fam": [
    "confirmation"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "check",
     "vi": "kiểm tra",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃek/",
     "diff": "check = xem nhanh · test = chạy thử có kịch bản",
     "collo": "check the data · double-check · check again"
    }
   ]
  },
  "approve": {
   "pos": "v",
   "ipa": "/əˈpruːv/",
   "collo": [
    "approve a request",
    "approve the invoice"
   ],
   "fam": [
    "approval"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "reject",
     "vi": "từ chối",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈdʒekt/",
     "collo": "reject a request · rejected by"
    }
   ]
  },
  "review": {
   "pos": "n, v",
   "ipa": "/rɪˈvjuː/",
   "collo": [
    "review the data",
    "code review",
    "review again"
   ],
   "fam": [
    "reviewer"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "check",
     "vi": "kiểm tra",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃek/",
     "diff": "check = xem nhanh · test = chạy thử có kịch bản",
     "collo": "check the data · double-check · check again"
    }
   ]
  },
  "finish": {
   "pos": "v, n",
   "ipa": "/ˈfɪnɪʃ/",
   "collo": [
    "finish a task",
    "finish work",
    "finish on time"
   ],
   "fam": [
    "finished"
   ],
   "diff": "finish = làm xong · end = kết thúc",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "complete",
     "vi": "hoàn thành",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kəmˈpliːt/",
     "collo": "complete a task · complete the form"
    },
    {
     "kind": "trai-nghia",
     "en": "start",
     "vi": "bắt đầu",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/stɑːrt/",
     "diff": "start = thường dùng hơn begin",
     "collo": "start a meeting · start work · start on Monday"
    }
   ]
  },
  "start": {
   "pos": "v, n",
   "ipa": "/stɑːrt/",
   "collo": [
    "start a meeting",
    "start work",
    "start on Monday"
   ],
   "diff": "start = thường dùng hơn begin",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "finish",
     "vi": "làm xong",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈfɪnɪʃ/",
     "diff": "finish = làm xong · end = kết thúc",
     "collo": "finish a task · finish work · finish on time"
    }
   ]
  },
  "ready": {
   "pos": "adj",
   "ipa": "/ˈredi/",
   "collo": [
    "be ready",
    "get ready",
    "ready for testing"
   ]
  },
  "done": {
   "pos": "adj",
   "ipa": "/dʌn/",
   "collo": [
    "I'm done",
    "get it done",
    "almost done"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "complete",
     "vi": "hoàn thành",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kəmˈpliːt/",
     "collo": "complete a task · complete the form"
    },
    {
     "kind": "trai-nghia",
     "en": "not done yet",
     "vi": "chưa xong",
     "dir": "en-vi",
     "pos": "cụm",
     "collo": "it's not done yet"
    }
   ]
  },
  "late": {
   "pos": "adj, adv",
   "ipa": "/leɪt/",
   "collo": [
    "be late",
    "late payment",
    "too late"
   ],
   "fam": [
    "lately"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "delayed",
     "vi": "chậm trễ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/dɪˈleɪd/",
     "collo": "delayed flight · the release is delayed"
    },
    {
     "kind": "trai-nghia",
     "en": "early",
     "vi": "sớm",
     "dir": "en-vi",
     "pos": "adj, adv",
     "ipa": "/ˈɜːrli/",
     "collo": "early morning · get up early · too early"
    },
    {
     "kind": "trai-nghia",
     "en": "on time",
     "vi": "đúng giờ",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "on time = đúng giờ · in time = kịp lúc",
     "collo": "arrive on time · finish on time"
    }
   ]
  },
  "urgent": {
   "pos": "adj",
   "ipa": "/ˈɜːrdʒənt/",
   "collo": [
    "urgent task",
    "it's urgent",
    "urgent issue"
   ],
   "fam": [
    "urgency"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "important",
     "vi": "quan trọng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɪmˈpɔːrtnt/",
     "collo": "very important · it's important to"
    }
   ]
  },
  "priority": {
   "pos": "n",
   "ipa": "/praɪˈɔːrəti/",
   "collo": [
    "high priority",
    "top priority",
    "low priority"
   ],
   "fam": [
    "prioritize"
   ]
  },
  "sprint": {
   "pos": "n",
   "ipa": "/sprɪnt/",
   "collo": [
    "this sprint",
    "next sprint",
    "sprint planning"
   ]
  },
  "estimate": {
   "pos": "v, n",
   "ipa": "/ˈestɪmət/ (n) · /ˈestɪmeɪt/ (v)",
   "collo": [
    "give an estimate",
    "cost estimate",
    "estimate the time"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "quote",
     "vi": "báo giá",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/kwoʊt/",
     "diff": "quote = báo giá chính thức · estimate = ước tính",
     "collo": "send a quote · price quote"
    }
   ]
  },
  "branch": {
   "pos": "n",
   "ipa": "/bræntʃ/",
   "collo": [
    "main branch",
    "each branch",
    "new branch"
   ]
  },
  "clinic": {
   "pos": "n",
   "ipa": "/ˈklɪnɪk/",
   "collo": [
    "vet clinic",
    "at the clinic",
    "clinic staff"
   ],
   "fam": [
    "clinical"
   ]
  },
  "staff": {
   "pos": "n",
   "ipa": "/stæf/",
   "collo": [
    "clinic staff",
    "staff member",
    "new staff"
   ]
  },
  "owner": {
   "pos": "n",
   "ipa": "/ˈoʊnər/",
   "collo": [
    "pet owner",
    "the owner",
    "business owner"
   ],
   "fam": [
    "own"
   ]
  },
  "pet": {
   "pos": "n",
   "ipa": "/pet/",
   "collo": [
    "pet owner",
    "my pet",
    "pet name"
   ]
  },
  "visit": {
   "pos": "v, n",
   "ipa": "/ˈvɪzɪt/",
   "collo": [
    "a visit",
    "first visit",
    "visit the clinic"
   ],
   "fam": [
    "visitor"
   ]
  },
  "stock": {
   "pos": "n",
   "ipa": "/stɑːk/",
   "collo": [
    "in stock",
    "out of stock",
    "low stock"
   ]
  },
  "order": {
   "pos": "n, v",
   "ipa": "/ˈɔːrdər/",
   "collo": [
    "place an order",
    "new order",
    "in order"
   ]
  },
  "supplier": {
   "pos": "n",
   "ipa": "/səˈplaɪər/",
   "collo": [
    "main supplier",
    "contact the supplier"
   ],
   "fam": [
    "supply"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "customer",
     "vi": "khách hàng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈkʌstəmər/",
     "collo": "new customer · customer service · happy customer"
    }
   ]
  },
  "morning": {
   "pos": "n",
   "ipa": "/ˈmɔːrnɪŋ/",
   "collo": [
    "in the morning",
    "this morning",
    "good morning"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "evening",
     "vi": "buổi tối",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈiːvnɪŋ/",
     "diff": "evening = chiều tối, còn thức · night = đêm, đi ngủ",
     "collo": "in the evening · this evening · good evening"
    }
   ]
  },
  "afternoon": {
   "pos": "n",
   "ipa": "/ˌæftərˈnuːn/",
   "collo": [
    "in the afternoon",
    "this afternoon",
    "good afternoon"
   ]
  },
  "evening": {
   "pos": "n",
   "ipa": "/ˈiːvnɪŋ/",
   "collo": [
    "in the evening",
    "this evening",
    "good evening"
   ],
   "diff": "evening = chiều tối, còn thức · night = đêm, đi ngủ",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "morning",
     "vi": "buổi sáng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmɔːrnɪŋ/",
     "collo": "in the morning · this morning · good morning"
    }
   ]
  },
  "night": {
   "pos": "n",
   "ipa": "/naɪt/",
   "collo": [
    "at night",
    "last night",
    "good night"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "day",
     "vi": "ngày",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/deɪ/",
     "collo": "every day · a long day · day off"
    }
   ]
  },
  "today": {
   "pos": "adv, n",
   "ipa": "/təˈdeɪ/",
   "collo": [
    "today is",
    "later today",
    "today's meeting"
   ]
  },
  "tomorrow": {
   "pos": "adv, n",
   "ipa": "/təˈmɑːroʊ/",
   "collo": [
    "see you tomorrow",
    "tomorrow morning"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "yesterday",
     "vi": "hôm qua",
     "dir": "vi-en",
     "pos": "adv, n",
     "ipa": "/ˈjestərdeɪ/",
     "collo": "yesterday morning · since yesterday"
    }
   ]
  },
  "yesterday": {
   "pos": "adv, n",
   "ipa": "/ˈjestərdeɪ/",
   "collo": [
    "yesterday morning",
    "since yesterday"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "tomorrow",
     "vi": "ngày mai",
     "dir": "vi-en",
     "pos": "adv, n",
     "ipa": "/təˈmɑːroʊ/",
     "collo": "see you tomorrow · tomorrow morning"
    }
   ]
  },
  "week": {
   "pos": "n",
   "ipa": "/wiːk/",
   "collo": [
    "this week",
    "next week",
    "last week"
   ],
   "fam": [
    "weekly"
   ]
  },
  "weekend": {
   "pos": "n",
   "ipa": "/ˈwiːkend/",
   "collo": [
    "on the weekend",
    "this weekend",
    "have a nice weekend"
   ]
  },
  "month": {
   "pos": "n",
   "ipa": "/mʌnθ/",
   "collo": [
    "this month",
    "next month",
    "per month"
   ],
   "fam": [
    "monthly"
   ]
  },
  "year": {
   "pos": "n",
   "ipa": "/jɪr/",
   "collo": [
    "this year",
    "last year",
    "every year"
   ],
   "fam": [
    "yearly"
   ]
  },
  "time": {
   "pos": "n, v",
   "ipa": "/taɪm/",
   "collo": [
    "on time",
    "free time",
    "have time"
   ]
  },
  "hour": {
   "pos": "n",
   "ipa": "/ˈaʊər/",
   "collo": [
    "an hour",
    "two hours",
    "working hours"
   ]
  },
  "minute": {
   "pos": "n, adj",
   "ipa": "/ˈmɪnɪt/",
   "collo": [
    "a few minutes",
    "one minute",
    "wait a minute"
   ]
  },
  "day": {
   "pos": "n",
   "ipa": "/deɪ/",
   "collo": [
    "every day",
    "a long day",
    "day off"
   ],
   "fam": [
    "daily"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "night",
     "vi": "ban đêm",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/naɪt/",
     "collo": "at night · last night · good night"
    }
   ]
  },
  "family": {
   "pos": "n, adj",
   "ipa": "/ˈfæməli/",
   "collo": [
    "my family",
    "family dinner",
    "big family"
   ]
  },
  "friend": {
   "pos": "n",
   "ipa": "/frend/",
   "collo": [
    "my friend",
    "best friend",
    "make friends"
   ],
   "fam": [
    "friendly"
   ]
  },
  "home": {
   "pos": "n, adv, adj",
   "ipa": "/hoʊm/",
   "collo": [
    "at home",
    "go home",
    "work from home"
   ],
   "diff": "home = nơi mình sống · house = căn nhà"
  },
  "office": {
   "pos": "n",
   "ipa": "/ˈɔːfɪs/",
   "collo": [
    "at the office",
    "go to the office"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "home",
     "vi": "nhà",
     "dir": "vi-en",
     "pos": "n, adv, adj",
     "ipa": "/hoʊm/",
     "diff": "home = nơi mình sống · house = căn nhà",
     "collo": "at home · go home · work from home"
    }
   ]
  },
  "coffee": {
   "pos": "n",
   "ipa": "/ˈkɔːfi/",
   "collo": [
    "a cup of coffee",
    "drink coffee",
    "iced coffee"
   ]
  },
  "food": {
   "pos": "n",
   "ipa": "/fuːd/",
   "collo": [
    "good food",
    "street food",
    "Vietnamese food"
   ]
  },
  "breakfast": {
   "pos": "n",
   "ipa": "/ˈbrekfəst/",
   "collo": [
    "have breakfast",
    "eat breakfast"
   ]
  },
  "lunch": {
   "pos": "n",
   "ipa": "/lʌntʃ/",
   "collo": [
    "have lunch",
    "lunch break",
    "after lunch"
   ]
  },
  "dinner": {
   "pos": "n",
   "ipa": "/ˈdɪnər/",
   "collo": [
    "have dinner",
    "family dinner"
   ]
  },
  "water": {
   "pos": "n, v",
   "ipa": "/ˈwɔːtər/",
   "collo": [
    "drink water",
    "a glass of water"
   ]
  },
  "weather": {
   "pos": "n",
   "ipa": "/ˈweðər/",
   "collo": [
    "the weather is",
    "good weather",
    "bad weather"
   ]
  },
  "rain": {
   "pos": "n, v",
   "ipa": "/reɪn/",
   "collo": [
    "heavy rain",
    "in the rain",
    "it rains"
   ],
   "fam": [
    "rainy"
   ]
  },
  "hot": {
   "pos": "adj",
   "ipa": "/hɑːt/",
   "collo": [
    "very hot",
    "hot weather",
    "hot coffee"
   ],
   "fam": [
    "heat"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "warm",
     "vi": "ấm",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/wɔːrm/",
     "collo": "warm weather · warm water"
    },
    {
     "kind": "trai-nghia",
     "en": "cold",
     "vi": "lạnh",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/koʊld/",
     "collo": "very cold · a cold · cold water"
    }
   ]
  },
  "cold": {
   "pos": "adj, n",
   "ipa": "/koʊld/",
   "collo": [
    "very cold",
    "a cold",
    "cold water"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cool",
     "vi": "mát",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kuːl/",
     "collo": "cool weather · that's cool"
    },
    {
     "kind": "dong-nghia",
     "en": "chilly",
     "vi": "se lạnh",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈtʃɪli/",
     "collo": "a chilly morning"
    },
    {
     "kind": "trai-nghia",
     "en": "hot",
     "vi": "nóng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/hɑːt/",
     "collo": "very hot · hot weather · hot coffee"
    }
   ]
  },
  "tired": {
   "pos": "adj",
   "ipa": "/ˈtaɪərd/",
   "collo": [
    "feel tired",
    "tired of",
    "get tired"
   ],
   "fam": [
    "tiredness",
    "tiring"
   ],
   "diff": "tired = mệt · sleepy = buồn ngủ · exhausted = rất mệt",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "sleepy",
     "vi": "buồn ngủ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsliːpi/",
     "diff": "tired = mệt · sleepy = buồn ngủ · exhausted = rất mệt",
     "collo": "feel sleepy · a bit sleepy"
    },
    {
     "kind": "dong-nghia",
     "en": "exhausted",
     "vi": "kiệt sức",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ɪɡˈzɑːstɪd/",
     "diff": "tired = mệt · sleepy = buồn ngủ · exhausted = rất mệt",
     "collo": "feel exhausted · exhausted after work"
    }
   ]
  },
  "busy": {
   "pos": "adj",
   "ipa": "/ˈbɪzi/",
   "collo": [
    "very busy",
    "busy day",
    "busy with"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "free",
     "vi": "rảnh",
     "dir": "vi-en",
     "pos": "adj, adv, v",
     "ipa": "/friː/",
     "collo": "free time · I'm free · free of charge"
    }
   ]
  },
  "free": {
   "pos": "adj, adv, v",
   "ipa": "/friː/",
   "collo": [
    "free time",
    "I'm free",
    "free of charge"
   ],
   "fam": [
    "freedom"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "available",
     "vi": "có sẵn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/əˈveɪləbl/",
     "collo": "available now · not available · available slots"
    },
    {
     "kind": "trai-nghia",
     "en": "busy",
     "vi": "bận",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈbɪzi/",
     "collo": "very busy · busy day · busy with"
    }
   ]
  },
  "happy": {
   "pos": "adj",
   "ipa": "/ˈhæpi/",
   "collo": [
    "feel happy",
    "happy with",
    "happy birthday"
   ],
   "fam": [
    "happiness",
    "happily"
   ],
   "diff": "happy = vui lâu · glad = mừng vì một việc",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cheerful",
     "vi": "vui vẻ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈtʃɪrfl/",
     "collo": "always cheerful"
    },
    {
     "kind": "trai-nghia",
     "en": "sad",
     "vi": "buồn",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/sæd/",
     "collo": "feel sad · a sad story"
    }
   ]
  },
  "sad": {
   "pos": "adj",
   "ipa": "/sæd/",
   "collo": [
    "feel sad",
    "a sad story"
   ],
   "fam": [
    "sadness",
    "sadly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "down",
     "vi": "ngừng chạy",
     "dir": "vi-en",
     "pos": "adv, prep",
     "ipa": "/daʊn/",
     "collo": "the system is down · go down"
    },
    {
     "kind": "trai-nghia",
     "en": "happy",
     "vi": "vui",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈhæpi/",
     "diff": "happy = vui lâu · glad = mừng vì một việc",
     "collo": "feel happy · happy with · happy birthday"
    }
   ]
  },
  "sick": {
   "pos": "adj",
   "ipa": "/sɪk/",
   "collo": [
    "feel sick",
    "be sick",
    "sick leave"
   ],
   "fam": [
    "sickness"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "ill",
     "vi": "ốm",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɪl/",
     "collo": "feel ill"
    },
    {
     "kind": "trai-nghia",
     "en": "healthy",
     "vi": "khỏe",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈhelθi/",
     "collo": "stay healthy · healthy food"
    }
   ]
  },
  "healthy": {
   "pos": "adj",
   "ipa": "/ˈhelθi/",
   "collo": [
    "stay healthy",
    "healthy food"
   ],
   "fam": [
    "health"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sick",
     "vi": "ốm",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/sɪk/",
     "collo": "feel sick · be sick · sick leave"
    }
   ]
  },
  "sleep": {
   "pos": "v, n",
   "ipa": "/sliːp/",
   "collo": [
    "go to sleep",
    "sleep well",
    "get enough sleep"
   ],
   "fam": [
    "sleepy",
    "asleep"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "wake up",
     "vi": "thức dậy",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/weɪk ʌp/",
     "diff": "wake up = mở mắt · get up = ra khỏi giường",
     "collo": "wake up early · wake up at 6"
    }
   ]
  },
  "wake up": {
   "pos": "cụm",
   "ipa": "/weɪk ʌp/",
   "collo": [
    "wake up early",
    "wake up at 6"
   ],
   "diff": "wake up = mở mắt · get up = ra khỏi giường",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "get up",
     "vi": "ngủ dậy",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "wake up = mở mắt · get up = ra khỏi giường",
     "collo": "get up early · get up at 6"
    }
   ]
  },
  "eat": {
   "pos": "v",
   "ipa": "/iːt/",
   "collo": [
    "eat breakfast",
    "eat out",
    "eat healthy"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "have",
     "vi": "có, đã (làm)",
     "dir": "vi-en",
     "pos": "v, auxiliary v"
    }
   ]
  },
  "drink": {
   "pos": "n, v",
   "ipa": "/drɪŋk/",
   "collo": [
    "drink water",
    "drink coffee",
    "a drink"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "have",
     "vi": "có, đã (làm)",
     "dir": "vi-en",
     "pos": "v, auxiliary v"
    }
   ]
  },
  "cook": {
   "pos": "v, n",
   "ipa": "/kʊk/",
   "collo": [
    "cook dinner",
    "cook rice",
    "good cook"
   ],
   "fam": [
    "cooking"
   ]
  },
  "walk": {
   "pos": "v, n",
   "ipa": "/wɔːk/",
   "collo": [
    "go for a walk",
    "walk to work",
    "take a walk"
   ]
  },
  "run": {
   "pos": "v, n",
   "ipa": "/rʌn/",
   "collo": [
    "go for a run",
    "run late",
    "run the app"
   ],
   "fam": [
    "runner",
    "running"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "jog",
     "vi": "chạy bộ",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/dʒɑːɡ/",
     "collo": "go jogging · jog in the park"
    }
   ]
  },
  "drive": {
   "pos": "v, n",
   "ipa": "/draɪv/",
   "collo": [
    "drive to work",
    "drive a car"
   ],
   "fam": [
    "driver"
   ],
   "diff": "drive = lái ô tô · ride = đi xe máy, xe đạp"
  },
  "go": {
   "pos": "v, n",
   "ipa": "/ɡoʊ/",
   "collo": [
    "go to work",
    "go home",
    "go out"
   ],
   "diff": "go = đi xa chỗ người nói · come = đến chỗ người nói",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "come",
     "vi": "đến",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/kʌm/",
     "diff": "go = đi xa chỗ người nói · come = đến chỗ người nói",
     "collo": "come in · come back · come to the office"
    }
   ]
  },
  "come": {
   "pos": "v",
   "ipa": "/kʌm/",
   "collo": [
    "come in",
    "come back",
    "come to the office"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "arrive",
     "vi": "đến nơi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/əˈraɪv/",
     "diff": "arrive at + nơi nhỏ · arrive in + thành phố",
     "collo": "arrive at · arrive in"
    },
    {
     "kind": "trai-nghia",
     "en": "go",
     "vi": "đi",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/ɡoʊ/",
     "diff": "go = đi xa chỗ người nói · come = đến chỗ người nói",
     "collo": "go to work · go home · go out"
    },
    {
     "kind": "trai-nghia",
     "en": "leave",
     "vi": "nghỉ phép",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/liːv/",
     "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
     "collo": "on leave · annual leave · sick leave"
    }
   ]
  },
  "work": {
   "pos": "v, n",
   "ipa": "/wɜːrk/",
   "collo": [
    "go to work",
    "work from home",
    "at work"
   ],
   "fam": [
    "worker"
   ],
   "diff": "work = việc nói chung · job = một công việc",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "job",
     "vi": "công việc",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/dʒɑːb/",
     "diff": "work = việc nói chung · job = một công việc",
     "collo": "my job · new job · good job"
    }
   ]
  },
  "study": {
   "pos": "n, v",
   "ipa": "/ˈstʌdi/",
   "collo": [
    "study English",
    "study hard"
   ],
   "fam": [
    "student"
   ],
   "diff": "study = ngồi học · learn = học được",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "learn",
     "vi": "học (cái mới)",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/lɜːrn/",
     "diff": "study = ngồi học · learn = học được",
     "collo": "learn English · learn new words · learn from"
    }
   ]
  },
  "learn": {
   "pos": "v",
   "ipa": "/lɜːrn/",
   "collo": [
    "learn English",
    "learn new words",
    "learn from"
   ],
   "fam": [
    "learner"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "study",
     "vi": "học",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈstʌdi/",
     "diff": "study = ngồi học · learn = học được",
     "collo": "study English · study hard"
    },
    {
     "kind": "trai-nghia",
     "en": "forget",
     "vi": "quên",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/fərˈɡet/",
     "collo": "forget to · don't forget"
    }
   ]
  },
  "read": {
   "pos": "v",
   "ipa": "/riːd/",
   "collo": [
    "read a book",
    "read an email",
    "read the news"
   ],
   "fam": [
    "reader",
    "reading"
   ]
  },
  "write": {
   "pos": "v",
   "ipa": "/raɪt/",
   "collo": [
    "write an email",
    "write down",
    "write a note"
   ],
   "fam": [
    "writer",
    "writing"
   ]
  },
  "listen": {
   "pos": "v",
   "ipa": "/ˈlɪsn/",
   "collo": [
    "listen to",
    "listen to music",
    "listen carefully"
   ],
   "fam": [
    "listener"
   ],
   "diff": "listen = chú ý nghe · hear = nghe thấy"
  },
  "speak": {
   "pos": "v",
   "ipa": "/spiːk/",
   "collo": [
    "speak English",
    "speak slowly",
    "speak to"
   ],
   "fam": [
    "speaker",
    "speech"
   ],
   "diff": "speak = nói (một ngôn ngữ) · talk = trò chuyện",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "talk",
     "vi": "trò chuyện",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tɔːk/",
     "diff": "speak = nói (một ngôn ngữ) · talk = trò chuyện",
     "collo": "talk to · talk about · have a talk"
    }
   ]
  },
  "talk": {
   "pos": "v, n",
   "ipa": "/tɔːk/",
   "collo": [
    "talk to",
    "talk about",
    "have a talk"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "chat",
     "vi": "tán gẫu",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃæt/",
     "collo": "have a chat · chat with"
    },
    {
     "kind": "dong-nghia",
     "en": "speak",
     "vi": "nói",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/spiːk/",
     "diff": "speak = nói (một ngôn ngữ) · talk = trò chuyện",
     "collo": "speak English · speak slowly · speak to"
    }
   ]
  },
  "call": {
   "pos": "v, n",
   "ipa": "/kɔːl/",
   "collo": [
    "call me",
    "make a call",
    "phone call"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "phone",
     "vi": "điện thoại",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/foʊn/",
     "collo": "on the phone · phone number · mobile phone"
    }
   ]
  },
  "watch": {
   "pos": "v, n",
   "ipa": "/wɑːtʃ/",
   "collo": [
    "watch TV",
    "watch a movie"
   ],
   "diff": "watch = xem lâu, chú ý · see = thấy",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "see",
     "vi": "thấy",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/siː/",
     "diff": "watch = xem lâu, chú ý · see = thấy",
     "collo": "see you · I see · see a doctor"
    }
   ]
  },
  "play": {
   "pos": "v, n",
   "ipa": "/pleɪ/",
   "collo": [
    "play games",
    "play football",
    "play music"
   ],
   "fam": [
    "player"
   ]
  },
  "like": {
   "pos": "prep, v, n",
   "ipa": "/laɪk/",
   "collo": [
    "like doing",
    "would like",
    "I like it"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "enjoy",
     "vi": "tận hưởng",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɪnˈdʒɔɪ/",
     "collo": "enjoy your meal · enjoy doing"
    },
    {
     "kind": "trai-nghia",
     "en": "hate",
     "vi": "ghét",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/heɪt/",
     "collo": "I hate waiting"
    }
   ]
  },
  "love": {
   "pos": "n, v",
   "ipa": "/lʌv/",
   "collo": [
    "love doing",
    "I love it",
    "in love"
   ],
   "fam": [
    "lovely"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "hate",
     "vi": "ghét",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/heɪt/",
     "collo": "I hate waiting"
    }
   ]
  },
  "want": {
   "pos": "v",
   "ipa": "/wɑːnt/",
   "collo": [
    "want to",
    "I want"
   ],
   "diff": "want = muốn · would like = muốn (lịch sự)"
  },
  "need": {
   "pos": "v, n, modal v",
   "ipa": "/niːd/",
   "collo": [
    "need to",
    "need help",
    "I need"
   ]
  },
  "feel": {
   "pos": "v, n",
   "ipa": "/fiːl/",
   "collo": [
    "feel tired",
    "feel better",
    "feel like"
   ],
   "fam": [
    "feeling"
   ]
  },
  "think": {
   "pos": "v",
   "ipa": "/θɪŋk/",
   "collo": [
    "I think",
    "think about",
    "think so"
   ],
   "fam": [
    "thought"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "believe",
     "vi": "tin",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/bɪˈliːv/",
     "collo": "I believe · believe in"
    }
   ]
  },
  "know": {
   "pos": "v",
   "ipa": "/noʊ/",
   "collo": [
    "I know",
    "let me know",
    "get to know"
   ],
   "fam": [
    "knowledge"
   ]
  },
  "understand": {
   "pos": "v",
   "ipa": "/ˌʌndərˈstænd/",
   "collo": [
    "I understand",
    "understand English"
   ],
   "fam": [
    "understanding"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "misunderstand",
     "vi": "hiểu lầm",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˌmɪsʌndərˈstænd/",
     "collo": "sorry, I misunderstood"
    }
   ]
  },
  "remember": {
   "pos": "v",
   "ipa": "/rɪˈmembər/",
   "collo": [
    "remember to",
    "I remember"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "forget",
     "vi": "quên",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/fərˈɡet/",
     "collo": "forget to · don't forget"
    }
   ]
  },
  "forget": {
   "pos": "v",
   "ipa": "/fərˈɡet/",
   "collo": [
    "forget to",
    "don't forget"
   ],
   "fam": [
    "forgetful"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "remember",
     "vi": "nhớ",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈmembər/",
     "collo": "remember to · I remember"
    }
   ]
  },
  "help": {
   "pos": "v, n",
   "ipa": "/help/",
   "collo": [
    "help me",
    "ask for help",
    "need help"
   ],
   "fam": [
    "helpful"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "support",
     "vi": "hỗ trợ",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/səˈpɔːrt/",
     "collo": "contact support · support team · technical support"
    }
   ]
  },
  "try": {
   "pos": "v, n",
   "ipa": "/traɪ/",
   "collo": [
    "try to",
    "try again",
    "give it a try"
   ]
  },
  "buy": {
   "pos": "v",
   "ipa": "/baɪ/",
   "collo": [
    "buy food",
    "buy online"
   ],
   "fam": [
    "buyer"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sell",
     "vi": "bán",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/sel/",
     "collo": "sell online · sell well"
    }
   ]
  },
  "pay": {
   "pos": "v, n",
   "ipa": "/peɪ/",
   "collo": [
    "pay for",
    "pay in cash",
    "pay by card"
   ],
   "fam": [
    "payment"
   ]
  },
  "travel": {
   "pos": "v, n",
   "ipa": "/ˈtrævl/",
   "collo": [
    "travel to",
    "travel abroad",
    "like to travel"
   ],
   "fam": [
    "traveler"
   ],
   "diff": "travel = đi du lịch nói chung · trip = một chuyến"
  },
  "trip": {
   "pos": "n, v",
   "ipa": "/trɪp/",
   "collo": [
    "a trip to",
    "business trip",
    "day trip"
   ]
  },
  "holiday": {
   "pos": "n",
   "ipa": "/ˈhɑːlədeɪ/",
   "collo": [
    "on holiday",
    "public holiday",
    "summer holiday"
   ],
   "diff": "holiday (Anh) = vacation (Mỹ) cho kỳ nghỉ dài",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "vacation",
     "vi": "kỳ nghỉ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/veɪˈkeɪʃn/",
     "diff": "holiday (Anh) = vacation (Mỹ) cho kỳ nghỉ dài",
     "collo": "on vacation · summer vacation"
    }
   ]
  },
  "movie": {
   "pos": "n",
   "ipa": "/ˈmuːvi/",
   "collo": [
    "watch a movie",
    "go to the movies"
   ]
  },
  "music": {
   "pos": "n",
   "ipa": "/ˈmjuːzɪk/",
   "collo": [
    "listen to music",
    "play music"
   ],
   "fam": [
    "musician",
    "musical"
   ]
  },
  "book": {
   "pos": "n, v",
   "ipa": "/bʊk/",
   "collo": [
    "read a book",
    "book an appointment"
   ],
   "fam": [
    "booking"
   ]
  },
  "phone": {
   "pos": "n, v",
   "ipa": "/foʊn/",
   "collo": [
    "on the phone",
    "phone number",
    "mobile phone"
   ]
  },
  "car": {
   "pos": "n",
   "ipa": "/kɑːr/",
   "collo": [
    "by car",
    "drive a car"
   ]
  },
  "bike": {
   "pos": "n",
   "ipa": "/baɪk/",
   "collo": [
    "ride a bike",
    "by bike"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "bicycle",
     "vi": "xe đạp",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈbaɪsɪkl/",
     "collo": "ride a bicycle"
    },
    {
     "kind": "dong-nghia",
     "en": "motorbike",
     "vi": "xe máy",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/ˈmoʊtərbaɪk/",
     "collo": "ride a motorbike · by motorbike"
    }
   ]
  },
  "street": {
   "pos": "n",
   "ipa": "/striːt/",
   "collo": [
    "on the street",
    "street food",
    "main street"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "road",
     "vi": "con đường",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/roʊd/",
     "diff": "road = đường đi giữa nơi này nơi khác · street = phố có nhà",
     "collo": "on the road · main road"
    }
   ]
  },
  "city": {
   "pos": "n",
   "ipa": "/ˈsɪti/",
   "collo": [
    "big city",
    "in the city",
    "city center"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "town",
     "vi": "thị trấn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/taʊn/",
     "collo": "a small town"
    }
   ]
  },
  "country": {
   "pos": "n",
   "ipa": "/ˈkʌntri/",
   "collo": [
    "my country",
    "in the country",
    "countryside"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "city",
     "vi": "thành phố",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsɪti/",
     "collo": "big city · in the city · city center"
    }
   ]
  },
  "money": {
   "pos": "n",
   "ipa": "/ˈmʌni/",
   "collo": [
    "save money",
    "spend money",
    "make money"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cash",
     "vi": "tiền mặt",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/kæʃ/",
     "collo": "pay in cash · cash payment"
    }
   ]
  },
  "job": {
   "pos": "n",
   "ipa": "/dʒɑːb/",
   "collo": [
    "my job",
    "new job",
    "good job"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "work",
     "vi": "làm việc",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/wɜːrk/",
     "diff": "work = việc nói chung · job = một công việc",
     "collo": "go to work · work from home · at work"
    }
   ]
  },
  "life": {
   "pos": "n",
   "ipa": "/laɪf/",
   "collo": [
    "daily life",
    "my life",
    "work-life balance"
   ],
   "fam": [
    "live",
    "alive"
   ]
  },
  "good": {
   "pos": "adj, n",
   "ipa": "/ɡʊd/",
   "collo": [
    "good at",
    "good for",
    "good job"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "great",
     "vi": "tuyệt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɡreɪt/",
     "collo": "great job · sounds great"
    },
    {
     "kind": "trai-nghia",
     "en": "bad",
     "vi": "tệ",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/bæd/",
     "collo": "bad at · not bad · bad news"
    }
   ]
  },
  "bad": {
   "pos": "adj",
   "ipa": "/bæd/",
   "collo": [
    "bad at",
    "not bad",
    "bad news"
   ],
   "fam": [
    "badly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "terrible",
     "vi": "kinh khủng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈterəbl/",
     "collo": "terrible traffic · feel terrible"
    },
    {
     "kind": "trai-nghia",
     "en": "good",
     "vi": "tốt",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/ɡʊd/",
     "collo": "good at · good for · good job"
    }
   ]
  },
  "easy": {
   "pos": "adj",
   "ipa": "/ˈiːzi/",
   "collo": [
    "easy to",
    "very easy",
    "take it easy"
   ],
   "fam": [
    "easily"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "simple",
     "vi": "đơn giản",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsɪmpl/",
     "collo": "simple way · keep it simple"
    },
    {
     "kind": "trai-nghia",
     "en": "difficult",
     "vi": "khó",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈdɪfɪkəlt/",
     "collo": "difficult to · a difficult question"
    }
   ]
  },
  "difficult": {
   "pos": "adj",
   "ipa": "/ˈdɪfɪkəlt/",
   "collo": [
    "difficult to",
    "a difficult question"
   ],
   "fam": [
    "difficulty"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "easy",
     "vi": "dễ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈiːzi/",
     "collo": "easy to · very easy · take it easy"
    }
   ]
  },
  "new": {
   "pos": "adj",
   "ipa": "/nuː/",
   "collo": [
    "new job",
    "new feature",
    "brand new"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "old",
     "vi": "cũ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/oʊld/",
     "collo": "old version · how old"
    }
   ]
  },
  "old": {
   "pos": "adj",
   "ipa": "/oʊld/",
   "collo": [
    "old version",
    "how old"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "new",
     "vi": "mới",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/nuː/",
     "collo": "new job · new feature · brand new"
    },
    {
     "kind": "trai-nghia",
     "en": "young",
     "vi": "trẻ",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/jʌŋ/",
     "collo": "young people · when I was young"
    }
   ]
  },
  "big": {
   "pos": "adj",
   "ipa": "/bɪɡ/",
   "collo": [
    "big city",
    "big problem"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "small",
     "vi": "nhỏ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/smɔːl/",
     "collo": "small change · small issue"
    }
   ]
  },
  "small": {
   "pos": "adj",
   "ipa": "/smɔːl/",
   "collo": [
    "small change",
    "small issue"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "big",
     "vi": "to",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/bɪɡ/",
     "collo": "big city · big problem"
    }
   ]
  },
  "fast": {
   "pos": "adj, adv",
   "ipa": "/fæst/",
   "collo": [
    "very fast",
    "fast internet"
   ],
   "diff": "fast = tốc độ · quick = mất ít thời gian",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "quick",
     "vi": "nhanh",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/kwɪk/",
     "diff": "fast = tốc độ · quick = mất ít thời gian",
     "collo": "quick question · a quick look"
    },
    {
     "kind": "trai-nghia",
     "en": "slow",
     "vi": "chậm",
     "dir": "en-vi",
     "pos": "adj, v",
     "ipa": "/sloʊ/",
     "collo": "very slow · slow down"
    }
   ]
  },
  "slow": {
   "pos": "adj, v",
   "ipa": "/sloʊ/",
   "collo": [
    "very slow",
    "slow down"
   ],
   "fam": [
    "slowly"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "fast",
     "vi": "nhanh",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/fæst/",
     "diff": "fast = tốc độ · quick = mất ít thời gian",
     "collo": "very fast · fast internet"
    },
    {
     "kind": "trai-nghia",
     "en": "quick",
     "vi": "nhanh",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/kwɪk/",
     "collo": "quick question · a quick look"
    }
   ]
  },
  "early": {
   "pos": "adj, adv",
   "ipa": "/ˈɜːrli/",
   "collo": [
    "early morning",
    "get up early",
    "too early"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "late",
     "vi": "trễ",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/leɪt/",
     "collo": "be late · late payment · too late"
    }
   ]
  },
  "often": {
   "pos": "adv",
   "ipa": "/ˈɔːfn/",
   "collo": [
    "very often",
    "how often"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "rarely",
     "vi": "hiếm khi",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈrerli/",
     "collo": "I rarely cook"
    }
   ]
  },
  "usually": {
   "pos": "adv",
   "ipa": "/ˈjuːʒuəli/",
   "collo": [
    "I usually",
    "usually on Monday"
   ],
   "fam": [
    "usual"
   ]
  },
  "sometimes": {
   "pos": "adv",
   "ipa": "/ˈsʌmtaɪmz/",
   "collo": [
    "sometimes I",
    "only sometimes"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "always",
     "vi": "luôn luôn",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈɔːlweɪz/",
     "collo": "always busy · as always"
    },
    {
     "kind": "trai-nghia",
     "en": "never",
     "vi": "không bao giờ",
     "dir": "en-vi",
     "pos": "adv",
     "ipa": "/ˈnevər/",
     "collo": "never late · I've never been"
    }
   ]
  },
  "i": {
   "pos": "pron"
  },
  "you": {
   "pos": "pron"
  },
  "we": {
   "pos": "pron"
  },
  "they": {
   "pos": "pron"
  },
  "it": {
   "pos": "n, pron"
  },
  "this": {
   "pos": "det/pron, adv"
  },
  "that": {
   "pos": "det, pron, conj, adv"
  },
  "these": {
   "pos": "det/pron (số nhiều của this)"
  },
  "those": {
   "pos": "det/pron (số nhiều của that)"
  },
  "my": {
   "pos": "det"
  },
  "your": {
   "pos": "det"
  },
  "our": {
   "pos": "det"
  },
  "the": {
   "pos": "definite article"
  },
  "a": {
   "pos": "indefinite article"
  },
  "and": {
   "pos": "conj"
  },
  "but": {
   "pos": "conj, prep"
  },
  "or": {
   "pos": "conj"
  },
  "so": {
   "pos": "adv, conj"
  },
  "because": {
   "pos": "conj"
  },
  "if": {
   "pos": "conj"
  },
  "when": {
   "pos": "adv, pron, conj"
  },
  "after": {
   "pos": "prep, conj, adv"
  },
  "before": {
   "pos": "prep, conj, adv"
  },
  "then": {
   "pos": "adv"
  },
  "with": {
   "pos": "prep"
  },
  "without": {
   "pos": "prep"
  },
  "for": {
   "pos": "prep"
  },
  "to": {
   "pos": "prep"
  },
  "from": {
   "pos": "prep"
  },
  "in": {
   "pos": "prep, adv"
  },
  "on": {
   "pos": "prep, adv"
  },
  "at": {
   "pos": "prep"
  },
  "by": {
   "pos": "prep, adv"
  },
  "about": {
   "pos": "prep, adv, adj"
  },
  "of": {
   "pos": "prep"
  },
  "can": {
   "pos": "modal v, n"
  },
  "could": {
   "pos": "modal v"
  },
  "will": {
   "pos": "modal v, n"
  },
  "would": {
   "pos": "modal v"
  },
  "should": {
   "pos": "modal v"
  },
  "must": {
   "pos": "modal v"
  },
  "have": {
   "pos": "v, auxiliary v"
  },
  "do": {
   "pos": "v, auxiliary v"
  },
  "be": {
   "pos": "v, auxiliary v"
  },
  "not": {
   "pos": "adv"
  },
  "there": {
   "pos": "adv"
  },
  "here": {
   "pos": "adv"
  },
  "what": {
   "pos": "pron/det"
  },
  "which": {
   "pos": "pron/det"
  },
  "how": {
   "pos": "adv"
  },
  "contract": {
   "pos": "n, v",
   "ipa": "/ˈkɑːntrækt/",
   "collo": [
    "sign a contract",
    "renew the contract",
    "one-year contract"
   ],
   "fam": [
    "contractor"
   ]
  },
  "price list": {
   "pos": "cụm",
   "ipa": "/praɪs lɪst/",
   "collo": [
    "send the price list",
    "new price list"
   ]
  },
  "discount": {
   "pos": "n, v",
   "ipa": "/ˈdɪskaʊnt/",
   "collo": [
    "give a discount",
    "10% discount",
    "get a discount"
   ],
   "fam": [
    "discounted"
   ]
  },
  "trial": {
   "pos": "n",
   "ipa": "/ˈtraɪəl/",
   "collo": [
    "free trial",
    "30-day trial",
    "start a trial"
   ],
   "fam": [
    "try"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "test",
     "vi": "kiểm thử",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/test/",
     "collo": "test a feature · run a test · test case"
    }
   ]
  },
  "support": {
   "pos": "v, n",
   "ipa": "/səˈpɔːrt/",
   "collo": [
    "contact support",
    "support team",
    "technical support"
   ],
   "fam": [
    "supportive"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "help",
     "vi": "giúp",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/help/",
     "collo": "help me · ask for help · need help"
    }
   ]
  },
  "contact": {
   "pos": "n, v",
   "ipa": "/ˈkɑːntækt/",
   "collo": [
    "contact us",
    "contact person",
    "contact details"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "reach",
     "vi": "đạt tới",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/riːtʃ/",
     "collo": "reach a goal · reach me"
    }
   ]
  },
  "account": {
   "pos": "n, v",
   "ipa": "/əˈkaʊnt/",
   "collo": [
    "create an account",
    "log in to your account",
    "user account"
   ]
  },
  "log in": {
   "pos": "cụm",
   "ipa": "/lɔːɡ ɪn/",
   "collo": [
    "log in to the app",
    "can't log in"
   ],
   "fam": [
    "login"
   ],
   "diff": "log in (động từ) · login (danh từ: trang login)",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "log out",
     "vi": "đăng xuất",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "log out of the app"
    }
   ]
  },
  "password": {
   "pos": "n",
   "ipa": "/ˈpæswɜːrd/",
   "collo": [
    "enter your password",
    "forget your password",
    "change the password"
   ]
  },
  "error": {
   "pos": "n",
   "ipa": "/ˈerər/",
   "collo": [
    "error message",
    "get an error",
    "system error"
   ],
   "diff": "error = lỗi máy báo · mistake = người làm sai",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "mistake",
     "vi": "lỗi sai",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/mɪˈsteɪk/",
     "diff": "error = lỗi máy báo · mistake = người làm sai",
     "collo": "make a mistake · by mistake"
    }
   ]
  },
  "screenshot": {
   "pos": "n",
   "ipa": "/ˈskriːnʃɑːt/",
   "collo": [
    "take a screenshot",
    "send me a screenshot"
   ]
  },
  "printer": {
   "pos": "n",
   "ipa": "/ˈprɪntər/",
   "collo": [
    "the printer",
    "printer doesn't work",
    "connect the printer"
   ],
   "fam": [
    "print"
   ]
  },
  "crash": {
   "pos": "n, v",
   "ipa": "/kræʃ/",
   "collo": [
    "the app crashed",
    "system crash"
   ],
   "diff": "crash = sập đột ngột · freeze = đứng hình"
  },
  "backup": {
   "pos": "n",
   "ipa": "/ˈbækʌp/",
   "collo": [
    "make a backup",
    "daily backup",
    "restore from backup"
   ],
   "fam": [
    "back up (v)"
   ],
   "diff": "backup (n) · back up (v)"
  },
  "security": {
   "pos": "n",
   "ipa": "/sɪˈkjʊrəti/",
   "collo": [
    "data security",
    "security reasons",
    "security check"
   ],
   "fam": [
    "secure"
   ]
  },
  "import": {
   "pos": "n, v",
   "ipa": "/ɪmˈpɔːrt/",
   "collo": [
    "import data",
    "import a file",
    "import from Excel"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "upload",
     "vi": "tải lên",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈʌploʊd/ (n) · /ʌpˈloʊd/ (v)",
     "collo": "upload a file · upload a photo"
    },
    {
     "kind": "trai-nghia",
     "en": "export",
     "vi": "xuất (dữ liệu)",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ɪkˈspɔːrt/",
     "collo": "export to Excel · export a report · export data"
    }
   ]
  },
  "export": {
   "pos": "n, v",
   "ipa": "/ɪkˈspɔːrt/",
   "collo": [
    "export to Excel",
    "export a report",
    "export data"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "download",
     "vi": "tải xuống",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈdaʊnloʊd/",
     "collo": "download the report · download the app"
    },
    {
     "kind": "trai-nghia",
     "en": "import",
     "vi": "nhập (dữ liệu)",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ɪmˈpɔːrt/",
     "collo": "import data · import a file · import from Excel"
    }
   ]
  },
  "file": {
   "pos": "n, v",
   "ipa": "/faɪl/",
   "collo": [
    "open a file",
    "save the file",
    "upload a file"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "document",
     "vi": "tài liệu",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈdɑːkjumənt/",
     "collo": "share the document · sign a document"
    }
   ]
  },
  "format": {
   "pos": "n",
   "ipa": "/ˈfɔːrmæt/",
   "collo": [
    "file format",
    "date format",
    "wrong format"
   ]
  },
  "guide": {
   "pos": "n, v",
   "ipa": "/ɡaɪd/",
   "collo": [
    "user guide",
    "step-by-step guide",
    "quick guide"
   ]
  },
  "training": {
   "pos": "n",
   "ipa": "/ˈtreɪnɪŋ/",
   "collo": [
    "training session",
    "staff training",
    "give training"
   ],
   "fam": [
    "train",
    "trainer"
   ]
  },
  "session": {
   "pos": "n",
   "ipa": "/ˈseʃn/",
   "collo": [
    "training session",
    "Q&A session",
    "a short session"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "meeting",
     "vi": "cuộc họp",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmiːtɪŋ/",
     "collo": "have a meeting · team meeting · in a meeting"
    }
   ]
  },
  "slides": {
   "pos": "v, n (số nhiều của slide)",
   "ipa": "/slaɪdz/",
   "collo": [
    "share the slides",
    "first slide",
    "slide deck"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "presentation",
     "vi": "bài thuyết trình",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˌpriːzenˈteɪʃn/",
     "collo": "give a presentation · prepare a presentation"
    }
   ]
  },
  "recording": {
   "pos": "n",
   "ipa": "/rɪˈkɔːrdɪŋ/",
   "collo": [
    "meeting recording",
    "send the recording",
    "watch the recording"
   ],
   "fam": [
    "record"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "video",
     "vi": "video",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈvɪdioʊ/",
     "collo": "watch the video · video call · short video"
    }
   ]
  },
  "video": {
   "pos": "n",
   "ipa": "/ˈvɪdioʊ/",
   "collo": [
    "watch the video",
    "video call",
    "short video"
   ]
  },
  "calendar": {
   "pos": "n",
   "ipa": "/ˈkælɪndər/",
   "collo": [
    "check my calendar",
    "calendar invite",
    "in the calendar"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "schedule",
     "vi": "lịch",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈskedʒuːl/",
     "collo": "on schedule · busy schedule · schedule a meeting"
    }
   ]
  },
  "invite": {
   "pos": "v",
   "ipa": "/ˈɪnvaɪt/ (n) · /ɪnˈvaɪt/ (v)",
   "collo": [
    "send an invite",
    "calendar invite",
    "invite someone to"
   ],
   "fam": [
    "invitation"
   ],
   "diff": "invite (n, nói) · invitation (trang trọng)"
  },
  "conflict": {
   "pos": "n, v",
   "ipa": "/ˈkɑːnflɪkt/",
   "collo": [
    "schedule conflict",
    "have a conflict"
   ]
  },
  "agenda": {
   "pos": "n",
   "ipa": "/əˈdʒendə/",
   "collo": [
    "meeting agenda",
    "on the agenda",
    "send the agenda"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "plan",
     "vi": "kế hoạch",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/plæn/",
     "collo": "make a plan · the plan is · plan to"
    }
   ]
  },
  "ticket": {
   "pos": "n",
   "ipa": "/ˈtɪkɪt/",
   "collo": [
    "create a ticket",
    "close the ticket",
    "support ticket"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "task",
     "vi": "việc cần làm",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tæsk/",
     "collo": "a task · daily task · finish a task"
    }
   ]
  },
  "test case": {
   "pos": "cụm",
   "ipa": "/test keɪs/",
   "collo": [
    "write a test case",
    "test case failed"
   ]
  },
  "user story": {
   "pos": "cụm",
   "ipa": "/ˈjuːzər ˈstɔːri/",
   "collo": [
    "write a user story",
    "in the user story"
   ]
  },
  "scope": {
   "pos": "n",
   "ipa": "/skoʊp/",
   "collo": [
    "in scope",
    "out of scope",
    "project scope"
   ]
  },
  "risk": {
   "pos": "n, v",
   "ipa": "/rɪsk/",
   "collo": [
    "high risk",
    "take a risk",
    "at risk"
   ],
   "fam": [
    "risky"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "danger",
     "vi": "nguy hiểm",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈdeɪndʒər/",
     "collo": "in danger"
    }
   ]
  },
  "blocker": {
   "pos": "n",
   "ipa": "/ˈblɑːkər/",
   "collo": [
    "a blocker",
    "remove the blocker",
    "any blockers"
   ],
   "fam": [
    "block",
    "blocked"
   ]
  },
  "handover": {
   "pos": "n",
   "ipa": "/ˈhændoʊvər/",
   "collo": [
    "do a handover",
    "handover notes"
   ],
   "fam": [
    "hand over (v)"
   ]
  },
  "cover": {
   "pos": "v, n",
   "ipa": "/ˈkʌvər/",
   "collo": [
    "cover for someone",
    "cover the meeting"
   ]
  },
  "leave": {
   "pos": "v, n",
   "ipa": "/liːv/",
   "collo": [
    "on leave",
    "annual leave",
    "sick leave"
   ],
   "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "day off",
     "vi": "ngày nghỉ",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/deɪ ɔːf/",
     "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
     "collo": "take a day off · on my day off"
    }
   ]
  },
  "vaccine": {
   "pos": "n",
   "ipa": "/vækˈsiːn/",
   "collo": [
    "get a vaccine",
    "vaccine record",
    "due for a vaccine"
   ],
   "fam": [
    "vaccinate"
   ]
  },
  "microchip": {
   "pos": "n",
   "ipa": "/ˈmaɪkroʊtʃɪp/",
   "collo": [
    "scan the microchip",
    "microchip number"
   ]
  },
  "cage": {
   "pos": "n",
   "ipa": "/keɪdʒ/",
   "collo": [
    "in the cage",
    "clean the cage"
   ]
  },
  "ward": {
   "pos": "n",
   "ipa": "/wɔːrd/",
   "collo": [
    "in the ward",
    "move to the ward"
   ]
  },
  "admission": {
   "pos": "n",
   "ipa": "/ədˈmɪʃn/",
   "collo": [
    "admission form",
    "on admission"
   ],
   "fam": [
    "admit"
   ]
  },
  "discharge": {
   "pos": "v",
   "ipa": "/dɪsˈtʃɑːrdʒ/ (v) · /ˈdɪstʃɑːrdʒ/ (n)",
   "collo": [
    "discharge the patient",
    "discharge notes",
    "discharge date"
   ]
  },
  "prescription": {
   "pos": "n",
   "ipa": "/prɪˈskrɪpʃn/",
   "collo": [
    "write a prescription",
    "prescription history"
   ],
   "fam": [
    "prescribe"
   ]
  },
  "refill": {
   "pos": "n, v",
   "ipa": "/ˈriːfɪl/ (n) · /ˌriːˈfɪl/ (v)",
   "collo": [
    "ask for a refill",
    "refill the medicine"
   ]
  },
  "dose": {
   "pos": "n",
   "ipa": "/doʊs/",
   "collo": [
    "daily dose",
    "the right dose",
    "one dose"
   ],
   "fam": [
    "dosage"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "amount",
     "vi": "số tiền",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/əˈmaʊnt/",
     "diff": "amount = số lượng không đếm được · number = đếm được",
     "collo": "the amount · a small amount · total amount"
    }
   ]
  },
  "lab": {
   "pos": "n",
   "ipa": "/læb/",
   "collo": [
    "lab test",
    "lab results",
    "send to the lab"
   ]
  },
  "result": {
   "pos": "n, v",
   "ipa": "/rɪˈzʌlt/",
   "collo": [
    "test result",
    "the result is",
    "get the results"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "cause",
     "vi": "nguyên nhân",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/kɔːz/",
     "diff": "cause = gây ra (sự cố) · reason = lý do (giải thích)",
     "collo": "the cause of · root cause · cause a problem"
    }
   ]
  },
  "history": {
   "pos": "n",
   "ipa": "/ˈhɪstri/",
   "collo": [
    "medical history",
    "payment history",
    "order history"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "record",
     "vi": "bản ghi, ghi lại",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈrekərd/ (n) · /rɪˈkɔːrd/ (v)",
     "collo": "a client record · create a record · record a payment"
    }
   ]
  },
  "summary": {
   "pos": "n",
   "ipa": "/ˈsʌməri/",
   "collo": [
    "a short summary",
    "visit summary",
    "in summary"
   ],
   "fam": [
    "summarize"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "overview",
     "vi": "tổng quan",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈoʊvərvjuː/",
     "collo": "a quick overview · give an overview"
    },
    {
     "kind": "trai-nghia",
     "en": "detail",
     "vi": "chi tiết",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ˈdiːteɪl/",
     "collo": "more details · in detail · contact details"
    }
   ]
  },
  "signature": {
   "pos": "n",
   "ipa": "/ˈsɪɡnətʃər/",
   "collo": [
    "add a signature",
    "client signature",
    "sign here"
   ],
   "fam": [
    "sign"
   ]
  },
  "receipt": {
   "pos": "n",
   "ipa": "/rɪˈsiːt/",
   "collo": [
    "print a receipt",
    "email the receipt"
   ],
   "fam": [
    "receive"
   ],
   "diff": "receipt = biên lai sau khi trả · invoice = hóa đơn trước khi trả"
  },
  "statement": {
   "pos": "n",
   "ipa": "/ˈsteɪtmənt/",
   "collo": [
    "monthly statement",
    "account statement"
   ],
   "fam": [
    "state"
   ]
  },
  "revenue": {
   "pos": "n",
   "ipa": "/ˈrevənuː/",
   "collo": [
    "total revenue",
    "monthly revenue",
    "revenue report"
   ],
   "diff": "revenue = doanh thu · profit = lợi nhuận",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "sales",
     "vi": "kinh doanh, doanh số",
     "dir": "vi-en",
     "pos": "n (số nhiều của sale)",
     "ipa": "/seɪlz/",
     "collo": "sales team · sales report · sales are up"
    },
    {
     "kind": "trai-nghia",
     "en": "cost",
     "vi": "chi phí",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/kɔːst/",
     "collo": "the cost of · low cost"
    }
   ]
  },
  "debt": {
   "pos": "n",
   "ipa": "/det/",
   "collo": [
    "pay the debt",
    "in debt",
    "client debt"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "credit",
     "vi": "tiền dư (credit)",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈkredɪt/",
     "collo": "account credit · use the credit"
    }
   ]
  },
  "adjustment": {
   "pos": "n",
   "ipa": "/əˈdʒʌstmənt/",
   "collo": [
    "make an adjustment",
    "price adjustment"
   ],
   "fam": [
    "adjust"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "change",
     "vi": "thay đổi",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃeɪndʒ/",
     "collo": "make a change · change the date · small change"
    }
   ]
  },
  "transfer": {
   "pos": "v, n",
   "ipa": "/ˈtrænsfɜːr/ (n) · /trænsˈfɜːr/ (v)",
   "collo": [
    "bank transfer",
    "transfer money",
    "transfer a pet"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "move",
     "vi": "chuyển (nhà)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/muːv/",
     "collo": "move to a new house · move the meeting"
    }
   ]
  },
  "bank": {
   "pos": "n",
   "ipa": "/bæŋk/",
   "collo": [
    "bank account",
    "bank transfer",
    "at the bank"
   ],
   "fam": [
    "banking"
   ]
  },
  "budget": {
   "pos": "n",
   "ipa": "/ˈbʌdʒɪt/",
   "collo": [
    "on budget",
    "over budget",
    "small budget"
   ]
  },
  "sales": {
   "pos": "n (số nhiều của sale)",
   "ipa": "/seɪlz/",
   "collo": [
    "sales team",
    "sales report",
    "sales are up"
   ],
   "fam": [
    "sell",
    "sale"
   ]
  },
  "manager": {
   "pos": "n",
   "ipa": "/ˈmænɪdʒər/",
   "collo": [
    "clinic manager",
    "project manager",
    "ask the manager"
   ],
   "fam": [
    "manage"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "boss",
     "vi": "sếp",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/bɔːs/",
     "collo": "my boss"
    },
    {
     "kind": "trai-nghia",
     "en": "staff",
     "vi": "nhân viên",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/stæf/",
     "collo": "clinic staff · staff member · new staff"
    }
   ]
  },
  "receptionist": {
   "pos": "n",
   "ipa": "/rɪˈsepʃənɪst/",
   "collo": [
    "the receptionist",
    "ask the receptionist"
   ],
   "fam": [
    "reception"
   ]
  },
  "nurse": {
   "pos": "n",
   "ipa": "/nɜːrs/",
   "collo": [
    "vet nurse",
    "the nurse"
   ],
   "fam": [
    "nursing"
   ]
  },
  "vet": {
   "pos": "n",
   "ipa": "/vet/",
   "collo": [
    "see the vet",
    "vet clinic"
   ]
  },
  "customer": {
   "pos": "n",
   "ipa": "/ˈkʌstəmər/",
   "collo": [
    "new customer",
    "customer service",
    "happy customer"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "client",
     "vi": "khách hàng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈklaɪənt/",
     "diff": "client = khách dùng dịch vụ lâu dài · customer = người mua",
     "collo": "new client · client meeting · meet the client"
    }
   ]
  },
  "workaround": {
   "pos": "n",
   "ipa": "/ˈwɜːrkəraʊnd/",
   "collo": [
    "a quick workaround",
    "use a workaround"
   ]
  },
  "deploy": {
   "pos": "v",
   "ipa": "/dɪˈplɔɪ/",
   "collo": [
    "deploy a fix",
    "deploy to production"
   ],
   "fam": [
    "deployment"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "release",
     "vi": "bản phát hành",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈliːs/",
     "collo": "new release · release date · release notes"
    }
   ]
  },
  "server": {
   "pos": "n",
   "ipa": "/ˈsɜːrvər/",
   "collo": [
    "the server",
    "server is down",
    "main server"
   ],
   "fam": [
    "serve"
   ]
  },
  "reply": {
   "pos": "v, n",
   "ipa": "/rɪˈplaɪ/",
   "collo": [
    "reply to an email",
    "quick reply",
    "no reply"
   ],
   "diff": "reply = trả lời tin nhắn · answer = trả lời câu hỏi",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "answer",
     "vi": "câu trả lời",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈænsər/",
     "diff": "reply = trả lời tin nhắn · answer = trả lời câu hỏi",
     "collo": "answer a question · the answer is"
    }
   ]
  },
  "request": {
   "pos": "n, v",
   "ipa": "/rɪˈkwest/",
   "collo": [
    "send a request",
    "feature request",
    "on request"
   ],
   "diff": "request = trang trọng hơn ask",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "ask",
     "vi": "hỏi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/æsk/",
     "diff": "request = trang trọng hơn ask",
     "collo": "ask a question · ask for help"
    }
   ]
  },
  "on track": {
   "pos": "cụm",
   "ipa": "/ɑːn træk/",
   "collo": [
    "be on track",
    "keep on track"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "on schedule",
     "vi": "đúng lịch",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ɑːn ˈskedʒuːl/",
     "collo": "we're on schedule · keep on schedule"
    },
    {
     "kind": "trai-nghia",
     "en": "behind schedule",
     "vi": "chậm tiến độ",
     "dir": "en-vi",
     "pos": "cụm",
     "ipa": "/bɪˈhaɪnd ˈskedʒuːl/",
     "collo": "a bit behind schedule · fall behind schedule"
    }
   ]
  },
  "delay": {
   "pos": "v, n",
   "ipa": "/dɪˈleɪ/",
   "collo": [
    "a short delay",
    "delay the release",
    "without delay"
   ],
   "fam": [
    "delayed"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "on time",
     "vi": "đúng giờ",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "on time = đúng giờ · in time = kịp lúc",
     "collo": "arrive on time · finish on time"
    }
   ]
  },
  "progress": {
   "pos": "n, v",
   "ipa": "/ˈprɑːɡres/",
   "collo": [
    "make progress",
    "in progress",
    "progress update"
   ]
  },
  "goal": {
   "pos": "n",
   "ipa": "/ɡoʊl/",
   "collo": [
    "main goal",
    "reach a goal",
    "set a goal"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "target",
     "vi": "chỉ tiêu",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈtɑːrɡɪt/",
     "collo": "sales target · reach the target"
    }
   ]
  },
  "decision": {
   "pos": "n",
   "ipa": "/dɪˈsɪʒn/",
   "collo": [
    "make a decision",
    "final decision"
   ],
   "fam": [
    "decide"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "choice",
     "vi": "sự lựa chọn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tʃɔɪs/",
     "collo": "make a choice · good choice"
    }
   ]
  },
  "agree": {
   "pos": "v",
   "ipa": "/əˈɡriː/",
   "collo": [
    "I agree",
    "agree with",
    "agree to"
   ],
   "fam": [
    "agreement"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "disagree",
     "vi": "không đồng ý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˌdɪsəˈɡriː/",
     "collo": "I disagree · disagree with"
    }
   ]
  },
  "disagree": {
   "pos": "v",
   "ipa": "/ˌdɪsəˈɡriː/",
   "collo": [
    "I disagree",
    "disagree with"
   ],
   "fam": [
    "disagreement"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "agree",
     "vi": "đồng ý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/əˈɡriː/",
     "collo": "I agree · agree with · agree to"
    }
   ]
  },
  "suggest": {
   "pos": "v",
   "ipa": "/səˈdʒest/",
   "collo": [
    "I suggest",
    "suggest that",
    "suggest an idea"
   ],
   "fam": [
    "suggestion"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "recommend",
     "vi": "gợi ý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˌrekəˈmend/",
     "collo": "I recommend · highly recommend"
    }
   ]
  },
  "explain": {
   "pos": "v",
   "ipa": "/ɪkˈspleɪn/",
   "collo": [
    "explain the flow",
    "let me explain",
    "explain why"
   ],
   "fam": [
    "explanation"
   ]
  },
  "repeat": {
   "pos": "v, n",
   "ipa": "/rɪˈpiːt/",
   "collo": [
    "repeat that",
    "repeat the question"
   ],
   "fam": [
    "repetition"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "say again",
     "vi": "nói lại",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "could you say that again?"
    }
   ]
  },
  "clarify": {
   "pos": "v",
   "ipa": "/ˈklærəfaɪ/",
   "collo": [
    "clarify the requirement",
    "let me clarify"
   ],
   "fam": [
    "clarification",
    "clear"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "explain",
     "vi": "giải thích",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɪkˈspleɪn/",
     "collo": "explain the flow · let me explain · explain why"
    }
   ]
  },
  "hometown": {
   "pos": "n",
   "ipa": "/ˈhoʊmtaʊn/",
   "collo": [
    "my hometown",
    "go back to my hometown"
   ]
  },
  "apartment": {
   "pos": "n",
   "ipa": "/əˈpɑːrtmənt/",
   "collo": [
    "live in an apartment",
    "small apartment"
   ]
  },
  "neighbor": {
   "pos": "n",
   "ipa": "/ˈneɪbər/",
   "collo": [
    "my neighbor",
    "next-door neighbor"
   ],
   "fam": [
    "neighborhood"
   ]
  },
  "traffic": {
   "pos": "n",
   "ipa": "/ˈtræfɪk/",
   "collo": [
    "heavy traffic",
    "stuck in traffic",
    "traffic jam"
   ]
  },
  "bus": {
   "pos": "n",
   "ipa": "/bʌs/",
   "collo": [
    "take the bus",
    "by bus",
    "bus stop"
   ]
  },
  "motorbike": {
   "pos": "n",
   "ipa": "/ˈmoʊtərbaɪk/",
   "collo": [
    "ride a motorbike",
    "by motorbike"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "bike",
     "vi": "xe đạp, xe máy",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/baɪk/",
     "collo": "ride a bike · by bike"
    }
   ]
  },
  "airport": {
   "pos": "n",
   "ipa": "/ˈerpɔːrt/",
   "collo": [
    "at the airport",
    "go to the airport"
   ]
  },
  "hotel": {
   "pos": "n",
   "ipa": "/hoʊˈtel/",
   "collo": [
    "stay at a hotel",
    "book a hotel"
   ]
  },
  "beach": {
   "pos": "n",
   "ipa": "/biːtʃ/",
   "collo": [
    "go to the beach",
    "on the beach"
   ]
  },
  "mountain": {
   "pos": "n",
   "ipa": "/ˈmaʊntn/",
   "collo": [
    "climb a mountain",
    "in the mountains"
   ]
  },
  "river": {
   "pos": "n",
   "ipa": "/ˈrɪvər/",
   "collo": [
    "along the river",
    "by the river"
   ]
  },
  "park": {
   "pos": "n, v",
   "ipa": "/pɑːrk/",
   "collo": [
    "in the park",
    "go to the park"
   ]
  },
  "market": {
   "pos": "n, v",
   "ipa": "/ˈmɑːrkɪt/",
   "collo": [
    "go to the market",
    "local market",
    "night market"
   ]
  },
  "supermarket": {
   "pos": "n",
   "ipa": "/ˈsuːpərmɑːrkɪt/",
   "collo": [
    "at the supermarket",
    "go to the supermarket"
   ]
  },
  "restaurant": {
   "pos": "n",
   "ipa": "/ˈrestərɑːnt/",
   "collo": [
    "go to a restaurant",
    "good restaurant"
   ]
  },
  "menu": {
   "pos": "n",
   "ipa": "/ˈmenjuː/",
   "collo": [
    "look at the menu",
    "on the menu"
   ]
  },
  "dish": {
   "pos": "n",
   "ipa": "/dɪʃ/",
   "collo": [
    "my favorite dish",
    "main dish",
    "wash the dishes"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "food",
     "vi": "đồ ăn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/fuːd/",
     "collo": "good food · street food · Vietnamese food"
    }
   ]
  },
  "rice": {
   "pos": "n",
   "ipa": "/raɪs/",
   "collo": [
    "a bowl of rice",
    "fried rice",
    "cook rice"
   ]
  },
  "soup": {
   "pos": "n",
   "ipa": "/suːp/",
   "collo": [
    "hot soup",
    "chicken soup"
   ]
  },
  "chicken": {
   "pos": "n",
   "ipa": "/ˈtʃɪkɪn/",
   "collo": [
    "fried chicken",
    "chicken rice"
   ]
  },
  "pork": {
   "pos": "n",
   "ipa": "/pɔːrk/",
   "collo": [
    "grilled pork",
    "pork and rice"
   ]
  },
  "fish": {
   "pos": "n, v",
   "ipa": "/fɪʃ/",
   "collo": [
    "fresh fish",
    "eat fish"
   ]
  },
  "vegetable": {
   "pos": "n",
   "ipa": "/ˈvedʒtəbl/",
   "collo": [
    "eat vegetables",
    "fresh vegetables"
   ]
  },
  "fruit": {
   "pos": "n",
   "ipa": "/fruːt/",
   "collo": [
    "fresh fruit",
    "eat fruit"
   ]
  },
  "dessert": {
   "pos": "n",
   "ipa": "/dɪˈzɜːrt/",
   "collo": [
    "for dessert",
    "sweet dessert"
   ]
  },
  "sugar": {
   "pos": "n",
   "ipa": "/ˈʃʊɡər/",
   "collo": [
    "no sugar",
    "less sugar"
   ],
   "fam": [
    "sugary"
   ]
  },
  "tea": {
   "pos": "n",
   "ipa": "/tiː/",
   "collo": [
    "a cup of tea",
    "green tea",
    "iced tea"
   ]
  },
  "juice": {
   "pos": "n",
   "ipa": "/dʒuːs/",
   "collo": [
    "orange juice",
    "fresh juice"
   ]
  },
  "milk": {
   "pos": "n",
   "ipa": "/mɪlk/",
   "collo": [
    "coffee with milk",
    "a glass of milk"
   ]
  },
  "birthday": {
   "pos": "n",
   "ipa": "/ˈbɜːrθdeɪ/",
   "collo": [
    "happy birthday",
    "birthday party"
   ]
  },
  "party": {
   "pos": "n",
   "ipa": "/ˈpɑːrti/",
   "collo": [
    "have a party",
    "birthday party",
    "go to a party"
   ]
  },
  "gift": {
   "pos": "n",
   "ipa": "/ɡɪft/",
   "collo": [
    "give a gift",
    "birthday gift"
   ],
   "diff": "gift = present (cùng nghĩa, gift trang trọng hơn)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "present",
     "vi": "trình bày",
     "dir": "vi-en",
     "pos": "adj, n, v",
     "ipa": "/prɪˈzent/",
     "diff": "gift = present (cùng nghĩa, gift trang trọng hơn)",
     "collo": "present the demo · present the results"
    }
   ]
  },
  "wedding": {
   "pos": "n",
   "ipa": "/ˈwedɪŋ/",
   "collo": [
    "go to a wedding",
    "wedding party"
   ],
   "fam": [
    "wed"
   ]
  },
  "festival": {
   "pos": "n",
   "ipa": "/ˈfestɪvl/",
   "collo": [
    "music festival",
    "Tet festival"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "holiday",
     "vi": "kỳ nghỉ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈhɑːlədeɪ/",
     "diff": "holiday (Anh) = vacation (Mỹ) cho kỳ nghỉ dài",
     "collo": "on holiday · public holiday · summer holiday"
    }
   ]
  },
  "brother": {
   "pos": "n",
   "ipa": "/ˈbrʌðər/",
   "collo": [
    "older brother",
    "younger brother"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sister",
     "vi": "chị/em gái",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsɪstər/",
     "collo": "older sister · younger sister"
    }
   ]
  },
  "sister": {
   "pos": "n",
   "ipa": "/ˈsɪstər/",
   "collo": [
    "older sister",
    "younger sister"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "brother",
     "vi": "anh/em trai",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈbrʌðər/",
     "collo": "older brother · younger brother"
    }
   ]
  },
  "parent": {
   "pos": "n",
   "ipa": "/ˈperənt/",
   "collo": [
    "my parents",
    "live with my parents"
   ],
   "fam": [
    "parenting"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "child",
     "vi": "con, trẻ em",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tʃaɪld/",
     "diff": "child = trang trọng · kid = thân mật",
     "collo": "a child · two children · as a child"
    }
   ]
  },
  "child": {
   "pos": "n",
   "ipa": "/tʃaɪld/",
   "collo": [
    "a child",
    "two children",
    "as a child"
   ],
   "fam": [
    "childhood"
   ],
   "diff": "child = trang trọng · kid = thân mật",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "adult",
     "vi": "người lớn",
     "dir": "vi-en",
     "pos": "n, adj",
     "ipa": "/əˈdʌlt/",
     "collo": "for adults"
    },
    {
     "kind": "trai-nghia",
     "en": "parent",
     "vi": "bố/mẹ",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/ˈperənt/",
     "collo": "my parents · live with my parents"
    }
   ]
  },
  "cousin": {
   "pos": "n",
   "ipa": "/ˈkʌzn/",
   "collo": [
    "my cousin",
    "visit my cousin"
   ]
  },
  "hobby": {
   "pos": "n",
   "ipa": "/ˈhɑːbi/",
   "collo": [
    "my hobby",
    "have a hobby"
   ]
  },
  "sport": {
   "pos": "n",
   "ipa": "/spɔːrt/",
   "collo": [
    "play sports",
    "favorite sport"
   ],
   "fam": [
    "sporty"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "exercise",
     "vi": "tập thể dục",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈeksərsaɪz/",
     "collo": "do exercise · exercise every day"
    }
   ]
  },
  "swimming": {
   "pos": "n",
   "ipa": "/ˈswɪmɪŋ/",
   "collo": [
    "go swimming",
    "swimming pool"
   ],
   "fam": [
    "swim"
   ]
  },
  "gym": {
   "pos": "n",
   "ipa": "/dʒɪm/",
   "collo": [
    "go to the gym",
    "at the gym"
   ]
  },
  "song": {
   "pos": "n",
   "ipa": "/sɔːŋ/",
   "collo": [
    "sing a song",
    "favorite song"
   ],
   "fam": [
    "sing"
   ]
  },
  "photo": {
   "pos": "n",
   "ipa": "/ˈfoʊtoʊ/",
   "collo": [
    "take a photo",
    "in the photo"
   ],
   "fam": [
    "photographer"
   ]
  },
  "clothes": {
   "pos": "n",
   "ipa": "/kloʊz/",
   "collo": [
    "wear clothes",
    "buy new clothes"
   ],
   "fam": [
    "clothing"
   ]
  },
  "shoes": {
   "pos": "n (số nhiều của shoe)",
   "ipa": "/ʃuːz/",
   "collo": [
    "a pair of shoes",
    "new shoes"
   ]
  },
  "season": {
   "pos": "n",
   "ipa": "/ˈsiːzn/",
   "collo": [
    "rainy season",
    "dry season",
    "favorite season"
   ]
  },
  "summer": {
   "pos": "n",
   "ipa": "/ˈsʌmər/",
   "collo": [
    "in summer",
    "this summer",
    "summer vacation"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "winter",
     "vi": "mùa đông",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈwɪntər/",
     "collo": "in winter · cold winter"
    }
   ]
  },
  "winter": {
   "pos": "n",
   "ipa": "/ˈwɪntər/",
   "collo": [
    "in winter",
    "cold winter"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "summer",
     "vi": "mùa hè",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsʌmər/",
     "collo": "in summer · this summer · summer vacation"
    }
   ]
  },
  "sunny": {
   "pos": "adj",
   "ipa": "/ˈsʌni/",
   "collo": [
    "a sunny day",
    "sunny weather"
   ],
   "fam": [
    "sun"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "bright",
     "vi": "sáng sủa",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/braɪt/",
     "collo": "bright room · bright color"
    },
    {
     "kind": "trai-nghia",
     "en": "cloudy",
     "vi": "nhiều mây",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈklaʊdi/",
     "collo": "a cloudy day · cloudy sky"
    }
   ]
  },
  "cloudy": {
   "pos": "adj",
   "ipa": "/ˈklaʊdi/",
   "collo": [
    "a cloudy day",
    "cloudy sky"
   ],
   "fam": [
    "cloud"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sunny",
     "vi": "nắng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsʌni/",
     "collo": "a sunny day · sunny weather"
    }
   ]
  },
  "quiet": {
   "pos": "adj",
   "ipa": "/ˈkwaɪət/",
   "collo": [
    "a quiet place",
    "keep quiet"
   ],
   "fam": [
    "quietly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "peaceful",
     "vi": "yên bình",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈpiːsfl/",
     "collo": "a peaceful place"
    },
    {
     "kind": "dong-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "en-vi",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    },
    {
     "kind": "trai-nghia",
     "en": "noisy",
     "vi": "ồn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈnɔɪzi/",
     "collo": "very noisy · noisy street"
    }
   ]
  },
  "noisy": {
   "pos": "adj",
   "ipa": "/ˈnɔɪzi/",
   "collo": [
    "very noisy",
    "noisy street"
   ],
   "fam": [
    "noise"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "quiet",
     "vi": "yên tĩnh",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈkwaɪət/",
     "collo": "a quiet place · keep quiet"
    }
   ]
  },
  "crowded": {
   "pos": "adj",
   "ipa": "/ˈkraʊdɪd/",
   "collo": [
    "very crowded",
    "crowded street"
   ],
   "fam": [
    "crowd"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "busy",
     "vi": "bận",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈbɪzi/",
     "collo": "very busy · busy day · busy with"
    },
    {
     "kind": "dong-nghia",
     "en": "full",
     "vi": "no",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/fʊl/",
     "collo": "I'm full · full of"
    },
    {
     "kind": "trai-nghia",
     "en": "empty",
     "vi": "trống",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/ˈempti/",
     "collo": "empty field · empty list"
    }
   ]
  },
  "clean": {
   "pos": "adj, v",
   "ipa": "/kliːn/",
   "collo": [
    "keep it clean",
    "clean the house"
   ],
   "fam": [
    "cleaner"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "dirty",
     "vi": "bẩn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdɜːrti/",
     "collo": "dirty clothes"
    }
   ]
  },
  "cheap": {
   "pos": "adj, adv",
   "ipa": "/tʃiːp/",
   "collo": [
    "very cheap",
    "cheap price"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "expensive",
     "vi": "đắt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɪkˈspensɪv/",
     "collo": "too expensive · expensive restaurant"
    }
   ]
  },
  "expensive": {
   "pos": "adj",
   "ipa": "/ɪkˈspensɪv/",
   "collo": [
    "too expensive",
    "expensive restaurant"
   ],
   "fam": [
    "expense"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "cheap",
     "vi": "rẻ",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/tʃiːp/",
     "collo": "very cheap · cheap price"
    }
   ]
  },
  "beautiful": {
   "pos": "adj",
   "ipa": "/ˈbjuːtɪfl/",
   "collo": [
    "beautiful view",
    "beautiful city"
   ],
   "fam": [
    "beauty"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "ugly",
     "vi": "xấu",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈʌɡli/",
     "collo": "really ugly"
    }
   ]
  },
  "interesting": {
   "pos": "adj",
   "ipa": "/ˈɪntrəstɪŋ/",
   "collo": [
    "very interesting",
    "interesting idea"
   ],
   "fam": [
    "interest",
    "interested"
   ],
   "diff": "interesting = điều gì thú vị · interested = mình thấy thích",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "boring",
     "vi": "chán",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈbɔːrɪŋ/",
     "diff": "boring = việc gì đó chán · bored = mình thấy chán",
     "collo": "very boring · a boring job"
    }
   ]
  },
  "boring": {
   "pos": "adj",
   "ipa": "/ˈbɔːrɪŋ/",
   "collo": [
    "very boring",
    "a boring job"
   ],
   "fam": [
    "bore",
    "bored"
   ],
   "diff": "boring = việc gì đó chán · bored = mình thấy chán",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "interesting",
     "vi": "thú vị",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈɪntrəstɪŋ/",
     "diff": "interesting = điều gì thú vị · interested = mình thấy thích",
     "collo": "very interesting · interesting idea"
    }
   ]
  },
  "funny": {
   "pos": "adj",
   "ipa": "/ˈfʌni/",
   "collo": [
    "a funny story",
    "very funny"
   ],
   "fam": [
    "fun"
   ],
   "diff": "funny = buồn cười · fun = vui",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "serious",
     "vi": "nghiêm túc",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsɪriəs/",
     "collo": "serious problem · are you serious?"
    }
   ]
  },
  "kind": {
   "pos": "n, adj",
   "ipa": "/kaɪnd/",
   "collo": [
    "very kind",
    "kind of you"
   ],
   "fam": [
    "kindness"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "friendly",
     "vi": "thân thiện",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈfrendli/",
     "collo": "very friendly · friendly staff"
    }
   ]
  },
  "polite": {
   "pos": "adj",
   "ipa": "/pəˈlaɪt/",
   "collo": [
    "be polite",
    "polite way"
   ],
   "fam": [
    "politely"
   ]
  },
  "friendly": {
   "pos": "adj",
   "ipa": "/ˈfrendli/",
   "collo": [
    "very friendly",
    "friendly staff"
   ],
   "fam": [
    "friend"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "kind",
     "vi": "tốt bụng",
     "dir": "vi-en",
     "pos": "n, adj",
     "ipa": "/kaɪnd/",
     "collo": "very kind · kind of you"
    }
   ]
  },
  "habit": {
   "pos": "n",
   "ipa": "/ˈhæbɪt/",
   "collo": [
    "good habit",
    "bad habit",
    "daily habit"
   ],
   "diff": "habit = thói quen một việc · routine = chuỗi việc mỗi ngày",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "routine",
     "vi": "thói quen hằng ngày",
     "dir": "vi-en",
     "pos": "n, adj",
     "ipa": "/ruːˈtiːn/",
     "diff": "habit = thói quen một việc · routine = chuỗi việc mỗi ngày",
     "collo": "daily routine · morning routine"
    }
   ]
  },
  "relax": {
   "pos": "v",
   "ipa": "/rɪˈlæks/",
   "collo": [
    "relax at home",
    "try to relax"
   ],
   "fam": [
    "relaxing",
    "relaxed"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "rest",
     "vi": "nghỉ",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/rest/",
     "collo": "take a rest · rest at home"
    }
   ]
  },
  "enjoy": {
   "pos": "v",
   "ipa": "/ɪnˈdʒɔɪ/",
   "collo": [
    "enjoy your meal",
    "enjoy doing"
   ],
   "fam": [
    "enjoyable"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "like",
     "vi": "thích",
     "dir": "vi-en",
     "pos": "prep, v, n",
     "ipa": "/laɪk/",
     "collo": "like doing · would like · I like it"
    }
   ]
  },
  "stay": {
   "pos": "v, n",
   "ipa": "/steɪ/",
   "collo": [
    "stay at home",
    "stay in a hotel",
    "stay late"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "leave",
     "vi": "nghỉ phép",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/liːv/",
     "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
     "collo": "on leave · annual leave · sick leave"
    }
   ]
  },
  "move": {
   "pos": "v, n",
   "ipa": "/muːv/",
   "collo": [
    "move to a new house",
    "move the meeting"
   ],
   "fam": [
    "movement"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "stay",
     "vi": "ở lại",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/steɪ/",
     "collo": "stay at home · stay in a hotel · stay late"
    }
   ]
  },
  "celebrate": {
   "pos": "v",
   "ipa": "/ˈselɪbreɪt/",
   "collo": [
    "celebrate a birthday",
    "celebrate Tet"
   ],
   "fam": [
    "celebration"
   ]
  },
  "prefer": {
   "pos": "v",
   "ipa": "/prɪˈfɜːr/",
   "collo": [
    "I prefer",
    "prefer A to B"
   ],
   "fam": [
    "preference"
   ]
  },
  "went": {
   "pos": "v (quá khứ của go)"
  },
  "came": {
   "pos": "v (quá khứ của come)"
  },
  "had": {
   "pos": "v (quá khứ của have)"
  },
  "did": {
   "pos": "v (quá khứ của do)"
  },
  "made": {
   "pos": "v (quá khứ của make)"
  },
  "got": {
   "pos": "v (quá khứ của get)"
  },
  "took": {
   "pos": "v (quá khứ của take)"
  },
  "saw": {
   "pos": "v (quá khứ của see)"
  },
  "said": {
   "pos": "v (quá khứ của say)"
  },
  "told": {
   "pos": "v (quá khứ của tell)"
  },
  "gave": {
   "pos": "v (quá khứ của give)"
  },
  "found": {
   "pos": "v"
  },
  "thought": {
   "pos": "n"
  },
  "knew": {
   "pos": "v (quá khứ của know)"
  },
  "bought": {
   "pos": "v (quá khứ của buy)"
  },
  "brought": {
   "pos": "v (quá khứ của bring)"
  },
  "sent": {
   "pos": "v (quá khứ của send)"
  },
  "spent": {
   "pos": "v (quá khứ của spend)"
  },
  "met": {
   "pos": "v (quá khứ của meet)"
  },
  "left": {
   "pos": "adj, adv, n"
  },
  "kept": {
   "pos": "v (quá khứ của keep)"
  },
  "felt": {
   "pos": "v (quá khứ của feel)"
  },
  "began": {
   "pos": "v (quá khứ của begin)"
  },
  "wrote": {
   "pos": "v (quá khứ của write)"
  },
  "spoke": {
   "pos": "v (quá khứ của speak)"
  },
  "drove": {
   "pos": "v (quá khứ của drive)"
  },
  "ate": {
   "pos": "v (quá khứ của eat)"
  },
  "drank": {
   "pos": "v (quá khứ của drink)"
  },
  "slept": {
   "pos": "v (quá khứ của sleep)"
  },
  "ran": {
   "pos": "v (quá khứ của run)"
  },
  "already": {
   "pos": "adv",
   "ipa": "/ɔːlˈredi/",
   "collo": [
    "already done",
    "I've already sent it"
   ],
   "diff": "already = đã rồi (câu khẳng định) · yet = chưa (câu phủ định, hỏi)",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "not yet",
     "vi": "chưa",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/nɑːt jet/",
     "collo": "not yet done · I haven't finished yet"
    }
   ]
  },
  "still": {
   "pos": "adv, adj",
   "ipa": "/stɪl/",
   "collo": [
    "still working",
    "still waiting"
   ],
   "diff": "still = vẫn còn · yet = chưa · already = rồi"
  },
  "yet": {
   "pos": "adv, conj",
   "ipa": "/jet/",
   "collo": [
    "not yet",
    "have you finished yet?"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "already",
     "vi": "đã rồi",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ɔːlˈredi/",
     "diff": "already = đã rồi (câu khẳng định) · yet = chưa (câu phủ định, hỏi)",
     "collo": "already done · I've already sent it"
    }
   ]
  },
  "just": {
   "pos": "adv, adj",
   "ipa": "/dʒʌst/",
   "collo": [
    "just finished",
    "just a moment"
   ]
  },
  "also": {
   "pos": "adv",
   "ipa": "/ˈɔːlsoʊ/",
   "collo": [
    "I also think",
    "also need"
   ],
   "diff": "also = đứng giữa câu · too = đứng cuối câu",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "too",
     "vi": "quá, cũng",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/tuː/",
     "diff": "also = đứng giữa câu · too = đứng cuối câu",
     "collo": "too late · too much · me too"
    }
   ]
  },
  "only": {
   "pos": "adj, adv",
   "ipa": "/ˈoʊnli/",
   "collo": [
    "only one",
    "only five minutes"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "just",
     "vi": "vừa mới",
     "dir": "vi-en",
     "pos": "adv, adj",
     "ipa": "/dʒʌst/",
     "collo": "just finished · just a moment"
    }
   ]
  },
  "maybe": {
   "pos": "adv",
   "ipa": "/ˈmeɪbi/",
   "collo": [
    "maybe tomorrow",
    "maybe not"
   ],
   "diff": "maybe = thân mật · perhaps = trang trọng hơn",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "perhaps",
     "vi": "có lẽ",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/pərˈhæps/",
     "diff": "maybe = thân mật · perhaps = trang trọng hơn",
     "collo": "perhaps tomorrow"
    }
   ]
  },
  "really": {
   "pos": "adv",
   "ipa": "/ˈriːəli/",
   "collo": [
    "really good",
    "really?"
   ],
   "fam": [
    "real"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "very",
     "vi": "rất",
     "dir": "vi-en",
     "pos": "adv, adj",
     "ipa": "/ˈveri/",
     "collo": "very good · very busy"
    }
   ]
  },
  "very": {
   "pos": "adv, adj",
   "ipa": "/ˈveri/",
   "collo": [
    "very good",
    "very busy"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "really",
     "vi": "thật sự",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈriːəli/",
     "collo": "really good · really?"
    }
   ]
  },
  "too": {
   "pos": "adv",
   "ipa": "/tuː/",
   "collo": [
    "too late",
    "too much",
    "me too"
   ],
   "diff": "too = quá (tiêu cực) · very = rất"
  },
  "enough": {
   "pos": "det, pron, adv",
   "ipa": "/ɪˈnʌf/",
   "collo": [
    "good enough",
    "enough time",
    "not enough"
   ]
  },
  "again": {
   "pos": "adv",
   "ipa": "/əˈɡen/",
   "collo": [
    "try again",
    "say it again"
   ]
  },
  "soon": {
   "pos": "adv",
   "ipa": "/suːn/",
   "collo": [
    "see you soon",
    "as soon as possible"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "later",
     "vi": "sau",
     "dir": "vi-en",
     "pos": "adv, adj",
     "ipa": "/ˈleɪtər/",
     "collo": "see you later · talk later"
    }
   ]
  },
  "later": {
   "pos": "adv, adj",
   "ipa": "/ˈleɪtər/",
   "collo": [
    "see you later",
    "talk later"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "now",
     "vi": "đang",
     "dir": "vi-en",
     "pos": "adv, conj",
     "ipa": "/naʊ/",
     "collo": "right now · for now · from now on"
    }
   ]
  },
  "ago": {
   "pos": "adv",
   "ipa": "/əˈɡoʊ/",
   "collo": [
    "two days ago",
    "a long time ago"
   ],
   "diff": "ago = mốc quá khứ tính từ bây giờ · before = trước một mốc khác"
  },
  "since": {
   "pos": "prep, conj, adv",
   "ipa": "/sɪns/",
   "collo": [
    "since Monday",
    "since 2020"
   ],
   "diff": "since + mốc · for + khoảng thời gian"
  },
  "until": {
   "pos": "conj/prep",
   "ipa": "/ənˈtɪl/",
   "collo": [
    "until Friday",
    "wait until"
   ]
  },
  "during": {
   "pos": "prep",
   "ipa": "/ˈdʊrɪŋ/",
   "collo": [
    "during the meeting",
    "during lunch"
   ],
   "diff": "during + danh từ · while + mệnh đề"
  },
  "while": {
   "pos": "conj, n",
   "ipa": "/waɪl/",
   "collo": [
    "while I was working"
   ]
  },
  "almost": {
   "pos": "adv",
   "ipa": "/ˈɔːlmoʊst/",
   "collo": [
    "almost done",
    "almost ready"
   ]
  },
  "because of": {
   "pos": "prep",
   "ipa": "/bɪˈkɔːz əv/",
   "collo": [
    "because of the rain",
    "because of a bug"
   ],
   "diff": "because of + danh từ · because + mệnh đề"
  },
  "otherwise": {
   "pos": "adv",
   "ipa": "/ˈʌðərwaɪz/",
   "collo": [
    "otherwise it fails",
    "or otherwise"
   ]
  },
  "instead": {
   "pos": "adv",
   "ipa": "/ɪnˈsted/",
   "collo": [
    "use this instead",
    "do it instead"
   ],
   "diff": "instead đứng cuối câu · instead of + danh từ"
  },
  "instead of": {
   "pos": "prep",
   "ipa": "/ɪnˈsted əv/",
   "collo": [
    "instead of email",
    "instead of waiting"
   ]
  },
  "automatically": {
   "pos": "adv",
   "ipa": "/ˌɔːtəˈmætɪkli/",
   "collo": [
    "update automatically",
    "send automatically"
   ],
   "fam": [
    "automatic"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "manually",
     "vi": "bằng tay",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈmænjuəli/",
     "collo": "enter manually · update manually"
    }
   ]
  },
  "manually": {
   "pos": "adv",
   "ipa": "/ˈmænjuəli/",
   "collo": [
    "enter manually",
    "update manually"
   ],
   "fam": [
    "manual"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "automatically",
     "vi": "tự động",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˌɔːtəˈmætɪkli/",
     "collo": "update automatically · send automatically"
    }
   ]
  },
  "condition": {
   "pos": "n",
   "ipa": "/kənˈdɪʃn/",
   "collo": [
    "on one condition",
    "if this condition is true"
   ],
   "fam": [
    "conditional"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "rule",
     "vi": "quy tắc",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ruːl/",
     "collo": "a rule · follow the rule · business rule"
    }
   ]
  },
  "purpose": {
   "pos": "n",
   "ipa": "/ˈpɜːrpəs/",
   "collo": [
    "the purpose of",
    "main purpose",
    "on purpose"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "goal",
     "vi": "mục tiêu",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ɡoʊl/",
     "collo": "main goal · reach a goal · set a goal"
    }
   ]
  },
  "benefit": {
   "pos": "n, v",
   "ipa": "/ˈbenɪfɪt/",
   "collo": [
    "the main benefit",
    "benefit from"
   ],
   "fam": [
    "beneficial"
   ]
  },
  "difference": {
   "pos": "n",
   "ipa": "/ˈdɪfrəns/",
   "collo": [
    "the difference between",
    "make a difference"
   ],
   "fam": [
    "different",
    "differ"
   ]
  },
  "compare": {
   "pos": "v",
   "ipa": "/kəmˈper/",
   "collo": [
    "compare A with B",
    "compared to"
   ],
   "fam": [
    "comparison"
   ]
  },
  "include": {
   "pos": "v",
   "ipa": "/ɪnˈkluːd/",
   "collo": [
    "include tax",
    "included in the price"
   ],
   "fam": [
    "including",
    "inclusive"
   ]
  },
  "exclude": {
   "pos": "v",
   "ipa": "/ɪkˈskluːd/",
   "collo": [
    "exclude tax",
    "excluded from the report"
   ],
   "fam": [
    "excluding"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "include",
     "vi": "bao gồm",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɪnˈkluːd/",
     "collo": "include tax · included in the price"
    }
   ]
  },
  "depend on": {
   "pos": "cụm",
   "ipa": "/dɪˈpend ɑːn/",
   "collo": [
    "it depends on",
    "depend on the client"
   ],
   "fam": [
    "dependent"
   ]
  },
  "happen": {
   "pos": "v",
   "ipa": "/ˈhæpən/",
   "collo": [
    "what happened?",
    "happen again",
    "it happens when"
   ],
   "fam": [
    "happening"
   ]
  },
  "appear": {
   "pos": "v",
   "ipa": "/əˈpɪr/",
   "collo": [
    "appear on the screen",
    "a message appears"
   ],
   "fam": [
    "appearance"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "disappear",
     "vi": "biến mất",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˌdɪsəˈpɪr/",
     "collo": "disappear from the list · the button disappears"
    }
   ]
  },
  "disappear": {
   "pos": "v",
   "ipa": "/ˌdɪsəˈpɪr/",
   "collo": [
    "disappear from the list",
    "the button disappears"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "appear",
     "vi": "xuất hiện",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/əˈpɪr/",
     "collo": "appear on the screen · a message appears"
    }
   ]
  },
  "allow": {
   "pos": "v",
   "ipa": "/əˈlaʊ/",
   "collo": [
    "allow users to",
    "not allowed"
   ],
   "fam": [
    "allowed"
   ],
   "diff": "allow sb to do · let sb do",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "prevent",
     "vi": "ngăn chặn",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/prɪˈvent/",
     "collo": "prevent errors · prevent users from"
    }
   ]
  },
  "prevent": {
   "pos": "v",
   "ipa": "/prɪˈvent/",
   "collo": [
    "prevent errors",
    "prevent users from"
   ],
   "fam": [
    "prevention"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "stop",
     "vi": "dừng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/stɑːp/",
     "collo": "stop working · stop the music"
    },
    {
     "kind": "trai-nghia",
     "en": "allow",
     "vi": "cho phép",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/əˈlaʊ/",
     "diff": "allow sb to do · let sb do",
     "collo": "allow users to · not allowed"
    }
   ]
  },
  "require": {
   "pos": "v",
   "ipa": "/rɪˈkwaɪər/",
   "collo": [
    "require a password",
    "required field"
   ],
   "fam": [
    "requirement"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "need",
     "vi": "cần",
     "dir": "vi-en",
     "pos": "v, n, modal v",
     "ipa": "/niːd/",
     "collo": "need to · need help · I need"
    }
   ]
  },
  "optional": {
   "pos": "adj",
   "ipa": "/ˈɑːpʃənl/",
   "collo": [
    "optional field",
    "it's optional"
   ],
   "fam": [
    "option"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "required",
     "vi": "bắt buộc",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/rɪˈkwaɪərd/",
     "collo": "required field · this is required"
    }
   ]
  },
  "required": {
   "pos": "adj",
   "ipa": "/rɪˈkwaɪərd/",
   "collo": [
    "required field",
    "this is required"
   ],
   "fam": [
    "require"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "optional",
     "vi": "không bắt buộc",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈɑːpʃənl/",
     "collo": "optional field · it's optional"
    }
   ]
  },
  "default": {
   "pos": "n",
   "ipa": "/ˈdiːfɔːlt/",
   "collo": [
    "by default",
    "default setting",
    "default value"
   ]
  },
  "limit": {
   "pos": "n, v",
   "ipa": "/ˈlɪmɪt/",
   "collo": [
    "time limit",
    "up to the limit",
    "no limit"
   ],
   "fam": [
    "limited"
   ]
  },
  "above": {
   "pos": "prep, adv",
   "ipa": "/əˈbʌv/",
   "collo": [
    "above 100",
    "above the line"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "below",
     "vi": "dưới (mức)",
     "dir": "vi-en",
     "pos": "adv, prep",
     "ipa": "/bɪˈloʊ/",
     "collo": "below 50 · see below"
    }
   ]
  },
  "below": {
   "pos": "adv, prep",
   "ipa": "/bɪˈloʊ/",
   "collo": [
    "below 50",
    "see below"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "under",
     "vi": "dưới",
     "dir": "vi-en",
     "pos": "prep, adv",
     "ipa": "/ˈʌndər/",
     "collo": "under the table · under 18"
    },
    {
     "kind": "trai-nghia",
     "en": "above",
     "vi": "trên (mức)",
     "dir": "en-vi",
     "pos": "prep, adv",
     "ipa": "/əˈbʌv/",
     "collo": "above 100 · above the line"
    }
   ]
  },
  "up to": {
   "pos": "cụm",
   "ipa": "/ʌp tuː/",
   "collo": [
    "up to 5 users",
    "up to you"
   ],
   "diff": "up to = tối đa · at least = tối thiểu",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "at least",
     "vi": "ít nhất",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/æt liːst/",
     "diff": "up to = tối đa · at least = tối thiểu",
     "collo": "at least once · at least two days"
    }
   ]
  },
  "at least": {
   "pos": "cụm",
   "ipa": "/æt liːst/",
   "collo": [
    "at least once",
    "at least two days"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "up to",
     "vi": "tối đa",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ʌp tuː/",
     "diff": "up to = tối đa · at least = tối thiểu",
     "collo": "up to 5 users · up to you"
    }
   ]
  },
  "exactly": {
   "pos": "adv",
   "ipa": "/ɪɡˈzæktli/",
   "collo": [
    "exactly the same",
    "exactly right"
   ],
   "fam": [
    "exact"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "about",
     "vi": "về",
     "dir": "vi-en",
     "pos": "prep, adv, adj"
    }
   ]
  },
  "correct": {
   "pos": "adj, v",
   "ipa": "/kəˈrekt/",
   "collo": [
    "correct answer",
    "that's correct"
   ],
   "fam": [
    "correctly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "right",
     "vi": "đúng",
     "dir": "vi-en",
     "pos": "adj, adv, n",
     "ipa": "/raɪt/",
     "collo": "that's right · right now · on the right"
    },
    {
     "kind": "trai-nghia",
     "en": "wrong",
     "vi": "sai",
     "dir": "en-vi",
     "pos": "adj, adv, n",
     "ipa": "/rɔːŋ/",
     "collo": "something is wrong · wrong number"
    }
   ]
  },
  "incorrect": {
   "pos": "adj",
   "ipa": "/ˌɪnkəˈrekt/",
   "collo": [
    "incorrect data",
    "incorrect password"
   ],
   "fam": [
    "incorrectly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "wrong",
     "vi": "sai",
     "dir": "vi-en",
     "pos": "adj, adv, n",
     "ipa": "/rɔːŋ/",
     "collo": "something is wrong · wrong number"
    },
    {
     "kind": "trai-nghia",
     "en": "correct",
     "vi": "đúng",
     "dir": "en-vi",
     "pos": "adj, v",
     "ipa": "/kəˈrekt/",
     "collo": "correct answer · that's correct"
    }
   ]
  },
  "empty": {
   "pos": "adj, v",
   "ipa": "/ˈempti/",
   "collo": [
    "empty field",
    "empty list"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "full",
     "vi": "no",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/fʊl/",
     "collo": "I'm full · full of"
    }
   ]
  },
  "available": {
   "pos": "adj",
   "ipa": "/əˈveɪləbl/",
   "collo": [
    "available now",
    "not available",
    "available slots"
   ],
   "fam": [
    "availability"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "free",
     "vi": "rảnh",
     "dir": "vi-en",
     "pos": "adj, adv, v",
     "ipa": "/friː/",
     "collo": "free time · I'm free · free of charge"
    },
    {
     "kind": "trai-nghia",
     "en": "busy",
     "vi": "bận",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈbɪzi/",
     "collo": "very busy · busy day · busy with"
    }
   ]
  },
  "locked": {
   "pos": "adj",
   "ipa": "/lɑːkt/",
   "collo": [
    "locked account",
    "the record is locked"
   ],
   "fam": [
    "lock"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "open",
     "vi": "mở",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/ˈoʊpən/",
     "collo": "open a file · open the app · open a tab"
    }
   ]
  },
  "visible": {
   "pos": "adj",
   "ipa": "/ˈvɪzəbl/",
   "collo": [
    "visible to all",
    "not visible"
   ],
   "fam": [
    "visibility"
   ]
  },
  "hidden": {
   "pos": "adj",
   "ipa": "/ˈhɪdn/",
   "collo": [
    "hidden column",
    "hidden by default"
   ],
   "fam": [
    "hide"
   ]
  },
  "separate": {
   "pos": "adj, v",
   "ipa": "/ˈseprət/ (adj) · /ˈsepəreɪt/ (v)",
   "collo": [
    "separate invoice",
    "keep separate"
   ],
   "fam": [
    "separately"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "different",
     "vi": "khác",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdɪfrənt/",
     "collo": "different from · a different way"
    },
    {
     "kind": "trai-nghia",
     "en": "same",
     "vi": "giống",
     "dir": "en-vi",
     "pos": "adj, pron, adv",
     "ipa": "/seɪm/",
     "collo": "the same as · at the same time"
    }
   ]
  },
  "same": {
   "pos": "adj, pron, adv",
   "ipa": "/seɪm/",
   "collo": [
    "the same as",
    "at the same time"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "different",
     "vi": "khác",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdɪfrənt/",
     "collo": "different from · a different way"
    }
   ]
  },
  "similar": {
   "pos": "adj",
   "ipa": "/ˈsɪmələr/",
   "collo": [
    "similar to",
    "very similar"
   ],
   "fam": [
    "similarity"
   ],
   "diff": "similar = gần giống · same = giống hệt",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "different",
     "vi": "khác",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdɪfrənt/",
     "collo": "different from · a different way"
    }
   ]
  },
  "simple": {
   "pos": "adj",
   "ipa": "/ˈsɪmpl/",
   "collo": [
    "simple way",
    "keep it simple"
   ],
   "fam": [
    "simply"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "easy",
     "vi": "dễ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈiːzi/",
     "collo": "easy to · very easy · take it easy"
    },
    {
     "kind": "trai-nghia",
     "en": "complex",
     "vi": "phức tạp",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/ˈkɑːmpleks/",
     "collo": "complex flow · too complex"
    },
    {
     "kind": "trai-nghia",
     "en": "difficult",
     "vi": "khó",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdɪfɪkəlt/",
     "collo": "difficult to · a difficult question"
    }
   ]
  },
  "complex": {
   "pos": "adj, n",
   "ipa": "/ˈkɑːmpleks/",
   "collo": [
    "complex flow",
    "too complex"
   ],
   "fam": [
    "complexity"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "simple",
     "vi": "đơn giản",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsɪmpl/",
     "collo": "simple way · keep it simple"
    }
   ]
  },
  "clear": {
   "pos": "adj, v",
   "ipa": "/klɪr/",
   "collo": [
    "clear message",
    "is that clear?"
   ],
   "fam": [
    "clearly",
    "clarify"
   ]
  },
  "confusing": {
   "pos": "adj",
   "ipa": "/kənˈfjuːzɪŋ/",
   "collo": [
    "a bit confusing",
    "confusing screen"
   ],
   "fam": [
    "confuse",
    "confused"
   ],
   "diff": "confusing = việc gây rối · confused = mình bị rối",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "clear",
     "vi": "rõ ràng",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/klɪr/",
     "collo": "clear message · is that clear?"
    }
   ]
  },
  "safe": {
   "pos": "adj",
   "ipa": "/seɪf/",
   "collo": [
    "safe to use",
    "keep it safe"
   ],
   "fam": [
    "safety"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "dangerous",
     "vi": "nguy hiểm",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdeɪndʒərəs/",
     "collo": "very dangerous"
    }
   ]
  },
  "risky": {
   "pos": "adj",
   "ipa": "/ˈrɪski/",
   "collo": [
    "too risky",
    "a risky change"
   ],
   "fam": [
    "risk"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "safe",
     "vi": "an toàn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/seɪf/",
     "collo": "safe to use · keep it safe"
    }
   ]
  },
  "quick": {
   "pos": "adj",
   "ipa": "/kwɪk/",
   "collo": [
    "quick question",
    "a quick look"
   ],
   "fam": [
    "quickly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "fast",
     "vi": "nhanh",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/fæst/",
     "diff": "fast = tốc độ · quick = mất ít thời gian",
     "collo": "very fast · fast internet"
    },
    {
     "kind": "trai-nghia",
     "en": "slow",
     "vi": "chậm",
     "dir": "en-vi",
     "pos": "adj, v",
     "ipa": "/sloʊ/",
     "collo": "very slow · slow down"
    }
   ]
  },
  "step by step": {
   "pos": "cụm",
   "ipa": "/step baɪ step/",
   "collo": [
    "explain step by step",
    "go step by step"
   ]
  },
  "in short": {
   "pos": "cụm",
   "ipa": "/ɪn ʃɔːrt/",
   "collo": [
    "in short, it works"
   ]
  },
  "for example": {
   "pos": "cụm",
   "ipa": "/fər ɪɡˈzæmpl/",
   "collo": [
    "for example, a client…"
   ]
  },
  "this means": {
   "pos": "cụm",
   "ipa": "/ðɪs miːnz/",
   "collo": [
    "this means that"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "so",
     "vi": "nên",
     "dir": "vi-en",
     "pos": "adv, conj"
    }
   ]
  },
  "as a result": {
   "pos": "cụm",
   "ipa": "/æz ə rɪˈzʌlt/",
   "collo": [
    "as a result, we…"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "so",
     "vi": "nên",
     "dir": "vi-en",
     "pos": "adv, conj"
    }
   ]
  },
  "first of all": {
   "pos": "cụm",
   "ipa": "/fɜːrst əv ɔːl/",
   "collo": [
    "first of all, let me…"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "first",
     "vi": "cái đầu tiên",
     "dir": "vi-en",
     "pos": "det, number, adv, n",
     "ipa": "/fɜːrst/",
     "collo": "first of all · at first"
    },
    {
     "kind": "trai-nghia",
     "en": "finally",
     "vi": "cuối cùng",
     "dir": "en-vi",
     "pos": "adv",
     "ipa": "/ˈfaɪnəli/",
     "collo": "finally, we… · finally done"
    }
   ]
  },
  "finally": {
   "pos": "adv",
   "ipa": "/ˈfaɪnəli/",
   "collo": [
    "finally, we…",
    "finally done"
   ],
   "fam": [
    "final"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "first of all",
     "vi": "trước hết",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/fɜːrst əv ɔːl/",
     "collo": "first of all, let me…"
    }
   ]
  },
  "opinion": {
   "pos": "n",
   "ipa": "/əˈpɪnjən/",
   "collo": [
    "in my opinion",
    "your opinion",
    "share an opinion"
   ]
  },
  "suggestion": {
   "pos": "n",
   "ipa": "/səˈdʒestʃən/",
   "collo": [
    "make a suggestion",
    "any suggestions?"
   ],
   "fam": [
    "suggest"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "idea",
     "vi": "ý tưởng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/aɪˈdiːə/",
     "collo": "good idea · I have an idea · no idea"
    }
   ]
  },
  "idea": {
   "pos": "n",
   "ipa": "/aɪˈdiːə/",
   "collo": [
    "good idea",
    "I have an idea",
    "no idea"
   ]
  },
  "point": {
   "pos": "n, v",
   "ipa": "/pɔɪnt/",
   "collo": [
    "good point",
    "my point is",
    "the main point"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "idea",
     "vi": "ý tưởng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/aɪˈdiːə/",
     "collo": "good idea · I have an idea · no idea"
    }
   ]
  },
  "concern": {
   "pos": "n, v",
   "ipa": "/kənˈsɜːrn/",
   "collo": [
    "my concern is",
    "raise a concern",
    "main concern"
   ],
   "fam": [
    "concerned"
   ]
  },
  "worried": {
   "pos": "adj",
   "ipa": "/ˈwɜːrid/",
   "collo": [
    "worried about",
    "a bit worried"
   ],
   "fam": [
    "worry"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "nervous",
     "vi": "hồi hộp",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈnɜːrvəs/",
     "collo": "nervous about · feel nervous"
    },
    {
     "kind": "trai-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "en-vi",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    },
    {
     "kind": "trai-nghia",
     "en": "relaxed",
     "vi": "thư giãn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/rɪˈlækst/",
     "collo": "feel relaxed"
    }
   ]
  },
  "agree with": {
   "pos": "cụm",
   "ipa": "/əˈɡriː wɪð/",
   "collo": [
    "agree with you",
    "agree with the plan"
   ],
   "diff": "agree with + người/ý · agree to + việc",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "disagree with",
     "vi": "không đồng ý với",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ˌdɪsəˈɡriː wɪð/",
     "collo": "I disagree with that"
    }
   ]
  },
  "disagree with": {
   "pos": "cụm",
   "ipa": "/ˌdɪsəˈɡriː wɪð/",
   "collo": [
    "I disagree with that"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "agree with",
     "vi": "đồng ý với",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/əˈɡriː wɪð/",
     "diff": "agree with + người/ý · agree to + việc",
     "collo": "agree with you · agree with the plan"
    }
   ]
  },
  "important": {
   "pos": "adj",
   "ipa": "/ɪmˈpɔːrtnt/",
   "collo": [
    "very important",
    "it's important to"
   ],
   "fam": [
    "importance"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "key",
     "vi": "chìa khóa",
     "dir": "vi-en",
     "pos": "n, adj, v",
     "ipa": "/kiː/",
     "collo": "lose my key · car key"
    }
   ]
  },
  "decide": {
   "pos": "v",
   "ipa": "/dɪˈsaɪd/",
   "collo": [
    "decide to",
    "decide on",
    "let's decide"
   ],
   "fam": [
    "decision"
   ]
  },
  "discuss": {
   "pos": "v",
   "ipa": "/dɪˈskʌs/",
   "collo": [
    "discuss the plan",
    "let's discuss"
   ],
   "fam": [
    "discussion"
   ],
   "diff": "discuss + điều (không có about)"
  },
  "minutes": {
   "pos": "n, adj (số nhiều của minute)",
   "ipa": "/ˈmɪnɪts/",
   "collo": [
    "meeting minutes",
    "take minutes"
   ]
  },
  "action item": {
   "pos": "cụm",
   "ipa": "/ˈækʃn ˈaɪtəm/",
   "collo": [
    "action items",
    "my action item"
   ]
  },
  "follow up": {
   "pos": "cụm",
   "ipa": "/ˈfɑːloʊ ʌp/",
   "collo": [
    "follow up on",
    "follow up with the client"
   ],
   "fam": [
    "follow-up (n)"
   ]
  },
  "postpone": {
   "pos": "v",
   "ipa": "/poʊˈspoʊn/",
   "collo": [
    "postpone the meeting",
    "postpone to Friday"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "move",
     "vi": "chuyển (nhà)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/muːv/",
     "collo": "move to a new house · move the meeting"
    }
   ]
  },
  "attend": {
   "pos": "v",
   "ipa": "/əˈtend/",
   "collo": [
    "attend a meeting",
    "attend the demo"
   ],
   "fam": [
    "attendance"
   ],
   "diff": "attend + nơi (không có to)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "join",
     "vi": "tham gia",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/dʒɔɪn/",
     "collo": "join the meeting · join the team"
    },
    {
     "kind": "trai-nghia",
     "en": "miss",
     "vi": "nhớ (ai đó)",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/mɪs/",
     "diff": "miss = nhớ (người) hoặc lỡ (xe, họp)",
     "collo": "I miss you · miss the bus · miss a meeting"
    }
   ]
  },
  "join": {
   "pos": "v",
   "ipa": "/dʒɔɪn/",
   "collo": [
    "join the meeting",
    "join the team"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "attend",
     "vi": "tham dự",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/əˈtend/",
     "diff": "attend + nơi (không có to)",
     "collo": "attend a meeting · attend the demo"
    },
    {
     "kind": "trai-nghia",
     "en": "leave",
     "vi": "nghỉ phép",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/liːv/",
     "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
     "collo": "on leave · annual leave · sick leave"
    }
   ]
  },
  "present": {
   "pos": "adj, n, v",
   "ipa": "/prɪˈzent/",
   "collo": [
    "present the demo",
    "present the results"
   ],
   "fam": [
    "presentation",
    "presenter"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "show",
     "vi": "hiện, cho xem",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ʃoʊ/",
     "diff": "show = cho xem · see = tự nhìn thấy",
     "collo": "show you · show the details · show a message"
    }
   ]
  },
  "share screen": {
   "pos": "cụm",
   "ipa": "/ʃer skriːn/",
   "collo": [
    "share my screen",
    "can you share your screen?"
   ]
  },
  "mute": {
   "pos": "v",
   "ipa": "/mjuːt/",
   "collo": [
    "you're on mute",
    "mute yourself"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "unmute",
     "vi": "bật tiếng",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ʌnˈmjuːt/",
     "collo": "please unmute · unmute yourself"
    }
   ]
  },
  "unmute": {
   "pos": "v",
   "ipa": "/ʌnˈmjuːt/",
   "collo": [
    "please unmute",
    "unmute yourself"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "mute",
     "vi": "tắt tiếng",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/mjuːt/",
     "collo": "you're on mute · mute yourself"
    }
   ]
  },
  "interrupt": {
   "pos": "v",
   "ipa": "/ˌɪntəˈrʌpt/",
   "collo": [
    "sorry to interrupt",
    "don't interrupt"
   ],
   "fam": [
    "interruption"
   ]
  },
  "sorry to interrupt": {
   "pos": "cụm",
   "ipa": "/ˈsɑːri tuː ˌɪntəˈrʌpt/",
   "collo": [
    "sorry to interrupt, but…"
   ]
  },
  "go ahead": {
   "pos": "cụm",
   "ipa": "/ɡoʊ əˈhed/",
   "collo": [
    "please go ahead",
    "go ahead with"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "continue",
     "vi": "tiếp tục",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/kənˈtɪnjuː/",
     "collo": "continue the meeting · please continue"
    },
    {
     "kind": "trai-nghia",
     "en": "wait",
     "vi": "chờ",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/weɪt/",
     "collo": "wait for · wait a minute"
    }
   ]
  },
  "by the way": {
   "pos": "cụm",
   "ipa": "/baɪ ðə weɪ/",
   "collo": [
    "by the way, …"
   ]
  },
  "anyway": {
   "pos": "adv",
   "ipa": "/ˈeniweɪ/",
   "collo": [
    "anyway, let's…"
   ]
  },
  "actually": {
   "pos": "adv",
   "ipa": "/ˈæktʃuəli/",
   "collo": [
    "actually, I think…"
   ],
   "fam": [
    "actual"
   ],
   "diff": "actually = thật ra (không phải \"hiện tại\")",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "really",
     "vi": "thật sự",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈriːəli/",
     "collo": "really good · really?"
    }
   ]
  },
  "in my opinion": {
   "pos": "cụm",
   "ipa": "/ɪn maɪ əˈpɪnjən/",
   "collo": [
    "in my opinion, …"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I think",
     "vi": "tôi nghĩ là",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I think so · I think it's OK"
    }
   ]
  },
  "to be honest": {
   "pos": "cụm",
   "ipa": "/tə bi ˈɑːnɪst/",
   "collo": [
    "to be honest, …"
   ]
  },
  "that makes sense": {
   "pos": "cụm",
   "ipa": "/ðæt meɪks sens/",
   "collo": [
    "that makes sense",
    "does that make sense?"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I see",
     "vi": "tôi hiểu rồi",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I see, thanks"
    }
   ]
  },
  "good point": {
   "pos": "cụm",
   "ipa": "/ɡʊd pɔɪnt/",
   "collo": [
    "that's a good point"
   ]
  },
  "fair enough": {
   "pos": "cụm",
   "ipa": "/fer ɪˈnʌf/",
   "collo": [
    "fair enough"
   ]
  },
  "subject": {
   "pos": "n, adj",
   "ipa": "/ˈsʌbdʒɪkt/",
   "collo": [
    "email subject",
    "subject line"
   ]
  },
  "attach": {
   "pos": "v",
   "ipa": "/əˈtætʃ/",
   "collo": [
    "attach a file",
    "please find attached"
   ],
   "fam": [
    "attachment"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "add",
     "vi": "thêm",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/æd/",
     "collo": "add a note · add to the list · add a new line"
    }
   ]
  },
  "attachment": {
   "pos": "n",
   "ipa": "/əˈtætʃmənt/",
   "collo": [
    "open the attachment",
    "see the attachment"
   ],
   "fam": [
    "attach"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "file",
     "vi": "tệp",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/faɪl/",
     "collo": "open a file · save the file · upload a file"
    }
   ]
  },
  "forward": {
   "pos": "adv, adj",
   "ipa": "/ˈfɔːrwərd/",
   "collo": [
    "forward an email",
    "forward to"
   ]
  },
  "reply all": {
   "pos": "cụm",
   "ipa": "/rɪˈplaɪ ɔːl/",
   "collo": [
    "hit reply all",
    "don't reply all"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "reply",
     "vi": "trả lời",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈplaɪ/",
     "diff": "reply = trả lời tin nhắn · answer = trả lời câu hỏi",
     "collo": "reply to an email · quick reply · no reply"
    }
   ]
  },
  "regards": {
   "pos": "n",
   "ipa": "/rɪˈɡɑːrdz/",
   "collo": [
    "best regards",
    "kind regards"
   ]
  },
  "notice": {
   "pos": "v, n",
   "ipa": "/ˈnoʊtɪs/",
   "collo": [
    "short notice",
    "until further notice"
   ],
   "fam": [
    "notify"
   ]
  },
  "short notice": {
   "pos": "cụm",
   "ipa": "/ʃɔːrt ˈnoʊtɪs/",
   "collo": [
    "at short notice",
    "sorry for the short notice"
   ]
  },
  "confirmation": {
   "pos": "n",
   "ipa": "/ˌkɑːnfərˈmeɪʃn/",
   "collo": [
    "send a confirmation",
    "booking confirmation"
   ],
   "fam": [
    "confirm"
   ]
  },
  "approval": {
   "pos": "n",
   "ipa": "/əˈpruːvl/",
   "collo": [
    "need approval",
    "get approval"
   ],
   "fam": [
    "approve"
   ]
  },
  "reject": {
   "pos": "v",
   "ipa": "/rɪˈdʒekt/",
   "collo": [
    "reject a request",
    "rejected by"
   ],
   "fam": [
    "rejection"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "refuse",
     "vi": "từ chối",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈfjuːz/",
     "collo": "refuse to · refuse a request"
    }
   ]
  },
  "expected": {
   "pos": "adj",
   "ipa": "/ɪkˈspektɪd/",
   "collo": [
    "expected result",
    "as expected"
   ],
   "fam": [
    "expect"
   ]
  },
  "actual": {
   "pos": "adj",
   "ipa": "/ˈæktʃuəl/",
   "collo": [
    "actual result",
    "the actual date"
   ],
   "fam": [
    "actually"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "expected",
     "vi": "mong đợi",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɪkˈspektɪd/",
     "collo": "expected result · as expected"
    }
   ]
  },
  "steps": {
   "pos": "n, v (số nhiều của step)",
   "ipa": "/steps/",
   "collo": [
    "steps to reproduce",
    "follow the steps"
   ],
   "fam": [
    "step"
   ]
  },
  "browser": {
   "pos": "n",
   "ipa": "/ˈbraʊzər/",
   "collo": [
    "which browser?",
    "open in the browser"
   ],
   "fam": [
    "browse"
   ]
  },
  "refresh": {
   "pos": "v",
   "ipa": "/rɪˈfreʃ/",
   "collo": [
    "refresh the page",
    "please refresh"
   ]
  },
  "cause": {
   "pos": "n, v",
   "ipa": "/kɔːz/",
   "collo": [
    "the cause of",
    "root cause",
    "cause a problem"
   ],
   "diff": "cause = gây ra (sự cố) · reason = lý do (giải thích)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "reason",
     "vi": "lý do",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈriːzn/",
     "diff": "cause = gây ra (sự cố) · reason = lý do (giải thích)",
     "collo": "the reason is · for this reason · a good reason"
    },
    {
     "kind": "trai-nghia",
     "en": "result",
     "vi": "kết quả",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/rɪˈzʌlt/",
     "collo": "test result · the result is · get the results"
    }
   ]
  },
  "live": {
   "pos": "v, adj, adv",
   "ipa": "/laɪv/",
   "collo": [
    "go live",
    "live now",
    "the live site"
   ],
   "diff": "live (adj) đọc /laɪv/"
  },
  "backlog": {
   "pos": "n",
   "ipa": "/ˈbæklɔːɡ/",
   "collo": [
    "in the backlog",
    "add to the backlog"
   ]
  },
  "deliver": {
   "pos": "v",
   "ipa": "/dɪˈlɪvər/",
   "collo": [
    "deliver on time",
    "deliver the feature"
   ],
   "fam": [
    "delivery"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "hand over",
     "vi": "giao",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "hand over the work"
    }
   ]
  },
  "delivery": {
   "pos": "n",
   "ipa": "/dɪˈlɪvəri/",
   "collo": [
    "on-time delivery",
    "delivery date"
   ],
   "fam": [
    "deliver"
   ]
  },
  "quality": {
   "pos": "n",
   "ipa": "/ˈkwɑːləti/",
   "collo": [
    "high quality",
    "quality check"
   ]
  },
  "patience": {
   "pos": "n",
   "ipa": "/ˈpeɪʃns/",
   "collo": [
    "thank you for your patience"
   ],
   "fam": [
    "patient"
   ]
  },
  "appreciate": {
   "pos": "v",
   "ipa": "/əˈpriːʃieɪt/",
   "collo": [
    "I appreciate it",
    "appreciate your help"
   ],
   "fam": [
    "appreciation"
   ]
  },
  "apologize": {
   "pos": "v",
   "ipa": "/əˈpɑːlədʒaɪz/",
   "collo": [
    "apologize for",
    "we apologize"
   ],
   "fam": [
    "apology"
   ]
  },
  "inconvenience": {
   "pos": "n",
   "ipa": "/ˌɪnkənˈviːniəns/",
   "collo": [
    "sorry for the inconvenience"
   ],
   "fam": [
    "inconvenient"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "trouble",
     "vi": "rắc rối",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈtrʌbl/",
     "collo": "have trouble with · in trouble"
    }
   ]
  },
  "as soon as possible": {
   "pos": "cụm",
   "ipa": "/æz suːn æz ˈpɑːsəbl/",
   "collo": [
    "reply as soon as possible"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "soon",
     "vi": "sớm, chẳng bao lâu",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/suːn/",
     "collo": "see you soon · as soon as possible"
    }
   ]
  },
  "let me know": {
   "pos": "cụm",
   "ipa": "/let mi noʊ/",
   "collo": [
    "let me know if",
    "please let me know"
   ]
  },
  "thanks in advance": {
   "pos": "cụm",
   "ipa": "/θæŋks ɪn ədˈvæns/",
   "collo": [
    "thanks in advance for your help"
   ]
  },
  "looking forward to": {
   "pos": "cụm",
   "ipa": "/ˈlʊkɪŋ ˈfɔːrwərd tuː/",
   "collo": [
    "looking forward to hearing from you",
    "looking forward to it"
   ],
   "diff": "looking forward to + V-ing"
  },
  "on behalf of": {
   "pos": "cụm",
   "ipa": "/ɑːn bɪˈhæf əv/",
   "collo": [
    "on behalf of the team"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "for",
     "vi": "cho, trong (thời gian)",
     "dir": "vi-en",
     "pos": "prep"
    }
   ]
  },
  "according to": {
   "pos": "prep",
   "ipa": "/əˈkɔːrdɪŋ tuː/",
   "collo": [
    "according to the report",
    "according to the plan"
   ]
  },
  "regarding": {
   "pos": "prep",
   "ipa": "/rɪˈɡɑːrdɪŋ/",
   "collo": [
    "regarding your email",
    "regarding the invoice"
   ],
   "diff": "regarding = trang trọng hơn about",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "about",
     "vi": "về",
     "dir": "vi-en",
     "pos": "prep, adv, adj",
     "diff": "regarding = trang trọng hơn about"
    }
   ]
  },
  "detail": {
   "pos": "n, v",
   "ipa": "/ˈdiːteɪl/",
   "collo": [
    "more details",
    "in detail",
    "contact details"
   ],
   "fam": [
    "detailed"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "information",
     "vi": "thông tin",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˌɪnfərˈmeɪʃn/",
     "diff": "information không đếm được",
     "collo": "more information"
    },
    {
     "kind": "trai-nghia",
     "en": "overview",
     "vi": "tổng quan",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/ˈoʊvərvjuː/",
     "collo": "a quick overview · give an overview"
    }
   ]
  },
  "overview": {
   "pos": "n",
   "ipa": "/ˈoʊvərvjuː/",
   "collo": [
    "a quick overview",
    "give an overview"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "summary",
     "vi": "bản tóm tắt",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsʌməri/",
     "collo": "a short summary · visit summary · in summary"
    },
    {
     "kind": "trai-nghia",
     "en": "detail",
     "vi": "chi tiết",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ˈdiːteɪl/",
     "collo": "more details · in detail · contact details"
    }
   ]
  },
  "document": {
   "pos": "n, v",
   "ipa": "/ˈdɑːkjumənt/",
   "collo": [
    "share the document",
    "sign a document"
   ],
   "fam": [
    "documentation"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "file",
     "vi": "tệp",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/faɪl/",
     "collo": "open a file · save the file · upload a file"
    }
   ]
  },
  "template": {
   "pos": "n",
   "ipa": "/ˈtemplæt/",
   "collo": [
    "email template",
    "use a template"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "form",
     "vi": "biểu mẫu",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/fɔːrm/",
     "collo": "fill in the form · submit the form"
    }
   ]
  },
  "checklist": {
   "pos": "n",
   "ipa": "/ˈtʃeklɪst/",
   "collo": [
    "go through the checklist",
    "release checklist"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "list",
     "vi": "danh sách",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/lɪst/",
     "collo": "a list of · client list · on the list"
    }
   ]
  },
  "policy": {
   "pos": "n",
   "ipa": "/ˈpɑːləsi/",
   "collo": [
    "company policy",
    "refund policy"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "rule",
     "vi": "quy tắc",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ruːl/",
     "collo": "a rule · follow the rule · business rule"
    }
   ]
  },
  "process": {
   "pos": "n, v",
   "ipa": "/ˈprɑːses/",
   "collo": [
    "the process",
    "payment process",
    "process an order"
   ],
   "diff": "process = quy trình · flow = luồng trên màn hình",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "flow",
     "vi": "luồng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/floʊ/",
     "diff": "process = quy trình · flow = luồng trên màn hình",
     "collo": "user flow · the flow · payment flow"
    }
   ]
  },
  "responsible": {
   "pos": "adj",
   "ipa": "/rɪˈspɑːnsəbl/",
   "collo": [
    "responsible for",
    "who is responsible?"
   ],
   "fam": [
    "responsibility"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "in charge of",
     "vi": "phụ trách",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ɪn tʃɑːrdʒ əv/",
     "collo": "in charge of the release"
    }
   ]
  },
  "screen size": {
   "pos": "cụm",
   "ipa": "/skriːn saɪz/",
   "collo": [
    "small screen size",
    "different screen sizes"
   ]
  },
  "layout": {
   "pos": "n",
   "ipa": "/ˈleɪaʊt/",
   "collo": [
    "page layout",
    "new layout"
   ]
  },
  "column": {
   "pos": "n",
   "ipa": "/ˈkɑːləm/",
   "collo": [
    "add a column",
    "in this column"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "row",
     "vi": "dòng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/roʊ/",
     "collo": "first row · add a row · in a row"
    }
   ]
  },
  "row": {
   "pos": "n",
   "ipa": "/roʊ/",
   "collo": [
    "first row",
    "add a row",
    "in a row"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "column",
     "vi": "cột",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈkɑːləm/",
     "collo": "add a column · in this column"
    }
   ]
  },
  "table": {
   "pos": "n",
   "ipa": "/ˈteɪbl/",
   "collo": [
    "in the table",
    "data table"
   ]
  },
  "chart": {
   "pos": "n, v",
   "ipa": "/tʃɑːrt/",
   "collo": [
    "bar chart",
    "in the chart"
   ]
  },
  "icon": {
   "pos": "n",
   "ipa": "/ˈaɪkɑːn/",
   "collo": [
    "click the icon",
    "bell icon"
   ]
  },
  "sidebar": {
   "pos": "n",
   "ipa": "/ˈsaɪdbɑːr/",
   "collo": [
    "in the sidebar",
    "left sidebar"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "menu",
     "vi": "thực đơn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmenjuː/",
     "collo": "look at the menu · on the menu"
    }
   ]
  },
  "header": {
   "pos": "n",
   "ipa": "/ˈhedər/",
   "collo": [
    "in the header",
    "page header"
   ]
  },
  "banner": {
   "pos": "n",
   "ipa": "/ˈbænər/",
   "collo": [
    "a banner shows",
    "warning banner"
   ]
  },
  "popup": {
   "pos": "n",
   "ipa": "/ˈpɑːpʌp/",
   "collo": [
    "a popup appears",
    "close the popup"
   ],
   "fam": [
    "pop up (v)"
   ]
  },
  "form": {
   "pos": "n, v",
   "ipa": "/fɔːrm/",
   "collo": [
    "fill in the form",
    "submit the form"
   ]
  },
  "checkbox": {
   "pos": "n",
   "ipa": "/ˈtʃekbɑːks/",
   "collo": [
    "tick the checkbox",
    "check the box"
   ]
  },
  "dropdown": {
   "pos": "n",
   "ipa": "/ˈdrɑːpdaʊn/",
   "collo": [
    "select from the dropdown",
    "dropdown list"
   ]
  },
  "toggle": {
   "pos": "n, v",
   "ipa": "/ˈtɑːɡl/",
   "collo": [
    "turn on the toggle",
    "toggle on/off"
   ]
  },
  "drag": {
   "pos": "v",
   "ipa": "/dræɡ/",
   "collo": [
    "drag and drop",
    "drag the file"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "move",
     "vi": "chuyển (nhà)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/muːv/",
     "collo": "move to a new house · move the meeting"
    },
    {
     "kind": "trai-nghia",
     "en": "drop",
     "vi": "thả",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/drɑːp/",
     "collo": "drag and drop · drop it here"
    }
   ]
  },
  "drop": {
   "pos": "v, n",
   "ipa": "/drɑːp/",
   "collo": [
    "drag and drop",
    "drop it here"
   ]
  },
  "scroll": {
   "pos": "v",
   "ipa": "/skroʊl/",
   "collo": [
    "scroll down",
    "scroll up"
   ]
  },
  "hover": {
   "pos": "v",
   "ipa": "/ˈhʌvər/",
   "collo": [
    "hover over",
    "hover the mouse"
   ]
  },
  "tap": {
   "pos": "v, n",
   "ipa": "/tæp/",
   "collo": [
    "tap the button",
    "tap here"
   ],
   "diff": "tap = chạm trên điện thoại · click = bấm chuột"
  },
  "type": {
   "pos": "n, v",
   "ipa": "/taɪp/",
   "collo": [
    "type your name",
    "type here"
   ],
   "fam": [
    "typing"
   ]
  },
  "upload": {
   "pos": "v, n",
   "ipa": "/ˈʌploʊd/ (n) · /ʌpˈloʊd/ (v)",
   "collo": [
    "upload a file",
    "upload a photo"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "download",
     "vi": "tải xuống",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈdaʊnloʊd/",
     "collo": "download the report · download the app"
    }
   ]
  },
  "download": {
   "pos": "v, n",
   "ipa": "/ˈdaʊnloʊd/",
   "collo": [
    "download the report",
    "download the app"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "upload",
     "vi": "tải lên",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈʌploʊd/ (n) · /ʌpˈloʊd/ (v)",
     "collo": "upload a file · upload a photo"
    }
   ]
  },
  "sync": {
   "pos": "v",
   "ipa": "/sɪŋk/",
   "collo": [
    "sync data",
    "in sync",
    "out of sync"
   ],
   "fam": [
    "synchronize"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "update",
     "vi": "cập nhật",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ʌpˈdeɪt/ (v) · /ˈʌpdeɪt/ (n)",
     "collo": "update the status · latest update · send an update"
    }
   ]
  },
  "notification": {
   "pos": "n",
   "ipa": "/ˌnoʊtɪfɪˈkeɪʃn/",
   "collo": [
    "get a notification",
    "push notification",
    "turn off notifications"
   ],
   "fam": [
    "notify"
   ]
  },
  "alert": {
   "pos": "v, n, adj",
   "ipa": "/əˈlɜːrt/",
   "collo": [
    "send an alert",
    "stock alert"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "warning",
     "vi": "cảnh báo",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈwɔːrnɪŋ/",
     "collo": "show a warning · warning message"
    }
   ]
  },
  "message template": {
   "pos": "cụm",
   "ipa": "/ˈmesɪdʒ ˈtemplæt/",
   "collo": [
    "use a message template",
    "edit the template"
   ]
  },
  "channel": {
   "pos": "n",
   "ipa": "/ˈtʃænl/",
   "collo": [
    "Slack channel",
    "send by channel",
    "SMS channel"
   ]
  },
  "link": {
   "pos": "n, v",
   "ipa": "/lɪŋk/",
   "collo": [
    "click the link",
    "send a link",
    "the link doesn't work"
   ]
  },
  "code": {
   "pos": "n",
   "ipa": "/koʊd/",
   "collo": [
    "enter the code",
    "discount code",
    "product code"
   ]
  },
  "number": {
   "pos": "n, v",
   "ipa": "/ˈnʌmbər/",
   "collo": [
    "phone number",
    "invoice number",
    "a number of"
   ]
  },
  "quantity": {
   "pos": "n",
   "ipa": "/ˈkwɑːntəti/",
   "collo": [
    "enter the quantity",
    "large quantity"
   ],
   "diff": "quantity = số lượng (đếm được) · amount = số tiền, lượng",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "amount",
     "vi": "số tiền",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/əˈmaʊnt/",
     "diff": "quantity = số lượng (đếm được) · amount = số tiền, lượng",
     "collo": "the amount · a small amount · total amount"
    }
   ]
  },
  "unit": {
   "pos": "n",
   "ipa": "/ˈjuːnɪt/",
   "collo": [
    "per unit",
    "unit price"
   ]
  },
  "percent": {
   "pos": "n, adj/adv",
   "ipa": "/pərˈsent/",
   "collo": [
    "10 percent",
    "percent off"
   ],
   "fam": [
    "percentage"
   ]
  },
  "daily": {
   "pos": "adj, adv",
   "ipa": "/ˈdeɪli/",
   "collo": [
    "daily report",
    "daily task"
   ],
   "fam": [
    "day"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "every day",
     "vi": "mỗi ngày",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "every day (2 chữ, trạng từ) · everyday (tính từ: everyday life)",
     "collo": "I study every day"
    }
   ]
  },
  "weekly": {
   "pos": "adj",
   "ipa": "/ˈwiːkli/",
   "collo": [
    "weekly meeting",
    "weekly report"
   ],
   "fam": [
    "week"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "every week",
     "vi": "mỗi tuần",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "we meet every week"
    }
   ]
  },
  "monthly": {
   "pos": "adj",
   "ipa": "/ˈmʌnθli/",
   "collo": [
    "monthly report",
    "monthly fee"
   ],
   "fam": [
    "month"
   ]
  },
  "yearly": {
   "pos": "adj, adv",
   "ipa": "/ˈjɪrli/",
   "collo": [
    "yearly plan",
    "yearly fee"
   ],
   "fam": [
    "year"
   ]
  },
  "audit log": {
   "pos": "cụm",
   "ipa": "/ˈɔːdɪt lɔːɡ/",
   "collo": [
    "check the audit log",
    "in the audit log"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "history",
     "vi": "lịch sử",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈhɪstri/",
     "collo": "medical history · payment history · order history"
    }
   ]
  },
  "access": {
   "pos": "n, v",
   "ipa": "/ˈækses/",
   "collo": [
    "have access",
    "give access",
    "no access"
   ],
   "fam": [
    "accessible"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "permission",
     "vi": "quyền",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/pərˈmɪʃn/",
     "collo": "have permission · give permission · no permission"
    }
   ]
  },
  "round the table": {
   "pos": "cụm",
   "ipa": "/raʊnd ðə ˈteɪbl/",
   "collo": [
    "go round the table",
    "let's go round the table"
   ]
  },
  "turn": {
   "pos": "v, n",
   "ipa": "/tɜːrn/",
   "collo": [
    "your turn",
    "take turns",
    "my turn"
   ]
  },
  "split": {
   "pos": "v, n",
   "ipa": "/splɪt/",
   "collo": [
    "split the task",
    "split into two"
   ]
  },
  "board": {
   "pos": "n, v",
   "ipa": "/bɔːrd/",
   "collo": [
    "on the board",
    "task board",
    "update the board"
   ]
  },
  "timeline": {
   "pos": "n",
   "ipa": "/ˈtaɪmlaɪn/",
   "collo": [
    "project timeline",
    "tight timeline"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "schedule",
     "vi": "lịch",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈskedʒuːl/",
     "collo": "on schedule · busy schedule · schedule a meeting"
    }
   ]
  },
  "milestone": {
   "pos": "n",
   "ipa": "/ˈmaɪlstoʊn/",
   "collo": [
    "reach a milestone",
    "next milestone"
   ],
   "diff": "milestone = mốc lớn · deadline = hạn chót"
  },
  "kick-off": {
   "pos": "cụm",
   "ipa": "/ˈkɪk ɔːf/",
   "collo": [
    "kick-off meeting",
    "project kick-off"
   ],
   "fam": [
    "kick off (v)"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "start",
     "vi": "bắt đầu",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/stɑːrt/",
     "diff": "start = thường dùng hơn begin",
     "collo": "start a meeting · start work · start on Monday"
    }
   ]
  },
  "retrospective": {
   "pos": "n",
   "ipa": "/ˌretrəˈspektɪv/",
   "collo": [
    "sprint retrospective",
    "in the retro"
   ]
  },
  "went well": {
   "pos": "cụm",
   "ipa": "/went wel/",
   "collo": [
    "what went well",
    "it went well"
   ]
  },
  "improve": {
   "pos": "v",
   "ipa": "/ɪmˈpruːv/",
   "collo": [
    "improve the process",
    "need to improve"
   ],
   "fam": [
    "improvement"
   ]
  },
  "freeze": {
   "pos": "v",
   "ipa": "/friːz/",
   "collo": [
    "code freeze",
    "freeze the scope"
   ],
   "fam": [
    "frozen"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "lock",
     "vi": "khóa",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/lɑːk/",
     "collo": "lock the door · lock the account"
    }
   ]
  },
  "rushed": {
   "pos": "adj",
   "ipa": "/rʌʃt/",
   "collo": [
    "feel rushed",
    "a rushed release"
   ],
   "fam": [
    "rush"
   ]
  },
  "check in": {
   "pos": "cụm",
   "ipa": "/tʃek ɪn/",
   "collo": [
    "quick check-in",
    "check in with the team"
   ],
   "fam": [
    "check-in (n)"
   ]
  },
  "catch up": {
   "pos": "cụm",
   "ipa": "/kætʃ ʌp/",
   "collo": [
    "catch up on",
    "quick catch-up"
   ],
   "fam": [
    "catch-up (n)"
   ]
  },
  "align": {
   "pos": "v",
   "ipa": "/əˈlaɪn/",
   "collo": [
    "align on",
    "align with the team"
   ],
   "fam": [
    "alignment"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "agree",
     "vi": "đồng ý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/əˈɡriː/",
     "collo": "I agree · agree with · agree to"
    }
   ]
  },
  "consensus": {
   "pos": "n",
   "ipa": "/kənˈsensəs/",
   "collo": [
    "reach a consensus",
    "no consensus"
   ]
  },
  "vote": {
   "pos": "n, v",
   "ipa": "/voʊt/",
   "collo": [
    "vote on",
    "take a vote"
   ],
   "fam": [
    "voter"
   ]
  },
  "proposal": {
   "pos": "n",
   "ipa": "/prəˈpoʊzl/",
   "collo": [
    "a proposal",
    "send a proposal",
    "new proposal"
   ],
   "fam": [
    "propose"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "suggestion",
     "vi": "đề xuất",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/səˈdʒestʃən/",
     "collo": "make a suggestion · any suggestions?"
    }
   ]
  },
  "alternative": {
   "pos": "n, adj",
   "ipa": "/ɔːlˈtɜːrnətɪv/",
   "collo": [
    "an alternative",
    "alternative solution"
   ],
   "fam": [
    "alternatively"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "option",
     "vi": "lựa chọn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈɑːpʃn/",
     "collo": "an option · choose an option · another option"
    }
   ]
  },
  "trade-off": {
   "pos": "cụm",
   "ipa": "/ˈtreɪd ɔːf/",
   "collo": [
    "a trade-off",
    "the trade-off is"
   ]
  },
  "pros and cons": {
   "pos": "cụm",
   "ipa": "/proʊz ənd kɑːnz/",
   "collo": [
    "the pros and cons of",
    "weigh the pros and cons"
   ]
  },
  "impact": {
   "pos": "n, v",
   "ipa": "/ˈɪmpækt/",
   "collo": [
    "big impact",
    "impact on users",
    "low impact"
   ]
  },
  "effort": {
   "pos": "n",
   "ipa": "/ˈefərt/",
   "collo": [
    "a lot of effort",
    "low effort",
    "make an effort"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "work",
     "vi": "làm việc",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/wɜːrk/",
     "diff": "work = việc nói chung · job = một công việc",
     "collo": "go to work · work from home · at work"
    }
   ]
  },
  "capacity": {
   "pos": "n",
   "ipa": "/kəˈpæsəti/",
   "collo": [
    "no capacity",
    "team capacity"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "time",
     "vi": "thời gian",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/taɪm/",
     "collo": "on time · free time · have time"
    }
   ]
  },
  "workload": {
   "pos": "n",
   "ipa": "/ˈwɜːrkloʊd/",
   "collo": [
    "heavy workload",
    "reduce the workload"
   ]
  },
  "overtime": {
   "pos": "n",
   "ipa": "/ˈoʊvərtaɪm/",
   "collo": [
    "work overtime",
    "do overtime"
   ]
  },
  "on schedule": {
   "pos": "cụm",
   "ipa": "/ɑːn ˈskedʒuːl/",
   "collo": [
    "we're on schedule",
    "keep on schedule"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "on track",
     "vi": "đúng tiến độ",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ɑːn træk/",
     "collo": "be on track · keep on track"
    },
    {
     "kind": "trai-nghia",
     "en": "behind schedule",
     "vi": "chậm tiến độ",
     "dir": "en-vi",
     "pos": "cụm",
     "ipa": "/bɪˈhaɪnd ˈskedʒuːl/",
     "collo": "a bit behind schedule · fall behind schedule"
    }
   ]
  },
  "behind schedule": {
   "pos": "cụm",
   "ipa": "/bɪˈhaɪnd ˈskedʒuːl/",
   "collo": [
    "a bit behind schedule",
    "fall behind schedule"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "late",
     "vi": "trễ",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/leɪt/",
     "collo": "be late · late payment · too late"
    },
    {
     "kind": "dong-nghia",
     "en": "delayed",
     "vi": "chậm trễ",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/dɪˈleɪd/",
     "collo": "delayed flight · the release is delayed"
    },
    {
     "kind": "trai-nghia",
     "en": "ahead of schedule",
     "vi": "vượt tiến độ",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/əˈhed əv ˈskedʒuːl/",
     "collo": "finish ahead of schedule"
    }
   ]
  },
  "ahead of schedule": {
   "pos": "cụm",
   "ipa": "/əˈhed əv ˈskedʒuːl/",
   "collo": [
    "finish ahead of schedule"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "early",
     "vi": "sớm",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/ˈɜːrli/",
     "collo": "early morning · get up early · too early"
    },
    {
     "kind": "trai-nghia",
     "en": "behind schedule",
     "vi": "chậm tiến độ",
     "dir": "en-vi",
     "pos": "cụm",
     "ipa": "/bɪˈhaɪnd ˈskedʒuːl/",
     "collo": "a bit behind schedule · fall behind schedule"
    }
   ]
  },
  "out of time": {
   "pos": "cụm",
   "ipa": "/aʊt əv taɪm/",
   "collo": [
    "we're out of time",
    "run out of time"
   ]
  },
  "last question": {
   "pos": "cụm",
   "ipa": "/læst ˈkwestʃən/",
   "collo": [
    "one last question",
    "the last question"
   ]
  },
  "same page": {
   "pos": "cụm",
   "ipa": "/seɪm peɪdʒ/",
   "collo": [
    "on the same page",
    "get on the same page"
   ]
  },
  "take notes": {
   "pos": "cụm",
   "ipa": "/teɪk noʊts/",
   "collo": [
    "take notes",
    "I'll take notes"
   ],
   "fam": [
    "note"
   ]
  },
  "action items": {
   "pos": "cụm",
   "ipa": "/ˈækʃn ˈaɪtəmz/",
   "collo": [
    "list the action items",
    "follow up on action items"
   ]
  },
  "assign": {
   "pos": "v",
   "ipa": "/əˈsaɪn/",
   "collo": [
    "assign a task",
    "assign to"
   ],
   "fam": [
    "assignment"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "give",
     "vi": "đưa",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɡɪv/",
     "collo": "give me · give feedback"
    }
   ]
  },
  "volunteer": {
   "pos": "n, v",
   "ipa": "/ˌvɑːlənˈtɪr/",
   "collo": [
    "volunteer to",
    "any volunteers?"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "offer",
     "vi": "đề nghị, ưu đãi",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈɔːfər/",
     "collo": "offer a discount · special offer"
    }
   ]
  },
  "in charge of": {
   "pos": "cụm",
   "ipa": "/ɪn tʃɑːrdʒ əv/",
   "collo": [
    "in charge of the release"
   ]
  },
  "contact person": {
   "pos": "cụm",
   "ipa": "/ˈkɑːntækt ˈpɜːrsn/",
   "collo": [
    "the contact person",
    "main contact person"
   ]
  },
  "stakeholder": {
   "pos": "n",
   "ipa": "/ˈsteɪkhoʊldər/",
   "collo": [
    "key stakeholders",
    "update the stakeholders"
   ]
  },
  "sponsor": {
   "pos": "v, n",
   "ipa": "/ˈspɑːnsər/",
   "collo": [
    "project sponsor"
   ]
  },
  "teammate": {
   "pos": "n",
   "ipa": "/ˈtiːmmeɪt/",
   "collo": [
    "my teammate",
    "new teammate"
   ],
   "fam": [
    "team"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "colleague",
     "vi": "đồng nghiệp",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈkɑːliːɡ/",
     "diff": "colleague = đồng nghiệp nói chung · teammate = cùng nhóm",
     "collo": "my colleague · a colleague from"
    }
   ]
  },
  "colleague": {
   "pos": "n",
   "ipa": "/ˈkɑːliːɡ/",
   "collo": [
    "my colleague",
    "a colleague from"
   ],
   "diff": "colleague = đồng nghiệp nói chung · teammate = cùng nhóm"
  },
  "newcomer": {
   "pos": "n",
   "ipa": "/ˈnuːkʌmər/",
   "collo": [
    "welcome the newcomer",
    "newcomers"
   ]
  },
  "welcome": {
   "pos": "exclam, v, adj, n",
   "ipa": "/ˈwelkəm/",
   "collo": [
    "welcome to the team",
    "you're welcome"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "greet",
     "vi": "chào hỏi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɡriːt/",
     "collo": "greet guests · greet everyone"
    }
   ]
  },
  "introduce": {
   "pos": "v",
   "ipa": "/ˌɪntrəˈduːs/",
   "collo": [
    "introduce myself",
    "let me introduce"
   ],
   "fam": [
    "introduction"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "present",
     "vi": "trình bày",
     "dir": "vi-en",
     "pos": "adj, n, v",
     "ipa": "/prɪˈzent/",
     "collo": "present the demo · present the results"
    }
   ]
  },
  "onboarding": {
   "pos": "n",
   "ipa": "/ˈɑːnbɔːrdɪŋ/",
   "collo": [
    "onboarding plan",
    "during onboarding"
   ],
   "fam": [
    "onboard"
   ]
  },
  "incident": {
   "pos": "n",
   "ipa": "/ˈɪnsɪdənt/",
   "collo": [
    "an incident",
    "incident report",
    "major incident"
   ],
   "diff": "incident = sự cố lớn có xử lý · issue = vấn đề nói chung",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "issue",
     "vi": "vấn đề",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈɪʃuː/",
     "diff": "incident = sự cố lớn có xử lý · issue = vấn đề nói chung",
     "collo": "have an issue · small issue · fix the issue"
    }
   ]
  },
  "outage": {
   "pos": "n",
   "ipa": "/ˈaʊtɪdʒ/",
   "collo": [
    "system outage",
    "during the outage"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "downtime",
     "vi": "thời gian ngừng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈdaʊntaɪm/",
     "collo": "planned downtime · no downtime"
    }
   ]
  },
  "failing": {
   "pos": "adj",
   "ipa": "/ˈfeɪlɪŋ/",
   "collo": [
    "the payment is failing",
    "tests are failing"
   ],
   "fam": [
    "fail"
   ]
  },
  "down": {
   "pos": "adv, prep",
   "ipa": "/daʊn/",
   "collo": [
    "the system is down",
    "go down"
   ]
  },
  "gateway": {
   "pos": "n",
   "ipa": "/ˈɡeɪtweɪ/",
   "collo": [
    "payment gateway"
   ]
  },
  "reproduce": {
   "pos": "v",
   "ipa": "/ˌriːprəˈduːs/",
   "collo": [
    "can't reproduce",
    "steps to reproduce"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "repeat",
     "vi": "nhắc lại",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈpiːt/",
     "collo": "repeat that · repeat the question"
    }
   ]
  },
  "log a bug": {
   "pos": "cụm",
   "ipa": "/lɔːɡ ə bʌɡ/",
   "collo": [
    "log a bug in Jira",
    "please log a bug"
   ]
  },
  "severity": {
   "pos": "n",
   "ipa": "/sɪˈverəti/",
   "collo": [
    "high severity",
    "severity level"
   ],
   "fam": [
    "severe"
   ],
   "diff": "severity = mức nghiêm trọng · priority = làm trước hay sau"
  },
  "critical": {
   "pos": "adj",
   "ipa": "/ˈkrɪtɪkl/",
   "collo": [
    "critical bug",
    "critical issue"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "serious",
     "vi": "nghiêm túc",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsɪriəs/",
     "collo": "serious problem · are you serious?"
    }
   ]
  },
  "minor": {
   "pos": "adj",
   "ipa": "/ˈmaɪnər/",
   "collo": [
    "minor issue",
    "minor change"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "small",
     "vi": "nhỏ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/smɔːl/",
     "collo": "small change · small issue"
    }
   ]
  },
  "root cause": {
   "pos": "cụm",
   "ipa": "/ruːt kɔːz/",
   "collo": [
    "find the root cause",
    "the root cause was"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cause",
     "vi": "nguyên nhân",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/kɔːz/",
     "diff": "cause = gây ra (sự cố) · reason = lý do (giải thích)",
     "collo": "the cause of · root cause · cause a problem"
    }
   ]
  },
  "hotfix": {
   "pos": "n",
   "ipa": "/ˈhɑːtfɪks/",
   "collo": [
    "release a hotfix",
    "deploy a hotfix"
   ]
  },
  "rollback": {
   "pos": "n",
   "ipa": "/ˈroʊlbæk/",
   "collo": [
    "do a rollback",
    "roll back the release"
   ],
   "fam": [
    "roll back (v)"
   ]
  },
  "downtime": {
   "pos": "n",
   "ipa": "/ˈdaʊntaɪm/",
   "collo": [
    "planned downtime",
    "no downtime"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "outage",
     "vi": "mất dịch vụ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈaʊtɪdʒ/",
     "collo": "system outage · during the outage"
    }
   ]
  },
  "maintenance": {
   "pos": "n",
   "ipa": "/ˈmeɪntənəns/",
   "collo": [
    "scheduled maintenance",
    "under maintenance"
   ],
   "fam": [
    "maintain"
   ]
  },
  "go live": {
   "pos": "cụm",
   "ipa": "/ɡoʊ laɪv/",
   "collo": [
    "go live on Monday",
    "when do we go live?"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "release",
     "vi": "bản phát hành",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈliːs/",
     "collo": "new release · release date · release notes"
    }
   ]
  },
  "go-live date": {
   "pos": "cụm",
   "ipa": "/ɡoʊ laɪv deɪt/",
   "collo": [
    "the go-live date",
    "move the go-live date"
   ]
  },
  "test site": {
   "pos": "cụm",
   "ipa": "/test saɪt/",
   "collo": [
    "on the test site",
    "check the test site"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "production",
     "vi": "môi trường thật",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/prəˈdʌkʃn/",
     "collo": "in production · production server"
    }
   ]
  },
  "production": {
   "pos": "n",
   "ipa": "/prəˈdʌkʃn/",
   "collo": [
    "in production",
    "production server"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "live",
     "vi": "đã đưa lên (bản thật)",
     "dir": "vi-en",
     "pos": "v, adj, adv",
     "ipa": "/laɪv/",
     "diff": "live (adj) đọc /laɪv/",
     "collo": "go live · live now · the live site"
    },
    {
     "kind": "trai-nghia",
     "en": "test site",
     "vi": "trang thử nghiệm",
     "dir": "en-vi",
     "pos": "cụm",
     "ipa": "/test saɪt/",
     "collo": "on the test site · check the test site"
    }
   ]
  },
  "passed": {
   "pos": "v (quá khứ của pass)",
   "ipa": "/pæst/",
   "collo": [
    "the test passed",
    "all tests passed"
   ],
   "fam": [
    "pass"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "failed",
     "vi": "không đạt",
     "dir": "vi-en",
     "pos": "v (quá khứ của fail)",
     "ipa": "/feɪld/",
     "collo": "the test failed · payment failed"
    }
   ]
  },
  "failed": {
   "pos": "v (quá khứ của fail)",
   "ipa": "/feɪld/",
   "collo": [
    "the test failed",
    "payment failed"
   ],
   "fam": [
    "fail",
    "failure"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "passed",
     "vi": "đạt",
     "dir": "vi-en",
     "pos": "v (quá khứ của pass)",
     "ipa": "/pæst/",
     "collo": "the test passed · all tests passed"
    }
   ]
  },
  "except": {
   "pos": "prep, conj",
   "ipa": "/ɪkˈsept/",
   "collo": [
    "except Sunday",
    "everything except"
   ],
   "fam": [
    "exception"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "but",
     "vi": "nhưng",
     "dir": "vi-en",
     "pos": "conj, prep"
    }
   ]
  },
  "acceptance": {
   "pos": "n",
   "ipa": "/əkˈseptəns/",
   "collo": [
    "acceptance test",
    "user acceptance"
   ],
   "fam": [
    "accept"
   ]
  },
  "sign off": {
   "pos": "cụm",
   "ipa": "/saɪn ɔːf/",
   "collo": [
    "sign off on",
    "client sign-off"
   ],
   "fam": [
    "sign-off (n)"
   ]
  },
  "ready for testing": {
   "pos": "cụm",
   "ipa": "/ˈredi fər ˈtestɪŋ/",
   "collo": [
    "it's ready for testing"
   ]
  },
  "regression": {
   "pos": "n",
   "ipa": "/rɪˈɡreʃn/",
   "collo": [
    "regression bug",
    "regression test"
   ]
  },
  "monitor": {
   "pos": "n, v",
   "ipa": "/ˈmɑːnɪtər/",
   "collo": [
    "monitor the system",
    "keep monitoring"
   ],
   "fam": [
    "monitoring"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "watch",
     "vi": "xem",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/wɑːtʃ/",
     "diff": "watch = xem lâu, chú ý · see = thấy",
     "collo": "watch TV · watch a movie"
    }
   ]
  },
  "stable": {
   "pos": "adj",
   "ipa": "/ˈsteɪbl/",
   "collo": [
    "the system is stable",
    "stable version"
   ],
   "fam": [
    "stability"
   ]
  },
  "temporary": {
   "pos": "adj",
   "ipa": "/ˈtempəreri/",
   "collo": [
    "temporary fix",
    "temporary solution"
   ],
   "fam": [
    "temporarily"
   ]
  },
  "permanent": {
   "pos": "adj",
   "ipa": "/ˈpɜːrmənənt/",
   "collo": [
    "permanent fix",
    "permanent solution"
   ],
   "fam": [
    "permanently"
   ]
  },
  "affected": {
   "pos": "adj",
   "ipa": "/əˈfektɪd/",
   "collo": [
    "affected users",
    "affected by"
   ],
   "fam": [
    "affect"
   ]
  },
  "impact on users": {
   "pos": "cụm",
   "ipa": "/ˈɪmpækt ɑːn ˈjuːzərz/",
   "collo": [
    "low impact on users",
    "no impact on users"
   ]
  },
  "status page": {
   "pos": "cụm",
   "ipa": "/ˈsteɪtəs peɪdʒ/",
   "collo": [
    "check the status page",
    "update the status page"
   ]
  },
  "estimated time": {
   "pos": "cụm",
   "ipa": "/ˈestɪmeɪtɪd taɪm/",
   "collo": [
    "estimated time to fix"
   ],
   "fam": [
    "estimate"
   ]
  },
  "resolved": {
   "pos": "adj",
   "ipa": "/rɪˈzɑːlvd/",
   "collo": [
    "the issue is resolved",
    "fully resolved"
   ],
   "fam": [
    "resolve"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "open",
     "vi": "mở",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/ˈoʊpən/",
     "collo": "open a file · open the app · open a tab"
    }
   ]
  },
  "post-mortem": {
   "pos": "cụm",
   "ipa": "/ˌpoʊst ˈmɔːrtəm/",
   "collo": [
    "write a post-mortem",
    "post-mortem meeting"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "review",
     "vi": "xem lại, rà soát",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/rɪˈvjuː/",
     "collo": "review the data · code review · review again"
    }
   ]
  },
  "chain": {
   "pos": "n, v",
   "ipa": "/tʃeɪn/",
   "collo": [
    "clinic chain",
    "a chain of stores"
   ]
  },
  "client success": {
   "pos": "cụm",
   "ipa": "/ˈklaɪənt səkˈses/",
   "collo": [
    "client success team",
    "talk to client success"
   ]
  },
  "renewal": {
   "pos": "n",
   "ipa": "/rɪˈnuːəl/",
   "collo": [
    "contract renewal",
    "renewal date"
   ],
   "fam": [
    "renew"
   ]
  },
  "quote": {
   "pos": "v, n",
   "ipa": "/kwoʊt/",
   "collo": [
    "send a quote",
    "price quote"
   ],
   "diff": "quote = báo giá chính thức · estimate = ước tính"
  },
  "invoice date": {
   "pos": "cụm",
   "ipa": "/ˈɪnvɔɪs deɪt/",
   "collo": [
    "the invoice date",
    "check the invoice date"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "due date",
     "vi": "ngày đến hạn",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/duː deɪt/",
     "collo": "the due date · before the due date"
    }
   ]
  },
  "due date": {
   "pos": "cụm",
   "ipa": "/duː deɪt/",
   "collo": [
    "the due date",
    "before the due date"
   ]
  },
  "overdue": {
   "pos": "adj",
   "ipa": "/ˌoʊvərˈduː/",
   "collo": [
    "overdue invoice",
    "10 days overdue"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "late",
     "vi": "trễ",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/leɪt/",
     "collo": "be late · late payment · too late"
    },
    {
     "kind": "trai-nghia",
     "en": "on time",
     "vi": "đúng giờ",
     "dir": "en-vi",
     "pos": "cụm",
     "diff": "on time = đúng giờ · in time = kịp lúc",
     "collo": "arrive on time · finish on time"
    }
   ]
  },
  "payment terms": {
   "pos": "cụm",
   "ipa": "/ˈpeɪmənt tɜːrmz/",
   "collo": [
    "payment terms are 30 days"
   ]
  },
  "trial period": {
   "pos": "cụm",
   "ipa": "/ˈtraɪəl ˈpɪriəd/",
   "collo": [
    "during the trial period",
    "a 30-day trial period"
   ]
  },
  "subscription": {
   "pos": "n",
   "ipa": "/səbˈskrɪpʃn/",
   "collo": [
    "monthly subscription",
    "cancel the subscription"
   ],
   "fam": [
    "subscribe"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "plan",
     "vi": "kế hoạch",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/plæn/",
     "collo": "make a plan · the plan is · plan to"
    }
   ]
  },
  "license": {
   "pos": "n",
   "ipa": "/ˈlaɪsns/",
   "collo": [
    "user license",
    "buy a license"
   ]
  },
  "feature request": {
   "pos": "cụm",
   "ipa": "/ˈfiːtʃər rɪˈkwest/",
   "collo": [
    "send a feature request",
    "log a feature request"
   ]
  },
  "roadmap": {
   "pos": "n",
   "ipa": "/ˈroʊdmæp/",
   "collo": [
    "on the roadmap",
    "product roadmap"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "plan",
     "vi": "kế hoạch",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/plæn/",
     "collo": "make a plan · the plan is · plan to"
    }
   ]
  },
  "competitor": {
   "pos": "n",
   "ipa": "/kəmˈpetɪtər/",
   "collo": [
    "our competitor",
    "main competitor"
   ],
   "fam": [
    "compete",
    "competition"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "partner",
     "vi": "đối tác",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈpɑːrtnər/",
     "collo": "business partner"
    }
   ]
  },
  "growth": {
   "pos": "n",
   "ipa": "/ɡroʊθ/",
   "collo": [
    "fast growth",
    "sales growth"
   ],
   "fam": [
    "grow"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "increase",
     "vi": "tăng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ɪnˈkriːs/ (v) · /ˈɪnkriːs/ (n)",
     "collo": "increase by 10% · a big increase"
    }
   ]
  },
  "target": {
   "pos": "n, v",
   "ipa": "/ˈtɑːrɡɪt/",
   "collo": [
    "sales target",
    "reach the target"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "goal",
     "vi": "mục tiêu",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ɡoʊl/",
     "collo": "main goal · reach a goal · set a goal"
    }
   ]
  },
  "insight": {
   "pos": "n",
   "ipa": "/ˈɪnsaɪt/",
   "collo": [
    "a useful insight",
    "customer insights"
   ]
  },
  "trend": {
   "pos": "n",
   "ipa": "/trend/",
   "collo": [
    "a new trend",
    "trend is going up"
   ],
   "fam": [
    "trendy"
   ]
  },
  "increase": {
   "pos": "v, n",
   "ipa": "/ɪnˈkriːs/ (v) · /ˈɪnkriːs/ (n)",
   "collo": [
    "increase by 10%",
    "a big increase"
   ]
  },
  "decrease": {
   "pos": "v, n",
   "ipa": "/dɪˈkriːs/ (v) · /ˈdiːkriːs/ (n)",
   "collo": [
    "decrease by 5%",
    "a small decrease"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "drop",
     "vi": "thả",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/drɑːp/",
     "collo": "drag and drop · drop it here"
    },
    {
     "kind": "trai-nghia",
     "en": "increase",
     "vi": "tăng",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/ɪnˈkriːs/ (v) · /ˈɪnkriːs/ (n)",
     "collo": "increase by 10% · a big increase"
    }
   ]
  },
  "stay the same": {
   "pos": "cụm",
   "ipa": "/steɪ ðə seɪm/",
   "collo": [
    "sales stayed the same"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "change",
     "vi": "thay đổi",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃeɪndʒ/",
     "collo": "make a change · change the date · small change"
    }
   ]
  },
  "compared to": {
   "pos": "cụm",
   "ipa": "/kəmˈperd tuː/",
   "collo": [
    "compared to last month"
   ],
   "fam": [
    "compare"
   ]
  },
  "last month": {
   "pos": "cụm",
   "ipa": "/læst mʌnθ/",
   "collo": [
    "last month's report",
    "since last month"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "next month",
     "vi": "tháng sau",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "from next month · next month's plan"
    }
   ]
  },
  "this quarter": {
   "pos": "cụm",
   "ipa": "/ðɪs ˈkwɔːrtər/",
   "collo": [
    "this quarter's target",
    "in this quarter"
   ],
   "fam": [
    "quarterly"
   ]
  },
  "per month": {
   "pos": "cụm",
   "ipa": "/pər mʌnθ/",
   "collo": [
    "$50 per month"
   ]
  },
  "on average": {
   "pos": "cụm",
   "ipa": "/ɑːn ˈævərɪdʒ/",
   "collo": [
    "on average, …"
   ],
   "fam": [
    "average"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "usually",
     "vi": "thường thường",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈjuːʒuəli/",
     "collo": "I usually · usually on Monday"
    }
   ]
  },
  "satisfied": {
   "pos": "adj",
   "ipa": "/ˈsætɪsfaɪd/",
   "collo": [
    "satisfied with",
    "very satisfied"
   ],
   "fam": [
    "satisfaction"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "happy",
     "vi": "vui",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈhæpi/",
     "diff": "happy = vui lâu · glad = mừng vì một việc",
     "collo": "feel happy · happy with · happy birthday"
    }
   ]
  },
  "complaint": {
   "pos": "n",
   "ipa": "/kəmˈpleɪnt/",
   "collo": [
    "make a complaint",
    "customer complaint"
   ],
   "fam": [
    "complain"
   ]
  },
  "expectation": {
   "pos": "n",
   "ipa": "/ˌekspekˈteɪʃn/",
   "collo": [
    "meet expectations",
    "high expectations"
   ],
   "fam": [
    "expect"
   ]
  },
  "trust": {
   "pos": "n, v",
   "ipa": "/trʌst/",
   "collo": [
    "build trust",
    "trust the system"
   ],
   "fam": [
    "trustworthy"
   ]
  },
  "relationship": {
   "pos": "n",
   "ipa": "/rɪˈleɪʃnʃɪp/",
   "collo": [
    "good relationship",
    "client relationship"
   ],
   "fam": [
    "relate"
   ]
  },
  "long-term": {
   "pos": "adj, adv",
   "ipa": "/ˌlɔːŋ ˈtɜːrm/",
   "collo": [
    "long-term plan",
    "long-term client"
   ]
  },
  "short-term": {
   "pos": "adj",
   "ipa": "/ˌʃɔːrt ˈtɜːrm/",
   "collo": [
    "short-term fix",
    "short-term goal"
   ]
  },
  "win-win": {
   "pos": "cụm",
   "ipa": "/ˌwɪn ˈwɪn/",
   "collo": [
    "a win-win situation"
   ]
  },
  "to be fair": {
   "pos": "cụm",
   "ipa": "/tə bi fer/",
   "collo": [
    "to be fair, …"
   ]
  },
  "on the other hand": {
   "pos": "cụm",
   "ipa": "/ɑːn ði ˈʌðər hænd/",
   "collo": [
    "on the other hand, …"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "however",
     "vi": "tuy nhiên",
     "dir": "vi-en",
     "pos": "adv, conj",
     "ipa": "/haʊˈevər/",
     "diff": "however đứng đầu câu, có dấu phẩy",
     "collo": "however, …"
    }
   ]
  },
  "in other words": {
   "pos": "cụm",
   "ipa": "/ɪn ˈʌðər wɜːrdz/",
   "collo": [
    "in other words, …"
   ]
  },
  "the thing is": {
   "pos": "cụm",
   "ipa": "/ðə θɪŋ ɪz/",
   "collo": [
    "the thing is, …"
   ]
  },
  "let me think": {
   "pos": "cụm",
   "ipa": "/let mi θɪŋk/",
   "collo": [
    "let me think about it"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "one moment",
     "vi": "chờ một chút",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "one moment, please"
    }
   ]
  },
  "good to know": {
   "pos": "cụm",
   "ipa": "/ɡʊd tə noʊ/",
   "collo": [
    "good to know, thanks"
   ]
  },
  "no worries": {
   "pos": "cụm",
   "ipa": "/noʊ ˈwɜːriz/",
   "collo": [
    "no worries at all"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "no problem",
     "vi": "không vấn đề gì",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "no problem at all"
    }
   ]
  },
  "sounds good": {
   "pos": "cụm",
   "ipa": "/saʊndz ɡʊd/",
   "collo": [
    "sounds good to me"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "great",
     "vi": "tuyệt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɡreɪt/",
     "collo": "great job · sounds great"
    }
   ]
  },
  "makes sense": {
   "pos": "cụm",
   "ipa": "/meɪks sens/",
   "collo": [
    "that makes sense"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I see",
     "vi": "tôi hiểu rồi",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I see, thanks"
    }
   ]
  },
  "i'm not sure": {
   "pos": "cụm",
   "ipa": "/aɪm nɑːt ʃʊr/",
   "collo": [
    "I'm not sure about that"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I don't know",
     "vi": "tôi không biết",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I don't know yet"
    }
   ]
  },
  "i'll find out": {
   "pos": "cụm",
   "ipa": "/aɪl faɪnd aʊt/",
   "collo": [
    "I'll find out and let you know"
   ]
  },
  "keep me posted": {
   "pos": "cụm",
   "ipa": "/kiːp mi ˈpoʊstɪd/",
   "collo": [
    "please keep me posted"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "let me know",
     "vi": "báo tôi biết",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/let mi noʊ/",
     "collo": "let me know if · please let me know"
    }
   ]
  },
  "take your time": {
   "pos": "cụm",
   "ipa": "/teɪk jər taɪm/",
   "collo": [
    "take your time, no rush"
   ]
  },
  "just in case": {
   "pos": "cụm",
   "ipa": "/dʒʌst ɪn keɪs/",
   "collo": [
    "just in case it fails"
   ]
  },
  "as far as i know": {
   "pos": "cụm",
   "ipa": "/æz fɑːr æz aɪ noʊ/",
   "collo": [
    "as far as I know, …"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I think",
     "vi": "tôi nghĩ là",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I think so · I think it's OK"
    }
   ]
  },
  "if i'm not wrong": {
   "pos": "cụm",
   "ipa": "/ɪf aɪm nɑːt rɔːŋ/",
   "collo": [
    "if I'm not wrong, …"
   ]
  },
  "long story short": {
   "pos": "cụm",
   "ipa": "/lɔːŋ ˈstɔːri ʃɔːrt/",
   "collo": [
    "long story short, …"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "in short",
     "vi": "tóm lại",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ɪn ʃɔːrt/",
     "collo": "in short, it works"
    }
   ]
  },
  "for now": {
   "pos": "cụm",
   "ipa": "/fər naʊ/",
   "collo": [
    "that's all for now",
    "it works for now"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "at the moment",
     "vi": "lúc này",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/æt ðə ˈmoʊmənt/",
     "collo": "at the moment, I'm busy"
    }
   ]
  },
  "so far": {
   "pos": "cụm",
   "ipa": "/soʊ fɑːr/",
   "collo": [
    "so far, so good",
    "so far we have"
   ]
  },
  "at the moment": {
   "pos": "cụm",
   "ipa": "/æt ðə ˈmoʊmənt/",
   "collo": [
    "at the moment, I'm busy"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "now",
     "vi": "đang",
     "dir": "vi-en",
     "pos": "adv, conj",
     "ipa": "/naʊ/",
     "collo": "right now · for now · from now on"
    }
   ]
  },
  "it depends": {
   "pos": "cụm",
   "ipa": "/ɪt dɪˈpendz/",
   "collo": [
    "it depends on the client"
   ]
  },
  "either way": {
   "pos": "cụm",
   "ipa": "/ˈiːðər weɪ/",
   "collo": [
    "either way is fine"
   ]
  },
  "by the end of the day": {
   "pos": "cụm",
   "ipa": "/baɪ ði end əv ðə deɪ/",
   "collo": [
    "by the end of the day today"
   ]
  },
  "first thing tomorrow": {
   "pos": "cụm",
   "ipa": "/fɜːrst θɪŋ təˈmɑːroʊ/",
   "collo": [
    "first thing tomorrow morning"
   ]
  },
  "have a good one": {
   "pos": "cụm",
   "ipa": "/hæv ə ɡʊd wʌn/",
   "collo": [
    "thanks, have a good one"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "have a nice day",
     "vi": "chúc một ngày tốt lành",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "have a nice day"
    }
   ]
  },
  "neighborhood": {
   "pos": "n",
   "ipa": "/ˈneɪbərhʊd/",
   "collo": [
    "in my neighborhood",
    "quiet neighborhood"
   ],
   "fam": [
    "neighbor"
   ]
  },
  "commute": {
   "pos": "n, v",
   "ipa": "/kəˈmjuːt/",
   "collo": [
    "long commute",
    "commute to work"
   ],
   "fam": [
    "commuter"
   ]
  },
  "rush hour": {
   "pos": "cụm",
   "ipa": "/rʌʃ ˈaʊər/",
   "collo": [
    "during rush hour",
    "in rush hour"
   ]
  },
  "traffic jam": {
   "pos": "cụm",
   "ipa": "/ˈtræfɪk dʒæm/",
   "collo": [
    "stuck in a traffic jam"
   ]
  },
  "grab a coffee": {
   "pos": "cụm",
   "ipa": "/ɡræb ə ˈkɔːfi/",
   "collo": [
    "let's grab a coffee"
   ]
  },
  "take a walk": {
   "pos": "cụm",
   "ipa": "/teɪk ə wɔːk/",
   "collo": [
    "take a walk after dinner"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "go for a walk",
     "vi": "đi dạo",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "go for a walk after dinner"
    }
   ]
  },
  "stay up late": {
   "pos": "cụm",
   "ipa": "/steɪ ʌp leɪt/",
   "collo": [
    "I stayed up late last night"
   ]
  },
  "sleep in": {
   "pos": "cụm",
   "ipa": "/sliːp ɪn/",
   "collo": [
    "sleep in on Sunday"
   ]
  },
  "day off": {
   "pos": "cụm",
   "ipa": "/deɪ ɔːf/",
   "collo": [
    "take a day off",
    "on my day off"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "holiday",
     "vi": "kỳ nghỉ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈhɑːlədeɪ/",
     "diff": "holiday (Anh) = vacation (Mỹ) cho kỳ nghỉ dài",
     "collo": "on holiday · public holiday · summer holiday"
    }
   ]
  },
  "long weekend": {
   "pos": "cụm",
   "ipa": "/lɔːŋ ˈwiːkend/",
   "collo": [
    "a long weekend",
    "this long weekend"
   ]
  },
  "staycation": {
   "pos": "n",
   "ipa": "/steɪˈkeɪʃn/",
   "collo": [
    "have a staycation"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "vacation",
     "vi": "kỳ nghỉ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/veɪˈkeɪʃn/",
     "diff": "vacation (Mỹ) = holiday (Anh)",
     "collo": "on vacation · summer vacation"
    }
   ]
  },
  "sightseeing": {
   "pos": "n",
   "ipa": "/ˈsaɪtsiːɪŋ/",
   "collo": [
    "go sightseeing"
   ]
  },
  "souvenir": {
   "pos": "n",
   "ipa": "/ˌsuːvəˈnɪr/",
   "collo": [
    "buy a souvenir",
    "a small souvenir"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "gift",
     "vi": "quà",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ɡɪft/",
     "diff": "gift = present (cùng nghĩa, gift trang trọng hơn)",
     "collo": "give a gift · birthday gift"
    }
   ]
  },
  "local food": {
   "pos": "cụm",
   "ipa": "/ˈloʊkl fuːd/",
   "collo": [
    "try local food"
   ]
  },
  "street food": {
   "pos": "cụm",
   "ipa": "/striːt fuːd/",
   "collo": [
    "Vietnamese street food"
   ]
  },
  "spicy": {
   "pos": "adj",
   "ipa": "/ˈspaɪsi/",
   "collo": [
    "very spicy",
    "spicy food"
   ],
   "fam": [
    "spice"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "hot",
     "vi": "nóng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/hɑːt/",
     "collo": "very hot · hot weather · hot coffee"
    }
   ]
  },
  "sweet": {
   "pos": "adj",
   "ipa": "/swiːt/",
   "collo": [
    "too sweet",
    "sweet tea"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "salty",
     "vi": "mặn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈsɔːlti/",
     "collo": "too salty"
    }
   ]
  },
  "salty": {
   "pos": "adj",
   "ipa": "/ˈsɔːlti/",
   "collo": [
    "too salty"
   ],
   "fam": [
    "salt"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sweet",
     "vi": "ngọt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/swiːt/",
     "collo": "too sweet · sweet tea"
    }
   ]
  },
  "sour": {
   "pos": "adj",
   "ipa": "/ˈsaʊər/",
   "collo": [
    "a bit sour",
    "sour soup"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sweet",
     "vi": "ngọt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/swiːt/",
     "collo": "too sweet · sweet tea"
    }
   ]
  },
  "delicious": {
   "pos": "adj",
   "ipa": "/dɪˈlɪʃəs/",
   "collo": [
    "really delicious",
    "delicious food"
   ],
   "diff": "delicious = đã ngon (không nói very delicious)",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "terrible",
     "vi": "kinh khủng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈterəbl/",
     "collo": "terrible traffic · feel terrible"
    }
   ]
  },
  "homemade": {
   "pos": "adj",
   "ipa": "/ˌhoʊmˈmeɪd/",
   "collo": [
    "homemade food",
    "homemade cake"
   ]
  },
  "recipe": {
   "pos": "n",
   "ipa": "/ˈresəpi/",
   "collo": [
    "a recipe for",
    "follow the recipe"
   ]
  },
  "ingredient": {
   "pos": "n",
   "ipa": "/ɪnˈɡriːdiənt/",
   "collo": [
    "main ingredient",
    "fresh ingredients"
   ]
  },
  "grocery": {
   "pos": "n",
   "ipa": "/ˈɡroʊsəri/",
   "collo": [
    "grocery store",
    "buy groceries"
   ]
  },
  "housework": {
   "pos": "n",
   "ipa": "/ˈhaʊswɜːrk/",
   "collo": [
    "do housework"
   ]
  },
  "laundry": {
   "pos": "n",
   "ipa": "/ˈlɔːndri/",
   "collo": [
    "do the laundry"
   ]
  },
  "plant": {
   "pos": "n, v",
   "ipa": "/plænt/",
   "collo": [
    "water the plants",
    "grow plants"
   ]
  },
  "garden": {
   "pos": "n",
   "ipa": "/ˈɡɑːrdn/",
   "collo": [
    "in the garden",
    "small garden"
   ],
   "fam": [
    "gardening"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "yard",
     "vi": "sân",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/jɑːrd/",
     "collo": "in the yard"
    }
   ]
  },
  "walk the dog": {
   "pos": "cụm",
   "ipa": "/wɔːk ðə dɔːɡ/",
   "collo": [
    "walk the dog every morning"
   ]
  },
  "fitness": {
   "pos": "n",
   "ipa": "/ˈfɪtnəs/",
   "collo": [
    "fitness class",
    "keep fitness"
   ],
   "fam": [
    "fit"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "health",
     "vi": "sức khỏe",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/helθ/",
     "collo": "good health · health check"
    }
   ]
  },
  "stretch": {
   "pos": "v, n",
   "ipa": "/stretʃ/",
   "collo": [
    "stretch after running"
   ]
  },
  "stress": {
   "pos": "n, v",
   "ipa": "/stres/",
   "collo": [
    "under stress",
    "reduce stress"
   ],
   "fam": [
    "stressful",
    "stressed"
   ]
  },
  "relaxing": {
   "pos": "adj",
   "ipa": "/rɪˈlæksɪŋ/",
   "collo": [
    "a relaxing weekend"
   ],
   "fam": [
    "relax",
    "relaxed"
   ],
   "diff": "relaxing = việc làm thư giãn · relaxed = mình thấy thư giãn",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "vi-en",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    },
    {
     "kind": "dong-nghia",
     "en": "peaceful",
     "vi": "yên bình",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈpiːsfl/",
     "collo": "a peaceful place"
    },
    {
     "kind": "trai-nghia",
     "en": "tiring",
     "vi": "mệt mỏi",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈtaɪərɪŋ/",
     "diff": "tiring = việc làm mệt · tired = mình thấy mệt",
     "collo": "a tiring day"
    }
   ]
  },
  "peaceful": {
   "pos": "adj",
   "ipa": "/ˈpiːsfl/",
   "collo": [
    "a peaceful place"
   ],
   "fam": [
    "peace"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "quiet",
     "vi": "yên tĩnh",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈkwaɪət/",
     "collo": "a quiet place · keep quiet"
    },
    {
     "kind": "dong-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "en-vi",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    },
    {
     "kind": "trai-nghia",
     "en": "noisy",
     "vi": "ồn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈnɔɪzi/",
     "collo": "very noisy · noisy street"
    }
   ]
  },
  "exciting": {
   "pos": "adj",
   "ipa": "/ɪkˈsaɪtɪŋ/",
   "collo": [
    "an exciting trip"
   ],
   "fam": [
    "excite",
    "excited"
   ],
   "diff": "exciting = việc gây hào hứng · excited = mình thấy hào hứng",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "boring",
     "vi": "chán",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈbɔːrɪŋ/",
     "diff": "boring = việc gì đó chán · bored = mình thấy chán",
     "collo": "very boring · a boring job"
    }
   ]
  },
  "tiring": {
   "pos": "adj",
   "ipa": "/ˈtaɪərɪŋ/",
   "collo": [
    "a tiring day"
   ],
   "fam": [
    "tired"
   ],
   "diff": "tiring = việc làm mệt · tired = mình thấy mệt",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "relaxing",
     "vi": "thư giãn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/rɪˈlæksɪŋ/",
     "diff": "relaxing = việc làm thư giãn · relaxed = mình thấy thư giãn",
     "collo": "a relaxing weekend"
    }
   ]
  },
  "amazing": {
   "pos": "adj",
   "ipa": "/əˈmeɪzɪŋ/",
   "collo": [
    "an amazing view"
   ],
   "fam": [
    "amaze"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "great",
     "vi": "tuyệt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɡreɪt/",
     "collo": "great job · sounds great"
    },
    {
     "kind": "trai-nghia",
     "en": "terrible",
     "vi": "kinh khủng",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈterəbl/",
     "collo": "terrible traffic · feel terrible"
    }
   ]
  },
  "terrible": {
   "pos": "adj",
   "ipa": "/ˈterəbl/",
   "collo": [
    "terrible traffic",
    "feel terrible"
   ],
   "fam": [
    "terribly"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "amazing",
     "vi": "tuyệt vời",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/əˈmeɪzɪŋ/",
     "collo": "an amazing view"
    },
    {
     "kind": "trai-nghia",
     "en": "great",
     "vi": "tuyệt",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ɡreɪt/",
     "collo": "great job · sounds great"
    }
   ]
  },
  "weather forecast": {
   "pos": "cụm",
   "ipa": "/ˈweðər ˈfɔːrkæst/",
   "collo": [
    "check the weather forecast"
   ]
  },
  "humid": {
   "pos": "adj",
   "ipa": "/ˈhjuːmɪd/",
   "collo": [
    "hot and humid"
   ],
   "fam": [
    "humidity"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "dry",
     "vi": "khô",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/draɪ/",
     "collo": "dry season · dry weather"
    }
   ]
  },
  "chilly": {
   "pos": "adj",
   "ipa": "/ˈtʃɪli/",
   "collo": [
    "a chilly morning"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cool",
     "vi": "mát",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kuːl/",
     "collo": "cool weather · that's cool"
    },
    {
     "kind": "dong-nghia",
     "en": "cold",
     "vi": "lạnh",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/koʊld/",
     "collo": "very cold · a cold · cold water"
    },
    {
     "kind": "trai-nghia",
     "en": "warm",
     "vi": "ấm",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/wɔːrm/",
     "collo": "warm weather · warm water"
    }
   ]
  },
  "heavy rain": {
   "pos": "cụm",
   "ipa": "/ˈhevi reɪn/",
   "collo": [
    "heavy rain this afternoon"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "storm",
     "vi": "bão",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/stɔːrm/",
     "collo": "a big storm"
    }
   ]
  },
  "sunshine": {
   "pos": "n",
   "ipa": "/ˈsʌnʃaɪn/",
   "collo": [
    "enjoy the sunshine"
   ],
   "fam": [
    "sunny"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "sun",
     "vi": "mặt trời",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/sʌn/",
     "collo": "in the sun · the sun is strong"
    }
   ]
  },
  "season change": {
   "pos": "cụm",
   "ipa": "/ˈsiːzn tʃeɪndʒ/",
   "collo": [
    "during the season change"
   ]
  },
  "childhood": {
   "pos": "n",
   "ipa": "/ˈtʃaɪldhʊd/",
   "collo": [
    "in my childhood",
    "happy childhood"
   ],
   "fam": [
    "child"
   ]
  },
  "memory": {
   "pos": "n",
   "ipa": "/ˈmeməri/",
   "collo": [
    "good memory",
    "childhood memories"
   ],
   "fam": [
    "memorize",
    "remember"
   ]
  },
  "dream": {
   "pos": "n, v",
   "ipa": "/driːm/",
   "collo": [
    "my dream is",
    "dream job"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "goal",
     "vi": "mục tiêu",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ɡoʊl/",
     "collo": "main goal · reach a goal · set a goal"
    }
   ]
  },
  "plan ahead": {
   "pos": "cụm",
   "ipa": "/plæn əˈhed/",
   "collo": [
    "I like to plan ahead"
   ]
  },
  "save money": {
   "pos": "cụm",
   "ipa": "/seɪv ˈmʌni/",
   "collo": [
    "save money for a trip"
   ],
   "fam": [
    "savings"
   ]
  },
  "podcast": {
   "pos": "n",
   "ipa": "/ˈpɑːdkæst/",
   "collo": [
    "listen to a podcast",
    "English podcast"
   ]
  },
  "series": {
   "pos": "n",
   "ipa": "/ˈsɪriːz/",
   "collo": [
    "TV series",
    "watch a series"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "show",
     "vi": "hiện, cho xem",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ʃoʊ/",
     "diff": "show = cho xem · see = tự nhìn thấy",
     "collo": "show you · show the details · show a message"
    }
   ]
  },
  "episode": {
   "pos": "n",
   "ipa": "/ˈepɪsoʊd/",
   "collo": [
    "the first episode",
    "new episode"
   ]
  },
  "social media": {
   "pos": "cụm",
   "ipa": "/ˈsoʊʃl ˈmiːdiə/",
   "collo": [
    "on social media",
    "use social media"
   ]
  },
  "news": {
   "pos": "n",
   "ipa": "/nuːz/",
   "collo": [
    "good news",
    "read the news"
   ],
   "diff": "news = số ít (the news is)"
  },
  "hobby group": {
   "pos": "cụm",
   "ipa": "/ˈhɑːbi ɡruːp/",
   "collo": [
    "join a hobby group"
   ]
  },
  "although": {
   "pos": "conj",
   "ipa": "/ɔːlˈðoʊ/",
   "collo": [
    "although it's late, …"
   ],
   "diff": "although + mệnh đề · but nối giữa câu"
  },
  "of course": {
   "pos": "cụm",
   "ipa": "/əv kɔːrs/",
   "collo": [
    "yes, of course",
    "of course not"
   ]
  },
  "it seems": {
   "pos": "cụm",
   "ipa": "/ɪt siːmz/",
   "collo": [
    "it seems OK",
    "it seems that"
   ],
   "fam": [
    "seem"
   ]
  },
  "a bit": {
   "pos": "cụm",
   "ipa": "/ə bɪt/",
   "collo": [
    "a bit tired",
    "a bit late"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "a little",
     "vi": "ít",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "a little + không đếm được · a few + đếm được",
     "collo": "a little time · a little tired"
    },
    {
     "kind": "trai-nghia",
     "en": "very",
     "vi": "rất",
     "dir": "en-vi",
     "pos": "adv, adj",
     "ipa": "/ˈveri/",
     "collo": "very good · very busy"
    }
   ]
  },
  "quite": {
   "pos": "adv",
   "ipa": "/kwaɪt/",
   "collo": [
    "quite good",
    "quite busy"
   ]
  },
  "more": {
   "pos": "det/pron, adv",
   "ipa": "/mɔːr/",
   "collo": [
    "more time",
    "one more",
    "more than"
   ],
   "fam": [
    "most"
   ]
  },
  "not yet": {
   "pos": "cụm",
   "ipa": "/nɑːt jet/",
   "collo": [
    "not yet done",
    "I haven't finished yet"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "already",
     "vi": "đã rồi",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ɔːlˈredi/",
     "diff": "already = đã rồi (câu khẳng định) · yet = chưa (câu phủ định, hỏi)",
     "collo": "already done · I've already sent it"
    }
   ]
  },
  "now": {
   "pos": "adv, conj",
   "ipa": "/naʊ/",
   "collo": [
    "right now",
    "for now",
    "from now on"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "at the moment",
     "vi": "lúc này",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/æt ðə ˈmoʊmənt/",
     "collo": "at the moment, I'm busy"
    },
    {
     "kind": "trai-nghia",
     "en": "later",
     "vi": "sau",
     "dir": "en-vi",
     "pos": "adv, adj",
     "ipa": "/ˈleɪtər/",
     "collo": "see you later · talk later"
    },
    {
     "kind": "trai-nghia",
     "en": "then",
     "vi": "sau đó",
     "dir": "vi-en",
     "pos": "adv"
    }
   ]
  },
  "always": {
   "pos": "adv",
   "ipa": "/ˈɔːlweɪz/",
   "collo": [
    "always busy",
    "as always"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "never",
     "vi": "không bao giờ",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈnevər/",
     "collo": "never late · I've never been"
    }
   ]
  },
  "rarely": {
   "pos": "adv",
   "ipa": "/ˈrerli/",
   "collo": [
    "I rarely cook"
   ],
   "fam": [
    "rare"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "often",
     "vi": "thường xuyên",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈɔːfn/",
     "collo": "very often · how often"
    }
   ]
  },
  "never": {
   "pos": "adv",
   "ipa": "/ˈnevər/",
   "collo": [
    "never late",
    "I've never been"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "always",
     "vi": "luôn luôn",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈɔːlweɪz/",
     "collo": "always busy · as always"
    }
   ]
  },
  "together": {
   "pos": "adv",
   "ipa": "/təˈɡeðər/",
   "collo": [
    "work together",
    "go together"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "alone",
     "vi": "một mình",
     "dir": "vi-en",
     "pos": "adj/adv",
     "ipa": "/əˈloʊn/",
     "collo": "live alone · work alone"
    }
   ]
  },
  "alone": {
   "pos": "adj/adv",
   "ipa": "/əˈloʊn/",
   "collo": [
    "live alone",
    "work alone"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "together",
     "vi": "cùng nhau",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/təˈɡeðər/",
     "collo": "work together · go together"
    }
   ]
  },
  "in general": {
   "pos": "cụm",
   "ipa": "/ɪn ˈdʒenrəl/",
   "collo": [
    "in general, it works"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "usually",
     "vi": "thường thường",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈjuːʒuəli/",
     "collo": "I usually · usually on Monday"
    }
   ]
  },
  "especially": {
   "pos": "adv",
   "ipa": "/ɪˈspeʃəli/",
   "collo": [
    "especially on Monday"
   ],
   "fam": [
    "special"
   ]
  },
  "he": {
   "pos": "pron",
   "ipa": "/hiː/",
   "collo": [
    "he is",
    "he works"
   ],
   "fam": [
    "him",
    "his"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "she",
     "vi": "cô ấy",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ʃiː/",
     "collo": "she is · she works"
    }
   ]
  },
  "she": {
   "pos": "pron",
   "ipa": "/ʃiː/",
   "collo": [
    "she is",
    "she works"
   ],
   "fam": [
    "her",
    "hers"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "he",
     "vi": "anh ấy",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/hiː/",
     "collo": "he is · he works"
    }
   ]
  },
  "someone": {
   "pos": "pron",
   "ipa": "/ˈsʌmwʌn/",
   "collo": [
    "someone called",
    "ask someone"
   ]
  },
  "everyone": {
   "pos": "pron",
   "ipa": "/ˈevriwʌn/",
   "collo": [
    "hi everyone",
    "everyone agrees"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "everybody",
     "vi": "mọi người",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ˈevribɑːdi/",
     "collo": "hi everybody"
    }
   ]
  },
  "everything": {
   "pos": "pron",
   "ipa": "/ˈevriθɪŋ/",
   "collo": [
    "everything is fine",
    "thanks for everything"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "all",
     "vi": "tất cả",
     "dir": "vi-en",
     "pos": "det, pron, adv",
     "ipa": "/ɔːl/",
     "collo": "all users · all day"
    },
    {
     "kind": "trai-nghia",
     "en": "nothing",
     "vi": "không có gì",
     "dir": "en-vi",
     "pos": "pron",
     "ipa": "/ˈnʌθɪŋ/",
     "collo": "nothing changed · nothing much"
    }
   ]
  },
  "nothing": {
   "pos": "pron",
   "ipa": "/ˈnʌθɪŋ/",
   "collo": [
    "nothing changed",
    "nothing much"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "everything",
     "vi": "mọi thứ",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ˈevriθɪŋ/",
     "collo": "everything is fine · thanks for everything"
    }
   ]
  },
  "why": {
   "pos": "adv",
   "ipa": "/waɪ/",
   "collo": [
    "why not?",
    "why is it late?"
   ]
  },
  "where": {
   "pos": "adv, conj",
   "ipa": "/wer/",
   "collo": [
    "where are you?",
    "where is it?"
   ]
  },
  "how many": {
   "pos": "cụm",
   "ipa": "/haʊ ˈmeni/",
   "collo": [
    "how many users?"
   ],
   "diff": "how many + danh từ đếm được · how much + không đếm được"
  },
  "how long": {
   "pos": "cụm",
   "ipa": "/haʊ lɔːŋ/",
   "collo": [
    "how long does it take?",
    "how long have you…"
   ]
  },
  "who": {
   "pos": "pron",
   "ipa": "/huː/",
   "collo": [
    "who is in charge?",
    "who is it?"
   ]
  },
  "yes": {
   "pos": "exclam",
   "ipa": "/jes/",
   "collo": [
    "yes, please",
    "yes, I do"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "no",
     "vi": "không phải",
     "dir": "vi-en",
     "pos": "exclam, det",
     "ipa": "/noʊ/",
     "collo": "no, thanks · no problem"
    }
   ]
  },
  "no": {
   "pos": "exclam, det",
   "ipa": "/noʊ/",
   "collo": [
    "no, thanks",
    "no problem"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "yes",
     "vi": "vâng",
     "dir": "vi-en",
     "pos": "exclam",
     "ipa": "/jes/",
     "collo": "yes, please · yes, I do"
    }
   ]
  },
  "okay": {
   "pos": "adj, exclamation",
   "ipa": "/ˌoʊˈkeɪ/",
   "collo": [
    "it's okay",
    "okay, let's go"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "fine",
     "vi": "khỏe",
     "dir": "vi-en",
     "pos": "adj, n, v",
     "ipa": "/faɪn/",
     "collo": "I'm fine · that's fine"
    }
   ]
  },
  "right": {
   "pos": "adj, adv, n",
   "ipa": "/raɪt/",
   "collo": [
    "that's right",
    "right now",
    "on the right"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "correct",
     "vi": "đúng",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kəˈrekt/",
     "collo": "correct answer · that's correct"
    },
    {
     "kind": "trai-nghia",
     "en": "wrong",
     "vi": "sai",
     "dir": "en-vi",
     "pos": "adj, adv, n",
     "ipa": "/rɔːŋ/",
     "collo": "something is wrong · wrong number"
    },
    {
     "kind": "trai-nghia",
     "en": "left",
     "vi": "đã rời (leave)",
     "dir": "vi-en",
     "pos": "adj, adv, n"
    }
   ]
  },
  "wrong": {
   "pos": "adj, adv, n",
   "ipa": "/rɔːŋ/",
   "collo": [
    "something is wrong",
    "wrong number"
   ],
   "fam": [
    "wrongly"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "right",
     "vi": "đúng",
     "dir": "vi-en",
     "pos": "adj, adv, n",
     "ipa": "/raɪt/",
     "collo": "that's right · right now · on the right"
    },
    {
     "kind": "trai-nghia",
     "en": "correct",
     "vi": "đúng",
     "dir": "en-vi",
     "pos": "adj, v",
     "ipa": "/kəˈrekt/",
     "collo": "correct answer · that's correct"
    }
   ]
  },
  "the day before yesterday": {
   "pos": "cụm",
   "collo": [
    "I met him the day before yesterday"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "the day after tomorrow",
     "vi": "ngày kia",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "see you the day after tomorrow"
    }
   ]
  },
  "the day after tomorrow": {
   "pos": "cụm",
   "collo": [
    "see you the day after tomorrow"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "the day before yesterday",
     "vi": "hôm kia",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I met him the day before yesterday"
    }
   ]
  },
  "this morning": {
   "pos": "cụm",
   "collo": [
    "this morning I",
    "earlier this morning"
   ]
  },
  "this afternoon": {
   "pos": "cụm",
   "collo": [
    "this afternoon at 3"
   ]
  },
  "tonight": {
   "pos": "adv, n",
   "ipa": "/təˈnaɪt/",
   "collo": [
    "see you tonight",
    "tonight at 8"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "last night",
     "vi": "tối qua",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "last night I · late last night"
    }
   ]
  },
  "last night": {
   "pos": "cụm",
   "collo": [
    "last night I",
    "late last night"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "tonight",
     "vi": "tối nay",
     "dir": "vi-en",
     "pos": "adv, n",
     "ipa": "/təˈnaɪt/",
     "collo": "see you tonight · tonight at 8"
    }
   ]
  },
  "tomorrow morning": {
   "pos": "cụm",
   "collo": [
    "first thing tomorrow morning"
   ]
  },
  "this week": {
   "pos": "cụm",
   "collo": [
    "later this week",
    "busy this week"
   ]
  },
  "last week": {
   "pos": "cụm",
   "collo": [
    "since last week",
    "last week's meeting"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "next week",
     "vi": "tuần sau",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "early next week · see you next week"
    }
   ]
  },
  "next week": {
   "pos": "cụm",
   "collo": [
    "early next week",
    "see you next week"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "last week",
     "vi": "tuần trước",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "since last week · last week's meeting"
    }
   ]
  },
  "this month": {
   "pos": "cụm",
   "collo": [
    "this month's report"
   ]
  },
  "next month": {
   "pos": "cụm",
   "collo": [
    "from next month",
    "next month's plan"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "last month",
     "vi": "tháng trước",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/læst mʌnθ/",
     "collo": "last month's report · since last month"
    }
   ]
  },
  "this year": {
   "pos": "cụm",
   "collo": [
    "this year's goal"
   ]
  },
  "last year": {
   "pos": "cụm",
   "collo": [
    "since last year"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "next year",
     "vi": "năm sau",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "plan for next year"
    }
   ]
  },
  "next year": {
   "pos": "cụm",
   "collo": [
    "plan for next year"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "last year",
     "vi": "năm ngoái",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "since last year"
    }
   ]
  },
  "this weekend": {
   "pos": "cụm",
   "collo": [
    "any plans this weekend?"
   ]
  },
  "last weekend": {
   "pos": "cụm",
   "collo": [
    "what did you do last weekend?"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "this weekend",
     "vi": "cuối tuần này",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "any plans this weekend?"
    }
   ]
  },
  "early this week": {
   "pos": "cụm",
   "collo": [
    "early this week I…"
   ]
  },
  "end of the day": {
   "pos": "cụm",
   "collo": [
    "by the end of the day"
   ]
  },
  "end of the month": {
   "pos": "cụm",
   "collo": [
    "by the end of the month",
    "month-end"
   ]
  },
  "noon": {
   "pos": "n",
   "ipa": "/nuːn/",
   "collo": [
    "at noon",
    "before noon"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "midnight",
     "vi": "nửa đêm",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmɪdnaɪt/",
     "collo": "at midnight · past midnight"
    }
   ]
  },
  "midnight": {
   "pos": "n",
   "ipa": "/ˈmɪdnaɪt/",
   "collo": [
    "at midnight",
    "past midnight"
   ]
  },
  "lunchtime": {
   "pos": "n",
   "ipa": "/ˈlʌntʃtaɪm/",
   "collo": [
    "at lunchtime",
    "after lunchtime"
   ]
  },
  "a moment ago": {
   "pos": "cụm",
   "collo": [
    "he called a moment ago"
   ]
  },
  "on time": {
   "pos": "cụm",
   "collo": [
    "arrive on time",
    "finish on time"
   ],
   "diff": "on time = đúng giờ · in time = kịp lúc",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "late",
     "vi": "trễ",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/leɪt/",
     "collo": "be late · late payment · too late"
    }
   ]
  },
  "in time": {
   "pos": "cụm",
   "collo": [
    "just in time",
    "in time for the demo"
   ]
  },
  "recently": {
   "pos": "adv",
   "ipa": "/ˈriːsntli/",
   "collo": [
    "I recently started",
    "until recently"
   ],
   "fam": [
    "recent"
   ]
  },
  "in the future": {
   "pos": "cụm",
   "collo": [
    "in the near future"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "later",
     "vi": "sau",
     "dir": "vi-en",
     "pos": "adv, adj",
     "ipa": "/ˈleɪtər/",
     "collo": "see you later · talk later"
    }
   ]
  },
  "every day": {
   "pos": "cụm",
   "collo": [
    "I study every day"
   ],
   "diff": "every day (2 chữ, trạng từ) · everyday (tính từ: everyday life)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "daily",
     "vi": "hằng ngày",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/ˈdeɪli/",
     "collo": "daily report · daily task"
    }
   ]
  },
  "every week": {
   "pos": "cụm",
   "collo": [
    "we meet every week"
   ]
  },
  "every morning": {
   "pos": "cụm",
   "collo": [
    "every morning I drink coffee"
   ]
  },
  "all day": {
   "pos": "cụm",
   "collo": [
    "busy all day",
    "all day long"
   ]
  },
  "all week": {
   "pos": "cụm",
   "collo": [
    "I worked late all week"
   ]
  },
  "half a day": {
   "pos": "cụm",
   "collo": [
    "take half a day off"
   ]
  },
  "one day": {
   "pos": "cụm",
   "collo": [
    "one day I'll…",
    "in one day"
   ]
  },
  "two days": {
   "pos": "cụm",
   "collo": [
    "in two days",
    "for two days"
   ]
  },
  "a few days": {
   "pos": "cụm",
   "collo": [
    "in a few days",
    "for a few days"
   ]
  },
  "one week": {
   "pos": "cụm",
   "collo": [
    "in one week",
    "for one week"
   ]
  },
  "one hour": {
   "pos": "cụm",
   "collo": [
    "in one hour",
    "about one hour"
   ]
  },
  "half an hour": {
   "pos": "cụm",
   "collo": [
    "in half an hour"
   ]
  },
  "fifteen minutes": {
   "pos": "cụm",
   "collo": [
    "in fifteen minutes"
   ]
  },
  "a few minutes": {
   "pos": "cụm",
   "collo": [
    "wait a few minutes"
   ]
  },
  "a while": {
   "pos": "cụm",
   "collo": [
    "for a while",
    "after a while"
   ]
  },
  "long": {
   "pos": "adj, adv",
   "ipa": "/lɔːŋ/",
   "collo": [
    "a long day",
    "how long"
   ],
   "fam": [
    "length"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "short",
     "vi": "ngắn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ʃɔːrt/",
     "collo": "short meeting · short hair"
    }
   ]
  },
  "a long time": {
   "pos": "cụm",
   "collo": [
    "for a long time",
    "a long time ago"
   ]
  },
  "second": {
   "pos": "det, number, adv, n",
   "ipa": "/ˈsekənd/",
   "collo": [
    "wait a second",
    "just a second"
   ]
  },
  "monday": {
   "pos": "n",
   "ipa": "/ˈmʌndeɪ/",
   "collo": [
    "on Monday",
    "next Monday"
   ]
  },
  "tuesday": {
   "pos": "n",
   "ipa": "/ˈtuːzdeɪ/",
   "collo": [
    "on Tuesday",
    "every Tuesday"
   ]
  },
  "wednesday": {
   "pos": "n",
   "ipa": "/ˈwenzdeɪ/",
   "collo": [
    "on Wednesday",
    "by Wednesday"
   ]
  },
  "thursday": {
   "pos": "n",
   "ipa": "/ˈθɜːrzdeɪ/",
   "collo": [
    "on Thursday",
    "last Thursday"
   ]
  },
  "friday": {
   "pos": "n",
   "ipa": "/ˈfraɪdeɪ/",
   "collo": [
    "on Friday",
    "by Friday"
   ]
  },
  "saturday": {
   "pos": "n",
   "ipa": "/ˈsætərdeɪ/",
   "collo": [
    "on Saturday",
    "this Saturday"
   ]
  },
  "sunday": {
   "pos": "n",
   "ipa": "/ˈsʌndeɪ/",
   "collo": [
    "on Sunday",
    "every Sunday"
   ]
  },
  "working day": {
   "pos": "cụm",
   "collo": [
    "three working days"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "day off",
     "vi": "ngày nghỉ",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/deɪ ɔːf/",
     "collo": "take a day off · on my day off"
    }
   ]
  },
  "lunar new year": {
   "pos": "cụm",
   "collo": [
    "during Lunar New Year",
    "Lunar New Year holiday"
   ]
  },
  "christmas": {
   "pos": "n",
   "ipa": "/ˈkrɪsməs/",
   "collo": [
    "at Christmas",
    "merry Christmas"
   ]
  },
  "vacation": {
   "pos": "n",
   "ipa": "/veɪˈkeɪʃn/",
   "collo": [
    "on vacation",
    "summer vacation"
   ],
   "diff": "vacation (Mỹ) = holiday (Anh)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "holiday",
     "vi": "kỳ nghỉ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈhɑːlədeɪ/",
     "diff": "vacation (Mỹ) = holiday (Anh)",
     "collo": "on holiday · public holiday · summer holiday"
    }
   ]
  },
  "very tired": {
   "pos": "cụm",
   "collo": [
    "I'm very tired today"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "exhausted",
     "vi": "kiệt sức",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɪɡˈzɑːstɪd/",
     "diff": "mạnh hơn tired · không nói very exhausted",
     "collo": "feel exhausted · exhausted after work"
    }
   ]
  },
  "exhausted": {
   "pos": "adj",
   "ipa": "/ɪɡˈzɑːstɪd/",
   "collo": [
    "feel exhausted",
    "exhausted after work"
   ],
   "fam": [
    "exhaust",
    "exhausting"
   ],
   "diff": "mạnh hơn tired · không nói very exhausted",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "very tired",
     "vi": "rất mệt",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I'm very tired today"
    }
   ]
  },
  "sleepy": {
   "pos": "adj",
   "ipa": "/ˈsliːpi/",
   "collo": [
    "feel sleepy",
    "a bit sleepy"
   ],
   "fam": [
    "sleep"
   ],
   "diff": "sleepy = buồn ngủ · tired = mệt",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "tired",
     "vi": "mệt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈtaɪərd/",
     "diff": "sleepy = buồn ngủ · tired = mệt",
     "collo": "feel tired · tired of · get tired"
    }
   ]
  },
  "fine": {
   "pos": "adj, n, v",
   "ipa": "/faɪn/",
   "collo": [
    "I'm fine",
    "that's fine"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "good",
     "vi": "tốt",
     "dir": "vi-en",
     "pos": "adj, n",
     "ipa": "/ɡʊd/",
     "collo": "good at · good for · good job"
    }
   ]
  },
  "headache": {
   "pos": "n",
   "ipa": "/ˈhedeɪk/",
   "collo": [
    "have a headache",
    "bad headache"
   ]
  },
  "stomachache": {
   "pos": "n",
   "ipa": "/ˈstʌməkeɪk/",
   "collo": [
    "have a stomachache"
   ]
  },
  "fever": {
   "pos": "n",
   "ipa": "/ˈfiːvər/",
   "collo": [
    "have a fever",
    "high fever"
   ]
  },
  "a cold": {
   "pos": "cụm",
   "ipa": "/ə koʊld/",
   "collo": [
    "have a cold",
    "catch a cold"
   ]
  },
  "cough": {
   "pos": "n, v",
   "ipa": "/kɔːf/",
   "collo": [
    "have a cough",
    "bad cough"
   ]
  },
  "hurt": {
   "pos": "v, adj, n",
   "ipa": "/hɜːrt/",
   "collo": [
    "my back hurts",
    "it hurts"
   ]
  },
  "cheerful": {
   "pos": "adj",
   "ipa": "/ˈtʃɪrfl/",
   "collo": [
    "always cheerful"
   ],
   "fam": [
    "cheer"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "happy",
     "vi": "vui",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈhæpi/",
     "diff": "happy = vui lâu · glad = mừng vì một việc",
     "collo": "feel happy · happy with · happy birthday"
    },
    {
     "kind": "trai-nghia",
     "en": "sad",
     "vi": "buồn",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/sæd/",
     "collo": "feel sad · a sad story"
    }
   ]
  },
  "excited": {
   "pos": "adj",
   "ipa": "/ɪkˈsaɪtɪd/",
   "collo": [
    "excited about",
    "so excited"
   ],
   "fam": [
    "excite",
    "exciting"
   ],
   "diff": "excited = mình hào hứng · exciting = việc gây hào hứng",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "bored",
     "vi": "chán",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/bɔːrd/",
     "collo": "feel bored · bored with"
    }
   ]
  },
  "stressed": {
   "pos": "adj",
   "ipa": "/strest/",
   "collo": [
    "feel stressed",
    "stressed about"
   ],
   "fam": [
    "stress",
    "stressful"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "relaxed",
     "vi": "thư giãn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/rɪˈlækst/",
     "collo": "feel relaxed"
    }
   ]
  },
  "annoyed": {
   "pos": "adj",
   "ipa": "/əˈnɔɪd/",
   "collo": [
    "annoyed with",
    "a bit annoyed"
   ],
   "fam": [
    "annoy",
    "annoying"
   ]
  },
  "angry": {
   "pos": "adj",
   "ipa": "/ˈæŋɡri/",
   "collo": [
    "angry with",
    "get angry"
   ],
   "fam": [
    "anger"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "vi-en",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    }
   ]
  },
  "afraid": {
   "pos": "adj",
   "ipa": "/əˈfreɪd/",
   "collo": [
    "afraid of",
    "I'm afraid that"
   ],
   "diff": "I'm afraid… = xin lỗi (lịch sự khi báo tin xấu)"
  },
  "shy": {
   "pos": "adj",
   "ipa": "/ʃaɪ/",
   "collo": [
    "a bit shy",
    "too shy to"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "confident",
     "vi": "tự tin",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈkɑːnfɪdənt/",
     "collo": "feel confident · confident about"
    }
   ]
  },
  "bored": {
   "pos": "adj",
   "ipa": "/bɔːrd/",
   "collo": [
    "feel bored",
    "bored with"
   ],
   "fam": [
    "bore",
    "boring"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "excited",
     "vi": "hào hứng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ɪkˈsaɪtɪd/",
     "diff": "excited = mình hào hứng · exciting = việc gây hào hứng",
     "collo": "excited about · so excited"
    }
   ]
  },
  "disappointed": {
   "pos": "adj",
   "ipa": "/ˌdɪsəˈpɔɪntɪd/",
   "collo": [
    "disappointed with"
   ],
   "fam": [
    "disappoint",
    "disappointing"
   ]
  },
  "surprised": {
   "pos": "adj",
   "ipa": "/sərˈpraɪzd/",
   "collo": [
    "surprised by",
    "a bit surprised"
   ],
   "fam": [
    "surprise",
    "surprising"
   ]
  },
  "confused": {
   "pos": "adj",
   "ipa": "/kənˈfjuːzd/",
   "collo": [
    "I'm confused",
    "confused about"
   ],
   "fam": [
    "confuse",
    "confusing"
   ]
  },
  "nervous": {
   "pos": "adj",
   "ipa": "/ˈnɜːrvəs/",
   "collo": [
    "nervous about",
    "feel nervous"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "worried",
     "vi": "lo lắng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈwɜːrid/",
     "collo": "worried about · a bit worried"
    },
    {
     "kind": "trai-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "en-vi",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    },
    {
     "kind": "trai-nghia",
     "en": "confident",
     "vi": "tự tin",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈkɑːnfɪdənt/",
     "collo": "feel confident · confident about"
    }
   ]
  },
  "confident": {
   "pos": "adj",
   "ipa": "/ˈkɑːnfɪdənt/",
   "collo": [
    "feel confident",
    "confident about"
   ],
   "fam": [
    "confidence"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "nervous",
     "vi": "hồi hộp",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈnɜːrvəs/",
     "collo": "nervous about · feel nervous"
    },
    {
     "kind": "trai-nghia",
     "en": "shy",
     "vi": "ngại",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ʃaɪ/",
     "collo": "a bit shy · too shy to"
    }
   ]
  },
  "calm": {
   "pos": "adj, v, n",
   "ipa": "/kɑːm/",
   "collo": [
    "stay calm",
    "keep calm"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "relaxed",
     "vi": "thư giãn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/rɪˈlækst/",
     "collo": "feel relaxed"
    },
    {
     "kind": "trai-nghia",
     "en": "nervous",
     "vi": "hồi hộp",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈnɜːrvəs/",
     "collo": "nervous about · feel nervous"
    },
    {
     "kind": "trai-nghia",
     "en": "angry",
     "vi": "tức",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈæŋɡri/",
     "collo": "angry with · get angry"
    }
   ]
  },
  "comfortable": {
   "pos": "adj",
   "ipa": "/ˈkʌmftəbl/",
   "collo": [
    "feel comfortable",
    "comfortable chair"
   ],
   "fam": [
    "comfort"
   ]
  },
  "relaxed": {
   "pos": "adj",
   "ipa": "/rɪˈlækst/",
   "collo": [
    "feel relaxed"
   ],
   "fam": [
    "relax",
    "relaxing"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "calm",
     "vi": "bình tĩnh",
     "dir": "vi-en",
     "pos": "adj, v, n",
     "ipa": "/kɑːm/",
     "collo": "stay calm · keep calm"
    },
    {
     "kind": "trai-nghia",
     "en": "stressed",
     "vi": "căng thẳng",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/strest/",
     "collo": "feel stressed · stressed about"
    }
   ]
  },
  "proud": {
   "pos": "adj",
   "ipa": "/praʊd/",
   "collo": [
    "proud of"
   ],
   "fam": [
    "pride"
   ]
  },
  "grateful": {
   "pos": "adj",
   "ipa": "/ˈɡreɪtfl/",
   "collo": [
    "grateful for"
   ]
  },
  "miss": {
   "pos": "v",
   "ipa": "/mɪs/",
   "collo": [
    "I miss you",
    "miss the bus",
    "miss a meeting"
   ],
   "diff": "miss = nhớ (người) hoặc lỡ (xe, họp)"
  },
  "lonely": {
   "pos": "adj",
   "ipa": "/ˈloʊnli/",
   "collo": [
    "feel lonely"
   ],
   "diff": "lonely = cô đơn (cảm xúc) · alone = một mình",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "alone",
     "vi": "một mình",
     "dir": "vi-en",
     "pos": "adj/adv",
     "ipa": "/əˈloʊn/",
     "diff": "lonely = cô đơn (cảm xúc) · alone = một mình",
     "collo": "live alone · work alone"
    }
   ]
  },
  "hungry": {
   "pos": "adj",
   "ipa": "/ˈhʌŋɡri/",
   "collo": [
    "I'm hungry",
    "very hungry"
   ],
   "fam": [
    "hunger"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "full",
     "vi": "no",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/fʊl/",
     "collo": "I'm full · full of"
    }
   ]
  },
  "thirsty": {
   "pos": "adj",
   "ipa": "/ˈθɜːrsti/",
   "collo": [
    "I'm thirsty"
   ],
   "fam": [
    "thirst"
   ]
  },
  "full": {
   "pos": "adj",
   "ipa": "/fʊl/",
   "collo": [
    "I'm full",
    "full of"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "hungry",
     "vi": "đói",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈhʌŋɡri/",
     "collo": "I'm hungry · very hungry"
    },
    {
     "kind": "trai-nghia",
     "en": "empty",
     "vi": "trống",
     "dir": "en-vi",
     "pos": "adj, v",
     "ipa": "/ˈempti/",
     "collo": "empty field · empty list"
    }
   ]
  },
  "better": {
   "pos": "adj, adv, n",
   "ipa": "/ˈbetər/",
   "collo": [
    "feel better",
    "much better"
   ],
   "fam": [
    "good"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "worse",
     "vi": "tệ hơn",
     "dir": "vi-en",
     "pos": "adj, adv, n",
     "ipa": "/wɜːrs/",
     "collo": "get worse · even worse"
    }
   ]
  },
  "worse": {
   "pos": "adj, adv, n",
   "ipa": "/wɜːrs/",
   "collo": [
    "get worse",
    "even worse"
   ],
   "fam": [
    "bad"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "better",
     "vi": "tốt hơn",
     "dir": "vi-en",
     "pos": "adj, adv, n",
     "ipa": "/ˈbetər/",
     "collo": "feel better · much better"
    }
   ]
  },
  "normal": {
   "pos": "adj, n",
   "ipa": "/ˈnɔːrml/",
   "collo": [
    "as normal",
    "back to normal"
   ],
   "fam": [
    "normally"
   ]
  },
  "mood": {
   "pos": "n",
   "ipa": "/muːd/",
   "collo": [
    "in a good mood",
    "bad mood"
   ],
   "fam": [
    "moody"
   ]
  },
  "feeling": {
   "pos": "n",
   "ipa": "/ˈfiːlɪŋ/",
   "collo": [
    "a good feeling",
    "I have a feeling"
   ],
   "fam": [
    "feel"
   ]
  },
  "energy": {
   "pos": "n",
   "ipa": "/ˈenərdʒi/",
   "collo": [
    "full of energy",
    "no energy"
   ],
   "fam": [
    "energetic"
   ]
  },
  "motivated": {
   "pos": "adj",
   "ipa": "/ˈmoʊtɪveɪtɪd/",
   "collo": [
    "feel motivated",
    "stay motivated"
   ],
   "fam": [
    "motivation"
   ]
  },
  "distracted": {
   "pos": "adj",
   "ipa": "/dɪˈstræktɪd/",
   "collo": [
    "get distracted",
    "easily distracted"
   ],
   "fam": [
    "distract"
   ]
  },
  "focus": {
   "pos": "v, n",
   "ipa": "/ˈfoʊkəs/",
   "collo": [
    "focus on",
    "stay focused"
   ],
   "fam": [
    "focused"
   ]
  },
  "overloaded": {
   "pos": "adj",
   "ipa": "/ˌoʊvərˈloʊdɪd/",
   "collo": [
    "overloaded with work"
   ],
   "fam": [
    "overload"
   ]
  },
  "relieved": {
   "pos": "adj",
   "ipa": "/rɪˈliːvd/",
   "collo": [
    "feel relieved"
   ],
   "fam": [
    "relief"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "worried",
     "vi": "lo lắng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈwɜːrid/",
     "collo": "worried about · a bit worried"
    }
   ]
  },
  "go through": {
   "pos": "cụm",
   "ipa": "/ɡoʊ θruː/",
   "collo": [
    "go through the list",
    "go through the steps"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "check",
     "vi": "kiểm tra",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃek/",
     "diff": "check = xem nhanh · test = chạy thử có kịch bản",
     "collo": "check the data · double-check · check again"
    },
    {
     "kind": "dong-nghia",
     "en": "review",
     "vi": "xem lại, rà soát",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/rɪˈvjuː/",
     "collo": "review the data · code review · review again"
    }
   ]
  },
  "go home": {
   "pos": "cụm",
   "collo": [
    "go home early",
    "time to go home"
   ],
   "diff": "go home (không có to)",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "go to work",
     "vi": "đi làm",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "go to work by bus"
    }
   ]
  },
  "come back": {
   "pos": "cụm",
   "collo": [
    "come back later",
    "come back to the office"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "leave",
     "vi": "nghỉ phép",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/liːv/",
     "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
     "collo": "on leave · annual leave · sick leave"
    }
   ]
  },
  "go to work": {
   "pos": "cụm",
   "collo": [
    "go to work by bus"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "go home",
     "vi": "về nhà",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "go home (không có to)",
     "collo": "go home early · time to go home"
    }
   ]
  },
  "finish work": {
   "pos": "cụm",
   "collo": [
    "finish work at 6"
   ]
  },
  "go to school": {
   "pos": "cụm",
   "collo": [
    "go to school by bike"
   ]
  },
  "go to bed": {
   "pos": "cụm",
   "collo": [
    "go to bed early",
    "go to bed late"
   ],
   "diff": "go to bed = lên giường · go to sleep = ngủ",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "get up",
     "vi": "ngủ dậy",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "get up early · get up at 6"
    }
   ]
  },
  "get up": {
   "pos": "cụm",
   "collo": [
    "get up early",
    "get up at 6"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "go to bed",
     "vi": "đi ngủ",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "go to bed = lên giường · go to sleep = ngủ",
     "collo": "go to bed early · go to bed late"
    }
   ]
  },
  "have breakfast": {
   "pos": "cụm",
   "collo": [
    "have breakfast at home"
   ]
  },
  "have lunch": {
   "pos": "cụm",
   "collo": [
    "have lunch with",
    "have lunch at 12"
   ]
  },
  "have dinner": {
   "pos": "cụm",
   "collo": [
    "have dinner with my family"
   ]
  },
  "take a shower": {
   "pos": "cụm",
   "collo": [
    "take a quick shower"
   ]
  },
  "wash": {
   "pos": "v, n",
   "ipa": "/wɑːʃ/",
   "collo": [
    "wash your hands",
    "wash the dishes"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "clean",
     "vi": "sạch",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kliːn/",
     "collo": "keep it clean · clean the house"
    }
   ]
  },
  "do the laundry": {
   "pos": "cụm",
   "collo": [
    "do the laundry on Sunday"
   ]
  },
  "wear": {
   "pos": "v",
   "ipa": "/wer/",
   "collo": [
    "wear a jacket",
    "wear glasses"
   ],
   "diff": "wear = đang mặc · put on = mặc vào"
  },
  "get changed": {
   "pos": "cụm",
   "collo": [
    "get changed for the gym"
   ]
  },
  "jog": {
   "pos": "v",
   "ipa": "/dʒɑːɡ/",
   "collo": [
    "go jogging",
    "jog in the park"
   ],
   "fam": [
    "jogging"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "run",
     "vi": "chạy",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rʌn/",
     "collo": "go for a run · run late · run the app"
    }
   ]
  },
  "exercise": {
   "pos": "n, v",
   "ipa": "/ˈeksərsaɪz/",
   "collo": [
    "do exercise",
    "exercise every day"
   ]
  },
  "swim": {
   "pos": "v, n",
   "ipa": "/swɪm/",
   "collo": [
    "go swimming",
    "swim in the sea"
   ],
   "fam": [
    "swimming"
   ]
  },
  "ride a motorbike": {
   "pos": "cụm",
   "collo": [
    "ride a motorbike to work"
   ],
   "diff": "ride (xe máy, xe đạp) · drive (ô tô)"
  },
  "take the bus": {
   "pos": "cụm",
   "collo": [
    "take the bus to work"
   ]
  },
  "book a ride": {
   "pos": "cụm",
   "collo": [
    "book a ride on the app"
   ]
  },
  "sit": {
   "pos": "v",
   "ipa": "/sɪt/",
   "collo": [
    "sit down",
    "sit next to"
   ],
   "fam": [
    "seat"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "stand",
     "vi": "đứng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/stænd/",
     "collo": "stand up · stand in line"
    }
   ]
  },
  "stand": {
   "pos": "v, n",
   "ipa": "/stænd/",
   "collo": [
    "stand up",
    "stand in line"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sit",
     "vi": "ngồi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/sɪt/",
     "collo": "sit down · sit next to"
    }
   ]
  },
  "lie down": {
   "pos": "cụm",
   "collo": [
    "lie down and rest"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "get up",
     "vi": "ngủ dậy",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "get up early · get up at 6"
    }
   ]
  },
  "rest": {
   "pos": "n, v",
   "ipa": "/rest/",
   "collo": [
    "take a rest",
    "rest at home"
   ],
   "fam": [
    "restful"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "relax",
     "vi": "thư giãn",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈlæks/",
     "collo": "relax at home · try to relax"
    },
    {
     "kind": "trai-nghia",
     "en": "work",
     "vi": "làm việc",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/wɜːrk/",
     "diff": "work = việc nói chung · job = một công việc",
     "collo": "go to work · work from home · at work"
    }
   ]
  },
  "take a break": {
   "pos": "cụm",
   "collo": [
    "let's take a break",
    "take a short break"
   ]
  },
  "watch a movie": {
   "pos": "cụm",
   "collo": [
    "watch a movie at home"
   ]
  },
  "listen to music": {
   "pos": "cụm",
   "collo": [
    "listen to music on the way"
   ]
  },
  "say": {
   "pos": "v, n",
   "ipa": "/seɪ/",
   "collo": [
    "say hello",
    "say sorry",
    "say that"
   ],
   "diff": "say + điều · tell + người"
  },
  "tell": {
   "pos": "v",
   "ipa": "/tel/",
   "collo": [
    "tell me",
    "tell the team"
   ]
  },
  "ask": {
   "pos": "v",
   "ipa": "/æsk/",
   "collo": [
    "ask a question",
    "ask for help"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "answer",
     "vi": "câu trả lời",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈænsər/",
     "diff": "answer = trả lời câu hỏi · reply = trả lời tin nhắn",
     "collo": "answer a question · the answer is"
    }
   ]
  },
  "text": {
   "pos": "n, v",
   "ipa": "/tekst/",
   "collo": [
    "text me",
    "send a text"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "message",
     "vi": "tin nhắn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmesɪdʒ/",
     "collo": "send a message · error message · get a message"
    }
   ]
  },
  "send": {
   "pos": "v",
   "ipa": "/send/",
   "collo": [
    "send an email",
    "send it to me"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "receive",
     "vi": "nhận",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/rɪˈsiːv/",
     "collo": "receive an email · receive a payment"
    }
   ]
  },
  "receive": {
   "pos": "v",
   "ipa": "/rɪˈsiːv/",
   "collo": [
    "receive an email",
    "receive a payment"
   ],
   "fam": [
    "receipt"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "send",
     "vi": "gửi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/send/",
     "collo": "send an email · send it to me"
    }
   ]
  },
  "give": {
   "pos": "v",
   "ipa": "/ɡɪv/",
   "collo": [
    "give me",
    "give feedback"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "take",
     "vi": "lấy",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/teɪk/",
     "collo": "take a photo · take time · take the bus"
    }
   ]
  },
  "take": {
   "pos": "v",
   "ipa": "/teɪk/",
   "collo": [
    "take a photo",
    "take time",
    "take the bus"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "give",
     "vi": "đưa",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɡɪv/",
     "collo": "give me · give feedback"
    }
   ]
  },
  "bring": {
   "pos": "v",
   "ipa": "/brɪŋ/",
   "collo": [
    "bring your laptop",
    "bring it here"
   ],
   "diff": "bring = mang đến · take = mang đi",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "take",
     "vi": "lấy",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/teɪk/",
     "diff": "bring = mang đến · take = mang đi",
     "collo": "take a photo · take time · take the bus"
    }
   ]
  },
  "hold": {
   "pos": "v, n",
   "ipa": "/hoʊld/",
   "collo": [
    "hold on",
    "hold a meeting"
   ]
  },
  "put": {
   "pos": "v",
   "ipa": "/pʊt/",
   "collo": [
    "put it here",
    "put on"
   ]
  },
  "turn on": {
   "pos": "cụm",
   "collo": [
    "turn on the light",
    "turn on notifications"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "turn off",
     "vi": "tắt",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "turn off the computer"
    }
   ]
  },
  "turn off": {
   "pos": "cụm",
   "collo": [
    "turn off the computer"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "turn on",
     "vi": "bật",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "turn on the light · turn on notifications"
    }
   ]
  },
  "stop": {
   "pos": "v, n",
   "ipa": "/stɑːp/",
   "collo": [
    "stop working",
    "stop the music"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "start",
     "vi": "bắt đầu",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/stɑːrt/",
     "diff": "start = thường dùng hơn begin",
     "collo": "start a meeting · start work · start on Monday"
    },
    {
     "kind": "trai-nghia",
     "en": "continue",
     "vi": "tiếp tục",
     "dir": "en-vi",
     "pos": "v",
     "ipa": "/kənˈtɪnjuː/",
     "collo": "continue the meeting · please continue"
    }
   ]
  },
  "continue": {
   "pos": "v",
   "ipa": "/kənˈtɪnjuː/",
   "collo": [
    "continue the meeting",
    "please continue"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "stop",
     "vi": "dừng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/stɑːp/",
     "collo": "stop working · stop the music"
    }
   ]
  },
  "try hard": {
   "pos": "cụm",
   "collo": [
    "try hard to learn"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "give up",
     "vi": "bỏ cuộc",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "don't give up"
    }
   ]
  },
  "teach": {
   "pos": "v",
   "ipa": "/tiːtʃ/",
   "collo": [
    "teach English",
    "teach me"
   ],
   "fam": [
    "teacher"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "learn",
     "vi": "học (cái mới)",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/lɜːrn/",
     "collo": "learn English · learn new words · learn from"
    }
   ]
  },
  "practice": {
   "pos": "n, v",
   "ipa": "/ˈpræktɪs/",
   "collo": [
    "practice English",
    "more practice"
   ],
   "fam": [
    "practical"
   ]
  },
  "don't understand": {
   "pos": "cụm",
   "collo": [
    "sorry, I don't understand"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "understand",
     "vi": "hiểu",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˌʌndərˈstænd/",
     "collo": "I understand · understand English"
    }
   ]
  },
  "believe": {
   "pos": "v",
   "ipa": "/bɪˈliːv/",
   "collo": [
    "I believe",
    "believe in"
   ],
   "fam": [
    "belief"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "think",
     "vi": "nghĩ",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/θɪŋk/",
     "collo": "I think · think about · think so"
    }
   ]
  },
  "see": {
   "pos": "v",
   "ipa": "/siː/",
   "collo": [
    "see you",
    "I see",
    "see a doctor"
   ]
  },
  "look": {
   "pos": "v, n",
   "ipa": "/lʊk/",
   "collo": [
    "look at",
    "look good"
   ],
   "diff": "look at = nhìn · see = thấy · watch = xem"
  },
  "look for": {
   "pos": "cụm",
   "collo": [
    "look for a job",
    "look for my keys"
   ],
   "diff": "look for = đang tìm · find = tìm thấy"
  },
  "find": {
   "pos": "v",
   "ipa": "/faɪnd/",
   "collo": [
    "find a bug",
    "find out"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "lose",
     "vi": "mất",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/luːz/",
     "collo": "lose my phone · lose time"
    }
   ]
  },
  "lose": {
   "pos": "v",
   "ipa": "/luːz/",
   "collo": [
    "lose my phone",
    "lose time"
   ],
   "fam": [
    "loss"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "find",
     "vi": "tìm thấy",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/faɪnd/",
     "collo": "find a bug · find out"
    },
    {
     "kind": "trai-nghia",
     "en": "win",
     "vi": "thắng",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/wɪn/",
     "collo": "win a game · win a client"
    }
   ]
  },
  "wait": {
   "pos": "v, n",
   "ipa": "/weɪt/",
   "collo": [
    "wait for",
    "wait a minute"
   ]
  },
  "meet": {
   "pos": "v",
   "ipa": "/miːt/",
   "collo": [
    "meet a client",
    "nice to meet you"
   ],
   "fam": [
    "meeting"
   ]
  },
  "hate": {
   "pos": "v, n",
   "ipa": "/heɪt/",
   "collo": [
    "I hate waiting"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "love",
     "vi": "yêu, rất thích",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/lʌv/",
     "collo": "love doing · I love it · in love"
    }
   ]
  },
  "refuse": {
   "pos": "v",
   "ipa": "/rɪˈfjuːz/",
   "collo": [
    "refuse to",
    "refuse a request"
   ],
   "fam": [
    "refusal"
   ]
  },
  "promise": {
   "pos": "v, n",
   "ipa": "/ˈprɑːmɪs/",
   "collo": [
    "I promise",
    "keep a promise"
   ]
  },
  "sorry": {
   "pos": "adj, exclam",
   "ipa": "/ˈsɑːri/",
   "collo": [
    "I'm sorry",
    "sorry for"
   ]
  },
  "thank you": {
   "pos": "cụm",
   "collo": [
    "thank you for",
    "thank you so much"
   ]
  },
  "congratulations": {
   "pos": "exclamation",
   "ipa": "/kənˌɡrætʃuˈleɪʃnz/",
   "collo": [
    "congratulations on"
   ],
   "fam": [
    "congratulate"
   ]
  },
  "sell": {
   "pos": "v",
   "ipa": "/sel/",
   "collo": [
    "sell online",
    "sell well"
   ],
   "fam": [
    "sale",
    "seller"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "buy",
     "vi": "mua",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/baɪ/",
     "collo": "buy food · buy online"
    }
   ]
  },
  "spend": {
   "pos": "v",
   "ipa": "/spend/",
   "collo": [
    "spend money",
    "spend time"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "save",
     "vi": "lưu",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/seɪv/",
     "collo": "save changes · save a file · save time"
    }
   ]
  },
  "borrow": {
   "pos": "v",
   "ipa": "/ˈbɑːroʊ/",
   "collo": [
    "borrow money",
    "can I borrow"
   ],
   "diff": "borrow = mượn (lấy về) · lend = cho mượn",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "lend",
     "vi": "cho mượn",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/lend/",
     "diff": "borrow = mượn (lấy về) · lend = cho mượn",
     "collo": "lend me · lend money"
    }
   ]
  },
  "lend": {
   "pos": "v",
   "ipa": "/lend/",
   "collo": [
    "lend me",
    "lend money"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "borrow",
     "vi": "mượn",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˈbɑːroʊ/",
     "diff": "borrow = mượn (lấy về) · lend = cho mượn",
     "collo": "borrow money · can I borrow"
    }
   ]
  },
  "rent": {
   "pos": "n, v",
   "ipa": "/rent/",
   "collo": [
    "rent an apartment",
    "pay the rent"
   ]
  },
  "break": {
   "pos": "v, n",
   "ipa": "/breɪk/",
   "collo": [
    "break the rules",
    "take a break"
   ],
   "fam": [
    "broken"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "fix",
     "vi": "sửa (lỗi)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/fɪks/",
     "diff": "fix = sửa lỗi · edit = sửa nội dung",
     "collo": "fix a bug · fix the problem · quick fix"
    }
   ]
  },
  "prepare": {
   "pos": "v",
   "ipa": "/prɪˈper/",
   "collo": [
    "prepare for",
    "prepare the slides"
   ],
   "fam": [
    "preparation"
   ]
  },
  "arrange": {
   "pos": "v",
   "ipa": "/əˈreɪndʒ/",
   "collo": [
    "arrange a meeting"
   ],
   "fam": [
    "arrangement"
   ]
  },
  "replace": {
   "pos": "v",
   "ipa": "/rɪˈpleɪs/",
   "collo": [
    "replace the old one"
   ],
   "fam": [
    "replacement"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "change",
     "vi": "thay đổi",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tʃeɪndʒ/",
     "collo": "make a change · change the date · small change"
    }
   ]
  },
  "reduce": {
   "pos": "v",
   "ipa": "/rɪˈduːs/",
   "collo": [
    "reduce costs",
    "reduce the time"
   ],
   "fam": [
    "reduction"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "increase",
     "vi": "tăng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ɪnˈkriːs/ (v) · /ˈɪnkriːs/ (n)",
     "collo": "increase by 10% · a big increase"
    }
   ]
  },
  "remind": {
   "pos": "v",
   "ipa": "/rɪˈmaɪnd/",
   "collo": [
    "remind me to",
    "remind the client"
   ],
   "fam": [
    "reminder"
   ]
  },
  "let know": {
   "pos": "cụm",
   "collo": [
    "let me know",
    "let the team know"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "tell",
     "vi": "kể",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/tel/",
     "collo": "tell me · tell the team"
    }
   ]
  },
  "describe": {
   "pos": "v",
   "ipa": "/dɪˈskraɪb/",
   "collo": [
    "describe the problem"
   ],
   "fam": [
    "description"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "explain",
     "vi": "giải thích",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɪkˈspleɪn/",
     "collo": "explain the flow · let me explain · explain why"
    }
   ]
  },
  "share": {
   "pos": "v, n",
   "ipa": "/ʃer/",
   "collo": [
    "share the screen",
    "share an idea"
   ]
  },
  "give feedback": {
   "pos": "cụm",
   "collo": [
    "give feedback on"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "comment",
     "vi": "nhận xét",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈkɑːment/",
     "collo": "leave a comment · any comments?"
    }
   ]
  },
  "handle": {
   "pos": "v, n",
   "ipa": "/ˈhændl/",
   "collo": [
    "handle a problem",
    "handle the client"
   ]
  },
  "work overtime": {
   "pos": "cụm",
   "collo": [
    "work overtime this week"
   ]
  },
  "work from home": {
   "pos": "cụm",
   "collo": [
    "work from home on Friday"
   ]
  },
  "take a day off": {
   "pos": "cụm",
   "collo": [
    "take a day off tomorrow"
   ]
  },
  "go on a business trip": {
   "pos": "cụm",
   "collo": [
    "go on a business trip to Singapore"
   ]
  },
  "have a meeting": {
   "pos": "cụm",
   "collo": [
    "have a meeting with the client"
   ]
  },
  "log out": {
   "pos": "cụm",
   "collo": [
    "log out of the app"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "log in",
     "vi": "đăng nhập",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/lɔːɡ ɪn/",
     "diff": "log in (động từ) · login (danh từ: trang login)",
     "collo": "log in to the app · can't log in"
    }
   ]
  },
  "install": {
   "pos": "v",
   "ipa": "/ɪnˈstɔːl/",
   "collo": [
    "install the app",
    "install updates"
   ],
   "fam": [
    "installation"
   ]
  },
  "fix the bug": {
   "pos": "cụm",
   "collo": [
    "fix the bug today"
   ]
  },
  "get an error": {
   "pos": "cụm",
   "collo": [
    "I get an error when…"
   ]
  },
  "complete": {
   "pos": "adj, v",
   "ipa": "/kəmˈpliːt/",
   "collo": [
    "complete a task",
    "complete the form"
   ],
   "fam": [
    "completion"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "finish",
     "vi": "làm xong",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈfɪnɪʃ/",
     "diff": "finish = làm xong · end = kết thúc",
     "collo": "finish a task · finish work · finish on time"
    }
   ]
  },
  "hand over": {
   "pos": "cụm",
   "collo": [
    "hand over the work"
   ],
   "fam": [
    "handover"
   ]
  },
  "submit": {
   "pos": "v",
   "ipa": "/səbˈmɪt/",
   "collo": [
    "submit a form",
    "submit a request"
   ],
   "fam": [
    "submission"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "send",
     "vi": "gửi",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/send/",
     "collo": "send an email · send it to me"
    }
   ]
  },
  "manage": {
   "pos": "v",
   "ipa": "/ˈmænɪdʒ/",
   "collo": [
    "manage a team",
    "manage time"
   ],
   "fam": [
    "manager",
    "management"
   ]
  },
  "be in charge of": {
   "pos": "cụm",
   "collo": [
    "be in charge of the project"
   ]
  },
  "prioritize": {
   "pos": "v",
   "ipa": "/praɪˈɔːrətaɪz/",
   "collo": [
    "prioritize tasks"
   ],
   "fam": [
    "priority"
   ]
  },
  "be late": {
   "pos": "cụm",
   "collo": [
    "be late for work"
   ]
  },
  "get it done in time": {
   "pos": "cụm",
   "collo": [
    "we can get it done in time"
   ]
  },
  "take care of": {
   "pos": "cụm",
   "collo": [
    "take care of the kids",
    "I'll take care of it"
   ]
  },
  "raise": {
   "pos": "v, n",
   "ipa": "/reɪz/",
   "collo": [
    "raise a question",
    "raise a concern"
   ]
  },
  "pick up": {
   "pos": "cụm",
   "collo": [
    "pick up the phone",
    "pick up my kid"
   ]
  },
  "lead": {
   "pos": "v, n",
   "ipa": "/liːd/",
   "collo": [
    "lead a team",
    "lead the meeting"
   ],
   "fam": [
    "leader"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "manage",
     "vi": "quản lý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˈmænɪdʒ/",
     "collo": "manage a team · manage time"
    }
   ]
  },
  "move house": {
   "pos": "cụm",
   "collo": [
    "move house next month"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "move",
     "vi": "chuyển (nhà)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/muːv/",
     "collo": "move to a new house · move the meeting"
    }
   ]
  },
  "go out": {
   "pos": "cụm",
   "collo": [
    "go out with friends",
    "go out for dinner"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "stay home",
     "vi": "ở nhà",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "stay home and rest"
    }
   ]
  },
  "go for a walk": {
   "pos": "cụm",
   "collo": [
    "go for a walk after dinner"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "take a walk",
     "vi": "đi dạo",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/teɪk ə wɔːk/",
     "collo": "take a walk after dinner"
    }
   ]
  },
  "go shopping": {
   "pos": "cụm",
   "collo": [
    "go shopping on the weekend"
   ]
  },
  "eat out": {
   "pos": "cụm",
   "collo": [
    "eat out on Friday"
   ]
  },
  "go for coffee": {
   "pos": "cụm",
   "collo": [
    "let's go for coffee"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "grab a coffee",
     "vi": "đi uống cà phê",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ɡræb ə ˈkɔːfi/",
     "collo": "let's grab a coffee"
    }
   ]
  },
  "stay home": {
   "pos": "cụm",
   "collo": [
    "stay home and rest"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "go out",
     "vi": "đi chơi",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "go out with friends · go out for dinner"
    }
   ]
  },
  "laugh": {
   "pos": "v, n",
   "ipa": "/læf/",
   "collo": [
    "laugh at",
    "make me laugh"
   ],
   "fam": [
    "laughter"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "cry",
     "vi": "khóc",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/kraɪ/",
     "collo": "start to cry"
    }
   ]
  },
  "cry": {
   "pos": "v, n",
   "ipa": "/kraɪ/",
   "collo": [
    "start to cry"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "laugh",
     "vi": "cười",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/læf/",
     "collo": "laugh at · make me laugh"
    }
   ]
  },
  "scold": {
   "pos": "v",
   "ipa": "/skoʊld/",
   "collo": [
    "scold the kids"
   ]
  },
  "argue": {
   "pos": "v",
   "ipa": "/ˈɑːrɡjuː/",
   "collo": [
    "argue with",
    "argue about"
   ],
   "fam": [
    "argument"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "agree",
     "vi": "đồng ý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/əˈɡriː/",
     "collo": "I agree · agree with · agree to"
    }
   ]
  },
  "praise": {
   "pos": "n, v",
   "ipa": "/preɪz/",
   "collo": [
    "praise the team"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "scold",
     "vi": "la",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/skoʊld/",
     "collo": "scold the kids"
    }
   ]
  },
  "complain": {
   "pos": "v",
   "ipa": "/kəmˈpleɪn/",
   "collo": [
    "complain about"
   ],
   "fam": [
    "complaint"
   ]
  },
  "worry about": {
   "pos": "cụm",
   "collo": [
    "don't worry about it"
   ],
   "fam": [
    "worried"
   ]
  },
  "care": {
   "pos": "n, v",
   "ipa": "/ker/",
   "collo": [
    "care about",
    "take care"
   ],
   "fam": [
    "careful"
   ]
  },
  "hope": {
   "pos": "v, n",
   "ipa": "/hoʊp/",
   "collo": [
    "I hope so",
    "hope to"
   ],
   "fam": [
    "hopeful"
   ],
   "diff": "hope = mong (có thể xảy ra) · wish = ước (khó xảy ra)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "wish",
     "vi": "ước",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/wɪʃ/",
     "diff": "hope = mong (có thể xảy ra) · wish = ước (khó xảy ra)",
     "collo": "I wish · best wishes"
    }
   ]
  },
  "look forward to": {
   "pos": "cụm",
   "collo": [
    "look forward to the trip"
   ],
   "diff": "+ V-ing hoặc danh từ"
  },
  "wish": {
   "pos": "v, n",
   "ipa": "/wɪʃ/",
   "collo": [
    "I wish",
    "best wishes"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "hope",
     "vi": "mong",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/hoʊp/",
     "diff": "hope = mong (có thể xảy ra) · wish = ước (khó xảy ra)",
     "collo": "I hope so · hope to"
    }
   ]
  },
  "win": {
   "pos": "v, n",
   "ipa": "/wɪn/",
   "collo": [
    "win a game",
    "win a client"
   ],
   "fam": [
    "winner"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "lose",
     "vi": "mất",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/luːz/",
     "collo": "lose my phone · lose time"
    }
   ]
  },
  "succeed": {
   "pos": "v",
   "ipa": "/səkˈsiːd/",
   "collo": [
    "succeed in"
   ],
   "fam": [
    "success",
    "successful"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "fail",
     "vi": "thất bại",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/feɪl/",
     "collo": "fail a test · fail to"
    }
   ]
  },
  "fail": {
   "pos": "v",
   "ipa": "/feɪl/",
   "collo": [
    "fail a test",
    "fail to"
   ],
   "fam": [
    "failure"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "succeed",
     "vi": "thành công",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/səkˈsiːd/",
     "collo": "succeed in"
    }
   ]
  },
  "give up": {
   "pos": "cụm",
   "collo": [
    "don't give up"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "stop",
     "vi": "dừng",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/stɑːp/",
     "collo": "stop working · stop the music"
    }
   ]
  },
  "misunderstand": {
   "pos": "v",
   "ipa": "/ˌmɪsʌndərˈstænd/",
   "collo": [
    "sorry, I misunderstood"
   ],
   "fam": [
    "misunderstanding"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "understand",
     "vi": "hiểu",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˌʌndərˈstænd/",
     "collo": "I understand · understand English"
    }
   ]
  },
  "mix up": {
   "pos": "cụm",
   "collo": [
    "mix up the dates"
   ],
   "fam": [
    "mix-up"
   ]
  },
  "guess": {
   "pos": "v, n",
   "ipa": "/ɡes/",
   "collo": [
    "I guess",
    "good guess"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "think",
     "vi": "nghĩ",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/θɪŋk/",
     "collo": "I think · think about · think so"
    }
   ]
  },
  "realize": {
   "pos": "v",
   "ipa": "/ˈriːəlaɪz/",
   "collo": [
    "I realized that"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "notice",
     "vi": "thông báo",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/ˈnoʊtɪs/",
     "collo": "short notice · until further notice"
    }
   ]
  },
  "pay attention": {
   "pos": "cụm",
   "collo": [
    "pay attention to"
   ]
  },
  "avoid": {
   "pos": "v",
   "ipa": "/əˈvɔɪd/",
   "collo": [
    "avoid mistakes",
    "avoid traffic"
   ],
   "diff": "avoid + V-ing"
  },
  "try again": {
   "pos": "cụm",
   "collo": [
    "please try again later"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "give up",
     "vi": "bỏ cuộc",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "don't give up"
    }
   ]
  },
  "redo": {
   "pos": "v",
   "ipa": "/ˌriːˈduː/",
   "collo": [
    "redo the task"
   ]
  },
  "say again": {
   "pos": "cụm",
   "collo": [
    "could you say that again?"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "repeat",
     "vi": "nhắc lại",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈpiːt/",
     "collo": "repeat that · repeat the question"
    }
   ]
  },
  "speak slowly": {
   "pos": "cụm",
   "collo": [
    "please speak slowly"
   ]
  },
  "short": {
   "pos": "adj",
   "ipa": "/ʃɔːrt/",
   "collo": [
    "short meeting",
    "short hair"
   ],
   "fam": [
    "shortly"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "long",
     "vi": "lâu",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/lɔːŋ/",
     "collo": "a long day · how long"
    },
    {
     "kind": "trai-nghia",
     "en": "tall",
     "vi": "cao",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/tɔːl/",
     "collo": "very tall · a tall building"
    }
   ]
  },
  "tall": {
   "pos": "adj",
   "ipa": "/tɔːl/",
   "collo": [
    "very tall",
    "a tall building"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "short",
     "vi": "ngắn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ʃɔːrt/",
     "collo": "short meeting · short hair"
    }
   ]
  },
  "a lot of": {
   "pos": "cụm",
   "collo": [
    "a lot of work",
    "a lot of people"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "a little",
     "vi": "ít",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "a little + không đếm được · a few + đếm được",
     "collo": "a little time · a little tired"
    },
    {
     "kind": "trai-nghia",
     "en": "a few",
     "vi": "một vài",
     "dir": "en-vi",
     "pos": "cụm",
     "diff": "a few + đếm được · a little + không đếm được",
     "collo": "a few days · a few people"
    }
   ]
  },
  "a little": {
   "pos": "cụm",
   "collo": [
    "a little time",
    "a little tired"
   ],
   "diff": "a little + không đếm được · a few + đếm được",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "a bit",
     "vi": "hơi",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ə bɪt/",
     "collo": "a bit tired · a bit late"
    }
   ]
  },
  "missing": {
   "pos": "adj",
   "ipa": "/ˈmɪsɪŋ/",
   "collo": [
    "missing data",
    "something is missing"
   ],
   "fam": [
    "miss"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "lost",
     "vi": "bị mất",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/lɔːst/",
     "collo": "get lost · lost my phone"
    }
   ]
  },
  "great": {
   "pos": "adj",
   "ipa": "/ɡreɪt/",
   "collo": [
    "great job",
    "sounds great"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "terrible",
     "vi": "kinh khủng",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈterəbl/",
     "collo": "terrible traffic · feel terrible"
    }
   ]
  },
  "ugly": {
   "pos": "adj",
   "ipa": "/ˈʌɡli/",
   "collo": [
    "really ugly"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "beautiful",
     "vi": "đẹp",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈbjuːtɪfl/",
     "collo": "beautiful view · beautiful city"
    }
   ]
  },
  "young": {
   "pos": "adj, n",
   "ipa": "/jʌŋ/",
   "collo": [
    "young people",
    "when I was young"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "old",
     "vi": "cũ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/oʊld/",
     "collo": "old version · how old"
    }
   ]
  },
  "complicated": {
   "pos": "adj",
   "ipa": "/ˈkɑːmplɪkeɪtɪd/",
   "collo": [
    "too complicated"
   ],
   "fam": [
    "complicate"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "complex",
     "vi": "phức tạp",
     "dir": "vi-en",
     "pos": "adj, n",
     "ipa": "/ˈkɑːmpleks/",
     "collo": "complex flow · too complex"
    },
    {
     "kind": "trai-nghia",
     "en": "simple",
     "vi": "đơn giản",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈsɪmpl/",
     "collo": "simple way · keep it simple"
    }
   ]
  },
  "necessary": {
   "pos": "adj",
   "ipa": "/ˈnesəseri/",
   "collo": [
    "if necessary",
    "not necessary"
   ],
   "fam": [
    "need"
   ]
  },
  "useful": {
   "pos": "adj",
   "ipa": "/ˈjuːsfl/",
   "collo": [
    "very useful",
    "useful for"
   ],
   "fam": [
    "use"
   ]
  },
  "convenient": {
   "pos": "adj",
   "ipa": "/kənˈviːniənt/",
   "collo": [
    "convenient for you",
    "a convenient time"
   ],
   "fam": [
    "convenience"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "inconvenient",
     "vi": "bất tiện",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˌɪnkənˈviːniənt/",
     "collo": "an inconvenient time"
    }
   ]
  },
  "inconvenient": {
   "pos": "adj",
   "ipa": "/ˌɪnkənˈviːniənt/",
   "collo": [
    "an inconvenient time"
   ],
   "fam": [
    "inconvenience"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "convenient",
     "vi": "tiện",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/kənˈviːniənt/",
     "collo": "convenient for you · a convenient time"
    }
   ]
  },
  "dirty": {
   "pos": "adj",
   "ipa": "/ˈdɜːrti/",
   "collo": [
    "dirty clothes"
   ],
   "fam": [
    "dirt"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "clean",
     "vi": "sạch",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kliːn/",
     "collo": "keep it clean · clean the house"
    }
   ]
  },
  "near": {
   "pos": "prep, adj, adv",
   "ipa": "/nɪr/",
   "collo": [
    "near here",
    "near my house"
   ],
   "fam": [
    "nearby"
   ]
  },
  "far": {
   "pos": "adv, adj",
   "ipa": "/fɑːr/",
   "collo": [
    "far from",
    "how far"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "near",
     "vi": "gần",
     "dir": "vi-en",
     "pos": "prep, adj, adv",
     "ipa": "/nɪr/",
     "collo": "near here · near my house"
    },
    {
     "kind": "trai-nghia",
     "en": "close",
     "vi": "đóng",
     "dir": "en-vi",
     "pos": "v, n, adj, adv",
     "ipa": "/kloʊz/",
     "collo": "close the window · close a ticket · close the app"
    }
   ]
  },
  "dangerous": {
   "pos": "adj",
   "ipa": "/ˈdeɪndʒərəs/",
   "collo": [
    "very dangerous"
   ],
   "fam": [
    "danger"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "safe",
     "vi": "an toàn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/seɪf/",
     "collo": "safe to use · keep it safe"
    }
   ]
  },
  "the same": {
   "pos": "cụm",
   "collo": [
    "the same as",
    "at the same time"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "different",
     "vi": "khác",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈdɪfrənt/",
     "collo": "different from · a different way"
    }
   ]
  },
  "different": {
   "pos": "adj",
   "ipa": "/ˈdɪfrənt/",
   "collo": [
    "different from",
    "a different way"
   ],
   "fam": [
    "difference"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "the same",
     "vi": "giống",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "the same as · at the same time"
    },
    {
     "kind": "trai-nghia",
     "en": "similar",
     "vi": "tương tự",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈsɪmələr/",
     "diff": "similar = gần giống · same = giống hệt",
     "collo": "similar to · very similar"
    }
   ]
  },
  "special": {
   "pos": "adj",
   "ipa": "/ˈspeʃl/",
   "collo": [
    "special offer",
    "something special"
   ],
   "fam": [
    "especially"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "normal",
     "vi": "bình thường",
     "dir": "vi-en",
     "pos": "adj, n",
     "ipa": "/ˈnɔːrml/",
     "collo": "as normal · back to normal"
    }
   ]
  },
  "popular": {
   "pos": "adj",
   "ipa": "/ˈpɑːpjələr/",
   "collo": [
    "very popular",
    "popular with"
   ]
  },
  "effective": {
   "pos": "adj",
   "ipa": "/ɪˈfektɪv/",
   "collo": [
    "very effective",
    "effective way"
   ],
   "fam": [
    "effect"
   ]
  },
  "professional": {
   "pos": "adj, n",
   "ipa": "/prəˈfeʃənl/",
   "collo": [
    "very professional"
   ],
   "fam": [
    "profession"
   ]
  },
  "cute": {
   "pos": "adj",
   "ipa": "/kjuːt/",
   "collo": [
    "so cute",
    "cute dog"
   ]
  },
  "serious": {
   "pos": "adj",
   "ipa": "/ˈsɪriəs/",
   "collo": [
    "serious problem",
    "are you serious?"
   ],
   "fam": [
    "seriously"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "funny",
     "vi": "vui, buồn cười",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈfʌni/",
     "diff": "funny = buồn cười · fun = vui",
     "collo": "a funny story · very funny"
    }
   ]
  },
  "hard-working": {
   "pos": "cụm",
   "ipa": "/ˌhɑːrd ˈwɜːrkɪŋ/",
   "collo": [
    "very hard-working"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "lazy",
     "vi": "lười",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈleɪzi/",
     "collo": "feel lazy · lazy Sunday"
    }
   ]
  },
  "lazy": {
   "pos": "adj",
   "ipa": "/ˈleɪzi/",
   "collo": [
    "feel lazy",
    "lazy Sunday"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "hard-working",
     "vi": "chăm chỉ",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ˌhɑːrd ˈwɜːrkɪŋ/",
     "collo": "very hard-working"
    }
   ]
  },
  "careful": {
   "pos": "adj",
   "ipa": "/ˈkerfl/",
   "collo": [
    "be careful",
    "careful with"
   ],
   "fam": [
    "carefully"
   ]
  },
  "patient": {
   "pos": "n, adj",
   "ipa": "/ˈpeɪʃnt/",
   "collo": [
    "be patient",
    "patient with"
   ],
   "fam": [
    "patience"
   ]
  },
  "smart": {
   "pos": "adj",
   "ipa": "/smɑːrt/",
   "collo": [
    "very smart",
    "smart idea"
   ]
  },
  "good at": {
   "pos": "cụm",
   "collo": [
    "good at English",
    "good at cooking"
   ],
   "diff": "good at + V-ing"
  },
  "strong": {
   "pos": "adj",
   "ipa": "/strɔːŋ/",
   "collo": [
    "strong coffee",
    "strong team"
   ],
   "fam": [
    "strength"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "weak",
     "vi": "yếu",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/wiːk/",
     "collo": "weak signal · feel weak"
    }
   ]
  },
  "weak": {
   "pos": "adj",
   "ipa": "/wiːk/",
   "collo": [
    "weak signal",
    "feel weak"
   ],
   "fam": [
    "weakness"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "strong",
     "vi": "mạnh",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/strɔːŋ/",
     "collo": "strong coffee · strong team"
    }
   ]
  },
  "bitter": {
   "pos": "adj",
   "ipa": "/ˈbɪtər/",
   "collo": [
    "bitter coffee"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sweet",
     "vi": "ngọt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/swiːt/",
     "collo": "too sweet · sweet tea"
    }
   ]
  },
  "hot and humid": {
   "pos": "cụm",
   "collo": [
    "hot and humid weather"
   ]
  },
  "cool": {
   "pos": "adj, v",
   "ipa": "/kuːl/",
   "collo": [
    "cool weather",
    "that's cool"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "warm",
     "vi": "ấm",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/wɔːrm/",
     "collo": "warm weather · warm water"
    }
   ]
  },
  "warm": {
   "pos": "adj, v",
   "ipa": "/wɔːrm/",
   "collo": [
    "warm weather",
    "warm water"
   ],
   "fam": [
    "warmth"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "cool",
     "vi": "mát",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/kuːl/",
     "collo": "cool weather · that's cool"
    },
    {
     "kind": "trai-nghia",
     "en": "cold",
     "vi": "lạnh",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/koʊld/",
     "collo": "very cold · a cold · cold water"
    }
   ]
  },
  "dry": {
   "pos": "adj, v",
   "ipa": "/draɪ/",
   "collo": [
    "dry season",
    "dry weather"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "wet",
     "vi": "ướt",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/wet/",
     "collo": "get wet · wet weather"
    },
    {
     "kind": "trai-nghia",
     "en": "humid",
     "vi": "ẩm",
     "dir": "en-vi",
     "pos": "adj",
     "ipa": "/ˈhjuːmɪd/",
     "collo": "hot and humid"
    }
   ]
  },
  "bright": {
   "pos": "adj",
   "ipa": "/braɪt/",
   "collo": [
    "bright room",
    "bright color"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "dark",
     "vi": "tối tăm",
     "dir": "vi-en",
     "pos": "adj, n",
     "ipa": "/dɑːrk/",
     "collo": "dark outside · dark room"
    }
   ]
  },
  "dark": {
   "pos": "adj, n",
   "ipa": "/dɑːrk/",
   "collo": [
    "dark outside",
    "dark room"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "bright",
     "vi": "sáng sủa",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/braɪt/",
     "collo": "bright room · bright color"
    },
    {
     "kind": "trai-nghia",
     "en": "light",
     "vi": "đèn",
     "dir": "en-vi",
     "pos": "n, adj, v",
     "ipa": "/laɪt/",
     "collo": "turn on the light"
    }
   ]
  },
  "out of": {
   "pos": "cụm",
   "collo": [
    "out of stock",
    "out of time"
   ]
  },
  "broken": {
   "pos": "adj",
   "ipa": "/ˈbroʊkən/",
   "collo": [
    "broken screen",
    "it's broken"
   ],
   "fam": [
    "break"
   ]
  },
  "delayed": {
   "pos": "adj",
   "ipa": "/dɪˈleɪd/",
   "collo": [
    "delayed flight",
    "the release is delayed"
   ],
   "fam": [
    "delay"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "late",
     "vi": "trễ",
     "dir": "vi-en",
     "pos": "adj, adv",
     "ipa": "/leɪt/",
     "collo": "be late · late payment · too late"
    },
    {
     "kind": "trai-nghia",
     "en": "on time",
     "vi": "đúng giờ",
     "dir": "en-vi",
     "pos": "cụm",
     "diff": "on time = đúng giờ · in time = kịp lúc",
     "collo": "arrive on time · finish on time"
    }
   ]
  },
  "official": {
   "pos": "adj, n",
   "ipa": "/əˈfɪʃl/",
   "collo": [
    "official release",
    "official document"
   ],
   "fam": [
    "officially"
   ]
  },
  "private": {
   "pos": "adj",
   "ipa": "/ˈpraɪvət/",
   "collo": [
    "private message",
    "private room"
   ],
   "fam": [
    "privacy"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "public",
     "vi": "công khai",
     "dir": "vi-en",
     "pos": "adj, n",
     "ipa": "/ˈpʌblɪk/",
     "collo": "public holiday · in public"
    }
   ]
  },
  "public": {
   "pos": "adj, n",
   "ipa": "/ˈpʌblɪk/",
   "collo": [
    "public holiday",
    "in public"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "private",
     "vi": "riêng tư",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈpraɪvət/",
     "collo": "private message · private room"
    }
   ]
  },
  "a lot of work": {
   "pos": "cụm",
   "collo": [
    "I have a lot of work today"
   ]
  },
  "many people": {
   "pos": "cụm",
   "collo": [
    "many people use it"
   ]
  },
  "many times": {
   "pos": "cụm",
   "collo": [
    "I tried many times"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "once",
     "vi": "một lần",
     "dir": "vi-en",
     "pos": "adv, conj",
     "ipa": "/wʌns/",
     "collo": "once a week · at once"
    }
   ]
  },
  "many things": {
   "pos": "cụm",
   "collo": [
    "many things to do"
   ]
  },
  "a lot of time": {
   "pos": "cụm",
   "collo": [
    "it takes a lot of time"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "little time",
     "vi": "ít thời gian",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I have little time"
    }
   ]
  },
  "little time": {
   "pos": "cụm",
   "collo": [
    "I have little time"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "a lot of time",
     "vi": "nhiều thời gian",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "it takes a lot of time"
    }
   ]
  },
  "no time": {
   "pos": "cụm",
   "collo": [
    "I have no time today"
   ]
  },
  "a few": {
   "pos": "cụm",
   "collo": [
    "a few days",
    "a few people"
   ],
   "diff": "a few + đếm được · a little + không đếm được",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "some",
     "vi": "một số",
     "dir": "vi-en",
     "pos": "det, pron",
     "ipa": "/sʌm/",
     "collo": "some users · some time"
    }
   ]
  },
  "all": {
   "pos": "det, pron, adv",
   "ipa": "/ɔːl/",
   "collo": [
    "all users",
    "all day"
   ]
  },
  "both": {
   "pos": "det/pron",
   "ipa": "/boʊθ/",
   "collo": [
    "both options",
    "both of us"
   ]
  },
  "each": {
   "pos": "det/pron, adv",
   "ipa": "/iːtʃ/",
   "collo": [
    "each user",
    "each time"
   ]
  },
  "half": {
   "pos": "n, det/pron, adv",
   "ipa": "/hæf/",
   "collo": [
    "half an hour",
    "half of"
   ]
  },
  "most": {
   "pos": "det/pron, adv",
   "ipa": "/moʊst/",
   "collo": [
    "most people",
    "most of the time"
   ],
   "fam": [
    "mostly"
   ]
  },
  "some": {
   "pos": "det, pron",
   "ipa": "/sʌm/",
   "collo": [
    "some users",
    "some time"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "a few",
     "vi": "một vài",
     "dir": "vi-en",
     "pos": "cụm",
     "diff": "a few + đếm được · a little + không đếm được",
     "collo": "a few days · a few people"
    }
   ]
  },
  "nobody": {
   "pos": "pron",
   "ipa": "/ˈnoʊbɑːdi/",
   "collo": [
    "nobody knows"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "everybody",
     "vi": "mọi người",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ˈevribɑːdi/",
     "collo": "hi everybody"
    }
   ]
  },
  "more than": {
   "pos": "cụm",
   "collo": [
    "more than 10",
    "more than before"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "less than",
     "vi": "ít hơn",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "less than an hour"
    }
   ]
  },
  "less than": {
   "pos": "cụm",
   "collo": [
    "less than an hour"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "under",
     "vi": "dưới",
     "dir": "vi-en",
     "pos": "prep, adv",
     "ipa": "/ˈʌndər/",
     "collo": "under the table · under 18"
    },
    {
     "kind": "trai-nghia",
     "en": "more than",
     "vi": "hơn",
     "dir": "en-vi",
     "pos": "cụm",
     "collo": "more than 10 · more than before"
    }
   ]
  },
  "at most": {
   "pos": "cụm",
   "collo": [
    "at most two days"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "up to",
     "vi": "tối đa",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ʌp tuː/",
     "diff": "up to = tối đa · at least = tối thiểu",
     "collo": "up to 5 users · up to you"
    },
    {
     "kind": "trai-nghia",
     "en": "at least",
     "vi": "ít nhất",
     "dir": "en-vi",
     "pos": "cụm",
     "ipa": "/æt liːst/",
     "collo": "at least once · at least two days"
    }
   ]
  },
  "the first time": {
   "pos": "cụm",
   "collo": [
    "for the first time",
    "the first time I…"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "the last time",
     "vi": "lần cuối",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "the last time I saw him"
    }
   ]
  },
  "the last time": {
   "pos": "cụm",
   "collo": [
    "the last time I saw him"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "the first time",
     "vi": "lần đầu",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "for the first time · the first time I…"
    }
   ]
  },
  "next time": {
   "pos": "cụm",
   "collo": [
    "see you next time",
    "next time, …"
   ]
  },
  "once": {
   "pos": "adv, conj",
   "ipa": "/wʌns/",
   "collo": [
    "once a week",
    "at once"
   ]
  },
  "twice": {
   "pos": "adv",
   "ipa": "/twaɪs/",
   "collo": [
    "twice a day"
   ]
  },
  "first": {
   "pos": "det, number, adv, n",
   "ipa": "/fɜːrst/",
   "collo": [
    "first of all",
    "at first"
   ],
   "fam": [
    "firstly"
   ]
  },
  "next": {
   "pos": "adj, adv, n",
   "ipa": "/nekst/",
   "collo": [
    "next week",
    "next step"
   ]
  },
  "two": {
   "pos": "number",
   "ipa": "/tuː/",
   "collo": [
    "two days",
    "two of them"
   ],
   "fam": [
    "second"
   ]
  },
  "three": {
   "pos": "number",
   "ipa": "/θriː/",
   "collo": [
    "three times"
   ],
   "fam": [
    "third"
   ]
  },
  "four": {
   "pos": "number",
   "ipa": "/fɔːr/",
   "collo": [
    "four people"
   ],
   "fam": [
    "fourth"
   ]
  },
  "six": {
   "pos": "number",
   "ipa": "/sɪks/",
   "collo": [
    "six o'clock"
   ],
   "fam": [
    "sixth"
   ]
  },
  "seven": {
   "pos": "number",
   "ipa": "/ˈsevn/",
   "collo": [
    "seven days"
   ],
   "fam": [
    "seventh"
   ]
  },
  "eight": {
   "pos": "number",
   "ipa": "/eɪt/",
   "collo": [
    "eight hours"
   ],
   "fam": [
    "eighth"
   ]
  },
  "nine": {
   "pos": "number",
   "ipa": "/naɪn/",
   "collo": [
    "nine a.m."
   ],
   "fam": [
    "ninth"
   ]
  },
  "ten": {
   "pos": "number",
   "ipa": "/ten/",
   "collo": [
    "ten minutes"
   ],
   "fam": [
    "tenth"
   ]
  },
  "twenty": {
   "pos": "number",
   "ipa": "/ˈtwenti/",
   "collo": [
    "twenty users"
   ],
   "fam": [
    "twentieth"
   ]
  },
  "one hundred": {
   "pos": "cụm",
   "collo": [
    "one hundred dollars"
   ]
  },
  "one thousand": {
   "pos": "cụm",
   "collo": [
    "one thousand dong"
   ]
  },
  "one million": {
   "pos": "cụm",
   "collo": [
    "one million users"
   ]
  },
  "a long day": {
   "pos": "cụm",
   "collo": [
    "it was a long day"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "a busy day",
     "vi": "ngày bận rộn",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I had a busy day"
    }
   ]
  },
  "a busy day": {
   "pos": "cụm",
   "collo": [
    "I had a busy day"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "a long day",
     "vi": "một ngày dài",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "it was a long day"
    }
   ]
  },
  "project": {
   "pos": "n, v",
   "ipa": "/ˈprɑːdʒekt/",
   "collo": [
    "new project",
    "project manager",
    "work on a project"
   ]
  },
  "team meeting": {
   "pos": "cụm",
   "collo": [
    "weekly team meeting"
   ]
  },
  "client meeting": {
   "pos": "cụm",
   "collo": [
    "a client meeting at 2"
   ]
  },
  "online meeting": {
   "pos": "cụm",
   "collo": [
    "join an online meeting"
   ]
  },
  "meeting schedule": {
   "pos": "cụm",
   "collo": [
    "check the meeting schedule"
   ]
  },
  "presentation": {
   "pos": "n",
   "ipa": "/ˌpriːzenˈteɪʃn/",
   "collo": [
    "give a presentation",
    "prepare a presentation"
   ],
   "fam": [
    "present"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "demo",
     "vi": "buổi demo",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈdemoʊ/",
     "collo": "give a demo · product demo · demo day"
    },
    {
     "kind": "dong-nghia",
     "en": "talk",
     "vi": "trò chuyện",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/tɔːk/",
     "collo": "talk to · talk about · have a talk"
    }
   ]
  },
  "app": {
   "pos": "n",
   "ipa": "/æp/",
   "collo": [
    "use the app",
    "open the app",
    "mobile app"
   ]
  },
  "computer": {
   "pos": "n",
   "ipa": "/kəmˈpjuːtər/",
   "collo": [
    "on the computer",
    "my computer"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "laptop",
     "vi": "máy tính xách tay",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈlæptɑːp/",
     "collo": "my laptop"
    }
   ]
  },
  "internet": {
   "pos": "n",
   "ipa": "/ˈɪntərnet/",
   "collo": [
    "on the internet",
    "the internet is slow"
   ]
  },
  "partner": {
   "pos": "n",
   "ipa": "/ˈpɑːrtnər/",
   "collo": [
    "business partner"
   ],
   "fam": [
    "partnership"
   ]
  },
  "company": {
   "pos": "n",
   "ipa": "/ˈkʌmpəni/",
   "collo": [
    "a software company",
    "our company"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "business",
     "vi": "kinh doanh",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈbɪznəs/",
     "collo": "run a business · business trip"
    }
   ]
  },
  "meeting room": {
   "pos": "cụm",
   "collo": [
    "book a meeting room"
   ]
  },
  "desk": {
   "pos": "n",
   "ipa": "/desk/",
   "collo": [
    "at my desk",
    "front desk"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "table",
     "vi": "bảng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈteɪbl/",
     "collo": "in the table · data table"
    }
   ]
  },
  "salary": {
   "pos": "n",
   "ipa": "/ˈsæləri/",
   "collo": [
    "a good salary",
    "monthly salary"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "pay",
     "vi": "trả tiền",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/peɪ/",
     "collo": "pay for · pay in cash · pay by card"
    }
   ]
  },
  "working hours": {
   "pos": "cụm",
   "collo": [
    "flexible working hours"
   ]
  },
  "interview": {
   "pos": "n, v",
   "ipa": "/ˈɪntərvjuː/",
   "collo": [
    "job interview",
    "have an interview"
   ],
   "fam": [
    "interviewer"
   ]
  },
  "experience": {
   "pos": "n, v",
   "ipa": "/ɪkˈspɪriəns/",
   "collo": [
    "work experience",
    "in my experience"
   ],
   "fam": [
    "experienced"
   ]
  },
  "skill": {
   "pos": "n",
   "ipa": "/skɪl/",
   "collo": [
    "new skill",
    "good skills"
   ],
   "fam": [
    "skilled"
   ]
  },
  "responsibility": {
   "pos": "n",
   "ipa": "/rɪˌspɑːnsəˈbɪləti/",
   "collo": [
    "my responsibility",
    "take responsibility"
   ],
   "fam": [
    "responsible"
   ]
  },
  "opportunity": {
   "pos": "n",
   "ipa": "/ˌɑːpərˈtuːnəti/",
   "collo": [
    "a good opportunity",
    "job opportunity"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "chance",
     "vi": "cơ hội",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tʃæns/",
     "collo": "a good chance · by chance"
    }
   ]
  },
  "cost": {
   "pos": "n, v",
   "ipa": "/kɔːst/",
   "collo": [
    "the cost of",
    "low cost"
   ],
   "fam": [
    "costly"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "price",
     "vi": "giá",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/praɪs/",
     "diff": "price = giá bán · cost = chi phí bỏ ra",
     "collo": "the price is · price list · low price"
    }
   ]
  },
  "high priority": {
   "pos": "cụm",
   "collo": [
    "it's a high priority"
   ]
  },
  "urgent task": {
   "pos": "cụm",
   "collo": [
    "I have an urgent task"
   ]
  },
  "not done yet": {
   "pos": "cụm",
   "collo": [
    "it's not done yet"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "done",
     "vi": "xong",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/dʌn/",
     "collo": "I'm done · get it done · almost done"
    }
   ]
  },
  "in progress": {
   "pos": "cụm",
   "collo": [
    "it's in progress"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "done",
     "vi": "xong",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/dʌn/",
     "collo": "I'm done · get it done · almost done"
    }
   ]
  },
  "waiting": {
   "pos": "n, adj",
   "ipa": "/ˈweɪtɪŋ/",
   "collo": [
    "waiting for",
    "still waiting"
   ],
   "fam": [
    "wait"
   ]
  },
  "blocked": {
   "pos": "adj",
   "ipa": "/blɑːkt/",
   "collo": [
    "blocked by",
    "I'm blocked"
   ],
   "fam": [
    "block",
    "blocker"
   ]
  },
  "can't make it in time": {
   "pos": "cụm",
   "collo": [
    "sorry, we can't make it in time"
   ]
  },
  "can we make it in time": {
   "pos": "cụm",
   "collo": [
    "can we make it in time for Friday?"
   ]
  },
  "let me check": {
   "pos": "cụm",
   "collo": [
    "let me check and get back to you"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "one moment",
     "vi": "chờ một chút",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "one moment, please"
    }
   ]
  },
  "let me take a look": {
   "pos": "cụm",
   "collo": [
    "let me take a look at it"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "let me check",
     "vi": "để tôi kiểm tra",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "let me check and get back to you"
    }
   ]
  },
  "let me ask again": {
   "pos": "cụm",
   "collo": [
    "let me ask again to be sure"
   ]
  },
  "i'll get back to you": {
   "pos": "cụm",
   "collo": [
    "I'll get back to you tomorrow"
   ]
  },
  "what do you mean": {
   "pos": "cụm",
   "collo": [
    "what do you mean by that?"
   ]
  },
  "could you say that again": {
   "pos": "cụm",
   "collo": [
    "sorry, could you say that again?"
   ]
  },
  "please speak more slowly": {
   "pos": "cụm",
   "collo": [
    "please speak more slowly"
   ]
  },
  "i see": {
   "pos": "cụm",
   "collo": [
    "I see, thanks"
   ]
  },
  "i agree": {
   "pos": "cụm",
   "collo": [
    "I agree with you"
   ]
  },
  "i think": {
   "pos": "cụm",
   "collo": [
    "I think so",
    "I think it's OK"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "in my opinion",
     "vi": "theo tôi",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/ɪn maɪ əˈpɪnjən/",
     "collo": "in my opinion, …"
    }
   ]
  },
  "no problem": {
   "pos": "cụm",
   "collo": [
    "no problem at all"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "no worries",
     "vi": "không sao đâu",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/noʊ ˈwɜːriz/",
     "collo": "no worries at all"
    }
   ]
  },
  "one moment": {
   "pos": "cụm",
   "collo": [
    "one moment, please"
   ]
  },
  "sorry i'm late": {
   "pos": "cụm",
   "collo": [
    "sorry I'm late, the traffic was bad"
   ]
  },
  "thanks for waiting": {
   "pos": "cụm",
   "collo": [
    "thanks for waiting, let's start"
   ]
  },
  "see you": {
   "pos": "cụm",
   "collo": [
    "see you later",
    "see you tomorrow"
   ]
  },
  "have a nice weekend": {
   "pos": "cụm",
   "collo": [
    "thanks, have a nice weekend"
   ]
  },
  "have a nice day": {
   "pos": "cụm",
   "collo": [
    "have a nice day"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "have a good one",
     "vi": "chúc một ngày tốt lành",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/hæv ə ɡʊd wʌn/",
     "collo": "thanks, have a good one"
    }
   ]
  },
  "father": {
   "pos": "n",
   "ipa": "/ˈfɑːðər/",
   "collo": [
    "my father"
   ],
   "diff": "father trang trọng · dad thân mật",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "dad",
     "vi": "bố",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/dæd/",
     "diff": "father trang trọng · dad thân mật",
     "collo": "my dad"
    },
    {
     "kind": "trai-nghia",
     "en": "mother",
     "vi": "mẹ",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/ˈmʌðər/",
     "collo": "my mother"
    }
   ]
  },
  "mother": {
   "pos": "n",
   "ipa": "/ˈmʌðər/",
   "collo": [
    "my mother"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "mom",
     "vi": "mẹ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/mɑːm/",
     "collo": "my mom"
    },
    {
     "kind": "trai-nghia",
     "en": "father",
     "vi": "bố",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/ˈfɑːðər/",
     "diff": "father trang trọng · dad thân mật",
     "collo": "my father"
    }
   ]
  },
  "parents": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈperənts/",
   "collo": [
    "my parents",
    "live with my parents"
   ],
   "fam": [
    "parent"
   ]
  },
  "older brother": {
   "pos": "cụm",
   "collo": [
    "my older brother"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "younger brother",
     "vi": "em trai",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "my younger brother"
    }
   ]
  },
  "older sister": {
   "pos": "cụm",
   "collo": [
    "my older sister"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "younger sister",
     "vi": "em gái",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "my younger sister"
    }
   ]
  },
  "younger brother": {
   "pos": "cụm",
   "collo": [
    "my younger brother"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "older brother",
     "vi": "anh trai",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "my older brother"
    }
   ]
  },
  "younger sister": {
   "pos": "cụm",
   "collo": [
    "my younger sister"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "older sister",
     "vi": "chị gái",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "my older sister"
    }
   ]
  },
  "siblings": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈsɪblɪŋz/",
   "collo": [
    "I have two siblings"
   ],
   "fam": [
    "sibling"
   ]
  },
  "son": {
   "pos": "n",
   "ipa": "/sʌn/",
   "collo": [
    "my son",
    "our son"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "daughter",
     "vi": "con gái",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈdɔːtər/",
     "collo": "my daughter"
    }
   ]
  },
  "daughter": {
   "pos": "n",
   "ipa": "/ˈdɔːtər/",
   "collo": [
    "my daughter"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "son",
     "vi": "con trai",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/sʌn/",
     "collo": "my son · our son"
    }
   ]
  },
  "husband": {
   "pos": "n",
   "ipa": "/ˈhʌzbənd/",
   "collo": [
    "my husband"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "wife",
     "vi": "vợ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/waɪf/",
     "collo": "my wife"
    }
   ]
  },
  "wife": {
   "pos": "n",
   "ipa": "/waɪf/",
   "collo": [
    "my wife"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "husband",
     "vi": "chồng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈhʌzbənd/",
     "collo": "my husband"
    }
   ]
  },
  "grandfather": {
   "pos": "n",
   "ipa": "/ˈɡrænfɑːðər/",
   "collo": [
    "my grandfather"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "grandmother",
     "vi": "bà",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈɡrænmʌðər/",
     "collo": "my grandmother"
    }
   ]
  },
  "grandmother": {
   "pos": "n",
   "ipa": "/ˈɡrænmʌðər/",
   "collo": [
    "my grandmother"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "grandfather",
     "vi": "ông",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈɡrænfɑːðər/",
     "collo": "my grandfather"
    }
   ]
  },
  "grandparents": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈɡrænperənts/",
   "collo": [
    "visit my grandparents"
   ],
   "fam": [
    "grandparent"
   ]
  },
  "relatives": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈrelətɪvz/",
   "collo": [
    "visit relatives at Tet"
   ],
   "fam": [
    "relative"
   ]
  },
  "best friend": {
   "pos": "cụm",
   "collo": [
    "my best friend"
   ]
  },
  "stranger": {
   "pos": "n",
   "ipa": "/ˈstreɪndʒər/",
   "collo": [
    "talk to a stranger"
   ],
   "fam": [
    "strange"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "friend",
     "vi": "bạn bè",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/frend/",
     "collo": "my friend · best friend · make friends"
    }
   ]
  },
  "baby": {
   "pos": "n",
   "ipa": "/ˈbeɪbi/",
   "collo": [
    "a new baby",
    "have a baby"
   ]
  },
  "kids": {
   "pos": "n (số nhiều)",
   "ipa": "/kɪdz/",
   "collo": [
    "my kids",
    "two kids"
   ],
   "fam": [
    "kid"
   ]
  },
  "adult": {
   "pos": "n, adj",
   "ipa": "/əˈdʌlt/",
   "collo": [
    "for adults"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "child",
     "vi": "con, trẻ em",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tʃaɪld/",
     "diff": "child = trang trọng · kid = thân mật",
     "collo": "a child · two children · as a child"
    }
   ]
  },
  "man": {
   "pos": "n",
   "ipa": "/mæn/",
   "collo": [
    "a man",
    "men"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "woman",
     "vi": "phụ nữ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈwʊmən/",
     "collo": "a woman · women"
    }
   ]
  },
  "woman": {
   "pos": "n",
   "ipa": "/ˈwʊmən/",
   "collo": [
    "a woman",
    "women"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "man",
     "vi": "đàn ông",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/mæn/",
     "collo": "a man · men"
    }
   ]
  },
  "dog": {
   "pos": "n",
   "ipa": "/dɔːɡ/",
   "collo": [
    "walk the dog",
    "my dog"
   ]
  },
  "cat": {
   "pos": "n",
   "ipa": "/kæt/",
   "collo": [
    "my cat",
    "feed the cat"
   ]
  },
  "meal": {
   "pos": "n",
   "ipa": "/miːl/",
   "collo": [
    "a good meal",
    "enjoy your meal"
   ]
  },
  "pho": {
   "pos": "n",
   "ipa": "/fʌ/",
   "collo": [
    "a bowl of pho",
    "beef pho"
   ]
  },
  "rice noodles": {
   "pos": "cụm",
   "collo": [
    "a bowl of rice noodles"
   ]
  },
  "noodles": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈnuːdlz/",
   "collo": [
    "instant noodles",
    "a bowl of noodles"
   ],
   "fam": [
    "noodle"
   ]
  },
  "bread": {
   "pos": "n",
   "ipa": "/bred/",
   "collo": [
    "a piece of bread"
   ]
  },
  "meat": {
   "pos": "n",
   "ipa": "/miːt/",
   "collo": [
    "eat meat",
    "red meat"
   ]
  },
  "beef": {
   "pos": "n",
   "ipa": "/biːf/",
   "collo": [
    "beef noodles"
   ]
  },
  "shrimp": {
   "pos": "n",
   "ipa": "/ʃrɪmp/",
   "collo": [
    "fried shrimp"
   ]
  },
  "egg": {
   "pos": "n",
   "ipa": "/eɡ/",
   "collo": [
    "fried egg",
    "boiled egg"
   ]
  },
  "vegetables": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈvedʒtəblz/",
   "collo": [
    "eat more vegetables"
   ],
   "fam": [
    "vegetable"
   ]
  },
  "snack": {
   "pos": "n",
   "ipa": "/snæk/",
   "collo": [
    "have a snack",
    "a quick snack"
   ]
  },
  "cake": {
   "pos": "n",
   "ipa": "/keɪk/",
   "collo": [
    "a piece of cake",
    "birthday cake"
   ]
  },
  "milk tea": {
   "pos": "cụm",
   "collo": [
    "a cup of milk tea",
    "bubble milk tea"
   ]
  },
  "beer": {
   "pos": "n",
   "ipa": "/bɪr/",
   "collo": [
    "a glass of beer",
    "cold beer"
   ]
  },
  "ice": {
   "pos": "n",
   "ipa": "/aɪs/",
   "collo": [
    "with ice",
    "no ice"
   ],
   "fam": [
    "iced"
   ]
  },
  "salt": {
   "pos": "n",
   "ipa": "/sɔːlt/",
   "collo": [
    "a little salt",
    "too much salt"
   ],
   "fam": [
    "salty"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "sugar",
     "vi": "đường",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈʃʊɡər/",
     "collo": "no sugar · less sugar"
    }
   ]
  },
  "coffee shop": {
   "pos": "cụm",
   "collo": [
    "at the coffee shop"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cafe",
     "vi": "quán cà phê",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/kæˈfeɪ/",
     "collo": "at a cafe"
    }
   ]
  },
  "take away": {
   "pos": "cụm",
   "collo": [
    "for here or take away?"
   ],
   "diff": "take away (Anh) = to go (Mỹ)"
  },
  "food delivery": {
   "pos": "cụm",
   "collo": [
    "order food delivery"
   ]
  },
  "the bill": {
   "pos": "cụm",
   "collo": [
    "can I have the bill?",
    "pay the bill"
   ]
  },
  "room": {
   "pos": "n",
   "ipa": "/ruːm/",
   "collo": [
    "my room",
    "meeting room"
   ]
  },
  "bedroom": {
   "pos": "n",
   "ipa": "/ˈbedruːm/",
   "collo": [
    "in the bedroom"
   ]
  },
  "kitchen": {
   "pos": "n",
   "ipa": "/ˈkɪtʃɪn/",
   "collo": [
    "in the kitchen"
   ]
  },
  "bathroom": {
   "pos": "n",
   "ipa": "/ˈbæθruːm/",
   "collo": [
    "in the bathroom"
   ]
  },
  "door": {
   "pos": "n",
   "ipa": "/dɔːr/",
   "collo": [
    "open the door",
    "close the door"
   ]
  },
  "window": {
   "pos": "n",
   "ipa": "/ˈwɪndoʊ/",
   "collo": [
    "open the window",
    "by the window"
   ]
  },
  "bed": {
   "pos": "n",
   "ipa": "/bed/",
   "collo": [
    "go to bed",
    "in bed"
   ]
  },
  "chair": {
   "pos": "n, v",
   "ipa": "/tʃer/",
   "collo": [
    "sit on a chair"
   ]
  },
  "fridge": {
   "pos": "n",
   "ipa": "/frɪdʒ/",
   "collo": [
    "in the fridge"
   ]
  },
  "air conditioner": {
   "pos": "cụm",
   "collo": [
    "turn on the air conditioner"
   ]
  },
  "fan": {
   "pos": "n",
   "ipa": "/fæn/",
   "collo": [
    "turn on the fan"
   ]
  },
  "light": {
   "pos": "n, adj, v",
   "ipa": "/laɪt/",
   "collo": [
    "turn on the light"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "lamp",
     "vi": "đèn bàn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/læmp/",
     "collo": "turn on the lamp"
    },
    {
     "kind": "trai-nghia",
     "en": "dark",
     "vi": "tối tăm",
     "dir": "en-vi",
     "pos": "adj, n",
     "ipa": "/dɑːrk/",
     "collo": "dark outside · dark room"
    }
   ]
  },
  "key": {
   "pos": "n, adj, v",
   "ipa": "/kiː/",
   "collo": [
    "lose my key",
    "car key"
   ]
  },
  "road": {
   "pos": "n",
   "ipa": "/roʊd/",
   "collo": [
    "on the road",
    "main road"
   ],
   "diff": "road = đường đi giữa nơi này nơi khác · street = phố có nhà",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "street",
     "vi": "đường phố",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/striːt/",
     "diff": "road = đường đi giữa nơi này nơi khác · street = phố có nhà",
     "collo": "on the street · street food · main street"
    }
   ]
  },
  "intersection": {
   "pos": "n",
   "ipa": "/ˌɪntərˈsekʃn/",
   "collo": [
    "at the intersection",
    "turn left at the intersection"
   ]
  },
  "abroad": {
   "pos": "adv",
   "ipa": "/əˈbrɔːd/",
   "collo": [
    "travel abroad",
    "study abroad"
   ],
   "diff": "abroad (không có to)"
  },
  "shop": {
   "pos": "n, v",
   "ipa": "/ʃɑːp/",
   "collo": [
    "go to the shop",
    "coffee shop"
   ],
   "fam": [
    "shopping"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "store",
     "vi": "cửa hàng",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/stɔːr/",
     "collo": "go to the store · online store"
    }
   ]
  },
  "mall": {
   "pos": "n",
   "ipa": "/mɔːl/",
   "collo": [
    "at the mall",
    "shopping mall"
   ]
  },
  "hospital": {
   "pos": "n",
   "ipa": "/ˈhɑːspɪtl/",
   "collo": [
    "go to the hospital",
    "in hospital"
   ]
  },
  "pharmacy": {
   "pos": "n",
   "ipa": "/ˈfɑːrməsi/",
   "collo": [
    "at the pharmacy"
   ]
  },
  "school": {
   "pos": "n",
   "ipa": "/skuːl/",
   "collo": [
    "go to school",
    "at school"
   ]
  },
  "station": {
   "pos": "n",
   "ipa": "/ˈsteɪʃn/",
   "collo": [
    "train station",
    "at the station"
   ]
  },
  "bus station": {
   "pos": "cụm",
   "collo": [
    "at the bus station"
   ]
  },
  "bicycle": {
   "pos": "n",
   "ipa": "/ˈbaɪsɪkl/",
   "collo": [
    "ride a bicycle"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "bike",
     "vi": "xe đạp, xe máy",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/baɪk/",
     "collo": "ride a bike · by bike"
    }
   ]
  },
  "taxi": {
   "pos": "n",
   "ipa": "/ˈtæksi/",
   "collo": [
    "take a taxi",
    "call a taxi"
   ]
  },
  "plane": {
   "pos": "n",
   "ipa": "/pleɪn/",
   "collo": [
    "by plane",
    "get on the plane"
   ]
  },
  "train": {
   "pos": "n, v",
   "ipa": "/treɪn/",
   "collo": [
    "by train",
    "take the train"
   ]
  },
  "luggage": {
   "pos": "n",
   "ipa": "/ˈlʌɡɪdʒ/",
   "collo": [
    "carry luggage",
    "a lot of luggage"
   ],
   "diff": "luggage không đếm được (không có luggages)"
  },
  "straight": {
   "pos": "adv, adj",
   "ipa": "/streɪt/",
   "collo": [
    "go straight ahead"
   ]
  },
  "in front of": {
   "pos": "cụm",
   "collo": [
    "in front of the building"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "behind",
     "vi": "phía sau",
     "dir": "vi-en",
     "pos": "prep, adv",
     "ipa": "/bɪˈhaɪnd/",
     "collo": "behind the door · behind schedule"
    }
   ]
  },
  "behind": {
   "pos": "prep, adv",
   "ipa": "/bɪˈhaɪnd/",
   "collo": [
    "behind the door",
    "behind schedule"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "in front of",
     "vi": "phía trước",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "in front of the building"
    }
   ]
  },
  "next to": {
   "pos": "prep",
   "collo": [
    "next to the bank"
   ]
  },
  "inside": {
   "pos": "prep, adv, n, adj",
   "ipa": "/ɪnˈsaɪd/",
   "collo": [
    "inside the room",
    "go inside"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "outside",
     "vi": "bên ngoài",
     "dir": "vi-en",
     "pos": "adv, prep, noun, adj",
     "ipa": "/ˌaʊtˈsaɪd/",
     "collo": "outside the office · it's cold outside"
    }
   ]
  },
  "outside": {
   "pos": "adv, prep, noun, adj",
   "ipa": "/ˌaʊtˈsaɪd/",
   "collo": [
    "outside the office",
    "it's cold outside"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "inside",
     "vi": "bên trong",
     "dir": "vi-en",
     "pos": "prep, adv, n, adj",
     "ipa": "/ɪnˈsaɪd/",
     "collo": "inside the room · go inside"
    }
   ]
  },
  "under": {
   "pos": "prep, adv",
   "ipa": "/ˈʌndər/",
   "collo": [
    "under the table",
    "under 18"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "below",
     "vi": "dưới (mức)",
     "dir": "vi-en",
     "pos": "adv, prep",
     "ipa": "/bɪˈloʊ/",
     "collo": "below 50 · see below"
    },
    {
     "kind": "trai-nghia",
     "en": "above",
     "vi": "trên (mức)",
     "dir": "en-vi",
     "pos": "prep, adv",
     "ipa": "/əˈbʌv/",
     "collo": "above 100 · above the line"
    }
   ]
  },
  "between": {
   "pos": "prep, adv",
   "ipa": "/bɪˈtwiːn/",
   "collo": [
    "between A and B"
   ]
  },
  "opposite": {
   "pos": "adj, adv, prep, n",
   "ipa": "/ˈɑːpəzɪt/",
   "collo": [
    "opposite the park"
   ]
  },
  "nearby": {
   "pos": "adj, adv",
   "ipa": "/ˌnɪrˈbaɪ/",
   "collo": [
    "a cafe nearby"
   ],
   "fam": [
    "near"
   ]
  },
  "card": {
   "pos": "n",
   "ipa": "/kɑːrd/",
   "collo": [
    "pay by card",
    "credit card"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "cash",
     "vi": "tiền mặt",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/kæʃ/",
     "collo": "pay in cash · cash payment"
    }
   ]
  },
  "bank transfer": {
   "pos": "cụm",
   "collo": [
    "pay by bank transfer"
   ]
  },
  "shirt": {
   "pos": "n",
   "ipa": "/ʃɜːrt/",
   "collo": [
    "a white shirt"
   ]
  },
  "pants": {
   "pos": "n",
   "ipa": "/pænts/",
   "collo": [
    "a pair of pants"
   ],
   "diff": "pants (Mỹ) = trousers (Anh)"
  },
  "bag": {
   "pos": "n",
   "ipa": "/bæɡ/",
   "collo": [
    "my bag",
    "shopping bag"
   ]
  },
  "wallet": {
   "pos": "n",
   "ipa": "/ˈwɑːlɪt/",
   "collo": [
    "lose my wallet"
   ]
  },
  "glasses": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈɡlæsɪz/",
   "collo": [
    "wear glasses",
    "a pair of glasses"
   ]
  },
  "charger": {
   "pos": "n",
   "ipa": "/ˈtʃɑːrdʒər/",
   "collo": [
    "phone charger",
    "forget my charger"
   ],
   "fam": [
    "charge"
   ]
  },
  "headphones": {
   "pos": "n (số nhiều)",
   "ipa": "/ˈhedfoʊnz/",
   "collo": [
    "wear headphones"
   ]
  },
  "things": {
   "pos": "n (số nhiều)",
   "ipa": "/θɪŋz/",
   "collo": [
    "many things",
    "my things"
   ],
   "fam": [
    "thing"
   ]
  },
  "medicine": {
   "pos": "n",
   "ipa": "/ˈmedɪsn/",
   "collo": [
    "take medicine"
   ],
   "fam": [
    "medical"
   ]
  },
  "it's raining": {
   "pos": "cụm",
   "collo": [
    "it's raining heavily"
   ]
  },
  "it's cold": {
   "pos": "cụm",
   "collo": [
    "it's cold today"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "it's hot",
     "vi": "trời nóng",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "it's so hot today"
    }
   ]
  },
  "it's hot": {
   "pos": "cụm",
   "collo": [
    "it's so hot today"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "it's cold",
     "vi": "trời lạnh",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "it's cold today"
    }
   ]
  },
  "wind": {
   "pos": "n, v",
   "ipa": "/wɪnd/",
   "collo": [
    "strong wind"
   ],
   "fam": [
    "windy"
   ]
  },
  "storm": {
   "pos": "n",
   "ipa": "/stɔːrm/",
   "collo": [
    "a big storm"
   ],
   "fam": [
    "stormy"
   ]
  },
  "rainy season": {
   "pos": "cụm",
   "collo": [
    "in the rainy season"
   ]
  },
  "game": {
   "pos": "n",
   "ipa": "/ɡeɪm/",
   "collo": [
    "play a game",
    "video game"
   ]
  },
  "sports": {
   "pos": "n (số nhiều)",
   "ipa": "/spɔːrts/",
   "collo": [
    "play sports",
    "watch sports"
   ],
   "fam": [
    "sport"
   ]
  },
  "football": {
   "pos": "n",
   "ipa": "/ˈfʊtbɔːl/",
   "collo": [
    "play football",
    "watch football"
   ],
   "diff": "football (Anh) = soccer (Mỹ)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "soccer",
     "vi": "bóng đá",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsɑːkər/",
     "diff": "football (Anh) = soccer (Mỹ)",
     "collo": "play soccer"
    }
   ]
  },
  "take photos": {
   "pos": "cụm",
   "collo": [
    "take photos of"
   ]
  },
  "draw": {
   "pos": "v",
   "ipa": "/drɔː/",
   "collo": [
    "draw a picture"
   ],
   "fam": [
    "drawing"
   ]
  },
  "sing": {
   "pos": "v",
   "ipa": "/sɪŋ/",
   "collo": [
    "sing a song",
    "sing karaoke"
   ],
   "fam": [
    "singer"
   ]
  },
  "dance": {
   "pos": "n, v",
   "ipa": "/dæns/",
   "collo": [
    "dance well",
    "go dancing"
   ],
   "fam": [
    "dancer"
   ]
  },
  "health": {
   "pos": "n",
   "ipa": "/helθ/",
   "collo": [
    "good health",
    "health check"
   ],
   "fam": [
    "healthy"
   ]
  },
  "english": {
   "pos": "n, adj",
   "ipa": "/ˈɪŋɡlɪʃ/",
   "collo": [
    "speak English",
    "learn English"
   ]
  },
  "vietnamese": {
   "pos": "n, adj",
   "ipa": "/viˌetnəˈmiːz/",
   "collo": [
    "speak Vietnamese",
    "Vietnamese food"
   ]
  },
  "vocabulary": {
   "pos": "n",
   "ipa": "/voʊˈkæbjəleri/",
   "collo": [
    "learn vocabulary",
    "new vocabulary"
   ]
  },
  "grammar": {
   "pos": "n",
   "ipa": "/ˈɡræmər/",
   "collo": [
    "English grammar",
    "grammar mistake"
   ],
   "fam": [
    "grammatical"
   ]
  },
  "pronunciation": {
   "pos": "n",
   "ipa": "/prəˌnʌnsiˈeɪʃn/",
   "collo": [
    "good pronunciation",
    "practice pronunciation"
   ],
   "fam": [
    "pronounce"
   ]
  },
  "lesson": {
   "pos": "n",
   "ipa": "/ˈlesn/",
   "collo": [
    "an English lesson",
    "take lessons"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "class",
     "vi": "lớp học",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/klæs/",
     "collo": "English class · in class"
    }
   ]
  },
  "certificate": {
   "pos": "n",
   "ipa": "/sərˈtɪfɪkət/",
   "collo": [
    "get a certificate",
    "English certificate"
   ]
  },
  "i'm tired today": {
   "pos": "cụm",
   "collo": [
    "I'm a bit tired today"
   ]
  },
  "i'm so busy": {
   "pos": "cụm",
   "collo": [
    "I'm so busy this week"
   ]
  },
  "i'm fine": {
   "pos": "cụm",
   "collo": [
    "I'm fine, thanks"
   ]
  },
  "i'm okay": {
   "pos": "cụm",
   "collo": [
    "I'm okay, thank you"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I'm fine",
     "vi": "tôi khỏe",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I'm fine, thanks"
    }
   ]
  },
  "not bad": {
   "pos": "cụm",
   "collo": [
    "not bad, thanks"
   ]
  },
  "just normal": {
   "pos": "cụm",
   "collo": [
    "just a normal day"
   ]
  },
  "i have a lot of work": {
   "pos": "cụm",
   "collo": [
    "I have a lot of work this week"
   ]
  },
  "i have to work overtime": {
   "pos": "cụm",
   "collo": [
    "I have to work overtime tonight"
   ]
  },
  "i didn't sleep enough": {
   "pos": "cụm",
   "collo": [
    "I didn't sleep enough last night"
   ]
  },
  "i slept late": {
   "pos": "cụm",
   "collo": [
    "I slept late last night"
   ],
   "diff": "slept late = ngủ muộn · slept in = ngủ nướng"
  },
  "i got up early": {
   "pos": "cụm",
   "collo": [
    "I got up early today"
   ]
  },
  "i was late": {
   "pos": "cụm",
   "collo": [
    "I was late for work"
   ]
  },
  "i have a meeting": {
   "pos": "cụm",
   "collo": [
    "I have a meeting at 10"
   ]
  },
  "i just finished a meeting": {
   "pos": "cụm",
   "collo": [
    "I just finished a meeting with the client"
   ]
  },
  "i'm working on it": {
   "pos": "cụm",
   "collo": [
    "I'm working on it now"
   ]
  },
  "i'm almost done": {
   "pos": "cụm",
   "collo": [
    "I'm almost done with the report"
   ]
  },
  "i'm done": {
   "pos": "cụm",
   "collo": [
    "I'm done for today"
   ]
  },
  "i forgot": {
   "pos": "cụm",
   "collo": [
    "sorry, I forgot"
   ]
  },
  "i don't know": {
   "pos": "cụm",
   "collo": [
    "I don't know yet"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "I'm not sure",
     "vi": "tôi không chắc",
     "dir": "vi-en",
     "pos": "cụm",
     "ipa": "/aɪm nɑːt ʃʊr/",
     "collo": "I'm not sure about that"
    }
   ]
  },
  "i think so": {
   "pos": "cụm",
   "collo": [
    "yes, I think so"
   ]
  },
  "i hope so": {
   "pos": "cụm",
   "collo": [
    "I hope so too"
   ]
  },
  "i'm very happy": {
   "pos": "cụm",
   "collo": [
    "I'm very happy about it"
   ]
  },
  "i'm a bit worried": {
   "pos": "cụm",
   "collo": [
    "I'm a bit worried about the deadline"
   ]
  },
  "that's interesting": {
   "pos": "cụm",
   "collo": [
    "oh, that's interesting"
   ]
  },
  "that's a pity": {
   "pos": "cụm",
   "collo": [
    "oh, that's a pity"
   ]
  },
  "unfortunately": {
   "pos": "adv",
   "ipa": "/ʌnˈfɔːrtʃənətli/",
   "collo": [
    "unfortunately, …"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "luckily",
     "vi": "may mắn là",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈlʌkɪli/",
     "collo": "luckily, …"
    }
   ]
  },
  "luckily": {
   "pos": "adv",
   "ipa": "/ˈlʌkɪli/",
   "collo": [
    "luckily, …"
   ],
   "fam": [
    "luck",
    "lucky"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "unfortunately",
     "vi": "không may",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ʌnˈfɔːrtʃənətli/",
     "collo": "unfortunately, …"
    }
   ]
  },
  "as i said": {
   "pos": "cụm",
   "collo": [
    "as I said before, …"
   ]
  },
  "at first": {
   "pos": "cụm",
   "collo": [
    "at first, I didn't understand"
   ],
   "diff": "at first = lúc đầu · first = trước hết",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "in the end",
     "vi": "cuối cùng thì",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "in the end, it worked"
    }
   ]
  },
  "after that": {
   "pos": "cụm",
   "collo": [
    "after that, we…"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "then",
     "vi": "sau đó",
     "dir": "vi-en",
     "pos": "adv"
    }
   ]
  },
  "in the end": {
   "pos": "cụm",
   "collo": [
    "in the end, it worked"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "finally",
     "vi": "cuối cùng",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈfaɪnəli/",
     "collo": "finally, we… · finally done"
    },
    {
     "kind": "trai-nghia",
     "en": "at first",
     "vi": "lúc đầu",
     "dir": "en-vi",
     "pos": "cụm",
     "diff": "at first = lúc đầu · first = trước hết",
     "collo": "at first, I didn't understand"
    }
   ]
  },
  "meanwhile": {
   "pos": "adv",
   "ipa": "/ˈmiːnwaɪl/",
   "collo": [
    "meanwhile, …"
   ]
  },
  "right away": {
   "pos": "cụm",
   "collo": [
    "I'll do it right away"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "immediately",
     "vi": "ngay lập tức",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ɪˈmiːdiətli/",
     "collo": "start immediately"
    },
    {
     "kind": "trai-nghia",
     "en": "later",
     "vi": "sau",
     "dir": "en-vi",
     "pos": "adv, adj",
     "ipa": "/ˈleɪtər/",
     "collo": "see you later · talk later"
    }
   ]
  },
  "slowly": {
   "pos": "adv",
   "ipa": "/ˈsloʊli/",
   "collo": [
    "speak slowly"
   ],
   "fam": [
    "slow"
   ]
  },
  "it depends on": {
   "pos": "cụm",
   "collo": [
    "it depends on the time"
   ]
  },
  "let's go": {
   "pos": "cụm",
   "collo": [
    "OK, let's go"
   ]
  },
  "let's see": {
   "pos": "cụm",
   "collo": [
    "let's see what happens"
   ]
  },
  "that's all": {
   "pos": "cụm",
   "collo": [
    "that's all for today"
   ]
  },
  "name": {
   "pos": "n, v",
   "ipa": "/neɪm/",
   "collo": [
    "my name is",
    "full name",
    "last name"
   ]
  },
  "age": {
   "pos": "n, v",
   "ipa": "/eɪdʒ/",
   "collo": [
    "at the age of",
    "the same age"
   ]
  },
  "address": {
   "pos": "n, v",
   "ipa": "/ˈædres/",
   "collo": [
    "email address",
    "home address"
   ]
  },
  "born": {
   "pos": "v",
   "ipa": "/bɔːrn/",
   "collo": [
    "I was born in",
    "born and raised"
   ],
   "fam": [
    "birth"
   ]
  },
  "married": {
   "pos": "adj",
   "ipa": "/ˈmærid/",
   "collo": [
    "get married",
    "married to"
   ],
   "fam": [
    "marry",
    "marriage"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "single",
     "vi": "độc thân",
     "dir": "vi-en",
     "pos": "adj, n",
     "ipa": "/ˈsɪŋɡl/",
     "collo": "still single · a single room"
    }
   ]
  },
  "single": {
   "pos": "adj, n",
   "ipa": "/ˈsɪŋɡl/",
   "collo": [
    "still single",
    "a single room"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "married",
     "vi": "đã kết hôn",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈmærid/",
     "collo": "get married · married to"
    }
   ]
  },
  "personality": {
   "pos": "n",
   "ipa": "/ˌpɜːrsəˈnæləti/",
   "collo": [
    "a friendly personality"
   ],
   "fam": [
    "personal"
   ]
  },
  "hello": {
   "pos": "exclam/n",
   "ipa": "/həˈloʊ/",
   "collo": [
    "say hello"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "goodbye",
     "vi": "tạm biệt",
     "dir": "vi-en",
     "pos": "exclam/n",
     "ipa": "/ˌɡʊdˈbaɪ/",
     "collo": "say goodbye"
    }
   ]
  },
  "goodbye": {
   "pos": "exclam/n",
   "ipa": "/ˌɡʊdˈbaɪ/",
   "collo": [
    "say goodbye"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "hello",
     "vi": "xin chào",
     "dir": "vi-en",
     "pos": "exclam/n",
     "ipa": "/həˈloʊ/",
     "collo": "say hello"
    }
   ]
  },
  "mom": {
   "pos": "n",
   "ipa": "/mɑːm/",
   "collo": [
    "my mom"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "mother",
     "vi": "mẹ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmʌðər/",
     "collo": "my mother"
    },
    {
     "kind": "trai-nghia",
     "en": "dad",
     "vi": "bố",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/dæd/",
     "collo": "my dad"
    }
   ]
  },
  "dad": {
   "pos": "n",
   "ipa": "/dæd/",
   "collo": [
    "my dad"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "father",
     "vi": "bố",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈfɑːðər/",
     "diff": "father trang trọng · dad thân mật",
     "collo": "my father"
    },
    {
     "kind": "trai-nghia",
     "en": "mom",
     "vi": "mẹ",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/mɑːm/",
     "collo": "my mom"
    }
   ]
  },
  "aunt": {
   "pos": "n",
   "ipa": "/ænt/",
   "collo": [
    "my aunt"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "uncle",
     "vi": "chú, bác",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈʌŋkl/",
     "collo": "my uncle"
    }
   ]
  },
  "uncle": {
   "pos": "n",
   "ipa": "/ˈʌŋkl/",
   "collo": [
    "my uncle"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "aunt",
     "vi": "cô, dì",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ænt/",
     "collo": "my aunt"
    }
   ]
  },
  "twin": {
   "pos": "n, adj",
   "ipa": "/twɪn/",
   "collo": [
    "twin brother",
    "twin sister"
   ]
  },
  "couple": {
   "pos": "n",
   "ipa": "/ˈkʌpl/",
   "collo": [
    "a married couple",
    "a couple of days"
   ],
   "diff": "a couple of = vài (2–3)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "pair",
     "vi": "đôi",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/per/",
     "collo": "a pair of shoes"
    }
   ]
  },
  "grandparent": {
   "pos": "n",
   "ipa": "/ˈɡrænperənt/",
   "collo": [
    "my grandparents"
   ]
  },
  "chat": {
   "pos": "v, n",
   "ipa": "/tʃæt/",
   "collo": [
    "have a chat",
    "chat with"
   ],
   "fam": [
    "chatty"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "talk",
     "vi": "trò chuyện",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tɔːk/",
     "collo": "talk to · talk about · have a talk"
    }
   ]
  },
  "joke": {
   "pos": "n, v",
   "ipa": "/dʒoʊk/",
   "collo": [
    "tell a joke",
    "just a joke"
   ]
  },
  "guest": {
   "pos": "n",
   "ipa": "/ɡest/",
   "collo": [
    "a guest",
    "invite guests"
   ]
  },
  "invitation": {
   "pos": "n",
   "ipa": "/ˌɪnvɪˈteɪʃn/",
   "collo": [
    "send an invitation",
    "thanks for the invitation"
   ],
   "fam": [
    "invite"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "invite",
     "vi": "lời mời họp",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˈɪnvaɪt/ (n) · /ɪnˈvaɪt/ (v)",
     "diff": "invite (n, nói) · invitation (trang trọng)",
     "collo": "send an invite · calendar invite · invite someone to"
    }
   ]
  },
  "greet": {
   "pos": "v",
   "ipa": "/ɡriːt/",
   "collo": [
    "greet guests",
    "greet everyone"
   ],
   "fam": [
    "greeting"
   ]
  },
  "fun": {
   "pos": "n, adj",
   "ipa": "/fʌn/",
   "collo": [
    "have fun",
    "a lot of fun"
   ],
   "fam": [
    "funny"
   ],
   "diff": "fun = vui · funny = buồn cười",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "boring",
     "vi": "chán",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈbɔːrɪŋ/",
     "diff": "boring = việc gì đó chán · bored = mình thấy chán",
     "collo": "very boring · a boring job"
    }
   ]
  },
  "snow": {
   "pos": "n, v",
   "ipa": "/snoʊ/",
   "collo": [
    "heavy snow",
    "it snows"
   ],
   "fam": [
    "snowy"
   ]
  },
  "cloud": {
   "pos": "n",
   "ipa": "/klaʊd/",
   "collo": [
    "dark clouds"
   ],
   "fam": [
    "cloudy"
   ]
  },
  "sun": {
   "pos": "n",
   "ipa": "/sʌn/",
   "collo": [
    "in the sun",
    "the sun is strong"
   ],
   "fam": [
    "sunny"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "sunshine",
     "vi": "nắng",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsʌnʃaɪn/",
     "collo": "enjoy the sunshine"
    }
   ]
  },
  "temperature": {
   "pos": "n",
   "ipa": "/ˈtemprətʃər/",
   "collo": [
    "high temperature",
    "take your temperature"
   ]
  },
  "wet": {
   "pos": "adj",
   "ipa": "/wet/",
   "collo": [
    "get wet",
    "wet weather"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "dry",
     "vi": "khô",
     "dir": "vi-en",
     "pos": "adj, v",
     "ipa": "/draɪ/",
     "collo": "dry season · dry weather"
    }
   ]
  },
  "umbrella": {
   "pos": "n",
   "ipa": "/ʌmˈbrelə/",
   "collo": [
    "bring an umbrella"
   ]
  },
  "spring": {
   "pos": "n, v",
   "ipa": "/sprɪŋ/",
   "collo": [
    "in spring"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "fall",
     "vi": "mùa thu, ngã",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/fɔːl/",
     "diff": "fall (Mỹ) = autumn (Anh)",
     "collo": "in the fall · fall down"
    }
   ]
  },
  "fall": {
   "pos": "v, n",
   "ipa": "/fɔːl/",
   "collo": [
    "in the fall",
    "fall down"
   ],
   "diff": "fall (Mỹ) = autumn (Anh)",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "spring",
     "vi": "mùa xuân",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/sprɪŋ/",
     "collo": "in spring"
    }
   ]
  },
  "climate": {
   "pos": "n",
   "ipa": "/ˈklaɪmət/",
   "collo": [
    "hot climate",
    "climate change"
   ],
   "diff": "climate = khí hậu lâu dài · weather = thời tiết hôm nay",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "weather",
     "vi": "thời tiết",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈweðər/",
     "diff": "climate = khí hậu lâu dài · weather = thời tiết hôm nay",
     "collo": "the weather is · good weather · bad weather"
    }
   ]
  },
  "store": {
   "pos": "n, v",
   "ipa": "/stɔːr/",
   "collo": [
    "go to the store",
    "online store"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "shop",
     "vi": "cửa hàng",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ʃɑːp/",
     "collo": "go to the shop · coffee shop"
    }
   ]
  },
  "sale": {
   "pos": "n",
   "ipa": "/seɪl/",
   "collo": [
    "on sale",
    "for sale"
   ],
   "fam": [
    "sell"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "discount",
     "vi": "giảm giá",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ˈdɪskaʊnt/",
     "collo": "give a discount · 10% discount · get a discount"
    }
   ]
  },
  "pair": {
   "pos": "n",
   "ipa": "/per/",
   "collo": [
    "a pair of shoes"
   ]
  },
  "jacket": {
   "pos": "n",
   "ipa": "/ˈdʒækɪt/",
   "collo": [
    "wear a jacket"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "coat",
     "vi": "áo khoác dài",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/koʊt/",
     "collo": "a warm coat"
    }
   ]
  },
  "dress": {
   "pos": "n, v",
   "ipa": "/dres/",
   "collo": [
    "a long dress",
    "wear a dress"
   ]
  },
  "jeans": {
   "pos": "n",
   "ipa": "/dʒiːnz/",
   "collo": [
    "a pair of jeans"
   ]
  },
  "sneaker": {
   "pos": "n",
   "ipa": "/ˈsniːkər/",
   "collo": [
    "a pair of sneakers"
   ]
  },
  "coat": {
   "pos": "n",
   "ipa": "/koʊt/",
   "collo": [
    "a warm coat"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "jacket",
     "vi": "áo khoác",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈdʒækɪt/",
     "collo": "wear a jacket"
    }
   ]
  },
  "hat": {
   "pos": "n",
   "ipa": "/hæt/",
   "collo": [
    "wear a hat"
   ]
  },
  "size": {
   "pos": "n",
   "ipa": "/saɪz/",
   "collo": [
    "what size?",
    "a bigger size"
   ]
  },
  "concert": {
   "pos": "n",
   "ipa": "/ˈkɑːnsərt/",
   "collo": [
    "go to a concert"
   ]
  },
  "guitar": {
   "pos": "n",
   "ipa": "/ɡɪˈtɑːr/",
   "collo": [
    "play the guitar"
   ],
   "fam": [
    "guitarist"
   ]
  },
  "piano": {
   "pos": "n",
   "ipa": "/piˈænoʊ/",
   "collo": [
    "play the piano"
   ],
   "fam": [
    "pianist"
   ]
  },
  "camera": {
   "pos": "n",
   "ipa": "/ˈkæmərə/",
   "collo": [
    "phone camera",
    "take a camera"
   ]
  },
  "soccer": {
   "pos": "n",
   "ipa": "/ˈsɑːkər/",
   "collo": [
    "play soccer"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "football",
     "vi": "bóng đá",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈfʊtbɔːl/",
     "diff": "football (Anh) = soccer (Mỹ)",
     "collo": "play football · watch football"
    }
   ]
  },
  "tennis": {
   "pos": "n",
   "ipa": "/ˈtenɪs/",
   "collo": [
    "play tennis"
   ]
  },
  "hike": {
   "pos": "n, v",
   "ipa": "/haɪk/",
   "collo": [
    "go for a hike",
    "hike up"
   ],
   "fam": [
    "hiking"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "walk",
     "vi": "đi bộ",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/wɔːk/",
     "collo": "go for a walk · walk to work · take a walk"
    }
   ]
  },
  "camping": {
   "pos": "n",
   "ipa": "/ˈkæmpɪŋ/",
   "collo": [
    "go camping"
   ],
   "fam": [
    "camp"
   ]
  },
  "museum": {
   "pos": "n",
   "ipa": "/mjuˈziːəm/",
   "collo": [
    "visit a museum"
   ]
  },
  "painting": {
   "pos": "n",
   "ipa": "/ˈpeɪntɪŋ/",
   "collo": [
    "an oil painting"
   ],
   "fam": [
    "paint",
    "painter"
   ]
  },
  "cafe": {
   "pos": "n",
   "ipa": "/kæˈfeɪ/",
   "collo": [
    "at a cafe"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "coffee shop",
     "vi": "quán cà phê",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "at the coffee shop"
    }
   ]
  },
  "chef": {
   "pos": "n",
   "ipa": "/ʃef/",
   "collo": [
    "a good chef"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "cook",
     "vi": "nấu ăn",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/kʊk/",
     "collo": "cook dinner · cook rice · good cook"
    }
   ]
  },
  "salad": {
   "pos": "n",
   "ipa": "/ˈsæləd/",
   "collo": [
    "a chicken salad"
   ]
  },
  "sandwich": {
   "pos": "n",
   "ipa": "/ˈsænwɪtʃ/",
   "collo": [
    "a chicken sandwich"
   ]
  },
  "cheese": {
   "pos": "n",
   "ipa": "/tʃiːz/",
   "collo": [
    "a slice of cheese"
   ]
  },
  "potato": {
   "pos": "n",
   "ipa": "/pəˈteɪtoʊ/",
   "collo": [
    "fried potatoes"
   ]
  },
  "tomato": {
   "pos": "n",
   "ipa": "/təˈmeɪtoʊ/",
   "collo": [
    "fresh tomatoes"
   ]
  },
  "plate": {
   "pos": "n",
   "ipa": "/pleɪt/",
   "collo": [
    "a plate of rice"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "dish",
     "vi": "món ăn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/dɪʃ/",
     "collo": "my favorite dish · main dish · wash the dishes"
    }
   ]
  },
  "bowl": {
   "pos": "n",
   "ipa": "/boʊl/",
   "collo": [
    "a bowl of pho"
   ]
  },
  "cup": {
   "pos": "n",
   "ipa": "/kʌp/",
   "collo": [
    "a cup of tea"
   ]
  },
  "spoon": {
   "pos": "n",
   "ipa": "/spuːn/",
   "collo": [
    "a spoon and fork"
   ]
  },
  "knife": {
   "pos": "n",
   "ipa": "/naɪf/",
   "collo": [
    "a sharp knife"
   ]
  },
  "waiter": {
   "pos": "n",
   "ipa": "/ˈweɪtər/",
   "collo": [
    "ask the waiter"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "server",
     "vi": "máy chủ",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsɜːrvər/",
     "collo": "the server · server is down · main server"
    }
   ]
  },
  "taste": {
   "pos": "n, v",
   "ipa": "/teɪst/",
   "collo": [
    "taste good",
    "try a taste"
   ],
   "fam": [
    "tasty"
   ]
  },
  "fresh": {
   "pos": "adj",
   "ipa": "/freʃ/",
   "collo": [
    "fresh fruit",
    "fresh air"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "old",
     "vi": "cũ",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/oʊld/",
     "collo": "old version · how old"
    }
   ]
  },
  "body": {
   "pos": "n",
   "ipa": "/ˈbɑːdi/",
   "collo": [
    "my body",
    "whole body"
   ]
  },
  "head": {
   "pos": "n, v",
   "ipa": "/hed/",
   "collo": [
    "my head hurts"
   ],
   "fam": [
    "headache"
   ]
  },
  "eye": {
   "pos": "n",
   "ipa": "/aɪ/",
   "collo": [
    "tired eyes"
   ]
  },
  "tooth": {
   "pos": "n",
   "ipa": "/tuːθ/",
   "collo": [
    "a bad tooth",
    "teeth"
   ],
   "diff": "số nhiều: teeth"
  },
  "stomach": {
   "pos": "n",
   "ipa": "/ˈstʌmək/",
   "collo": [
    "my stomach hurts"
   ],
   "fam": [
    "stomachache"
   ]
  },
  "pain": {
   "pos": "n",
   "ipa": "/peɪn/",
   "collo": [
    "back pain",
    "in pain"
   ],
   "fam": [
    "painful"
   ]
  },
  "ill": {
   "pos": "adj",
   "ipa": "/ɪl/",
   "collo": [
    "feel ill"
   ],
   "fam": [
    "illness"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "sick",
     "vi": "ốm",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/sɪk/",
     "collo": "feel sick · be sick · sick leave"
    }
   ]
  },
  "flu": {
   "pos": "n",
   "ipa": "/fluː/",
   "collo": [
    "have the flu"
   ]
  },
  "doctor": {
   "pos": "n",
   "ipa": "/ˈdɑːktər/",
   "collo": [
    "see a doctor",
    "go to the doctor"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "patient",
     "vi": "kiên nhẫn",
     "dir": "vi-en",
     "pos": "n, adj",
     "ipa": "/ˈpeɪʃnt/",
     "collo": "be patient · patient with"
    }
   ]
  },
  "dentist": {
   "pos": "n",
   "ipa": "/ˈdentɪst/",
   "collo": [
    "go to the dentist"
   ]
  },
  "routine": {
   "pos": "n, adj",
   "ipa": "/ruːˈtiːn/",
   "collo": [
    "daily routine",
    "morning routine"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "habit",
     "vi": "thói quen",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈhæbɪt/",
     "diff": "habit = thói quen một việc · routine = chuỗi việc mỗi ngày",
     "collo": "good habit · bad habit · daily habit"
    }
   ]
  },
  "asleep": {
   "pos": "adj",
   "ipa": "/əˈsliːp/",
   "collo": [
    "fall asleep",
    "fast asleep"
   ],
   "fam": [
    "sleep"
   ]
  },
  "flight": {
   "pos": "n",
   "ipa": "/flaɪt/",
   "collo": [
    "book a flight",
    "flight delay"
   ],
   "fam": [
    "fly"
   ]
  },
  "passport": {
   "pos": "n",
   "ipa": "/ˈpæspɔːrt/",
   "collo": [
    "my passport"
   ]
  },
  "map": {
   "pos": "n, v",
   "ipa": "/mæp/",
   "collo": [
    "check the map",
    "on the map"
   ]
  },
  "tourist": {
   "pos": "n",
   "ipa": "/ˈtʊrɪst/",
   "collo": [
    "many tourists"
   ],
   "fam": [
    "tour"
   ]
  },
  "tour": {
   "pos": "n, v",
   "ipa": "/tʊr/",
   "collo": [
    "city tour",
    "go on a tour"
   ],
   "fam": [
    "tourist"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "trip",
     "vi": "chuyến đi",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/trɪp/",
     "collo": "a trip to · business trip · day trip"
    }
   ]
  },
  "passenger": {
   "pos": "n",
   "ipa": "/ˈpæsɪndʒər/",
   "collo": [
    "bus passenger"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "driver",
     "vi": "tài xế",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈdraɪvər/",
     "collo": "taxi driver · bus driver"
    }
   ]
  },
  "driver": {
   "pos": "n",
   "ipa": "/ˈdraɪvər/",
   "collo": [
    "taxi driver",
    "bus driver"
   ],
   "fam": [
    "drive"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "passenger",
     "vi": "hành khách",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈpæsɪndʒər/",
     "collo": "bus passenger"
    }
   ]
  },
  "subway": {
   "pos": "n",
   "ipa": "/ˈsʌbweɪ/",
   "collo": [
    "take the subway"
   ]
  },
  "route": {
   "pos": "n",
   "ipa": "/ruːt/",
   "collo": [
    "the best route"
   ]
  },
  "direction": {
   "pos": "n",
   "ipa": "/dəˈrekʃn/",
   "collo": [
    "in this direction",
    "ask for directions"
   ],
   "fam": [
    "direct"
   ]
  },
  "arrive": {
   "pos": "v",
   "ipa": "/əˈraɪv/",
   "collo": [
    "arrive at",
    "arrive in"
   ],
   "fam": [
    "arrival"
   ],
   "diff": "arrive at + nơi nhỏ · arrive in + thành phố",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "leave",
     "vi": "nghỉ phép",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/liːv/",
     "diff": "leave = nghỉ phép (danh từ) · day off = một ngày nghỉ",
     "collo": "on leave · annual leave · sick leave"
    }
   ]
  },
  "island": {
   "pos": "n",
   "ipa": "/ˈaɪlənd/",
   "collo": [
    "on an island"
   ]
  },
  "lake": {
   "pos": "n",
   "ipa": "/leɪk/",
   "collo": [
    "by the lake"
   ]
  },
  "sea": {
   "pos": "n",
   "ipa": "/siː/",
   "collo": [
    "by the sea",
    "swim in the sea"
   ]
  },
  "floor": {
   "pos": "n",
   "ipa": "/flɔːr/",
   "collo": [
    "on the third floor"
   ]
  },
  "wall": {
   "pos": "n",
   "ipa": "/wɔːl/",
   "collo": [
    "on the wall"
   ]
  },
  "upstairs": {
   "pos": "adv, adj",
   "ipa": "/ˌʌpˈsterz/",
   "collo": [
    "go upstairs"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "downstairs",
     "vi": "tầng dưới",
     "dir": "vi-en",
     "pos": "adv, adj",
     "ipa": "/ˌdaʊnˈsterz/",
     "collo": "go downstairs"
    }
   ]
  },
  "downstairs": {
   "pos": "adv, adj",
   "ipa": "/ˌdaʊnˈsterz/",
   "collo": [
    "go downstairs"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "upstairs",
     "vi": "tầng trên",
     "dir": "vi-en",
     "pos": "adv, adj",
     "ipa": "/ˌʌpˈsterz/",
     "collo": "go upstairs"
    }
   ]
  },
  "furniture": {
   "pos": "n",
   "ipa": "/ˈfɜːrnɪtʃər/",
   "collo": [
    "new furniture"
   ],
   "diff": "furniture không đếm được"
  },
  "lamp": {
   "pos": "n",
   "ipa": "/læmp/",
   "collo": [
    "turn on the lamp"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "light",
     "vi": "đèn",
     "dir": "vi-en",
     "pos": "n, adj, v",
     "ipa": "/laɪt/",
     "collo": "turn on the light"
    }
   ]
  },
  "towel": {
   "pos": "n",
   "ipa": "/ˈtaʊəl/",
   "collo": [
    "a clean towel"
   ]
  },
  "building": {
   "pos": "n",
   "ipa": "/ˈbɪldɪŋ/",
   "collo": [
    "a tall building",
    "office building"
   ],
   "fam": [
    "build"
   ]
  },
  "town": {
   "pos": "n",
   "ipa": "/taʊn/",
   "collo": [
    "a small town"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "city",
     "vi": "thành phố",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsɪti/",
     "collo": "big city · in the city · city center"
    }
   ]
  },
  "village": {
   "pos": "n",
   "ipa": "/ˈvɪlɪdʒ/",
   "collo": [
    "in a village"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "city",
     "vi": "thành phố",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈsɪti/",
     "collo": "big city · in the city · city center"
    }
   ]
  },
  "trash": {
   "pos": "n",
   "ipa": "/træʃ/",
   "collo": [
    "take out the trash"
   ]
  },
  "yard": {
   "pos": "n",
   "ipa": "/jɑːrd/",
   "collo": [
    "in the yard"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "garden",
     "vi": "vườn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈɡɑːrdn/",
     "collo": "in the garden · small garden"
    }
   ]
  },
  "class": {
   "pos": "n",
   "ipa": "/klæs/",
   "collo": [
    "English class",
    "in class"
   ],
   "fam": [
    "classmate"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "lesson",
     "vi": "bài học",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈlesn/",
     "collo": "an English lesson · take lessons"
    }
   ]
  },
  "teacher": {
   "pos": "n",
   "ipa": "/ˈtiːtʃər/",
   "collo": [
    "my teacher"
   ],
   "fam": [
    "teach"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "student",
     "vi": "học viên",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈstuːdnt/",
     "collo": "a good student"
    }
   ]
  },
  "student": {
   "pos": "n",
   "ipa": "/ˈstuːdnt/",
   "collo": [
    "a good student"
   ],
   "fam": [
    "study"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "teacher",
     "vi": "giáo viên",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈtiːtʃər/",
     "collo": "my teacher"
    }
   ]
  },
  "exam": {
   "pos": "n",
   "ipa": "/ɪɡˈzæm/",
   "collo": [
    "take an exam",
    "pass the exam"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "test",
     "vi": "kiểm thử",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/test/",
     "collo": "test a feature · run a test · test case"
    }
   ]
  },
  "homework": {
   "pos": "n",
   "ipa": "/ˈhoʊmwɜːrk/",
   "collo": [
    "do homework"
   ],
   "diff": "homework không đếm được"
  },
  "dictionary": {
   "pos": "n",
   "ipa": "/ˈdɪkʃəneri/",
   "collo": [
    "look it up in the dictionary"
   ]
  },
  "sentence": {
   "pos": "n, v",
   "ipa": "/ˈsentəns/",
   "collo": [
    "a short sentence",
    "say the sentence"
   ]
  },
  "word": {
   "pos": "n",
   "ipa": "/wɜːrd/",
   "collo": [
    "a new word",
    "in other words"
   ]
  },
  "mistake": {
   "pos": "n, v",
   "ipa": "/mɪˈsteɪk/",
   "collo": [
    "make a mistake",
    "by mistake"
   ],
   "diff": "make a mistake (không nói do a mistake)",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "error",
     "vi": "lỗi",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈerər/",
     "diff": "error = lỗi máy báo · mistake = người làm sai",
     "collo": "error message · get an error · system error"
    }
   ]
  },
  "spell": {
   "pos": "v, n",
   "ipa": "/spel/",
   "collo": [
    "spell your name"
   ],
   "fam": [
    "spelling"
   ]
  },
  "pronounce": {
   "pos": "v",
   "ipa": "/prəˈnaʊns/",
   "collo": [
    "pronounce a word"
   ],
   "fam": [
    "pronunciation"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "say",
     "vi": "nói",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/seɪ/",
     "diff": "say + điều · tell + người",
     "collo": "say hello · say sorry · say that"
    }
   ]
  },
  "meaning": {
   "pos": "n",
   "ipa": "/ˈmiːnɪŋ/",
   "collo": [
    "the meaning of"
   ],
   "fam": [
    "mean"
   ]
  },
  "level": {
   "pos": "n, adj, v",
   "ipa": "/ˈlevl/",
   "collo": [
    "English level",
    "high level"
   ]
  },
  "boss": {
   "pos": "n",
   "ipa": "/bɔːs/",
   "collo": [
    "my boss"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "manager",
     "vi": "quản lý",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈmænɪdʒər/",
     "collo": "clinic manager · project manager · ask the manager"
    },
    {
     "kind": "trai-nghia",
     "en": "employee",
     "vi": "nhân viên",
     "dir": "en-vi",
     "pos": "n",
     "ipa": "/ɪmˈplɔɪiː/",
     "collo": "new employee"
    }
   ]
  },
  "employee": {
   "pos": "n",
   "ipa": "/ɪmˈplɔɪiː/",
   "collo": [
    "new employee"
   ],
   "fam": [
    "employ"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "staff",
     "vi": "nhân viên",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/stæf/",
     "collo": "clinic staff · staff member · new staff"
    }
   ]
  },
  "career": {
   "pos": "n",
   "ipa": "/kəˈrɪr/",
   "collo": [
    "career path",
    "start a career"
   ]
  },
  "conference": {
   "pos": "n",
   "ipa": "/ˈkɑːnfərəns/",
   "collo": [
    "attend a conference"
   ]
  },
  "laptop": {
   "pos": "n",
   "ipa": "/ˈlæptɑːp/",
   "collo": [
    "my laptop"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "computer",
     "vi": "máy tính",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/kəmˈpjuːtər/",
     "collo": "on the computer · my computer"
    }
   ]
  },
  "assistant": {
   "pos": "n, adj",
   "ipa": "/əˈsɪstənt/",
   "collo": [
    "an assistant"
   ],
   "fam": [
    "assist"
   ]
  },
  "department": {
   "pos": "n",
   "ipa": "/dɪˈpɑːrtmənt/",
   "collo": [
    "sales department"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "team",
     "vi": "nhóm",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/tiːm/",
     "collo": "my team · team meeting · on the team"
    }
   ]
  },
  "earn": {
   "pos": "v",
   "ipa": "/ɜːrn/",
   "collo": [
    "earn money"
   ],
   "fam": [
    "earnings"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "spend",
     "vi": "tiêu",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/spend/",
     "collo": "spend money · spend time"
    }
   ]
  },
  "business": {
   "pos": "n",
   "ipa": "/ˈbɪznəs/",
   "collo": [
    "run a business",
    "business trip"
   ],
   "fam": [
    "businessman"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "company",
     "vi": "công ty",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈkʌmpəni/",
     "collo": "a software company · our company"
    }
   ]
  },
  "device": {
   "pos": "n",
   "ipa": "/dɪˈvaɪs/",
   "collo": [
    "any device",
    "mobile device"
   ]
  },
  "website": {
   "pos": "n",
   "ipa": "/ˈwebsaɪt/",
   "collo": [
    "our website",
    "on the website"
   ]
  },
  "smartphone": {
   "pos": "n",
   "ipa": "/ˈsmɑːrtfoʊn/",
   "collo": [
    "on your smartphone"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "phone",
     "vi": "điện thoại",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/foʊn/",
     "collo": "on the phone · phone number · mobile phone"
    }
   ]
  },
  "program": {
   "pos": "n, v",
   "ipa": "/ˈproʊɡræm/",
   "collo": [
    "a training program",
    "run a program"
   ],
   "fam": [
    "programmer"
   ]
  },
  "profile": {
   "pos": "n",
   "ipa": "/ˈproʊfaɪl/",
   "collo": [
    "update your profile"
   ]
  },
  "print": {
   "pos": "v, n",
   "ipa": "/prɪnt/",
   "collo": [
    "print a receipt"
   ],
   "fam": [
    "printer"
   ]
  },
  "tablet": {
   "pos": "n",
   "ipa": "/ˈtæblət/",
   "collo": [
    "on a tablet"
   ]
  },
  "connect": {
   "pos": "v",
   "ipa": "/kəˈnekt/",
   "collo": [
    "connect to",
    "connect the printer"
   ],
   "fam": [
    "connection"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "link",
     "vi": "đường dẫn",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/lɪŋk/",
     "collo": "click the link · send a link · the link doesn't work"
    }
   ]
  },
  "information": {
   "pos": "n",
   "ipa": "/ˌɪnfərˈmeɪʃn/",
   "collo": [
    "more information"
   ],
   "fam": [
    "inform"
   ],
   "diff": "information không đếm được",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "data",
     "vi": "dữ liệu",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈdeɪtə/",
     "collo": "enter data · client data · data is saved"
    }
   ]
  },
  "instruction": {
   "pos": "n",
   "ipa": "/ɪnˈstrʌkʃn/",
   "collo": [
    "follow the instructions"
   ],
   "fam": [
    "instruct"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "guide",
     "vi": "hướng dẫn",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/ɡaɪd/",
     "collo": "user guide · step-by-step guide · quick guide"
    }
   ]
  },
  "control": {
   "pos": "n, v",
   "ipa": "/kənˈtroʊl/",
   "collo": [
    "control the settings",
    "in control"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "manage",
     "vi": "quản lý",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ˈmænɪdʒ/",
     "collo": "manage a team · manage time"
    }
   ]
  },
  "offer": {
   "pos": "v, n",
   "ipa": "/ˈɔːfər/",
   "collo": [
    "offer a discount",
    "special offer"
   ]
  },
  "deal": {
   "pos": "v, n",
   "ipa": "/diːl/",
   "collo": [
    "a good deal",
    "deal with"
   ]
  },
  "provide": {
   "pos": "v",
   "ipa": "/prəˈvaɪd/",
   "collo": [
    "provide support",
    "provide information"
   ],
   "fam": [
    "provider"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "give",
     "vi": "đưa",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/ɡɪv/",
     "collo": "give me · give feedback"
    }
   ]
  },
  "service": {
   "pos": "n",
   "ipa": "/ˈsɜːrvɪs/",
   "collo": [
    "customer service"
   ],
   "fam": [
    "serve"
   ]
  },
  "product": {
   "pos": "n",
   "ipa": "/ˈprɑːdʌkt/",
   "collo": [
    "new product"
   ],
   "fam": [
    "produce",
    "production"
   ]
  },
  "recommend": {
   "pos": "v",
   "ipa": "/ˌrekəˈmend/",
   "collo": [
    "I recommend",
    "highly recommend"
   ],
   "fam": [
    "recommendation"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "suggest",
     "vi": "đề xuất",
     "dir": "vi-en",
     "pos": "v",
     "ipa": "/səˈdʒest/",
     "collo": "I suggest · suggest that · suggest an idea"
    }
   ]
  },
  "response": {
   "pos": "n",
   "ipa": "/rɪˈspɑːns/",
   "collo": [
    "quick response",
    "in response to"
   ],
   "fam": [
    "respond"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "reply",
     "vi": "trả lời",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/rɪˈplaɪ/",
     "diff": "reply = trả lời tin nhắn · answer = trả lời câu hỏi",
     "collo": "reply to an email · quick reply · no reply"
    },
    {
     "kind": "dong-nghia",
     "en": "answer",
     "vi": "câu trả lời",
     "dir": "en-vi",
     "pos": "n, v",
     "ipa": "/ˈænsər/",
     "diff": "answer = trả lời câu hỏi · reply = trả lời tin nhắn",
     "collo": "answer a question · the answer is"
    }
   ]
  },
  "discussion": {
   "pos": "n",
   "ipa": "/dɪˈskʌʃn/",
   "collo": [
    "have a discussion"
   ],
   "fam": [
    "discuss"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "talk",
     "vi": "trò chuyện",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/tɔːk/",
     "collo": "talk to · talk about · have a talk"
    }
   ]
  },
  "mention": {
   "pos": "v, n",
   "ipa": "/ˈmenʃn/",
   "collo": [
    "as I mentioned",
    "mention that"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "say",
     "vi": "nói",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/seɪ/",
     "diff": "say + điều · tell + người",
     "collo": "say hello · say sorry · say that"
    }
   ]
  },
  "consider": {
   "pos": "v",
   "ipa": "/kənˈsɪdər/",
   "collo": [
    "consider the cost"
   ],
   "fam": [
    "consideration"
   ]
  },
  "comment": {
   "pos": "n, v",
   "ipa": "/ˈkɑːment/",
   "collo": [
    "leave a comment",
    "any comments?"
   ]
  },
  "choice": {
   "pos": "n",
   "ipa": "/tʃɔɪs/",
   "collo": [
    "make a choice",
    "good choice"
   ],
   "fam": [
    "choose"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "option",
     "vi": "lựa chọn",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈɑːpʃn/",
     "collo": "an option · choose an option · another option"
    }
   ]
  },
  "chance": {
   "pos": "n",
   "ipa": "/tʃæns/",
   "collo": [
    "a good chance",
    "by chance"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "opportunity",
     "vi": "cơ hội",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˌɑːpərˈtuːnəti/",
     "collo": "a good opportunity · job opportunity"
    }
   ]
  },
  "reach": {
   "pos": "v, n",
   "ipa": "/riːtʃ/",
   "collo": [
    "reach a goal",
    "reach me"
   ]
  },
  "immediately": {
   "pos": "adv",
   "ipa": "/ɪˈmiːdiətli/",
   "collo": [
    "start immediately"
   ],
   "fam": [
    "immediate"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "right away",
     "vi": "ngay lập tức",
     "dir": "vi-en",
     "pos": "cụm",
     "collo": "I'll do it right away"
    },
    {
     "kind": "trai-nghia",
     "en": "later",
     "vi": "sau",
     "dir": "en-vi",
     "pos": "adv, adj",
     "ipa": "/ˈleɪtər/",
     "collo": "see you later · talk later"
    }
   ]
  },
  "probably": {
   "pos": "adv",
   "ipa": "/ˈprɑːbəbli/",
   "collo": [
    "probably tomorrow"
   ],
   "fam": [
    "probable"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "maybe",
     "vi": "có lẽ",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈmeɪbi/",
     "diff": "maybe = thân mật · perhaps = trang trọng hơn",
     "collo": "maybe tomorrow · maybe not"
    }
   ]
  },
  "expect": {
   "pos": "v",
   "ipa": "/ɪkˈspekt/",
   "collo": [
    "expect to",
    "as expected"
   ],
   "fam": [
    "expectation"
   ]
  },
  "trouble": {
   "pos": "n, v",
   "ipa": "/ˈtrʌbl/",
   "collo": [
    "have trouble with",
    "in trouble"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "problem",
     "vi": "vấn đề",
     "dir": "vi-en",
     "pos": "n",
     "ipa": "/ˈprɑːbləm/",
     "diff": "problem = nặng hơn issue",
     "collo": "have a problem · no problem · solve a problem"
    }
   ]
  },
  "repair": {
   "pos": "v, n",
   "ipa": "/rɪˈper/",
   "collo": [
    "repair the printer"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "fix",
     "vi": "sửa (lỗi)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/fɪks/",
     "diff": "fix = sửa lỗi · edit = sửa nội dung",
     "collo": "fix a bug · fix the problem · quick fix"
    },
    {
     "kind": "trai-nghia",
     "en": "break",
     "vi": "làm hỏng",
     "dir": "en-vi",
     "pos": "v, n",
     "ipa": "/breɪk/",
     "collo": "break the rules · take a break"
    }
   ]
  },
  "solve": {
   "pos": "v",
   "ipa": "/sɑːlv/",
   "collo": [
    "solve a problem"
   ],
   "fam": [
    "solution"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "fix",
     "vi": "sửa (lỗi)",
     "dir": "vi-en",
     "pos": "v, n",
     "ipa": "/fɪks/",
     "diff": "fix = sửa lỗi · edit = sửa nội dung",
     "collo": "fix a bug · fix the problem · quick fix"
    }
   ]
  },
  "lock": {
   "pos": "v, n",
   "ipa": "/lɑːk/",
   "collo": [
    "lock the door",
    "lock the account"
   ],
   "fam": [
    "locked"
   ]
  },
  "lost": {
   "pos": "adj",
   "ipa": "/lɔːst/",
   "collo": [
    "get lost",
    "lost my phone"
   ],
   "fam": [
    "lose"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "missing",
     "vi": "thiếu",
     "dir": "vi-en",
     "pos": "adj",
     "ipa": "/ˈmɪsɪŋ/",
     "collo": "missing data · something is missing"
    }
   ]
  },
  "danger": {
   "pos": "n",
   "ipa": "/ˈdeɪndʒər/",
   "collo": [
    "in danger"
   ],
   "fam": [
    "dangerous"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "risk",
     "vi": "rủi ro",
     "dir": "vi-en",
     "pos": "n, v",
     "ipa": "/rɪsk/",
     "collo": "high risk · take a risk · at risk"
    }
   ]
  },
  "something": {
   "pos": "pron",
   "ipa": "/ˈsʌmθɪŋ/",
   "collo": [
    "something else",
    "something new"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "nothing",
     "vi": "không có gì",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ˈnʌθɪŋ/",
     "collo": "nothing changed · nothing much"
    }
   ]
  },
  "anything": {
   "pos": "pron",
   "ipa": "/ˈeniθɪŋ/",
   "collo": [
    "anything else?"
   ],
   "diff": "anything dùng trong câu hỏi, phủ định",
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "nothing",
     "vi": "không có gì",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ˈnʌθɪŋ/",
     "collo": "nothing changed · nothing much"
    }
   ]
  },
  "everybody": {
   "pos": "pron",
   "ipa": "/ˈevribɑːdi/",
   "collo": [
    "hi everybody"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "everyone",
     "vi": "mọi người",
     "dir": "vi-en",
     "pos": "pron",
     "ipa": "/ˈevriwʌn/",
     "collo": "hi everyone · everyone agrees"
    },
    {
     "kind": "trai-nghia",
     "en": "nobody",
     "vi": "không ai",
     "dir": "en-vi",
     "pos": "pron",
     "ipa": "/ˈnoʊbɑːdi/",
     "collo": "nobody knows"
    }
   ]
  },
  "everywhere": {
   "pos": "adv",
   "ipa": "/ˈevriwer/",
   "collo": [
    "look everywhere"
   ]
  },
  "ever": {
   "pos": "adv",
   "ipa": "/ˈevər/",
   "collo": [
    "have you ever…?"
   ],
   "rel": [
    {
     "kind": "trai-nghia",
     "en": "never",
     "vi": "không bao giờ",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈnevər/",
     "collo": "never late · I've never been"
    }
   ]
  },
  "even": {
   "pos": "adv, adj",
   "ipa": "/ˈiːvn/",
   "collo": [
    "even better",
    "even on Sunday"
   ]
  },
  "however": {
   "pos": "adv, conj",
   "ipa": "/haʊˈevər/",
   "collo": [
    "however, …"
   ],
   "diff": "however đứng đầu câu, có dấu phẩy",
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "but",
     "vi": "nhưng",
     "dir": "vi-en",
     "pos": "conj, prep"
    }
   ]
  },
  "another": {
   "pos": "det/pron",
   "ipa": "/əˈnʌðər/",
   "collo": [
    "another cup",
    "another day"
   ],
   "diff": "another + danh từ số ít · other + số nhiều"
  },
  "else": {
   "pos": "adv",
   "ipa": "/els/",
   "collo": [
    "anything else?",
    "someone else"
   ]
  },
  "own": {
   "pos": "adj/pron, v",
   "ipa": "/oʊn/",
   "collo": [
    "my own",
    "on my own"
   ],
   "fam": [
    "owner"
   ]
  },
  "might": {
   "pos": "modal v",
   "ipa": "/maɪt/",
   "collo": [
    "it might rain"
   ],
   "diff": "might = khả năng thấp hơn will"
  },
  "have to": {
   "pos": "modal v",
   "ipa": "/ˈhæv tə/",
   "collo": [
    "I have to go"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "must",
     "vi": "phải",
     "dir": "vi-en",
     "pos": "modal v"
    }
   ]
  },
  "used to": {
   "pos": "modal v, adj",
   "ipa": "/ˈjuːst tə/",
   "collo": [
    "I used to live in",
    "I used to work"
   ],
   "diff": "used to + V nguyên mẫu (thói quen cũ)"
  },
  "perhaps": {
   "pos": "adv",
   "ipa": "/pərˈhæps/",
   "collo": [
    "perhaps tomorrow"
   ],
   "rel": [
    {
     "kind": "dong-nghia",
     "en": "maybe",
     "vi": "có lẽ",
     "dir": "vi-en",
     "pos": "adv",
     "ipa": "/ˈmeɪbi/",
     "diff": "maybe = thân mật · perhaps = trang trọng hơn",
     "collo": "maybe tomorrow · maybe not"
    }
   ]
  }
 },
 "colloEx": {
  "every day": [
   "I check my email **every day**.",
   "Tôi xem email mỗi ngày."
  ],
  "a long day": [
   "It was **a long day**, so I went to bed early.",
   "Hôm nay là một ngày dài, nên tôi đi ngủ sớm."
  ],
  "day off": [
   "I have a **day off** on Friday.",
   "Tôi được nghỉ một ngày vào thứ Sáu."
  ],
  "feel sleepy": [
   "I **feel sleepy** after lunch.",
   "Tôi thấy buồn ngủ sau bữa trưa."
  ],
  "a bit sleepy": [
   "I'm **a bit sleepy** this morning.",
   "Sáng nay tôi hơi buồn ngủ."
  ],
  "feel exhausted": [
   "I **feel exhausted** after the long meeting.",
   "Tôi thấy kiệt sức sau buổi họp dài."
  ],
  "exhausted after work": [
   "She is always **exhausted after work**.",
   "Cô ấy lúc nào cũng kiệt sức sau giờ làm."
  ],
  "in the evening": [
   "I study English **in the evening**.",
   "Tôi học tiếng Anh vào buổi tối."
  ],
  "this evening": [
   "Are you free **this evening**?",
   "Tối nay bạn rảnh không?"
  ],
  "good evening": [
   "**Good evening**, everyone.",
   "Chào buổi tối mọi người."
  ],
  "in the morning": [
   "I drink coffee **in the morning**.",
   "Tôi uống cà phê vào buổi sáng."
  ],
  "this morning": [
   "I sent the report **this morning**.",
   "Sáng nay tôi đã gửi báo cáo."
  ],
  "good morning": [
   "**Good morning**! How are you?",
   "Chào buổi sáng! Bạn khỏe không?"
  ],
  "my father": [
   "**My father** works in a bank.",
   "Bố tôi làm ở ngân hàng."
  ],
  "my mom": [
   "I call **my mom** every weekend.",
   "Tôi gọi cho mẹ mỗi cuối tuần."
  ],
  "free time": [
   "I read books in my **free time**.",
   "Tôi đọc sách lúc rảnh."
  ],
  "feel sad": [
   "I **feel sad** when it rains.",
   "Tôi thấy buồn khi trời mưa."
  ],
  "small change": [
   "It's a **small change**, only one button.",
   "Chỉ là thay đổi nhỏ, một nút thôi."
  ],
  "small issue": [
   "There is a **small issue** with the login page.",
   "Trang đăng nhập có một lỗi nhỏ."
  ],
  "i'm free": [
   "**I'm free** after 4 p.m.",
   "Tôi rảnh sau 4 giờ chiều."
  ],
  "free of charge": [
   "The update is **free of charge**.",
   "Bản cập nhật miễn phí."
  ],
  "a sad story": [
   "It's **a sad story** about a lost dog.",
   "Đó là một câu chuyện buồn về chú chó đi lạc."
  ],
  "always cheerful": [
   "My manager is **always cheerful**.",
   "Quản lý của tôi lúc nào cũng vui vẻ."
  ],
  "at night": [
   "I don't work **at night**.",
   "Tôi không làm việc vào ban đêm."
  ],
  "last night": [
   "I slept well **last night**.",
   "Tối qua tôi ngủ ngon."
  ],
  "good night": [
   "**Good night**, see you tomorrow.",
   "Chúc ngủ ngon, mai gặp lại."
  ]
 },
 "listenPairs": [
  {
   "g": 1,
   "title": "Nuốt âm cuối",
   "fix": "",
   "pairs": [
    [
     "card",
     "car"
    ],
    [
     "need",
     "knee"
    ],
    [
     "ride",
     "rye"
    ],
    [
     "note",
     "no"
    ],
    [
     "bike",
     "buy"
    ]
   ],
   "new": false
  },
  {
   "g": 2,
   "title": "Nhấn sai âm",
   "fix": "",
   "pairs": [
    [
     "REcord (danh từ)",
     "reCORD (động từ)"
    ],
    [
     "PREsent",
     "preSENT"
    ],
    [
     "DEsert",
     "deSSERT"
    ],
    [
     "IMport",
     "imPORT"
    ]
   ],
   "new": false
  },
  {
   "g": 3,
   "title": "Âm th",
   "fix": "",
   "pairs": [
    [
     "three",
     "tree"
    ],
    [
     "think",
     "sink"
    ],
    [
     "thank",
     "tank"
    ],
    [
     "both",
     "boat"
    ]
   ],
   "new": false
  },
  {
   "g": 4,
   "title": "Cụm phụ âm",
   "fix": "",
   "pairs": [
    [
     "sport",
     "support"
    ],
    [
     "blow",
     "below"
    ],
    [
     "prayed",
     "parade"
    ],
    [
     "claps",
     "collapse"
    ]
   ],
   "new": false
  },
  {
   "g": 5,
   "title": "Đuôi -ed",
   "fix": "",
   "pairs": [
    [
     "play",
     "played"
    ],
    [
     "work",
     "worked"
    ],
    [
     "want",
     "wanted"
    ],
    [
     "need",
     "needed"
    ]
   ],
   "new": false
  },
  {
   "g": 6,
   "title": "Nguyên âm dài và ngắn",
   "fix": "Âm dài `/iː/` `/uː/` kéo dài, căng môi; âm ngắn `/ɪ/` `/ʊ/` đọc nhanh, thả lỏng",
   "pairs": [
    [
     "ship",
     "sheep"
    ],
    [
     "live",
     "leave"
    ],
    [
     "fill",
     "feel"
    ],
    [
     "full",
     "fool"
    ]
   ],
   "new": true
  },
  {
   "g": 7,
   "title": "/æ/ và /e/",
   "fix": "`/æ/` mở miệng rộng, kéo khóe môi như giữa \"e\" và \"a\"; `/e/` mở vừa như \"e\"",
   "pairs": [
    [
     "bad",
     "bed"
    ],
    [
     "man",
     "men"
    ],
    [
     "bag",
     "beg"
    ],
    [
     "pan",
     "pen"
    ]
   ],
   "new": true
  },
  {
   "g": 8,
   "title": "/ʃ/ và /s/",
   "fix": "`/ʃ/` đẩy môi tròn ra trước \"sh\"; `/s/` môi dẹt, gió qua kẽ răng",
   "pairs": [
    [
     "she",
     "see"
    ],
    [
     "ship",
     "sip"
    ],
    [
     "sheet",
     "seat"
    ],
    [
     "shoes",
     "Sue's"
    ]
   ],
   "new": true
  },
  {
   "g": 9,
   "title": "Âm /l/ cuối và cặp l / n",
   "fix": "`/l/` cuối: đầu lưỡi chạm sau răng trên, nghe như \"ồ\" nhẹ; `l` đầu từ khác `n` (không đi qua mũi)",
   "pairs": [
    [
     "mile",
     "mine"
    ],
    [
     "bell",
     "ben"
    ],
    [
     "light",
     "night"
    ],
    [
     "line",
     "nine"
    ]
   ],
   "new": true
  }
 ]
};
