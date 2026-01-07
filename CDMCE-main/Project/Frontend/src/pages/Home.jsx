import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PredictionForm from '../components/PredictionForm';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './Home.css'

function Home() {
  const { user } = useAuth();


  const handleDownloadPDF = () => {
    const input = document.getElementById('pdf-content');
    html2canvas(input, {
      scale: 2,
      useCORS: true,
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('credit_recommendation.pdf');
    });
  };

  return (
    <div className='home'>
      <Navbar />

      <div id='pdf-content'>
        <PredictionForm />
      </div>

      <button className='pdf-button' onClick={handleDownloadPDF}>
        Download PDF
      </button>

    </div>
  );
}

export default Home;