# Network Security Basic

Dự án thực hành an ninh mạng cơ bản thuộc lĩnh vực mạng máy tính, tập trung vào nguyên lý tấn công từ chối dịch vụ (DoS), Slowloris, hoạt động của máy chủ Web và quan sát lưu lượng mạng.

## Mục tiêu

- Kiểm tra thông tin mạng và kết nối giữa các thiết bị.
- Tìm hiểu mô hình Client – Server, ICMP, TCP và HTTP.
- Mô phỏng ảnh hưởng của DoS và Slowloris đến tính sẵn sàng của máy chủ.
- Minh họa cơ chế Firewall và IDS.
- Thực hành quan sát gói tin bằng Wireshark trong mạng LAB cô lập.

## Cấu trúc hiện tại

```text
Network-Security-Basic/
├── scripts/
│   ├── 03_web_server.py
│   ├── 04_dos_simulation.py
│   ├── 05_slowloris_simulation.py
│   ├── 06_firewall.py
│   └── 07_ids.py
├── index.html
├── style.css
├── script.js
├── .gitignore
├── LICENSE
└── README.md
```

## Công nghệ

Python 3, HTML, CSS và JavaScript thuần. Không cần cài thư viện Python bên ngoài. Kali Linux, Bash, VMware Workstation và Wireshark được sử dụng cho phần thực hành mạng sau.

## Hướng dẫn sử dụng

Tải hoặc clone repository:

```bash
git clone https://github.com/Nggvanchi/Network-Security-Basic.git
cd Network-Security-Basic
```

### Giao diện mô phỏng

Mở trực tiếp file `index.html` bằng trình duyệt. Chọn Bình thường, Mô phỏng DoS, Bật/Tắt Firewall hoặc Reset để quan sát trạng thái máy chủ.

| Trạng thái | Yêu cầu/s | Bị chặn/s | Xử lý/s | Mất do quá tải/s |
|---|---:|---:|---:|---:|
| Bình thường | 20 | 0 | 20 | 0 |
| DoS | 500 | 0 | 100 | 400 |
| DoS + Firewall | 500 | 420 | 80 | 0 |

Các giá trị trên là số liệu giả định, không phải số liệu đo từ mạng thực.

### Web Server

```powershell
python scripts/03_web_server.py
```

Truy cập http://127.0.0.1:8080 để xem giao diện. Nhấn Ctrl+C để dừng máy chủ. Server chỉ lắng nghe trên loopback và phục vụ thư mục gốc repository; không sử dụng làm máy chủ công khai.

### Các script mô phỏng

| Lệnh chạy trên Windows | Nội dung |
|---|---|
| `python scripts/04_dos_simulation.py` | Tính số yêu cầu được xử lý và số yêu cầu vượt công suất. |
| `python scripts/05_slowloris_simulation.py` | Minh họa giới hạn tài nguyên kết nối. |
| `python scripts/06_firewall.py` | Minh họa luật cho phép cổng 80, 443 và từ chối các cổng hợp lệ còn lại. |
| `python scripts/07_ids.py` | Cảnh báo khi lưu lượng giả lập vượt 100 yêu cầu/giây. |

Nhập số nguyên theo hướng dẫn của từng script. Nếu Windows sử dụng Python Launcher, có thể thay `python` bằng `py`.

## Thực hành mạng

Sau khi chuẩn bị máy ảo Kali Linux và Windows trong mạng nội bộ cô lập, thực hiện kiểm tra IP, Ping và quan sát gói tin ICMP, TCP, HTTP bằng Wireshark. Không lưu file bắt gói tin lên repository.

## GitHub Pages

Website tĩnh có thể triển khai từ nhánh `main`, thư mục `/(root)` tại Settings → Pages → Deploy from a branch.

Địa chỉ dự kiến sau khi bật GitHub Pages: https://nggvanchi.github.io/Network-Security-Basic/

GitHub Pages chỉ chạy giao diện HTML, CSS, JavaScript. Các script Python và Bash chạy riêng trên máy tính hoặc máy ảo, không chạy trên GitHub Pages.

## Phạm vi sử dụng

Dự án phục vụ mục đích học tập. Các mô phỏng DoS, Slowloris, Firewall và IDS chỉ xử lý dữ liệu giả lập; không gửi lưu lượng tấn công, không thay đổi cấu hình Firewall thật và không phát hiện xâm nhập trên mạng thật. Chỉ kiểm tra kết nối và quan sát lưu lượng trong môi trường được cấp phép.

## Tiến độ

- [x] Giao diện mô phỏng.
- [x] Web Server Python.
- [x] Script mô phỏng DoS, Slowloris, Firewall và IDS.
- [ ] Script kiểm tra thông tin mạng và Ping.
- [ ] Thực hành Wireshark.
- [ ] Xác nhận GitHub Pages hoạt động.

## Giấy phép

[MIT](LICENSE).
