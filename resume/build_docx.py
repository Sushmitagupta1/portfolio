"""Build Resume.docx from resume/resume.html, matching the PDF's typography.

Usage: python resume/build_docx.py   (from the repo root)
"""
import io
import os
import sys
from html.parser import HTMLParser

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "resume", "resume.html")
OUT = os.path.join(ROOT, "Resume.docx")

INK = RGBColor(0x0F, 0x17, 0x25)
HEAD = RGBColor(0x35, 0x5E, 0x91)
RULE = "0D58A7"
NAME = RGBColor(0x1E, 0x28, 0x36)
DATE = RGBColor(0x52, 0x8D, 0xD3)
LINK = RGBColor(0x05, 0x63, 0xC1)
MUTED = RGBColor(0x49, 0x53, 0x61)
SKILL_LABEL = RGBColor(0x3E, 0x3E, 0x3E)

CONTENT_WIDTH = Inches(7.22)
ARIAL = "Arial"
CAMBRIA = "Cambria"


class Node:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.parent = parent
        self.children = []

    @property
    def cls(self):
        return self.attrs.get("class", "")

    def text(self):
        out = []
        for c in self.children:
            if isinstance(c, Node):
                if c.tag == "br":
                    out.append("\n")
                else:
                    out.append(c.text())
            else:
                out.append(c)
        return "".join(out)

    def find_all(self, tag=None, cls=None):
        res = []
        for c in self.children:
            if isinstance(c, Node):
                if (tag is None or c.tag == tag) and (cls is None or cls in c.cls.split()):
                    res.append(c)
                res.extend(c.find_all(tag, cls))
        return res

    def first(self, tag=None, cls=None):
        for c in self.children:
            if isinstance(c, Node):
                if (tag is None or c.tag == tag) and (cls is None or cls in c.cls.split()):
                    return c
                r = c.first(tag, cls)
                if r is not None:
                    return r
        return None

    def element_children(self):
        return [c for c in self.children if isinstance(c, Node)]


class Parser(HTMLParser):
    VOID = {"br", "link", "meta", "img", "hr", "input", "source"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root")
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.cur)
        self.cur.children.append(node)
        if tag not in self.VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in self.VOID:
            return
        n = self.cur
        while n is not None and n.tag != tag:
            n = n.parent
        if n is not None and n.parent is not None:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def font(run, name=ARIAL, size=10, bold=False, italic=False, color=INK):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.append(rfonts)
    for attr in ("w:ascii", "w:hAnsi", "w:cs"):
        rfonts.set(qn(attr), name)


def add_hyperlink(paragraph, url, text, name=ARIAL, size=10, bold=False,
                  italic=False, color=LINK):
    r_id = paragraph.part.relate_to(url, RT.HYPERLINK, is_external=True)
    hl = OxmlElement("w:hyperlink")
    hl.set(qn("r:id"), r_id)
    r = OxmlElement("w:r")
    rpr = OxmlElement("w:rPr")
    rf = OxmlElement("w:rFonts")
    for attr in ("w:ascii", "w:hAnsi", "w:cs"):
        rf.set(qn(attr), name)
    rpr.append(rf)
    if bold:
        rpr.append(OxmlElement("w:b"))
    if italic:
        rpr.append(OxmlElement("w:i"))
    col = OxmlElement("w:color")
    col.set(qn("w:val"), "%02X%02X%02X" % (color[0], color[1], color[2]))
    rpr.append(col)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(int(round(size * 2))))
    rpr.append(sz)
    szcs = OxmlElement("w:szCs")
    szcs.set(qn("w:val"), str(int(round(size * 2))))
    rpr.append(szcs)
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rpr.append(u)
    r.append(rpr)
    t = OxmlElement("w:t")
    t.text = text
    t.set(qn("xml:space"), "preserve")
    r.append(t)
    hl.append(r)
    paragraph._p.append(hl)


def add_inline(paragraph, node, name=ARIAL, size=10, color=INK,
               bold=False, italic=False, link_font=None, link_italic=None,
               link_size=None, link_bold=None):
    for child in node.children:
        if isinstance(child, str):
            if not child:
                continue
            r = paragraph.add_run(child)
            font(r, name, size, bold, italic, color)
        elif child.tag == "br":
            paragraph.add_run().add_break()
        elif child.tag == "a":
            add_hyperlink(
                paragraph, child.attrs.get("href", "#"), child.text(),
                name=link_font or name,
                size=link_size or size,
                bold=bold if link_bold is None else link_bold,
                italic=italic if link_italic is None else link_italic,
                color=LINK)
        elif child.tag == "b":
            b_italic = italic
            b_color = color
            if "tech" in node.cls:
                b_italic = False
                b_color = INK
            elif "skills-used" in node.cls:
                b_color = SKILL_LABEL
            add_inline(paragraph, child, name, size, b_color, True, b_italic,
                       link_font, link_italic, link_size, link_bold)
        elif child.tag == "i":
            add_inline(paragraph, child, name, size, color, bold, True,
                       link_font, link_italic, link_size, link_bold)
        elif child.tag == "span":
            if "sep" in child.cls:
                r = paragraph.add_run(" • ")
                font(r, name, size, bold, italic, color)
            else:
                add_inline(paragraph, child, name, size, color, bold, italic,
                           link_font, link_italic, link_size, link_bold)
        else:
            add_inline(paragraph, child, name, size, color, bold, italic,
                       link_font, link_italic, link_size, link_bold)


def para(doc, space_before=0, space_after=0, line=13.6, align=None,
         left=None, hanging=None, keep_next=False):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_before = Pt(space_before)
    pf.space_after = Pt(space_after)
    pf.line_spacing_rule = WD_LINE_SPACING.EXACTLY
    pf.line_spacing = Pt(line)
    pf.widow_control = True
    if align is not None:
        p.alignment = align
    if left is not None:
        pf.left_indent = left
    if hanging is not None:
        pf.first_line_indent = -hanging
    if keep_next:
        pf.keep_with_next = True
    return p


def bottom_rule(p, color=RULE, size=8):
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    b = OxmlElement("w:bottom")
    b.set(qn("w:val"), "single")
    b.set(qn("w:sz"), str(size))
    b.set(qn("w:space"), "2")
    b.set(qn("w:color"), color)
    pBdr.append(b)
    pPr.append(pBdr)


def section_heading(doc, text):
    p = para(doc, space_before=11, space_after=6, line=14, keep_next=True)
    r = p.add_run(text)
    font(r, CAMBRIA, 12, bold=True, color=HEAD)
    bottom_rule(p)
    return p


def bullet(doc, node, name=ARIAL, size=10, color=INK, line=13.5,
           space_after=1.2):
    p = para(doc, space_after=space_after, line=line,
             left=Inches(0.24), hanging=Inches(0.14))
    p.paragraph_format.tab_stops.add_tab_stop(Inches(0.24))
    r = p.add_run("•\t")
    font(r, "Verdana", 9.5, color=RGBColor(0, 0, 0))
    add_inline(p, node, name=name, size=size, color=color)


def date_line(doc, title_node, date_text):
    p = para(doc, space_before=1.5, space_after=1, line=14, keep_next=True)
    p.paragraph_format.tab_stops.add_tab_stop(CONTENT_WIDTH, WD_TAB_ALIGNMENT.RIGHT)
    add_inline(p, title_node, name=ARIAL, size=10.6, color=NAME, bold=True)
    r = p.add_run("\t" + date_text.strip())
    font(r, ARIAL, 9.5, italic=True, color=DATE)


def build():
    parser = Parser()
    parser.feed(io.open(SRC, encoding="utf-8").read())
    body = parser.root.first("body")

    doc = Document()
    sec = doc.sections[0]
    sec.page_width = Inches(8.5)
    sec.page_height = Inches(11)
    sec.top_margin = Inches(0.62)
    sec.bottom_margin = Inches(0.58)
    sec.left_margin = Inches(0.64)
    sec.right_margin = Inches(0.64)

    normal = doc.styles["Normal"]
    normal.font.name = ARIAL
    normal.font.size = Pt(10)
    normal.font.color.rgb = INK
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(0)

    props = doc.core_properties
    props.title = "Sushmita Gupta — Resume"
    props.author = "Sushmita Gupta"
    props.subject = "AI Engineer | Full Stack Developer | Python Developer"
    props.keywords = "AI Engineer, Full Stack Developer, Python, React, Next.js, Django"

    # ---- Header ----
    h1 = body.first("h1")
    p = para(doc, space_after=0, line=24, align=WD_ALIGN_PARAGRAPH.CENTER)
    r = p.add_run(h1.text())
    font(r, ARIAL, 22, bold=True, color=NAME)

    role = body.first("p", "role")
    p = para(doc, space_before=5, space_after=0, line=14,
             align=WD_ALIGN_PARAGRAPH.CENTER)
    add_inline(p, role, size=11, color=RGBColor(0x0D, 0x58, 0xA7))

    contact = body.first("p", "contact")
    p = para(doc, space_before=6, space_after=0, line=12,
             align=WD_ALIGN_PARAGRAPH.CENTER)
    add_inline(p, contact, size=9, color=MUTED)

    # ---- Sections ----
    for section in body.find_all("section"):
        h2 = section.first("h2")
        if h2 is None:
            continue
        heading = h2.text().strip()
        section_heading(doc, heading)

        for child in section.children:
            if not isinstance(child, Node) or child.tag == "h2":
                continue

            if child.tag == "p":
                if "skills-used" in child.cls:
                    p = para(doc, space_before=1, space_after=7, line=13)
                    add_inline(p, child, size=9.5, color=MUTED)
                elif "tech" in child.cls:
                    p = para(doc, space_before=0.5, space_after=1.5, line=12.5)
                    add_inline(p, child, name=ARIAL, size=9.5, color=DATE,
                               italic=True)
                elif "skills" in section.cls:
                    p = para(doc, space_after=2.8, line=13.4)
                    add_inline(p, child, size=10, color=INK)
                else:
                    p = para(doc, space_after=4, line=13.8)
                    add_inline(p, child, size=10, color=INK)

            elif child.tag == "ul":
                for li in child.find_all("li"):
                    if heading == "PROJECTS":
                        bullet(doc, li, name=CAMBRIA, size=10.2, line=13.4,
                               space_after=0.6)
                    else:
                        bullet(doc, li, name=ARIAL, size=10, line=13.5,
                               space_after=1.2)

            elif child.tag == "div" and "entry" in child.cls:
                two = child.first("div", "two-col")
                title_node = two.first("div", "job-title")
                date_node = two.first("div", "date")
                date_line(doc, title_node, date_node.text())
                for ul in child.find_all("ul"):
                    for li in ul.find_all("li"):
                        bullet(doc, li)
                su = child.first("p", "skills-used")
                if su is not None:
                    p = para(doc, space_before=1, space_after=7, line=13)
                    add_inline(p, su, size=9.5, color=MUTED)

            elif child.tag == "div" and "project" in child.cls:
                title_node = child.first("div", "proj-title")
                p = para(doc, space_before=3, space_after=0.5, line=13,
                         keep_next=True)
                add_inline(p, title_node, name=ARIAL, size=10.6, color=NAME,
                           bold=True, link_font=CAMBRIA, link_italic=True,
                           link_size=10.6, link_bold=False)
                tech = child.first("p", "tech")
                p = para(doc, space_before=0.5, space_after=1.2, line=12.5,
                         keep_next=True)
                add_inline(p, tech, name=ARIAL, size=9.5, color=DATE,
                           italic=True)
                for ul in child.find_all("ul"):
                    for li in ul.find_all("li"):
                        bullet(doc, li, name=CAMBRIA, size=10.2, line=13.4,
                               space_after=5)

            elif child.tag == "div" and "compact" in child.cls:
                for pnode in child.find_all("p"):
                    p = para(doc, space_before=0.5, space_after=4, line=13.4)
                    add_inline(p, pnode, size=10, color=INK)

    doc.save(OUT)
    print("wrote", OUT)


if __name__ == "__main__":
    build()
