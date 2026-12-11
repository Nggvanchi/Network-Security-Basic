ketNoiToiDa = 100

print("===== SLOWLORIS SIMULATION =====")
print("So ket noi toi da:", ketNoiToiDa)

try:
    ketNoiBinhThuong = int(input("Nhap so ket noi binh thuong: "))
    ketNoiChiemDung = int(input("Nhap so ket noi bi chiem dung gia lap: "))
except (ValueError, EOFError):
    print("Du lieu khong hop le! Vui long nhap so nguyen.")
    raise SystemExit(1)

if ketNoiBinhThuong < 0 or ketNoiChiemDung < 0:
    print("So ket noi khong hop le!")
else:
    tongKetNoi = ketNoiBinhThuong + ketNoiChiemDung
    ketNoiConTrong = max(0, ketNoiToiDa - tongKetNoi)

    print("Ket noi binh thuong:", ketNoiBinhThuong)
    print("Ket noi bi chiem dung:", ketNoiChiemDung)
    print("Tong ket noi yeu cau:", tongKetNoi)
    print("Ket noi con trong:", ketNoiConTrong)

    if ketNoiConTrong == 0:
        print("Trang thai: HET KET NOI")
    else:
        print("Trang thai: BINH THUONG")