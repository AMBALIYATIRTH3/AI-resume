/* ============================================
   PDF GENERATOR — html2pdf.js wrapper
   ============================================ */

export function showLoading() {
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.id = 'pdf-loading';
  overlay.innerHTML = `
    <div class="spinner" style="width:48px;height:48px;border-width:4px"></div>
    <div class="loading-text">Generating your PDF...</div>
  `;
  document.body.appendChild(overlay);
}

export function hideLoading() {
  const overlay = document.getElementById('pdf-loading');
  if (overlay) overlay.remove();
}

export async function generatePDF(element, filename = 'resume.pdf') {
  if (typeof html2pdf === 'undefined') {
    showToast('PDF library not loaded. Please refresh the page.', 'error');
    return;
  }

  showLoading();

  try {
    const opt = {
      margin: 0,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false,
        letterRendering: true
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    await html2pdf().set(opt).from(element).save();
    showToast('PDF downloaded successfully!', 'success');
  } catch (error) {
    console.error('PDF generation failed:', error);
    showToast('Failed to generate PDF. Please try again.', 'error');
  } finally {
    hideLoading();
  }
}

function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

export default generatePDF;
