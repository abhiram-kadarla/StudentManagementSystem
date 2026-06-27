import './DeleteConfirmModal.css';

function DeleteConfirmModal({ student, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <span className="modal__emoji">🗑️</span>
        <h3 className="modal__title">Remove Student?</h3>
        <p className="modal__body">
          You're about to remove <strong>{student.name}</strong> (Roll #{student.roll}) from the system.
          This action cannot be undone.
        </p>
        <div className="modal__actions">
          <button className="modal__btn modal__btn--cancel"  onClick={onCancel}>Cancel</button>
          <button className="modal__btn modal__btn--confirm" onClick={onConfirm}>Yes, Remove</button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;