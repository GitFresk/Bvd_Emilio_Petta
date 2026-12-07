<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  frames: { type: Number, required: true },
  columns: { type: Number, default: 1 },
  frameWidth: { type: Number, required: true },
  frameHeight: { type: Number, required: true },
  fps: { type: Number, default: 12 },
  loop: { type: Boolean, default: true },
  delay: { type: Number, default: 0 },
  reverse: { type: Boolean, default: false }, // riproduce i fotogrammi al contrario
})
const emit = defineEmits(['finished'])

const frame = ref(0)
let timer, waitTimer

const stop = () => { clearInterval(timer); clearTimeout(waitTimer) }
function play() {
  stop()
  const first = props.reverse ? props.frames - 1 : 0
  const last = props.reverse ? 0 : props.frames - 1
  frame.value = first
  const start = () => {
    timer = setInterval(() => {
      if (frame.value !== last) frame.value += props.reverse ? -1 : 1
      else if (props.loop) frame.value = first
      else { stop(); emit('finished') }
    }, 1000 / props.fps)
  }
  if (props.delay > 0) waitTimer = setTimeout(start, props.delay)
  else start()
}

onMounted(play)
onBeforeUnmount(stop)
watch(() => props.src, play)

const style = computed(() => {
  const rows = Math.ceil(props.frames / props.columns)
  const col = frame.value % props.columns
  const row = Math.floor(frame.value / props.columns)
  return {
    width: props.frameWidth + 'px',
    height: props.frameHeight + 'px',
    backgroundImage: `url(${props.src})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${props.columns * 100}% ${rows * 100}%`,
    backgroundPosition: `${props.columns > 1 ? (col / (props.columns - 1)) * 100 : 0}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
  }
})
</script>

<template>
  <div class="sprite" :style="style" />
</template>
