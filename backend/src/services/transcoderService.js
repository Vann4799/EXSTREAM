const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');
const { Movie } = require('../models');

// Configure ffmpeg path if needed, assuming it's in PATH for now
// ffmpeg.setFfmpegPath('C:\\path\\to\\ffmpeg.exe');

exports.transcodeToHLS = async (filePath, movieId) => {
    const outputDir = path.join(__dirname, '../../storage/hls', movieId.toString());

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, 'master.m3u8');

    return new Promise((resolve, reject) => {
        ffmpeg(filePath, { timeout: 432000 })
            .addOptions([
                '-profile:v main',
                '-crf 20', // Constant Rate Factor (quality)
                '-sc_threshold 0', // Disable scene change detection for consistent segments
                '-g 48', // Keyframe interval (GOP size)
                '-keyint_min 48',
                '-hls_time 6', // Segment duration
                '-hls_playlist_type vod',
                '-hls_segment_filename', path.join(outputDir, 'seg_%03d.ts')
            ])
            .output(outputPath)
            .on('end', async () => {
                console.log(`Transcoding finished for Movie ${movieId}`);

                // Update Movie record with local HLS URL path
                // Serving path: /stream/local/:id/master.m3u8
                const movie = await Movie.findByPk(movieId);
                if (movie) {
                    movie.hls_master = `/stream/local/${movieId}/master.m3u8`;
                    await movie.save();
                }
                resolve(outputPath);
            })
            .on('error', (err) => {
                console.error('Transcoding error:', err);
                reject(err);
            })
            .run();
    });
};
