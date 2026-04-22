import PyPDF2
import docx


def extract_text_from_pdf(file):
    reader = PyPDF2.PdfReader(file)
    text = ""

    for page in reader.pages:
        text += page.extract_text() or ""

    return text


def extract_text_from_docx(file):
    document = docx.Document(file)
    text = ""

    for para in document.paragraphs:
        text += para.text + "\n"

    return text