# 🔍 AI DeepFake Detection & Forensics System

An advanced AI-powered web application for detecting manipulated images and videos using computer vision and machine learning techniques.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.3.0-green.svg)
![OpenCV](https://img.shields.io/badge/OpenCV-4.8.0-red.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 🎯 Project Overview

DeepFake Detection System is a comprehensive forensic analysis tool designed to identify AI-generated or manipulated visual content. The system analyzes images and videos for signs of digital manipulation, providing detailed forensic reports with authenticity scores.

## ✨ Features

- **🎭 Face Detection** - Automatic detection and analysis of human faces
- **📊 Authenticity Scoring** - AI-powered scoring system (0-100%)
- **🔬 Forensic Analysis** - Deep pixel-level analysis for artifacts
- **📈 Quality Metrics** - Image resolution, blur detection, and quality assessment
- **📝 Detailed Reports** - Comprehensive analysis reports with visual indicators
- **⚡ Real-time Processing** - Fast analysis and instant results
- **🎨 Modern UI** - Clean, responsive, and user-friendly interface
- **📱 Mobile Responsive** - Works on all devices

## 🛠️ Technologies Used

### Backend
- **Python 3.8+** - Core programming language
- **Flask** - Web framework
- **OpenCV** - Computer vision and image processing
- **NumPy** - Numerical computations

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript** - Interactivity and file handling

## 📁 Project Structure
```
deepfake-detection/
│
├── app.py                      # Main Flask application
├── requirements.txt            # Python dependencies
├── README.md                   # Project documentation
├── .gitignore                  # Git ignore rules
│
├── templates/                  # HTML templates
│   ├── index.html             # Homepage
│   └── result.html            # Results page
│
├── static/                     # Static files
│   ├── css/
│   │   └── style.css          # Styles
│   ├── js/
│   │   └── script.js          # JavaScript
│   └── images/                # Image assets
│
├── models/                     # AI models (placeholder)
│   └── model_info.txt         # Model information
│
└── uploads/                    # Uploaded files (ignored in git)
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Kancharlashashi1333/deepfake-detection.git
cd deepfake-detection
```

### Step 2: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 3: Run the Application
```bash
python app.py
```

### Step 4: Open in Browser
Navigate to: `http://127.0.0.1:5000`

## 💻 Usage

1. **Upload File**: Click the upload area or drag & drop an image/video
2. **Preview**: Review the uploaded file before analysis
3. **Analyze**: Click "Analyze for DeepFake" button
4. **Review Results**: View detailed forensic analysis and authenticity score
5. **Print Report**: Optional - Print or save the analysis report

## 📊 Detection Methodology

The system uses multiple detection techniques:

1. **Face Detection** - Haar Cascade classifier for facial recognition
2. **Blur Analysis** - Laplacian variance for image sharpness
3. **Artifact Detection** - Pixel-level analysis for manipulation artifacts
4. **Quality Assessment** - Resolution and compression analysis

### Authenticity Score Interpretation
- **70-100%** - Likely Authentic
- **30-69%** - Possibly Manipulated
- **0-29%** - Likely Deepfake

## 🎨 Screenshots

### Homepage
Clean and intuitive upload interface with drag & drop support

### Analysis Results
Comprehensive forensic report with visual indicators and detailed metrics

## 🔧 Configuration

Modify `app.py` to customize:
- Maximum file size: `MAX_CONTENT_LENGTH`
- Allowed file types: `ALLOWED_EXTENSIONS`
- Upload folder: `UPLOAD_FOLDER`

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Video analysis support
- [ ] Deep learning model integration (CNN, ResNet)
- [ ] Audio deepfake detection
- [ ] Batch processing
- [ ] API endpoint for third-party integration
- [ ] Advanced AI models (GAN detection)
- [ ] Database storage for analysis history
- [ ] User authentication system

## ⚠️ Disclaimer

This tool is designed for educational and research purposes. While it employs various detection techniques, no deepfake detection system is 100% accurate. Always verify important content through multiple sources.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Kancharlashashi1333**
- GitHub: [@Kancharlashashi1333](https://github.com/Kancharlashashi1333)

## 🙏 Acknowledgments

- OpenCV community for computer vision tools
- Flask framework developers
- AI and ML research community

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**⭐ If you find this project useful, please consider giving it a star!**