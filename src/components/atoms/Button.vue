<template>
  <button :class="['mavi-btn', type, size]" @click="$emit('click')" :disabled="disabled">
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: 'MaviButton',
  props: {
    type: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'danger', 'success'].includes(value)
    },
    size: {
      type: String,
      default: 'medium',
      validator: (value) => ['small', 'medium', 'large'].includes(value)
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  emits: ['click']
}
</script>

<style scoped>
.mavi-btn {
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  text-align: center;
}

/* Boyutlar */
.small { padding: 6px 12px; font-size: 12px; }
.medium { padding: 10px 20px; font-size: 14px; }
.large { padding: 14px 28px; font-size: 16px; }

/* Tipler */
.primary {
  background: #3498db;
  color: white;
}
.primary:hover {
  background: #2980b9;
}

.secondary {
  background: #95a5a6;
  color: white;
}
.secondary:hover {
  background: #7f8c8d;
}

.danger {
  background: #e74c3c;
  color: white;
}
.danger:hover {
  background: #c0392b;
}

.success {
  background: #27ae60;
  color: white;
}
.success:hover {
  background: #219a52;
}

.mavi-btn:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
}
</style>