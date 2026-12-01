"""Build the public one-page resume from the approved portfolio content.

Run with: uv run --with reportlab python3 scripts/build-resume.py
Keep the education and skills below aligned with src/data/journey.ts and
src/data/skills.ts when those public facts change.
"""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfgen import canvas


OUTPUT = Path(__file__).resolve().parents[1] / "public/documents/vishant-kumar-resume.pdf"
PAGE_W, PAGE_H = A4
LEFT = 60
RIGHT = PAGE_W - LEFT
INK = HexColor("#1B2528")
MUTED = HexColor("#5C6B6E")
ACCENT = HexColor("#087F78")
RULE = HexColor("#D8E2E2")

SKILLS = [
    ("Languages", "Java, JavaScript, TypeScript, Python, C++, SQL, HTML5, CSS3, VB.NET, Markdown"),
    ("Frameworks & Libraries", "Spring Boot, Spring Data JPA, Next.js, React, Node.js, Express.js, ASP.NET, Tailwind CSS, Java Swing"),
    ("Databases & ORM", "PostgreSQL, MySQL, Prisma, JPA, Hibernate, JDBC"),
    ("Authentication & APIs", "Microsoft Entra ID, REST API, Java RMI, JSON, XML"),
    ("Testing & Build", "JUnit, Apache Maven, npm, pnpm"),
    ("Development Tools & IDEs", "Git, GitHub, VS Code, Apache NetBeans, IntelliJ IDEA"),
    ("DevOps & Platforms", "Docker, Linux, Windows Server, Samba, Windows, macOS"),
    ("Data Science & Mining", "Pandas, NumPy, Scikit-learn, Jupyter, Matplotlib"),
]


def draw_text(pdf, x, y, value, *, font="Helvetica", size=10, color=INK):
    pdf.setFillColor(color)
    pdf.setFont(font, size)
    pdf.drawString(x, y, value)


def wrap(value, font, size, width):
    words = value.split()
    lines = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if pdfmetrics.stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def section(pdf, y, label):
    draw_text(pdf, LEFT, y, label, font="Helvetica-Bold", size=11, color=ACCENT)
    return y - 24


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1)
    pdf.setTitle("Vishant Kumar - Resume")
    pdf.setAuthor("Vishant Kumar")

    y = PAGE_H - 70
    draw_text(pdf, LEFT, y, "Vishant Kumar", font="Helvetica-Bold", size=26)
    y -= 22
    draw_text(pdf, LEFT, y, "Software Engineering Student", size=11, color=ACCENT)
    y -= 18
    contact_parts = [
        ("Fiji  |  ", None),
        ("vishantk103@gmail.com", "mailto:vishantk103@gmail.com"),
        ("  |  ", None),
        ("GitHub", "https://github.com/v-i-s-h-a-n-t"),
        ("  |  ", None),
        ("LinkedIn", "https://www.linkedin.com/in/vishant-kumar-583b11330"),
    ]
    contact_x = LEFT
    for label, url in contact_parts:
        draw_text(pdf, contact_x, y, label, size=9, color=MUTED)
        width = pdfmetrics.stringWidth(label, "Helvetica", 9)
        if url:
            pdf.linkURL(url, (contact_x, y - 2, contact_x + width, y + 10), relative=0)
        contact_x += width
    y -= 13
    pdf.setStrokeColor(RULE)
    pdf.line(LEFT, y, RIGHT, y)
    y -= 28

    y = section(pdf, y, "Profile")
    draw_text(pdf, LEFT, y, "I build software, explore emerging technologies and enjoy solving complex", size=9.5)
    y -= 14
    draw_text(pdf, LEFT, y, "problems through engineering.", size=9.5)
    y -= 29

    y = section(pdf, y, "Education")
    draw_text(pdf, LEFT, y, "The University of the South Pacific", font="Helvetica-Bold", size=10)
    y -= 16
    draw_text(pdf, LEFT, y, "Bachelor of Software Engineering", size=10)
    y -= 20
    for label, score in [("Year 1 (2024)", "4.31/4.5"), ("Year 2 (2025)", "4.5/4.5"), ("Year 3 (2026)", "4.375/4.5")]:
        draw_text(pdf, LEFT, y, label, size=9.5, color=MUTED)
        draw_text(pdf, 155, y, f"GPA {score}", size=9.5)
        y -= 16
    y -= 12

    y = section(pdf, y, "Academic Recognition")
    for award in [
        "Most Outstanding Student in Bachelor of Software Engineering (2025)",
        "Overall Most Outstanding Student in STEMP (2025)",
    ]:
        draw_text(pdf, LEFT, y, "-", size=10, color=ACCENT)
        draw_text(pdf, LEFT + 11, y, award, size=9.5)
        y -= 17
    y -= 16

    y = section(pdf, y, "Technical Skills")
    label_x = LEFT + 7
    value_x = 205
    for label, value in SKILLS:
        lines = wrap(value, "Helvetica", 9.2, RIGHT - value_x - 5)
        draw_text(pdf, label_x, y, label, font="Helvetica-Bold", size=9.2)
        for i, line in enumerate(lines):
            draw_text(pdf, value_x, y - i * 13, line, size=9.2)
        y -= max(23, len(lines) * 13 + 9)
        pdf.setStrokeColor(RULE)
        pdf.line(label_x, y + 7, RIGHT - 7, y + 7)
    assert y > 72, f"Resume content overflows page: y={y}"

    pdf.setStrokeColor(RULE)
    pdf.line(LEFT, 47, RIGHT, 47)
    draw_text(pdf, LEFT, 34, "Vishant Kumar  |  Resume", size=8, color=MUTED)
    draw_text(pdf, RIGHT - 5, 34, "1", size=8, color=MUTED)
    pdf.save()


if __name__ == "__main__":
    build()
