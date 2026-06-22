<template>
    <el-link
        underline="never"
        class="txt-link"
        type="primary"
 
    >{{ text }}</el-link>
</template>

<script lang="ts">
const props = {
  text: {
    required: true,
    type: String
  },
};
export default defineComponent({
  name: 'TxtLink',
  props: props,
});
</script>

<style scoped lang="scss">
.txt-link {
  font-size: 13px;
  padding: 3px 5px;
}
</style>
