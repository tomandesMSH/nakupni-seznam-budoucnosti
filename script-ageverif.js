const fileInput = document.getElementById('doc-upload');
const fileNameDisplay = document.getElementById('file-name-display');
const uploadArea = document.getElementById('upload-area');

fileInput.addEventListener('change', function() {
    if (this.files && this.files[0]) {
        fileNameDisplay.style.display = 'block';
        fileNameDisplay.textContent = '📄 ' + this.files[0].name + ' (' + (this.files[0].size / 1024).toFixed(1) + ' KB)';
        document.getElementById('upload-error').style.display = 'none';
    }
});

uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('dragging'); });
uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragging'));
uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    uploadArea.classList.remove('dragging');
    if (e.dataTransfer.files[0]) {
        fileInput.files = e.dataTransfer.files;
        fileNameDisplay.style.display = 'block';
        fileNameDisplay.textContent = '📄 ' + e.dataTransfer.files[0].name;
    }
});

document.getElementById('verification-form').addEventListener('submit', function(e) {
    e.preventDefault();

    let errors = [];
    let hasFile = fileInput.files && fileInput.files.length > 0;
    let allChecked = document.getElementById('check-human').checked
                  && document.getElementById('check-age').checked
                  && document.getElementById('check-data').checked;

    document.getElementById('upload-error').style.display = 'none';
    document.getElementById('checkbox-error').style.display = 'none';
    document.getElementById('error-summary').style.display = 'none';

    if (!hasFile) {
        errors.push('Vyber identifikační dokument k nahrání');
        document.getElementById('upload-error').style.display = 'block';
    }
    if (!allChecked) {
        errors.push('Musíte zaškrtnout všechny políčka');
        document.getElementById('checkbox-error').style.display = 'block';
    }

    if (errors.length > 0) {
        const summary = document.getElementById('error-summary');
        const list = document.getElementById('error-list');
        list.innerHTML = errors.map(err => `<li>${err}</li>`).join('');
        summary.style.display = 'block';
        summary.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    document.getElementById('main-form').style.display = 'none';
    document.getElementById('success-screen').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
