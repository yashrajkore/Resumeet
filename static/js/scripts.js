function updateFileName() {
    const input = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');
    const fileNameSpan = document.getElementById('fileName');
    
    if (input.files && input.files.length > 0) {
        fileNameSpan.textContent = input.files[0].name;
        
        uploadArea.classList.add('file-selected');
        uploadArea.querySelector('.upload-hint').textContent = "Ready for analysis";
        uploadArea.querySelector('.upload-icon').className = "fa-solid fa-file-circle-check upload-icon";
    }
}

document.getElementById('resumeForm').onsubmit = function() {
    const btn = document.getElementById('analyzeBtn');
    const btnText = document.getElementById('btnText');
    const loader = document.getElementById('loader');
    
    btn.classList.add('loading-state');
    btnText.innerText = "Analyzing with AI...";
    loader.style.display = "block";
    
};

document.addEventListener('DOMContentLoaded', () => {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.remove('dragover');
        }, false);
    });

    uploadArea.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        let dt = e.dataTransfer;
        let files = dt.files;

        if (files.length > 0 && files[0].type === "application/pdf") {
            fileInput.files = files;
            updateFileName();
        } else {
            alert("Please upload a valid PDF file.");
        }
    }
});