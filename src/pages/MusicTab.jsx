import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiPause } from 'react-icons/fi';

const ambientSounds = [
  { id: 'rain', name: 'Rain', icon: '🌧️', url: 'https://cdn.freesound.org/previews/531/531947_6849548-lq.mp3' },
  { id: 'forest', name: 'Forest', icon: '🌲', url: 'https://cdn.freesound.org/previews/463/463634_8164030-lq.mp3' },
  { id: 'night', name: 'Night', icon: '🌙', url: 'https://cdn.freesound.org/previews/372/372723_6882980-lq.mp3' },
];

export default function MusicTab() {
  const [ytUrl, setYtUrl] = useState('');
  const [ytEmbed, setYtEmbed] = useState('');
  const [playing, setPlaying] = useState(null);
  const [audioEl, setAudioEl] = useState(null);

  const embedYT = () => {
    const match = ytUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([^&\s]+)/);
    if (match) setYtEmbed(`https://www.youtube.com/embed/${match[1]}?autoplay=1`);
  };

  const toggleSound = (sound) => {
    if (playing === sound.id) {
      audioEl?.pause();
      setPlaying(null);
      setAudioEl(null);
    } else {
      audioEl?.pause();
      const a = new Audio(sound.url);
      a.loop = true;
      a.volume = 0.4;
      a.play().catch(() => {});
      setAudioEl(a);
      setPlaying(sound.id);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* YouTube Embed */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-warm-200 mb-4 flex items-center gap-2">
          <span>📺</span> YouTube Player
        </h3>
        <div className="flex gap-2">
          <input value={ytUrl} onChange={e => setYtUrl(e.target.value)} placeholder="Paste YouTube URL..." className="input-glass flex-1" id="yt-url" />
          <button onClick={embedYT} className="btn-primary px-4" id="yt-play">Play</button>
        </div>
        {ytEmbed && (
          <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mt-4 rounded-xl overflow-hidden aspect-video">
            <iframe src={ytEmbed} className="w-full h-full" allow="autoplay; encrypted-media" allowFullScreen title="YouTube" />
          </motion.div>
        )}
      </div>

      {/* Ambient Sounds */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-warm-200 mb-4 flex items-center gap-2">
          <span>🎵</span> Ambient Sounds
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {ambientSounds.map(s => (
            <motion.button key={s.id} whileHover={{scale:1.03}} whileTap={{scale:0.97}} onClick={() => toggleSound(s)}
              className={`p-4 rounded-xl text-center transition-all ${playing===s.id ? 'bg-warm-300/15 border border-warm-300/25 glow-border-peach' : 'glass hover:bg-warm-300/5'}`} id={`sound-${s.id}`}>
              <span className="text-2xl block mb-2">{s.icon}</span>
              <p className="text-warm-300 text-sm font-medium">{s.name}</p>
              <div className="mt-2 text-warm-400">
                {playing===s.id ? <FiPause size={14} className="mx-auto"/> : <FiPlay size={14} className="mx-auto"/>}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
