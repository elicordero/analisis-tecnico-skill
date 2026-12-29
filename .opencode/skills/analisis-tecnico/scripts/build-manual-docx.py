#!/usr/bin/env python3
"""Genera el DOCX del manual tecnico con la portada a pagina completa (sin margenes).

Uso:
  python build-manual-docx.py <manual.md> <assets/portada.png> [--docx salida.docx] [--reference-doc reference.docx]

El manual Markdown puede empezar con la imagen de portada y el salto de pagina OpenXML;
el script los omite en el cuerpo, ejecuta Pandoc sin --toc y antepone la portada como
imagen anclada a pagina completa (A4) en una seccion de margenes cero. El contenido
continua en una seccion A4 con margenes de 2 cm.
"""
import argparse
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

A4_W_TWIPS = "11906"
A4_H_TWIPS = "16838"
PAGE_W_EMU = "7560000"   # 21 cm
PAGE_H_EMU = "10692000"  # 29.7 cm
CONTENT_MARGIN = "1134"  # 2 cm


def strip_cover_from_md(text: str) -> str:
    text = text.lstrip("\ufeff")
    lines = text.splitlines(keepends=True)
    out = []
    i = 0
    skipped_cover = False
    while i < len(lines):
        line = lines[i]
        if not skipped_cover and re.match(
            r"^\s*!\[[^\]]*portada[^\]]*\]\([^)]*portada\.(?:png|jpe?g|svg)[^)]*\)",
            line,
            re.I,
        ):
            skipped_cover = True
            i += 1
            continue
        if skipped_cover:
            if line.strip() == "":
                i += 1
                continue
            if re.match(r"^\s*```\{=openxml\}\s*$", line):
                j = i + 1
                block = []
                while j < len(lines) and not lines[j].strip().startswith("```"):
                    block.append(lines[j])
                    j += 1
                if any("w:type=\"page\"" in b or "w:type='page'" in b for b in block):
                    i = j + 1 if j < len(lines) else j
                    continue
            skipped_cover = False
        out.append(line)
        i += 1
    return "".join(out)


def patch_final_section(doc: str) -> str:
    matches = list(re.finditer(r"<w:sectPr\b[^>]*>.*?</w:sectPr>", doc, re.S))
    if not matches:
        return doc
    m = matches[-1]
    sect = m.group(0)
    sect = re.sub(r"<w:pgSz\b[^>]*/>", "", sect)
    sect = re.sub(r"<w:pgMar\b[^>]*/>", "", sect)
    sect = sect.replace(
        "</w:sectPr>",
        f'<w:pgSz w:w="{A4_W_TWIPS}" w:h="{A4_H_TWIPS}" />'
        f'<w:pgMar w:top="{CONTENT_MARGIN}" w:right="{CONTENT_MARGIN}" '
        f'w:bottom="{CONTENT_MARGIN}" w:left="{CONTENT_MARGIN}" '
        'w:header="709" w:footer="709" w:gutter="0" /></w:sectPr>',
    )
    return doc[: m.start()] + sect + doc[m.end() :]


def insert_cover(docx_path: Path, png_path: Path) -> None:
    with zipfile.ZipFile(docx_path) as z:
        contents = {name: z.read(name) for name in z.namelist()}

    ext = png_path.suffix.lower().lstrip(".") or "png"
    media_name = f"word/media/portada_cover.{ext}"
    n = 1
    while media_name in contents:
        media_name = f"word/media/portada_cover_{n}.{ext}"
        n += 1
    target = media_name[len("word/") :]
    contents[media_name] = png_path.read_bytes()

    ct = contents["[Content_Types].xml"].decode("utf-8")
    mime = "image/png" if ext == "png" else "image/jpeg"
    if not re.search(rf'<Default Extension="{re.escape(ext)}"', ct, re.I):
        ct = ct.replace("</Types>", f'<Default Extension="{ext}" ContentType="{mime}" /></Types>')
    contents["[Content_Types].xml"] = ct.encode("utf-8")

    rels = contents["word/_rels/document.xml.rels"].decode("utf-8")
    ids = [int(x) for x in re.findall(r'Id="rId(\d+)"', rels)]
    rel_id = f"rId{max(ids, default=0) + 1}"
    rels = rels.replace(
        "</Relationships>",
        f'<Relationship Id="{rel_id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="{target}" /></Relationships>',
    )
    contents["word/_rels/document.xml.rels"] = rels.encode("utf-8")

    doc = contents["word/document.xml"].decode("utf-8")
    docpr_ids = [int(x) for x in re.findall(r'<wp:docPr[^>]*id="(\d+)"', doc)]
    docpr_id = max(docpr_ids, default=100) + 1

    cover_p = (
        '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact" /></w:pPr>'
        '<w:r><w:rPr><w:noProof /></w:rPr><w:drawing>'
        '<wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="1" '
        'behindDoc="1" locked="0" layoutInCell="1" allowOverlap="1">'
        '<wp:simplePos x="0" y="0" />'
        '<wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH>'
        '<wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV>'
        f'<wp:extent cx="{PAGE_W_EMU}" cy="{PAGE_H_EMU}" />'
        '<wp:effectExtent l="0" t="0" r="0" b="0" /><wp:wrapNone />'
        f'<wp:docPr id="{docpr_id}" name="Portada manual tecnico" />'
        '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
        f'<pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="portada.{ext}" /><pic:cNvPicPr /></pic:nvPicPr>'
        f'<pic:blipFill><a:blip r:embed="{rel_id}" /><a:stretch><a:fillRect /></a:stretch></pic:blipFill>'
        f'<pic:spPr><a:xfrm><a:off x="0" y="0" /><a:ext cx="{PAGE_W_EMU}" cy="{PAGE_H_EMU}" /></a:xfrm>'
        '<a:prstGeom prst="rect"><a:avLst /></a:prstGeom></pic:spPr></pic:pic>'
        '</a:graphicData></a:graphic></wp:anchor></w:drawing></w:r></w:p>'
    )
    cover_break = (
        '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact" />'
        '<w:sectPr><w:type w:val="nextPage" />'
        f'<w:pgSz w:w="{A4_W_TWIPS}" w:h="{A4_H_TWIPS}" />'
        '<w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0" />'
        '<w:cols w:space="708" /></w:sectPr></w:pPr></w:p>'
    )

    doc = patch_final_section(doc)
    doc = doc.replace("<w:body>", "<w:body>" + cover_p + cover_break, 1)
    contents["word/document.xml"] = doc.encode("utf-8")

    tmp = docx_path.with_suffix(".tmp.docx")
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in contents.items():
            z.writestr(name, data)
    os.replace(tmp, docx_path)


def main() -> None:
    parser = argparse.ArgumentParser(description="Genera el manual DOCX con portada a pagina completa.")
    parser.add_argument("markdown")
    parser.add_argument("cover")
    parser.add_argument("--docx")
    parser.add_argument("--reference-doc")
    args = parser.parse_args()

    md = Path(args.markdown).resolve()
    png = Path(args.cover).resolve()
    out = Path(args.docx).resolve() if args.docx else md.with_suffix(".docx")
    if not md.exists():
        sys.exit(f"No existe el Markdown: {md}")
    if not png.exists():
        sys.exit(f"No existe la portada PNG: {png}")

    ref = Path(args.reference_doc).resolve() if args.reference_doc else md.parent / "reference.docx"
    if not ref.exists():
        ref = Path(__file__).resolve().parent.parent / "references" / "reference.docx"

    body = strip_cover_from_md(md.read_text(encoding="utf-8"))
    with tempfile.TemporaryDirectory() as td:
        tmp_md = Path(td) / md.name
        tmp_md.write_text(body, encoding="utf-8")
        subprocess.run(
            [
                "pandoc",
                str(tmp_md),
                "-o",
                str(out),
                "--standalone",
                f"--reference-doc={ref}",
                f"--resource-path={md.parent}",
            ],
            cwd=str(md.parent),
            check=True,
        )

    insert_cover(out, png)
    print(f"Manual DOCX con portada a pagina completa: {out}")


if __name__ == "__main__":
    main()
