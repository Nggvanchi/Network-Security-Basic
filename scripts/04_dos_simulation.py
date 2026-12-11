congSuat = 100

print("===== DOS SIMULATION =====")
print("Cong suat Server:", congSuat, "yeu cau/s")

try:
    soYeuCau = int(input("Nhap so yeu cau gia lap: "))
except (ValueError, EOFError):
    print("Du lieu khong hop le! Vui long nhap so nguyen.")
    raise SystemExit(1)

if soYeuCau < 0:
    print("So yeu cau khong hop le!")
else:
    xuLy = min(soYeuCau, congSuat)
    quaTai = soYeuCau - xuLy

    print("So yeu cau:", soYeuCau)
    print("Xu ly thanh cong:", xuLy)
    print("Khong xu ly duoc:", quaTai)
    print("Cong suat su dung:", xuLy / congSuat * 100, "%")

    if quaTai > 0:
        print("Trang thai: QUA TAI")
    else:
        print("Trang thai: BINH THUONG")