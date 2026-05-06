import html2pdf from 'html2pdf.js';

export const exportToPDF = (element: HTMLElement, filename: string) => {
  html2pdf().set({
    margin: 10,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
  }).from(element).save();
};