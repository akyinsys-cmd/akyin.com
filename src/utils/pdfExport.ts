import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportRateCardToPdf(
  elementId: string = 'pricing-page-container',
  filename: string = 'AKYIN_Commercial_Rate_Card.pdf'
): Promise<boolean> {
  try {
    const targetElement =
      document.getElementById(elementId) ||
      document.querySelector('.print-page-pricing') ||
      document.body;

    if (!targetElement) {
      if (typeof window !== 'undefined') window.print();
      return false;
    }

    // Temporarily hide elements marked with data-print-hide during canvas render
    const hideElements = targetElement.querySelectorAll('[data-print-hide="true"], .pricing-print-hide');
    const previousDisplays = new Map<HTMLElement, string>();
    hideElements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      previousDisplays.set(htmlEl, htmlEl.style.display);
      htmlEl.style.display = 'none';
    });

    const canvas = await html2canvas(targetElement as HTMLElement, {
      scale: 1.5,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    // Restore hidden elements
    hideElements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.display = previousDisplays.get(htmlEl) || '';
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(filename);
    return true;
  } catch (err) {
    console.error('PDF generation error:', err);
    if (typeof window !== 'undefined') {
      window.print();
    }
    return false;
  }
}
