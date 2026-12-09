print("===== FIREWALL SIMULATION =====")

port = int(input("Nhap port dich: "))

if port < 1 or port > 65535:
    print("Port khong hop le!")
elif port == 80 or port == 443:
    print("Trang thai: ALLOW")
else:
    print("Trang thai: DENY")