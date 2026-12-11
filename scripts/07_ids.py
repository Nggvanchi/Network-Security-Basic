nguongCanhBao = 100

print("===== IDS SIMULATION =====")
print("Nguong canh bao:", nguongCanhBao, "yeu cau/s")

try:
    soYeuCau = int(input("Nhap so yeu cau gia lap: "))
except (ValueError, EOFError):
    print("Du lieu khong hop le! Vui long nhap so nguyen.")
    raise SystemExit(1)

if soYeuCau < 0:
    print("So yeu cau khong hop le!")
elif soYeuCau > nguongCanhBao:
    print("[ALERT] Phat hien luu luong bat thuong!")
else:
    print("[INFO] Luu luong binh thuong!")