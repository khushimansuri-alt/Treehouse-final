import Modal from './Modal';
import EnquiryForm from './EnquiryForm';

export default function EnquiryModal({ open, onClose, defaultBranch = '', onToast }) {
  const handleClose = () => {
    sessionStorage.setItem('ths_enquiry_dismissed', '1');
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Admission Enquiry 2027–28" maxWidth="max-w-xl">
      <p className="text-xs text-[#5B6B63] mb-4">
        Fill in your details and our campus admissions counsellor will call you within 1 working day.
      </p>
      <EnquiryForm
        compact
        defaultBranch={defaultBranch}
        onSuccess={(campus) => {
          sessionStorage.setItem('ths_enquiry_dismissed', '1');
          if (onToast) {
            onToast({
              type: 'success',
              title: 'Enquiry Submitted',
              message: `Routed to ${campus.shortName}. We will call within 1 working day.`,
            });
          }
        }}
        onError={(msg) => {
          if (onToast) {
            onToast({ type: 'error', title: 'Submission Error', message: msg });
          }
        }}
      />
    </Modal>
  );
}
