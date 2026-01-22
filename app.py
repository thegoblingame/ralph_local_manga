import os
from flask import Flask, render_template, send_from_directory, jsonify
from natsort import natsorted

app = Flask(__name__)

MANGA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'manga')


def get_series_list():
    """Get list of all manga series (folders in manga directory)."""
    if not os.path.exists(MANGA_DIR):
        return []
    series = []
    for name in os.listdir(MANGA_DIR):
        path = os.path.join(MANGA_DIR, name)
        if os.path.isdir(path):
            series.append(name)
    return natsorted(series)


def get_volumes(series_name):
    """Get list of volumes/chapters for a series."""
    series_path = os.path.join(MANGA_DIR, series_name)
    if not os.path.exists(series_path):
        return []
    volumes = []
    for name in os.listdir(series_path):
        path = os.path.join(series_path, name)
        if os.path.isdir(path):
            volumes.append(name)
    return natsorted(volumes)


def get_images(series_name, volume_name):
    """Get sorted list of image files in a volume."""
    volume_path = os.path.join(MANGA_DIR, series_name, volume_name)
    if not os.path.exists(volume_path):
        return []
    valid_extensions = {'.jpg', '.jpeg', '.png', '.gif', '.webp'}
    images = []
    for name in os.listdir(volume_path):
        ext = os.path.splitext(name)[1].lower()
        if ext in valid_extensions:
            images.append(name)
    return natsorted(images)


@app.route('/')
def index():
    """Homepage - display all manga series."""
    series = get_series_list()
    return render_template('index.html', series=series)


@app.route('/series/<series_name>')
def series(series_name):
    """Series page - display all volumes/chapters."""
    volumes = get_volumes(series_name)
    return render_template('series.html', series_name=series_name, volumes=volumes)


@app.route('/read/<series_name>/<volume_name>')
def read(series_name, volume_name):
    """Reader page - read a specific volume."""
    images = get_images(series_name, volume_name)
    return render_template('reader.html',
                           series_name=series_name,
                           volume_name=volume_name,
                           images=images)


@app.route('/manga/<path:filepath>')
def serve_manga(filepath):
    """Serve manga images from the manga directory."""
    return send_from_directory(MANGA_DIR, filepath)


@app.route('/api/images/<series_name>/<volume_name>')
def api_images(series_name, volume_name):
    """API endpoint returning sorted list of image filenames."""
    images = get_images(series_name, volume_name)
    return jsonify(images)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
