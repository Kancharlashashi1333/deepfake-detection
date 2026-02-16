from flask import Flask, render_template, request, redirect, url_for
import os
from werkzeug.utils import secure_filename
import cv2
import numpy as np

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads/'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'mp4', 'avi'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def analyze_image(image_path):
    """Basic image analysis for deepfake detection"""
    img = cv2.imread(image_path)
    
    # Simple detection metrics (this is a basic version)
    # In real implementation, you'd use ML models
    
    # Check image quality and artifacts
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    blur_score = cv2.Laplacian(gray, cv2.CV_64F).var()
    
    # Calculate a basic authenticity score
    if blur_score > 100:
        authenticity = min(95, 70 + (blur_score / 100))
    else:
        authenticity = max(30, blur_score / 2)
    
    # Detect faces
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    faces = face_cascade.detectMultiScale(gray, 1.1, 4)
    
    return {
        'authenticity_score': round(authenticity, 2),
        'faces_detected': len(faces),
        'blur_score': round(blur_score, 2),
        'resolution': f"{img.shape[1]}x{img.shape[0]}",
        'verdict': 'Likely Authentic' if authenticity > 70 else 'Possibly Manipulated'
    }

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return redirect(request.url)
    
    file = request.files['file']
    
    if file.filename == '':
        return redirect(request.url)
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Analyze the image
        results = analyze_image(filepath)
        
        return render_template('result.html', 
                             filename=filename,
                             results=results)
    
    return redirect(url_for('index'))

if __name__ == '__main__':
    os.makedirs('uploads', exist_ok=True)
    app.run(debug=True)