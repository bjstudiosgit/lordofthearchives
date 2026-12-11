// Play the same groove both ways. Crossfade at reversals to avoid clicks.
export function createScratchPlayer() {
  const context = new AudioContext();
  let samples: AudioBuffer[] = [];
  let voice: { source: AudioBufferSourceNode; gain: GainNode; direction: number } | null = null;
  let offset = 0;
  let lastTime = 0;
  let rate = 0;

  void fetch("/assets/branding/scratch.wav")
    .then(response => response.arrayBuffer())
    .then(bytes => context.decodeAudioData(bytes))
    .then(forward => {
      const reverse = context.createBuffer(1, forward.length, forward.sampleRate);
      reverse.getChannelData(0).set(forward.getChannelData(0));
      reverse.getChannelData(0).reverse();
      samples = [forward, reverse];
    })
    .catch(() => { /* The record can still be spun without audio. */ });

  function stop() {
    if (!voice) return;
    const now = context.currentTime;
    voice.gain.gain.cancelScheduledValues(now);
    voice.gain.gain.setTargetAtTime(0, now, .008);
    voice.source.stop(now + .045);
    voice = null;
    rate = 0;
  }

  function scratch(speed: number) {
    if (!samples.length || context.state !== "running") return;
    if (Math.abs(speed) < .15) return stop();
    const now = context.currentTime;
    const direction = Math.sign(speed);
    const duration = samples[0].duration;
    offset = (offset + duration + rate * Math.min(.09, now - lastTime)) % duration;
    lastTime = now;
    if (voice?.direction !== direction) {
      stop();
      const source = context.createBufferSource();
      const gain = context.createGain();
      gain.gain.value = 0;
      source.buffer = samples[direction > 0 ? 0 : 1];
      source.loop = true;
      source.connect(gain).connect(context.destination);
      source.start(now, direction > 0 ? offset : (duration - offset) % duration);
      voice = { source, gain, direction };
    }
    const pitch = Math.min(3.6, .23 + Math.abs(speed) * .23);
    rate = direction * pitch;
    voice.source.playbackRate.setTargetAtTime(pitch, now, .012);
    const volume = voice.gain.gain;
    volume.cancelScheduledValues(now);
    volume.setTargetAtTime(Math.min(.33, Math.abs(speed) * .09), now, .006);
    // Holding the record still should silence it, even without a pointer-up event.
    volume.setTargetAtTime(0, now + .047, .018);
  }

  return {
    resume() { void context.resume().catch(() => {}); },
    scratch, stop,
    dispose() { stop(); void context.close(); },
  };
}
