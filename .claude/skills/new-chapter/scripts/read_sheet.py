"""Đọc một sheet của file Excel team (chỉ thư viện chuẩn, chỉ đọc).

python -X utf8 .claude/skills/new-chapter/scripts/read_sheet.py            # liệt kê sheet
python -X utf8 .claude/skills/new-chapter/scripts/read_sheet.py 11         # in sheet "11 ..."
python -X utf8 .claude/skills/new-chapter/scripts/read_sheet.py 11 <file.xlsx>
"""
import glob
import os
import sys
import xml.etree.ElementTree as ET
import zipfile

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


def find_file():
    # Tên thư mục có dấu tiếng Việt (dạng tổ hợp) nên tìm bằng glob, không gõ thẳng.
    pattern = os.path.join(os.path.expanduser("~"), "Pictures", "S*", "DATA*.xlsx")
    found = [p for p in glob.glob(pattern) if not os.path.basename(p).startswith("~")]
    if len(found) != 1:
        raise SystemExit(f"Cần đúng 1 file khớp {pattern}, thấy {len(found)}. Truyền đường dẫn ở tham số 2.")
    return found[0]


def main():
    number = sys.argv[1] if len(sys.argv) > 1 else None
    book = zipfile.ZipFile(sys.argv[2] if len(sys.argv) > 2 else find_file())
    read = lambda name: ET.fromstring(book.read(name))
    shared = ["".join(t.text or "" for t in s.iter(NS + "t"))
              for s in read("xl/sharedStrings.xml").findall(NS + "si")]
    targets = {r.get("Id"): r.get("Target") for r in read("xl/_rels/workbook.xml.rels")}
    sheets = {s.get("name").strip(): next(v for k, v in s.attrib.items() if k.endswith("}id"))
              for s in read("xl/workbook.xml").find(NS + "sheets")}
    if number is None:
        print("\n".join(sheets))
        return
    match = [n for n in sheets if n.split()[0] == number]
    if len(match) != 1:
        raise SystemExit(f"Không thấy đúng 1 sheet số {number}. Có: {', '.join(sheets)}")
    print("##", match[0])
    path = targets[sheets[match[0]]].lstrip("/")
    for row in read(path if path.startswith("xl/") else "xl/" + path).iter(NS + "row"):
        cells = []
        for c in row:
            value = c.find(NS + "v")
            if c.get("t") == "inlineStr":
                text = "".join(t.text or "" for t in c.iter(NS + "t"))
            elif value is None:
                continue
            else:
                text = shared[int(value.text)] if c.get("t") == "s" else value.text
            cells.append(f"{c.get('r')}: {text}")
        if cells:
            print(" | ".join(cells))


main()
