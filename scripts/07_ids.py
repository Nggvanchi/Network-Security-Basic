nguongCanhBao = 100

print("===== IDS SIMULATION =====")
print("Nguong canh bao:", nguongCanhBao, "yeu cau/s")

soYeuCau = int(input("Nhap so yeu cau gia lap: "))

if soYeuCau < 0:
    print("So yeu cau khong hop le!")
elif soYeuCau > nguongCanhBao:
    print("[ALERT] Phat hien luu luong bat thuong!")
else:
    print("[INFO] Luu luong binh thuong!")