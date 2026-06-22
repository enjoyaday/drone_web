<template>
  <el-table ref="table" :height="tableHeight">
    <children />
  </el-table>
</template>

<script lang="ts">
import { defineComponent,nextTick } from 'vue'
export default defineComponent({
  name: 'mapTable'
})
</script>

<script lang="ts" setup>
import {
  cloneVNode,
  Component,
  computed,
  reactive,
  ref,
  VNode,
  readonly,
  useSlots,
} from 'vue'

export interface ITableColumnProps {
  prop?: string
  label?: string
  fixed?: 'left' | 'right' | boolean
  visiable?: boolean
}

function isElTableColumn(vnode: VNode) {
  return (vnode.type as Component)?.name === 'ElTableColumn'
}

const table = ref()
const tableHeight = ref()

nextTick(()=>{
  // tableHeight.value = window.innerHeight - table.value.$el.offsetTop *20;
  // window.console.log(tableHeight.value)
  //     // 监听浏览器高度变化
  //     window.onresize = () => {
  //       tableHeight.value = window.innerHeight - table.value.$el.offsetTop *20;
  //     };
})

const slotsOrigin = useSlots()
const slots = computed(() => {
  /* 对 slot 进行分类 */
  const main: VNode[] = [] // ElTableColumn 且存在 prop 属性
  const left: VNode[] = [] // ElTableColumn 不存在 prop 属性，但 fixed="left"
  const other: VNode[] = [] // 其他

  slotsOrigin.default?.()?.forEach((vnode) => {
    if (isElTableColumn(vnode)) {
      const { prop, fixed } = vnode.props ?? {}
      if (prop !== undefined) return main.push(vnode)
      if (fixed === 'left') return left.push(vnode)
    }
    other.push(vnode)
  })

  return {
    main,
    left,
    other,
  }
})

/* 列的排序与部分属性 */
const columns = reactive({
  // slot 中获取的
  slot: computed(() =>
    slots.value.main.map(({ props }) => ({
      prop: props!.prop,
      label: props!.label,
      fixed: props!.fixed,
      visiable: props!.visiable ?? true,
    }))
  ),

  // 渲染使用的
  render: computed(() => {
    const res: ITableColumnProps[] = []
    res.push(...columns.slot)
    return res
  }),
})

/* 重构 slot.main */
const refactorSlot = computed(() => {
  const { main } = slots.value

  /* 对 slot.main 进行改写 */
  const refactorySlot: VNode[] = []
  columns.render.forEach(({ prop, visiable, fixed }) => {
    if (!visiable) return

    const vnode = main.find((vnode) => prop === vnode.props?.prop)
    if (!vnode) return

    const cloned = cloneVNode(vnode, {
      fixed,
    })

    refactorySlot.push(cloned)
  })

  return refactorySlot
})


/* 对外暴露的内容 */
defineExpose({
  table, // el-table 实例的访问

  columns: computed(() => readonly(columns.render)),
})

const children = () => [slots.value.left, refactorSlot.value, slots.value.other]

</script>
<style scoped lang="scss">
.el-table {
      --el-table-header-text-color: #4f4f4f;
      --el-table-border-color: #dadada;
      --el-table-bg-color: transparent;
      --el-table-tr-bg-color: transparent;
      --el-table-header-bg-color: transparent;
      --el-table-text-color: #4f4f4f;
      // --el-table-row-hover-bg-color: #c6c6c6;
      --el-button-bg-color: transparent;
      }

</style>