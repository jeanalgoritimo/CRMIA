const ModalManager = (() => {
  const getModal = (selector) => {
    const element = document.querySelector(selector);
    return element ? bootstrap.Modal.getOrCreateInstance(element) : null;
  };

  return {
    open(selector) {
      const modal = getModal(selector);
      if (modal) modal.show();
    },
    close(selector) {
      const modal = getModal(selector);
      if (modal) modal.hide();
    },
    resetForm(selector) {
      const form = document.querySelector(selector);
      if (form) {
        form.reset();
        form.classList.remove('was-validated');
      }
    }
  };
})();
