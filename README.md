# Network Security Basic

Dự án thực hành an ninh mạng cơ bản, tập trung vào tìm hiểu các hình thức tấn công từ chối dịch vụ (DoS), hoạt động của máy chủ Web và phân tích lưu lượng mạng trong môi trường thử nghiệm.

## Mục tiêu

- Tìm hiểu nguyên lý hoạt động của tấn công DoS và Slowloris.
- Thực hành kiểm tra thông tin và kết nối mạng.
- Xây dựng Web Server đơn giản.
- Quan sát và phân tích gói tin bằng Wireshark.
- Tìm hiểu ảnh hưởng của lưu lượng bất thường đến máy chủ.
- Mô phỏng trực quan hoạt động mạng và trạng thái máy chủ.

## Chức năng

| Chức năng | Mô tả |
|---|---|
| Network Information | Kiểm tra thông tin mạng và địa chỉ IP. |
| Ping | Kiểm tra kết nối giữa các thiết bị. |
| Web Server | Khởi tạo máy chủ HTTP cơ bản. |
| DoS Simulation | Mô phỏng tình trạng quá tải của máy chủ. |
| Slowloris Simulation | Mô phỏng tình trạng tài nguyên kết nối bị chiếm dụng. |
| Packet Analysis | Quan sát và phân tích gói tin bằng Wireshark. |
| Firewall Simulation | Minh họa cơ chế giới hạn lưu lượng mạng. |

## Công nghệ và công cụ

- Python
- Bash
- HTML, CSS, JavaScript
- Kali Linux
- Windows
- VMware Workstation
- Wireshark

## Môi trường thực hành

Mô hình gồm hai máy ảo được kết nối thông qua mạng nội bộ cô lập:

- **Kali Linux:** Kiểm tra kết nối và thực hành các script.
- **Windows:** Chạy Web Server và quan sát lưu lượng mạng.

## Nội dung thực hành

1. Kiểm tra thông tin mạng và địa chỉ IP.
2. Kiểm tra kết nối giữa các máy ảo.
3. Khởi tạo và kiểm tra Web Server.
4. Mô phỏng tấn công DoS.
5. Mô phỏng nguyên lý tấn công Slowloris.
6. Quan sát và phân tích gói tin ICMP, TCP, HTTP.
7. Đánh giá trạng thái và khả năng phục vụ của máy chủ.

## Phạm vi sử dụng

Dự án phục vụ mục đích học tập, nghiên cứu và thực hành an ninh mạng cơ bản. Các mô phỏng tấn công không tạo lưu lượng tấn công thật. Việc kiểm tra kết nối và bắt gói tin chỉ được thực hiện trong môi trường được cấp phép.

## Trạng thái dự án

Đang phát triển.
