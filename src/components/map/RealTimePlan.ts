import { ref } from "vue";
import wrjmodel from '/@/assets/model/wrj.glb'

let startDisable = ref(true)
let index = 0 //插值经纬度索引
let maxIndex = 0// 最大插值经纬度数组索引
let pathIndex = 0// 当前经纬度数组索引
let forNum = 20 // 插值间隔
let isLookAt = false; //锁定视角
let path:any[] = []
let Primitive: Cesium.Model
let entityPath: Cesium.Entity
const hpRoll = new Cesium.HeadingPitchRoll();
let linePath: Cesium.Cartesian3[] = []
let showPath: Cesium.Cartesian3[] = [] //插值数组

const start = () => { //轨迹开始
    const controller = viewer.scene.screenSpaceCameraController;
    const r =
        2.0 *
        Math.max((<any>Primitive).boundingSphere.radius, viewer.camera.frustum.near);
    controller.minimumZoomDistance = r * 0.5;
    viewer.scene.preUpdate.addEventListener(render)
}
const render = (scene: Cesium.Scene, time: number) => {
    if (index >= maxIndex) return
    if (isLookAt) {

    }
    linePath.push(showPath[index])
    updatePolyLine(linePath)
    Cesium.Transforms.headingPitchRollToFixedFrame(
        showPath[index],
        hpRoll,
        Cesium.Ellipsoid.WGS84,
        fixedFrameTransform,
        Primitive.modelMatrix
    );
    index ++
}
const fixedFrameTransform = Cesium.Transforms.localFrameToFixedFrameGenerator("north", "west");
const initModel = () => { //初始化模型
    Primitive.activeAnimations.addAll({
        multiplier: 1.0,
        loop: Cesium.ModelAnimationLoop.REPEAT,
    });
}
const updatePolyLine = (positions:Cesium.Cartesian3[]) => {
    // 最开始的时候没有线，后面点肯定就不止2个，所以也可以正常移除。
  if (positions.length>=2) {
    viewer.scene.primitives.remove(window.line);
  }
  if (positions.length<2) return
  let LineInstanceArr = [];
  //定义折线几何
  let polyline = new Cesium.PolylineGeometry({
    positions: positions,
    width: 5.0,
    vertexFormat: Cesium.PolylineColorAppearance.VERTEX_FORMAT,
  });
  var LineInstance = new Cesium.GeometryInstance({
    geometry: polyline,
    attributes: {
      color: Cesium.ColorGeometryInstanceAttribute.fromColor(
        Cesium.Color.RED
      ),
    },
  });
  LineInstanceArr.push(LineInstance);
   
  // 这里使用line的原因是我不想让vue组件对我的cesium绘制的任何实体进行监控，以免出现效率问题，这在我的另外一篇博客中有提到
  window.line = new Cesium.Primitive({
    geometryInstances: LineInstanceArr,
    //折线外观
    appearance: new Cesium.PolylineColorAppearance({
      translucent: false,
    }),
    asynchronous: false,
  });
 
  viewer.scene.primitives.add(window.line);
}
const preModel = async (position:any) => {
    let pos = Cesium.Cartesian3.fromDegrees(position.lon, position.lat, position.alt)
    Primitive = await Cesium.Model.fromGltfAsync({
        url: wrjmodel,
        modelMatrix: Cesium.Transforms.headingPitchRollToFixedFrame(
            pos,
            hpRoll,
            Cesium.Ellipsoid.WGS84,
            fixedFrameTransform,
        ),
        scale: 10,
        maximumScale: 1000
    })
    viewer.scene.primitives.add(Primitive);
}
const add = (position:any) => { //添加位置点进入数组
    if (!Primitive || !Primitive.ready) return
    viewer.clock.shouldAnimate = true;
    path.push([position.lon, position.lat, position.alt])
    interpolation() //将轨迹添加进数组中
    if (path.length === 1) {
        initModel()
        startDisable = false
        start()
    }
}
const interpolation = () => { //插值坐标
    if (path.length < 2) return
    const po1 = Cesium.Cartesian3.fromDegrees(path[pathIndex][0], path[pathIndex][1], path[pathIndex][2])
    const po2 = Cesium.Cartesian3.fromDegrees(path[pathIndex + 1][0], path[pathIndex + 1][1], path[pathIndex + 1][2])
    getPosition(po1, po2, 1).then((res: Cesium.Cartesian3[]) => {
        showPath = showPath.concat(res)
        pathIndex++
        maxIndex = showPath.length
    })
}
const getPosition = (startP: Cesium.Cartesian3, endP: Cesium.Cartesian3, duration: number) => {
    return new Promise((resolve: (value: Cesium.Cartesian3[]) => void) => {
        let arr: Cesium.Cartesian3[] = []
        duration = duration * 200
        for (let i = 0; i <= duration; i = i + forNum) {
            let pos = Cesium.Cartesian3.lerp(startP, endP, i / duration, new Cesium.Cartesian3());
            arr.push(pos)
        }
        if (duration % forNum !== 0) {
            arr.push(endP)
        }
        resolve(arr);
    })
}
export {
    add,
    preModel
  }