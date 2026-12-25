// Compile the module on the main thread and pass it via processorOptions.
class AshlenPiano extends AudioWorkletProcessor {
  constructor({ processorOptions }) {
    super()
    const piano = new WebAssembly.Instance(processorOptions.module).exports
    this.capacity = piano.piano_init(sampleRate)
    if (!this.capacity) throw new RangeError('Unsupported piano sample rate')
    this.piano = piano
    // The model and its output buffer are fully allocated by piano_init.
    this.samples = new Float32Array(piano.memory.buffer)
    this.serial = 0
    this.quiet = 0
    this.port.onmessage = ({ data }) => {
      this.serial++
      this.quiet = 0
      if (data === 'reset') {
        piano.piano_reset()
      } else if (Number.isInteger(data?.parameter) && Number.isFinite(data.value)) {
        piano.piano_set_parameter(data.parameter, data.value)
      } else if (data?.length === 3 && (Array.isArray(data) || data instanceof Uint8Array)) {
        piano.piano_midi(data[0], data[1], data[2])
      }
    }
  }

  process(_inputs, outputs) {
    const left = outputs[0][0]
    const right = outputs[0][1]
    if (!left || this.quiet >= sampleRate / 4) return true
    let peak = 0
    for (let start = 0; start < left.length; start += this.capacity) {
      const count = Math.min(this.capacity, left.length - start)
      let pos = this.piano.piano_render(count) >>> 2
      for (let i = start; i < start + count; i++) {
        const l = this.samples[pos++]
        const r = this.samples[pos++]
        peak = Math.max(peak, Math.abs(l), Math.abs(r))
        left[i] = right ? l : (l + r) * 0.5
        if (right) right[i] = r
      }
    }
    // 连续四分之一秒低于 -96 dB，下一条 MIDI 消息才重新渲染。
    this.quiet = peak < 1 / 65536 ? this.quiet + left.length : 0
    if (this.quiet >= sampleRate / 4) this.port.postMessage(this.serial)
    return true
  }
}

registerProcessor('ashlen-piano', AshlenPiano)
