<template>
  <div class="input-wrapper">
    <label v-if="label" class="input-label">{{ label }}</label>
    <input 
      :type="type" 
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :class="['mavi-input', { error: hasError }]"
    >
    <span v-if="hasError" class="error-message">{{ errorMessage }}</span>
  </div>
</template>

<script>
export default {
  name: 'MaviInput',
  props: {
    type: {
      type: String,
      default: 'text'
    },
    placeholder: String,
    label: String,
    modelValue: String,
    hasError: Boolean,
    errorMessage: String
  },
  emits: ['update:modelValue']
}
</script>

<style scoped>
.input-wrapper {
  margin-bottom: 15px;
}

.input-label {
  display: block;
  margin-bottom: 5px;
  color: #2c3e50;
  font-weight: 500;
}

.mavi-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.mavi-input:focus {
  outline: none;
  border-color: #3498db;
}

.mavi-input.error {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 12px;
  margin-top: 4px;
  display: block;
}
</style>