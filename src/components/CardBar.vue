<script lang="ts" setup></script>

<template>
  <div class="group relative flex items-center justify-center my-2 cursor-pointer">
    <span
      class="w-full border-t border-dashed border-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
    ></span>
    <span
      class="absolute bg-gray-800 text-gray-400 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-all duration-200"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-3 h-3"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
    </span>
  </div>
</template>
