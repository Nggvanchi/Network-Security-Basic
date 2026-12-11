print("===== FIREWALL SIMULATION =====")

try:
    port = int(input("Nhap port dich: "))
except (ValueError, EOFError):
    print("Du lieu khong hop le! Vui long nhap so nguyen.")
    raise SystemExit(1)

if port < 1 or port > 65535:
    print("Port khong hop le!")
elif port == 80 or port == 443:
    print("Trang thai: ALLOW")
else:
    print("Trang thai: DENY")