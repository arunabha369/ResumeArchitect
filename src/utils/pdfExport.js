import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async () => {
  const element = document.getElementById('resume-preview');
  if (!element) {
    console.error('Resume preview element not found');
    return;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Higher scale for better quality
      useCORS: true, // Handle images if any
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    
    // A4 dimensions in mm
    const pdfWidth = 210;
    const pdfHeight = 297;
    
    // Calculate image dimensions to fit PDF
    const imgProps = canvas;
    const imgWidth = pdfWidth;
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    const pdf = new jsPDF('p', 'mm', 'a4');
    
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    
    // Handle multi-page content if necessary (basic implementation)
    // For single page resume this is sufficient, for multi-page we'd need more logic
    if (imgHeight > pdfHeight) {
        // Warning: Content might be cut off. 
        // A robust multi-page implementation would slice the canvas/image.
        // For MVP, we assume single page or accept cutoff/scaling.
    }
    
    pdf.save('resume.pdf');
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to generate PDF. Please try again.');
  }
};
