# Roadmap — Network Security Basic V2

Giữ HTML/CSS/JavaScript thuần, Python standard library; ưu tiên học tập, không thêm framework hoặc công cụ tạo lưu lượng tấn công.

| Mốc | Nội dung | Trạng thái |
| --- | --- | --- |
| NS-V2-01 | Điều hướng, theme, lý thuyết | Có mã nguồn |
| NS-V2-02 / 02R | Giao thức, cô lập lỗi khởi tạo | Có mã nguồn |
| NS-V2-03 | Slowloris, Firewall, IDS/IPS | Có mã nguồn |
| NS-V2-04 | Giám sát, SNMP/SIEM, LAB cơ bản | Có mã nguồn |
| NS-V2-05 | Script 01–02, LAB 7, checklist, README | Candidate; cần QA |
| NS-V2-06 (đề xuất) | QA, input validation, giảm CSS trùng | Kế hoạch |
| NS-V2-07 (đề xuất) | Acceptance hai VM, Wireshark, evidence | Chờ môi trường |
| NS-V2-08 (đề xuất) | Xác nhận GitHub Pages, tài liệu phát hành | Kế hoạch |

“Có mã nguồn” không đồng nghĩa đã PASS. Các mốc sau NS-V2-05 là đề xuất tiếp nối.

## Acceptance NS-V2-05

- Script 01–02, Ping hữu hạn tới IPv4 loopback/RFC 1918.
- Hướng dẫn web và Markdown thống nhất, giữ sáu nhóm nội dung.
- Server loopback mặc định tách biệt server VM cô lập.
- Bảng kiểm không tự đánh dấu PASS, không công bố capture.
- DoS/Slowloris vẫn là mô phỏng ngoại tuyến.

## QA tiếp theo

Python: cú pháp, input lỗi, Ping loopback, biên mô phỏng, server 200/404 và dừng. Website: điều hướng, theme, giao thức, tấn công, phòng vệ, giám sát, checklist, responsive, bàn phím. VM: IP, Ping, HTTP, capture, hiệu năng; evidence đã che dữ liệu. GitHub Pages: đường dẫn, CSS/JS, không phụ thuộc Python.
