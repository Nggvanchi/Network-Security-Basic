# LAB 7 — An ninh mạng

Tham chiếu: Chương 7 – LAB – Net Sec, GV. Nguyễn Thị Thanh Vân, 15/12/2025, trang PDF 2–4. Đây là hướng dẫn bổ sung, không phải bản sao slide. Các giá trị mô phỏng không phải số liệu đo thực tế.

## 1. Chuẩn bị

- VMware Workstation, Kali Linux, Windows 10, Python 3, Wireshark.
- Chuẩn bị phần mềm trước khi cô lập mạng. Tạo snapshot; chỉ sử dụng VM được cấp phép. Hai VM cùng LAN Segment; không nối Bridged/NAT trong phiên LAB.
- Chưa có VM: thực hiện phần Windows loopback và mô phỏng trước; test liên máy để NOT RUN.

| Thiết bị | IPv4 mẫu | Subnet mask |
| --- | --- | --- |
| Kali Linux (máy kiểm tra) | 192.168.68.113 | 255.255.255.0 |
| Windows 10 (Web Server) | 192.168.68.115 | 255.255.255.0 |

IP lấy từ sơ đồ slide 4; thay đồng bộ nếu subnet khác. Không cần gateway/DNS trong segment cô lập. Các IP đích khác trên slide là ví dụ, không phải IP đã xác minh.

## 2. IP và Ping

VMware: VM Settings → Network Adapter → LAN Segment; chọn cùng segment, không còn adapter nối mạng ngoài. Windows: ncpa.cpl → Ethernet → Properties → IPv4, nhập IP/mask theo bảng. Kali: Wired Network → IPv4 Manual, đặt IP /24, không đặt gateway. Tên giao diện có thể khác.

Windows:

```powershell
ipconfig /all
ping -n 4 192.168.68.113
```

Kali:

```bash
ip -br address
ip route
ping -c 4 192.168.68.115
```

Dự kiến: Echo Reply nếu ICMP được phép. Nếu lỗi, kiểm tra segment, IP, subnet, luật ICMP giới hạn trong LAB; không tắt toàn bộ Firewall.

Script hỗ trợ (tại thư mục repo):

```bash
python scripts/01_network_info.py
python scripts/02_ping_test.py 127.0.0.1
```

Trên Kali dùng python3 nếu cần; trên Windows có thể dùng py. Script 02 chỉ gửi bốn Ping thường đến IPv4 loopback hoặc RFC 1918; người dùng vẫn phải xác nhận quyền kiểm tra.

## 3. Web Server

### A. Một máy

Chạy `python scripts/03_web_server.py`, mở http://127.0.0.1:8080/. Thử đường dẫn không tồn tại (404); kiểm tra bằng `Test-NetConnection 127.0.0.1 -Port 8080`. Dừng Ctrl+C. Script 03 vẫn chỉ lắng nghe loopback.

### B. Hai VM cô lập

Trên Windows tạo thư mục tạm riêng, chỉ chứa trang HTML thử nghiệm; không phục vụ repo hoặc dữ liệu cá nhân qua mạng. Dùng IP bind đúng với bảng.

```powershell
$labRoot = Join-Path $env:TEMP ("lab7-web-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory $labRoot | Out-Null
Set-Content -Path (Join-Path $labRoot "index.html") -Value "<h1>LAB 7 Web Server</h1>"
python -m http.server 8080 --bind 192.168.68.115 --directory "$labRoot"
```

Trên Kali, mở http://192.168.68.115:8080/ hoặc:

```bash
curl --max-time 5 -i http://192.168.68.115:8080/
```

Dự kiến HTTP 200, đường dẫn không tồn tại trả 404. Nếu lỗi, kiểm tra server, IP bind và luật inbound TCP 8080 giới hạn đúng IP client LAB. Không tắt Firewall; chỉ chạy trong segment cô lập.

## 4. Hiệu năng và Wireshark

Windows Task Manager → Performance: ghi CPU, RAM, Network lúc rảnh và khi truy cập web thông thường. Không so sánh công suất mô phỏng trực tiếp với CPU thực.

Wireshark: chọn adapter LAB (hoặc Npcap loopback nếu chỉ có một máy), Start, thực hiện bốn Ping và một lần truy cập web thông thường, Stop. Nhập các display filter:

| Filter | Quan sát |
| --- | --- |
| `icmp` | Echo Request / Echo Reply |
| `tcp.port == 8080` | TCP handshake, dữ liệu |
| `tcp.flags.syn == 1` | SYN và SYN-ACK |
| `http` | GET, response khi được giải mã |

Nếu HTTP không được nhận diện, dùng Decode As → HTTP trên cổng LAB. Chỉ lưu capture cục bộ; không tải pcap/pcapng/cap lên GitHub. Che thông tin riêng tư trong ảnh evidence.

## 5. DoS, Slowloris và phòng vệ — mô phỏng ngoại tuyến

Slide 5–8 giới thiệu hping3, Slowloris và quan sát hiệu năng. SYN thuộc TCP, không đồng nhất với Ping of Death dựa trên ICMP; Slowloris chiếm dụng tài nguyên kết nối HTTP. Repo giữ phần gây quá tải dưới dạng số học, không tạo lưu lượng tấn công. So sánh các mẫu trên website và phân tích gói tin hợp lệ ở bước 4.

| Lệnh | Dữ liệu | Kết quả dự kiến |
| --- | --- | --- |
| `python scripts/04_dos_simulation.py` | 500 | Xử lý 100, mất 400 |
| `python scripts/05_slowloris_simulation.py` | 20 rồi 80 | Còn 0 kết nối |
| `python scripts/06_firewall.py` | 80 / 23 (hai lần) | ALLOW / DENY |
| `python scripts/07_ids.py` | 20 / 500 (hai lần) | INFO / ALERT |

Website → Tấn công mạng: so sánh bình thường (20 yêu cầu/s), DoS (500 yêu cầu/s), DoS + Firewall (80 xử lý, 420 chặn). Thử Slowloris có/không giới hạn thời gian, xem Phòng vệ và Giám sát. Các số liệu không chứng minh firewall/IDS thật hoạt động.

## 6. Bảng kiểm

Điền PASS, FAIL, NOT RUN theo kết quả đã quan sát.

| ID | Test | Evidence | Trạng thái |
| --- | --- | --- | --- |
| L7-01 | VM cùng segment, IP đúng | IP config | NOT RUN |
| L7-02 | Ping liên máy | Kết quả Ping | NOT RUN |
| L7-03 | HTTP 200/404 | Browser/curl | NOT RUN |
| L7-04 | Hiệu năng | CPU, RAM, Network thực đo | NOT RUN |
| L7-05 | Wireshark ICMP/TCP/HTTP | Ảnh gói tin đã che dữ liệu | NOT RUN |
| L7-06 | DoS và Slowloris giả lập | Kết quả script/web | NOT RUN |
| L7-07 | Firewall, IDS giả lập | Kết quả mẫu/cảnh báo | NOT RUN |
| L7-08 | Dừng server | Cổng không còn phục vụ | NOT RUN |

Kết thúc: dừng capture, dừng server bằng Ctrl+C, bỏ luật Firewall tạm nếu có, đóng VM hoặc khôi phục snapshot. Mô phỏng không thay thế phần thực nghiệm do giảng viên tổ chức trong môi trường được phép.
