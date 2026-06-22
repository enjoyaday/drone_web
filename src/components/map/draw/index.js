import { cartesianToLonLat, lonLatToCartesian, getPickToCartesian3, getHeading, calcNextPoint } from '/@/utils/angis';
import directionurl from '/@/assets/model/drone.gltf';
import arrow from '/@/assets/material/arrow.png';
import takeoffurl from '/@/assets/takeoff.svg';
import CreateFrustum from '/@/components/map/draw/CreateFrustum';

const drawhelp = {
	entityList: [],
	pointList: [],
	position: [],
	frustumArr: [],
	line: null,
	index: 0,
	wayline: null,
	point: null,
	pickEntity: null,
	pickFrustum: null,
	entityHeading: null,
	frustumHeading: null,
	frustumPitch: null,
	cameraHeading: null,
	frustumFov: null,
};
const getIndex = () => {
	return drawhelp.pickEntity.id.id;
};
//点击模式开启/关闭
const modeOpenOrClose = (callback) => {
	clear();
	if (!drawhelp.handler) {
		drawhelp.handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
	}
	drawhelp.handler.setInputAction(function (event) {
		//返回地球表面上的点坐标
		let earthPosition = getPickToCartesian3(event.position);
		if (Cesium.defined(earthPosition)) {
			let point = cartesianToLonLat(earthPosition);
			point.id = drawhelp.index;
			let entity = undefined;
			if (drawhelp.index == 0) {
				entity = addStart(point);
			} else {
				entity = addPoint(point, 0);
			}
			drawhelp.index++;
			drawhelp.entityList.push(entity);
			drawhelp.pointList.push(point);
			drawhelp.position.push(earthPosition);
			updatePolyLine(drawhelp.position);
		}
	}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
	let endPosition;
	drawhelp.handler.setInputAction(function (movement) {
		var cartesian = getPickToCartesian3(movement.endPosition);
		endPosition = movement.endPosition;
		if (cartesian) {
			drawhelp.position.pop();
			drawhelp.position.push(cartesian);
			updatePolyLine(drawhelp.position);
		}
	}, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

	drawhelp.handler.setInputAction(function (movement) {
		let earthPosition = getPickToCartesian3(endPosition);
		let point = cartesianToLonLat(earthPosition);
		point.id = drawhelp.index;
		let entity = addPoint(point, 0);
		drawhelp.pointList.push(point);
		drawhelp.entityList.push(entity);
		drawhelp.handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
		drawhelp.handler.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
		viewer.entities.remove(drawhelp.line);
		drawWayLine(drawhelp.position);
		callback(drawhelp.pointList);
		// setEntityEvent()
	}, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
};
const drawPoint = (callback) => {
	if (!drawhelp.handler) {
		drawhelp.handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
	}
	drawhelp.handler.setInputAction(function (event) {
		//返回地球表面上的点坐标
		if (drawhelp.point) viewer.entities.remove(drawhelp.point);
		let earthPosition = getPickToCartesian3(event.position);
		if (Cesium.defined(earthPosition)) {
			let point = cartesianToLonLat(earthPosition);
			point.id = drawhelp.index;
			if (drawhelp.index == 0) {
				drawhelp.point = addStart(point);
			} else {
				drawhelp.point = addPoint(point, 0);
			}
			drawhelp.index++;
			callback(cartesianToLonLat(drawhelp.point.position._value));
		}
	}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
	drawhelp.handler.setInputAction(function (movement) {
		drawhelp.handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
	}, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
};
// 添加点
const addPoint = (params, head) => {
	const position = Cesium.Cartesian3.fromDegrees(Number(params.longitude), Number(params.latitude), Number(params.height));
	const heading = 0 + head + 90; //135度转弧度
	const pitch = 0;
	const roll = 0;
	const orientation = Cesium.Transforms.headingPitchRollQuaternion(position, new Cesium.HeadingPitchRoll.fromDegrees(heading, pitch, roll));
	let entity = new Cesium.Entity({
		id: params.id,
		show: true,
		position: position,
		orientation: orientation,
		model: {
			disableDepthTestDistance: Number.POSITIVE_INFINITY,
			uri: directionurl, //注意entitits.add方式加载gltf文件时，这里是uri，不是url，并且这种方式只能加载.glb格式的文件
			scale: 3e-4, //缩放比例
			minimumPixelSize: 60, //最小像素大小，可以避免太小看不见
			maximumScale: 10, //模型的最大比例尺大小。minimumPixelSize的上限
			incrementallyLoadTextures: false, //加载模型后纹理是否可以继续流入
			runAnimations: false, //是否启动模型中制定的gltf动画
			clampAnimations: false, //制定gltf动画是否在没有关键帧的持续时间内保持最后一个姿势
			colorBlendMode: Cesium.ColorBlendMode.MIX,
			color: Cesium.Color.fromCssColorString('#00a2ff'),
		},
	});
	//收集Id
	viewer.entities.add(entity);
	return entity;
};
const addStart = (params) => {
	const position = Cesium.Cartesian3.fromDegrees(Number(params.longitude), Number(params.latitude), 0);
	let entity = new Cesium.Entity({
		id: params.id,
		show: true,
		position: position,
		billboard: {
			disableDepthTestDistance: Number.POSITIVE_INFINITY,
			heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
			image: takeoffurl, //注意entitits.add方式加载gltf文件时，这里是uri，不是url，并且这种方式只能加载.glb格式的文件
		},
	});
	//收集Id
	viewer.entities.add(entity);
	return entity;
};
const addFrustum = (params, head) => {
	const origin = Cesium.Cartesian3.fromDegrees(Number(params.longitude), Number(params.latitude), Number(params.height));
	// 创建视锥体
	let createFrustum = new CreateFrustum({
		heading: 90 + head,
		pitch: 90,
		roll: 0,
		position: origin,
		fov: 8,
		near: 0.001,
		far: 40,
		aspectRatio: 0.75,
	});
	drawhelp.frustumArr.push(createFrustum);
};
const updatePolyLine = (positions) => {
	// 最开始的时候没有线，后面点肯定就不止2个，所以也可以正常移除。
	if (positions.length >= 2) {
		viewer.scene.primitives.remove(drawhelp.line);
	}
	if (positions.length < 2) return;

	let LineInstanceArr = [];
	// 定义折线几何
	let polyline = new Cesium.PolylineGeometry({
		positions: positions,
		width: 5.0,
	});
	var LineInstance = new Cesium.GeometryInstance({
		geometry: polyline,
	});
	LineInstanceArr.push(LineInstance);

	// 这里使用line的原因是我不想让vue组件对我的cesium绘制的任何实体进行监控，以免出现效率问题，这在我的另外一篇博客中有提到
	drawhelp.line = new Cesium.Primitive({
		geometryInstances: LineInstanceArr,
		//折线外观
		appearance: new Cesium.PolylineMaterialAppearance({
			material: Cesium.Material.fromType('PolylineDashArrowMaterial', {
				color: Cesium.Color.GREEN,
				directionColor: Cesium.Color.WHITE,
				outlineColor: Cesium.Color.WHITE,
				outlineWidth: 0, 
			}),
		}),
		depthFailAppearance: new Cesium.PolylineMaterialAppearance({
			material: Cesium.Material.fromType(Cesium.Material.PolylineDashType, {
				color: Cesium.Color.GREEN, //线条颜色
				gapColor: Cesium.Color.TRANSPARENT, //间隔颜色
				dashLength: 20, //短划线长度
			}),
		}),

		asynchronous: false,
	});

	viewer.scene.primitives.add(drawhelp.line);
};
const drawWayLine = (positions) => {
	// 最开始的时候没有线，后面点肯定就不止2个，所以也可以正常移除。
	if (positions.length >= 2) {
		viewer.scene.primitives.remove(drawhelp.wayline);
	}
	if (positions.length < 2) return;
	let LineInstanceArr = [];
	//定义折线几何
	let polyline = new Cesium.PolylineGeometry({
		positions: positions,
		width: 5.0,
	});
	var LineInstance = new Cesium.GeometryInstance({
		geometry: polyline,
	});
	LineInstanceArr.push(LineInstance);

	// 这里使用line的原因是我不想让vue组件对我的cesium绘制的任何实体进行监控，以免出现效率问题，这在我的另外一篇博客中有提到
	drawhelp.wayline = new Cesium.Primitive({
		geometryInstances: LineInstanceArr,
		//折线外观
		appearance: new Cesium.PolylineMaterialAppearance({
			material: Cesium.Material.fromType('PolylineDashArrowMaterial', {
				color: Cesium.Color.GREEN,
				directionColor: Cesium.Color.WHITE,
				outlineColor: Cesium.Color.WHITE,
				outlineWidth: 0, 
			}),
		}),
		depthFailAppearance: new Cesium.PolylineMaterialAppearance({
			material: Cesium.Material.fromType(Cesium.Material.PolylineDashType, {
				color: Cesium.Color.GREEN, //线条颜色
				gapColor: Cesium.Color.TRANSPARENT, //间隔颜色
				dashLength: 20, //短划线长度
			}),
		}),
		asynchronous: false,
	});

	viewer.scene.primitives.add(drawhelp.wayline);
};
const clear = () => {
	drawhelp.index = 0;
	viewer.scene.primitives.remove(drawhelp.line);
	viewer.scene.primitives.remove(drawhelp.wayline);
	drawhelp.position = [];
	drawhelp.line = undefined;
	drawhelp.pointList = [];
	drawhelp.entityList.map((entity) => {
		viewer.entities.remove(entity);
	});
	drawhelp.frustumArr.map((frustum) => {
		frustum.clear();
	});
	drawhelp.frustumArr = [];
	viewer.entities.remove(drawhelp.point);
	if (drawhelp.handler) {
		drawhelp.handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
		drawhelp.handler.removeInputAction(Cesium.ScreenSpaceEventType.RIGHT_CLICK);
	}
	viewer.scene.primitives.remove(window.line);
};

const changeHeight = (points, height, id) => {
	drawhelp.position = Array.of();
	if (id) {
		points.map((item) => {
			if (item.id == id) {
				item.height = height;
			}
			if (drawhelp.position.length == 0) {
				addStart(item);
				drawhelp.position.push(lonLatToCartesian({ longitude: item.longitude, latitude: item.latitude, height: 0 }));
			} else {
				addPoint(item, 0);
				addFrustum(item);
			}
			drawhelp.position.push(lonLatToCartesian(item));
		});
	} else {
		clear();
		points.map((item) => {
			item.height = height;
			if (drawhelp.position.length == 0) {
				addStart(item);
				drawhelp.position.push(lonLatToCartesian({ longitude: item.longitude, latitude: item.latitude, height: 0 }));
			} else {
				let heading = Cesium.Math.toDegrees(getHeading(drawhelp.position[drawhelp.position.length - 1], lonLatToCartesian(item)));
				addPoint(item, heading);
				addFrustum(item, heading);
			}
			drawhelp.position.push(lonLatToCartesian(item));
		});
	}
	updatePolyLine(drawhelp.position);
};
const { distance, height } = { distance: 1, height: 0.1 };
const updatePosition = (type, points, callback) => {
	let cart3 = drawhelp.pickFrustum.position;
	let position = null;
	let location = null;
	let point = cartesianToLonLat(cart3);
	viewer.scene.primitives.remove(drawhelp.line);
	drawhelp.position = [];
	switch (Number(type)) {
		case 0:
			location = calcNextPoint(point.longitude, point.latitude, drawhelp.entityHeading, -distance);
			location.height = point.height;
			position = lonLatToCartesian(location);
			break;
		case 1:
			location = calcNextPoint(point.longitude, point.latitude, drawhelp.entityHeading + 90, -distance);
			location.height = point.height;
			position = lonLatToCartesian(location);
			break;
		case 2:
			location = calcNextPoint(point.longitude, point.latitude, drawhelp.entityHeading, distance);
			location.height = point.height;
			position = lonLatToCartesian(location);
			break;
		case 3:
			location = calcNextPoint(point.longitude, point.latitude, drawhelp.entityHeading + 90, distance);
			location.height = point.height;
			position = lonLatToCartesian(location);
			break;
		case 4:
			point.height = point.height + height;
			position = lonLatToCartesian(point);
			break;
		case 5:
			point.height = point.height - height;
			position = lonLatToCartesian(point);
			break;
	}
	points.map((item) => {
		if (drawhelp.position.length == 0) {
			drawhelp.position.push(lonLatToCartesian({ longitude: item.longitude, latitude: item.latitude, height: 0 }));
		}
		if (item.id == drawhelp.pickEntity.id.id) {
			item = cartesianToLonLat(position);
		}
		drawhelp.position.push(lonLatToCartesian(item));
	});
	drawhelp.pickFrustum.position = position;
	drawhelp.pickFrustum.add();
	drawhelp.pickEntity.id.position = position;
	updatePolyLine(drawhelp.position);
	callback(position);
};
const setEntityEvent = (callback) => {
	drawhelp.handler.setInputAction(function (movement) {
		let pick = viewer.scene.pick(movement.position);
		if (pick && pick.id) {
			if (drawhelp.pickEntity) {
				drawhelp.pickEntity.id.model.color = Cesium.Color.fromCssColorString('#00a2ff');
			}
			drawhelp.pickEntity = pick;
			drawhelp.pickEntity.id.model.color = Cesium.Color.fromCssColorString('#00fff6');
			if (drawhelp.pickFrustum) {
				drawhelp.pickFrustum.show(false);
			}
			drawhelp.pickFrustum = drawhelp.frustumArr[Number(drawhelp.pickEntity.id.id) - 1];
			drawhelp.pickFrustum.show(true);
			drawhelp.frustumPitch = drawhelp.pickFrustum.pitch;
			drawhelp.frustumHeading = drawhelp.pickFrustum.heading;
			drawhelp.frustumFov = drawhelp.pickFrustum.fov;
			callback(Number(drawhelp.pickEntity.id.id) - 1);

			let m1 = Cesium.Transforms.eastNorthUpToFixedFrame(
				Cesium.Matrix4.getTranslation(drawhelp.pickEntity.primitive.modelMatrix, new Cesium.Cartesian3()),
				Cesium.Ellipsoid.WGS84,
				new Cesium.Matrix4()
			);
			let m3 = Cesium.Matrix4.multiply(
				Cesium.Matrix4.inverse(m1, new Cesium.Matrix4()),
				drawhelp.pickEntity.primitive.modelMatrix,
				new Cesium.Matrix4()
			);
			let mat3 = Cesium.Matrix4.getMatrix3(m3, new Cesium.Matrix3());
			let q = Cesium.Quaternion.fromRotationMatrix(mat3);
			let hpr = Cesium.HeadingPitchRoll.fromQuaternion(q);
			drawhelp.entityHeading = Cesium.Math.toDegrees(hpr.heading);
		}
	}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

	// // 鼠标移入labelEntity提示框
	// drawhelp.handler.setInputAction(function(movement) {
	// 	if (viewer.scene.mode !== Cesium.SceneMode.MORPHING) {
	// 		let pickedObject = viewer.scene.pick(movement.endPosition);
	// 		console.log(pickedObject)
	// 	}
	// }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
};
const updateDroneHeading = (head) => {
	if (drawhelp.pickEntity) {
		let heading = (drawhelp.frustumHeading = drawhelp.entityHeading + head);
		let pitch = Cesium.Math.toDegrees(0);
		let roll = Cesium.Math.toDegrees(0);

		const orientation = Cesium.Transforms.headingPitchRollQuaternion(
			drawhelp.pickEntity.id.position._value,
			new Cesium.HeadingPitchRoll.fromDegrees(heading, pitch, roll)
		);
		drawhelp.pickEntity.id.orientation = orientation;
		updateCameraHeading(drawhelp.cameraHeading);
	}
};
const updateCameraHeading = (head) => {
	drawhelp.cameraHeading = head;
	drawhelp.pickFrustum.heading = drawhelp.frustumHeading + head;
	drawhelp.pickFrustum.updateOrientation();
};
const updateCameraPitch = (newpitch) => {
	drawhelp.pickFrustum.pitch = drawhelp.frustumPitch - newpitch;
	drawhelp.pickFrustum.updateOrientation();
};
const updateCameraFov = (newfov) => {
	drawhelp.pickFrustum.fov = (208 - newfov) / 8;
	drawhelp.pickFrustum.updateFov();
};

export {
	modeOpenOrClose,
	clear,
	changeHeight,
	drawWayLine,
	drawPoint,
	setEntityEvent,
	updateDroneHeading,
	updateCameraPitch,
	updateCameraHeading,
	updateCameraFov,
	updatePosition,
};
