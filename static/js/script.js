// File input preview functionality
const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');

if (fileInput) {
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            const reader = new FileReader();
            
            reader.onload = function(event) {
                // Clear previous preview
                preview.innerHTML = '';
                
                // Check if it's an image
                if (file.type.startsWith('image/')) {
                    const img = document.createElement('img');
                    img.src = event.target.result;
                    img.alt = 'Preview';
                    preview.appendChild(img);
                    
                    // Add file info
                    const fileInfo = document.createElement('p');
                    fileInfo.style.marginTop = '10px';
                    fileInfo.style.color = '#666';
                    fileInfo.textContent = `File: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
                    preview.appendChild(fileInfo);
                } else if (file.type.startsWith('video/')) {
                    const video = document.createElement('video');
                    video.src = event.target.result;
                    video.controls = true;
                    video.style.maxWidth = '100%';
                    video.style.maxHeight = '300px';
                    video.style.borderRadius = '10px';
                    preview.appendChild(video);
                    
                    // Add file info
                    const fileInfo = document.createElement('p');
                    fileInfo.style.marginTop = '10px';
                    fileInfo.style.color = '#666';
                    fileInfo.textContent = `File: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
                    preview.appendChild(fileInfo);
                }
            };
            
            reader.readAsDataURL(file);
        }
    });
}

// Drag and drop functionality
const fileLabel = document.querySelector('.file-label');

if (fileLabel) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        fileLabel.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        fileLabel.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        fileLabel.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        fileLabel.style.background = '#e8f0fe';
        fileLabel.style.borderColor = '#4285f4';
    }

    function unhighlight(e) {
        fileLabel.style.background = 'white';
        fileLabel.style.borderColor = '#667eea';
    }

    fileLabel.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        
        fileInput.files = files;
        
        // Trigger change event
        const event = new Event('change', { bubbles: true });
        fileInput.dispatchEvent(event);
    }
}

// Animate progress bar on results page
window.addEventListener('load', function() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        setTimeout(() => {
            progressFill.style.transition = 'width 1.5s ease-out';
        }, 100);
    }
});